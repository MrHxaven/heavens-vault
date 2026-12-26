// Opens an effect ready to draw. The command line (viewer.js) and the app (app.js) both start here, so they always show the same thing.
import { loadMeshes, loadTextures } from "./assets.js"
import { openEffect } from "./effect.js"
import { assetsOf, tidy } from "./engine.js"
import { addTexture, inFlight, render, stageTextures } from "./gpu.js"
import { wakeNiagara } from "./niagara.js"
import { playShow } from "./play.js"
import { runScript } from "./script.js"

export const exists = (p) => { try { return Deno.statSync(p).isFile } catch { return false } }
export const words = (text) => text?.split(",").map((s) => s.trim()).filter(Boolean)
export const scriptBeside = (file) => { const p = file.replace(/\.fx\.json$|\.json$/i, ".luau"); return p !== file && exists(p) ? p : null }

// "Hero Skill 4.fx.json" is cast by units/Hero.unit.json beside it at the zombies, if that is there. Stand-ins for this viewer only: never part of the effect.
// units/stand.json: "Hero Skill 4": [x, z, faceX, faceZ, [[x, z] of every zombie]]. A friend in place of a zombie: [x, z, "Hero"]. A zombie that gets thrown: [x, z, when, landX, landZ, how high, seconds]
// A whole crowd: {"who": "Hero", "at": [x, y, z], "face": [x, z], "move": "Kneel", "start": seconds} plays units/moves/Kneel.json from that second on
const cutUnits = new Map()
function castOf(file) {
	const [, folder, name = ""] = /^(.*[/\\]|)([^/\\]+)\.fx\.json$/.exec(file) ?? [], place = `${folder}units/`, unit = name.split(/ Skill \d/)[0]
	const Stand = exists(`${place}stand.json`) ? JSON.parse(Deno.readTextFileSync(`${place}stand.json`)) : {}
	const cast = unit !== name && exists(`${place}${unit}.unit.json`) // a boss brings its own body: only the zombies then
	if (!cast && !Stand[name]) return []
	const read = (who) => {
		const url = `${place}${who}.unit.json`
		if (!cutUnits.has(url)) { const u = JSON.parse(Deno.readTextFileSync(url)); u.pieces.forEach((p) => { if (p.skin && !p.skin.includes(":")) p.skin = place + p.skin }); cutUnits.set(url, u) }
		return cutUnits.get(url)
	}
	const move = cast && exists(`${place}moves/${name}.json`) ? { ...JSON.parse(Deno.readTextFileSync(`${place}moves/${name}.json`)), ...JSON.parse(Deno.readTextFileSync(`${place}moves/${unit}.limbs.json`)) } : undefined // Heaven's animation (moves.py)
	const [x, z, fx, fz, foes = fz === 1 && !x && !z ? [[-6, -4], [5, -6], [1, 5]] : [[0, 0]]] = Stand[name] ?? [0, 0, 0, 1]
	const json = (p) => JSON.parse(Deno.readTextFileSync(`${place}moves/${p}.json`)), crowd = foes.filter((f) => f.who).map(({ who, at, face, move, start = 0 }) => ({ ...read(who), stand: [at[0], at[2], ...face], thrown: [], start, up: at[1], move: { ...json(move), ...json(`${who}.limbs`) } }))
	return [...(cast ? [{ ...read(unit), stand: [x, z, fx, fz], move }] : []), ...crowd, ...foes.filter((f) => !f.who).map(([a, b, ...thrown]) => typeof thrown[0] === "string" ? { ...read(thrown[0]), stand: [a, b, x - a, z - b], thrown: [] } : { ...read("Zombie"), stand: [a, b, x - a, z - b], thrown })]
}

// script: a .luau file, the name of a script inside the effect, null for the .luau beside a .fx.json, false for none
export async function openShow(gpu, file, options) { const loaded = await loadShow(gpu, file, options); return { ...loaded, ...playShow(loaded) } }
export async function loadShow(gpu, file, { path, script = null, press, length, seed = 1, floor, only, skip, stages = [], opened } = {}) {
	const notes = new Set(), { root, pathOf } = opened ?? openEffect(file, path, (w) => notes.add(w))
	if (root.niagara) await wakeNiagara()
	let code = null
	const want = script === false ? null : script ?? scriptBeside(file)
	if (want && exists(want)) code = { name: want.replace(/^.*[/\\]/, "").replace(/\.luau$/, ""), source: Deno.readTextFileSync(want) }
	else if (want) {
		const look = (n) => (/Script$/.test(n.class) && n.name === want ? n : n.children.map(look).find(Boolean)), node = look(root)
		if (!node) throw new Error(`no script "${want}" (neither a file nor inside the effect)`)
		code = { name: node.name, source: node.props.Source ?? "", node }
	}
	const timeline = code && await runScript(root, tidy, { ...code, length: length ?? 8, seed, floor: Number(floor) || 0, press: (words(press) ?? []).map((w) => { const [key, at] = w.split("@"); return { key: key.length === 1 ? key.toUpperCase() : key, at: Number(at ?? 0.1) } }) })
	const need = assetsOf(root, timeline), cast = castOf(file)
	const [pictures, meshes] = await Promise.all([loadTextures([...need.textures, ...cast.flatMap((u) => u.pieces.map((p) => p.skin)).filter(Boolean), ...stages.flatMap(stageTextures)]), loadMeshes(need.meshes)])
	if (gpu) for (const [url, picture] of pictures) addTexture(gpu, url, picture) // the app draws in its window instead
	return { root, pathOf, code, timeline, need, cast, pictures, meshes, notes, seed, only, skip, length, floor }
}

// draws many moments, never more than the card may hold open
export async function frames(gpu, target, floor, count, shot, done) {
	const open = []
	for (let i = 0; i < count; i++) {
		const { draws, cam, grade } = shot(i)
		open.push([i, render(gpu, target, draws, cam, floor, grade)])
		if (open.length === inFlight) { const [n, pixels] = open.shift(); await done(await pixels, n) }
	}
	for (const [n, pixels] of open) await done(await pixels, n)
}

// an mp4 at 60 fps; an effect under 2 s plays twice; slow adds a quarter speed pass
// the sound of an effect: sounds/<its name>.ogg (or mp3, wav) beside it. It starts together with the show, so with the unit's animation
export const soundOf = (file) => ["ogg", "mp3", "wav"].map((kind) => file.replace(/([^/\\]+?)(\.fx)?\.\w+$/, `sounds/$1.${kind}`)).find(exists) ?? null

export async function saveVideo(gpu, target, floor, file, length, shot, slow, sound) {
	const run = new Deno.Command("ffmpeg", { args: ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${target.width}x${target.height}`, "-r", "60", "-i", "pipe:0", "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-pix_fmt", "yuv420p", "-movflags", "+faststart", file], stdin: "piped", stderr: "piped" }).spawn()
	const pipe = run.stdin.getWriter(), pass = (speed) => frames(gpu, target, floor, Math.ceil((length + 0.15) * 60 / speed), (i) => shot(i * speed / 60), (data) => pipe.write(data))
	for (let i = 0; i < (length < 2 ? 2 : 1); i++) await pass(1)
	if (slow) await pass(0.25)
	await pipe.close()
	const { success, stderr } = await run.output()
	if (!success) throw new Error(new TextDecoder().decode(stderr))
	if (!sound || slow) return // slow motion stays silent
	const loud = file.replace(/\.mp4$/, ".sound.mp4"), mix = await new Deno.Command("ffmpeg", { args: ["-v", "error", "-y", "-i", file, "-i", sound, "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-af", "apad", "-shortest", loud], stderr: "piped" }).output()
	if (!mix.success) throw new Error(new TextDecoder().decode(mix.stderr))
	await Deno.rename(loud, file)
}
