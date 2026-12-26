// VFX viewer. Run without arguments for help. Read README.md first.
import { openEffect, put, toRbxmx } from "./effect.js"
import { drawAt } from "./engine.js"
import { camera, openGpu, openStage, openTarget, stageNames } from "./gpu.js"
import { decodePng, encodePng } from "./png.js"
import { search } from "./search.js"
import { exists, frames, openShow, saveVideo, soundOf, words } from "./show.js"
import { putOnShelf } from "./shelf.js"
import { countSheet } from "./tokens.js"
import { bakeTexture, faults, readRecipe } from "./texture.js"

const help = `deno run -A viewer.js <effect file> [options]        .rbxl .rbxm or Forge .fx.json
  --path Workspace.Folder.Effect   which effect inside the file
  --list word                      list the things in the file whose path holds the word, then stop
  --stage obsidian|baseplate|both|black|tan    default obsidian
  --at 0.1,0.3,0.5                 moments on the picture sheet (default: 12 across the effect)
  --video                          also an mp4 at 60 fps.  --slow adds a quarter speed pass
  --parts                          also a sheet with every layer alone at its brightest moment
  --layers                         print every layer: timing, count, life, size, texture
  --only a,b   --skip a,b          layers whose path holds one of the words (several with one name: shards#1, shards#2 ...)
  --yaw 0 --pitch 10 --zoom 1 --fov 40 --eye x,y,z --target x,y,z     camera (the default frames the whole effect)
  --floor y|none                   floor height (default: under the lowest part)
  --size 960x540   --seed 1   --length seconds   --out folder
  --script file.luau|name          run this Luau script (a .luau file, or a script inside the effect). For x.fx.json,
                                   x.luau beside it runs by itself. --noscript leaves it out
  --press E@0.1,Click@2            keys to press for a script that waits for one
  --shelf "Name"                   put it on the list in the owner's app (app.js), so they can open it there
  --rbxmx                          also write the effect as .rbxmx, to drag into Studio (from .fx.json)
deno run -A viewer.js search <words> [--mesh] [--max 40]     find textures (or meshes) and make a picture sheet
deno run -A viewer.js texture <x.tex.json> ...               draw textures from recipes: x.png beside each, and one preview sheet`

const args = [...Deno.args], options = {}, plain = []
const Flags = new Set(["video", "slow", "parts", "layers", "rbxmx", "mesh", "help", "noscript"])
const Known = new Set([...Flags, "path", "list", "stage", "at", "only", "skip", "yaw", "pitch", "zoom", "fov", "eye", "target", "floor", "size", "seed", "length", "out", "max", "script", "press", "shelf", "place"])
while (args.length) {
	const a = args.shift()
	if (!a.startsWith("--")) { plain.push(a); continue }
	const key = a.slice(2)
	if (!Known.has(key)) stop(`unknown option ${a}`)
	options[key] = Flags.has(key) ? true : args.shift()
	if (options[key] === undefined) stop(`${a} needs a value`)
}
function stop(message) { console.error(message); Deno.exit(1) }
if (!plain.length || options.help) stop(help)

const outFolder = (name) => { const dir = options.out ?? decodeURIComponent(new URL(`./out/${name}/`, import.meta.url).pathname.replace(/^\/(\w:)/, "$1")); Deno.mkdirSync(dir, { recursive: true }); return dir.replace(/[/\\]?$/, "/") }
const numbers = (text) => text.split(",").map(Number), round = (n, d = 2) => +n.toFixed(d)

// ---------------------------------------------------------------- picture sheets
const font = decodePng(Deno.readFileSync(new URL("font.png", import.meta.url)))
export function sheet(tiles, columns) {
	const label = 20, gap = 4, w = tiles[0].width, h = tiles[0].height, rows = Math.ceil(tiles.length / columns)
	const width = columns * (w + gap) + gap, height = rows * (h + label + gap) + gap, data = new Uint8Array(width * height * 4)
	for (let i = 0; i < data.length; i += 4) { data[i] = data[i + 1] = data[i + 2] = 24; data[i + 3] = 255 }
	tiles.forEach((tile, n) => {
		const x0 = gap + (n % columns) * (w + gap), y0 = gap + Math.floor(n / columns) * (h + label + gap)
		for (let y = 0; y < h; y++) data.set(tile.data.subarray(y * w * 4, (y + 1) * w * 4), ((y0 + label + y) * width + x0) * 4)
		;[...tile.label].slice(0, Math.floor(w / 9)).forEach((ch, i) => {
			const c = ch.charCodeAt(0) - 32
			if (c < 0 || c > 94) return
			for (let y = 0; y < 18; y++) for (let x = 0; x < 9; x++) { const a = font.data[(y * font.width + c * 9 + x) * 4 + 3], p = ((y0 + 1 + y) * width + x0 + i * 9 + x) * 4; for (let k = 0; k < 3; k++) data[p + k] = 24 + (231 * a) / 255 }
		})
	})
	return encodePng({ width, height, data })
}

if (plain[0] === "search") {
	const found = search(plain.slice(1), !!options.mesh), show = found.slice(0, Number(options.max ?? 40))
	if (!found.length) stop("nothing found. Try one simpler word: slash, smoke, ring, spark, flame, beam, star")
	const dir = outFolder("search"), tiles = [], size = 150
	const pictures = await Promise.all(show.map((x) => x.picture()))
	show.forEach((x, i) => { console.log(`${String(i + 1).padStart(2)}  ${x.id}  ${x.name}  ${x.grid}  ${x.note}`); tiles.push({ width: size, height: size, data: pictures[i], label: `${i + 1} ${x.grid} ${x.name}` }) })
	Deno.writeFileSync(`${dir}${plain.slice(1).join("-")}.png`, sheet(tiles, 8))
	console.log(`\n${found.length} found, ${show.length} shown: ${dir}${plain.slice(1).join("-")}.png`)
	Deno.exit()
}

if (plain[0] === "texture") {
	const tiles = [], dir = outFolder("textures")
	for (const file of plain.slice(1).map((f) => f.replace(/\\/g, "/"))) {
		const recipe = readRecipe(file), t = bakeTexture(recipe, file.replace(/[^/]*$/, "")), png = file.replace(/\.tex\.json$/i, "") + ".png", step = t.width / 256, name = png.replace(/^.*\//, "")
		Deno.writeFileSync(png, encodePng(t, 9))
		console.log(png)
		for (const wrong of faults(recipe, t)) console.log(`    look: ${wrong}`)
		if (t.width < 256) continue
		// on black, tinted fire orange at glow strength, and as black smoke on grey
		for (const [label, back, tint, gain] of [[`${name} ${recipe.grid ?? 1}x${recipe.grid ?? 1}`, 0, null, 1], ["glowing", 14, [255, 150, 50], 2.2], ["dark", 150, [10, 8, 14], 1]]) {
			const data = new Uint8Array(256 * 256 * 4)
			for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
				const at = (Math.floor(y * step) * t.width + Math.floor(x * step)) * 4, o = (y * 256 + x) * 4, a = t.data[at + 3] / 255
				for (let c = 0; c < 3; c++) data[o + c] = Math.min(255, back * (1 - Math.min(1, a)) + (tint ? tint[c] : t.data[at + c]) * a * gain)
				data[o + 3] = 255
			}
			tiles.push({ width: 256, height: 256, data, label })
		}
	}
	if (!tiles.length) stop("name one or more .tex.json files (256 px or larger to get a preview)")
	Deno.writeFileSync(`${dir}preview.png`, sheet(tiles, 6))
	console.log(`preview: ${dir}preview.png`)
	Deno.exit()
}

// ---------------------------------------------------------------- open the effect
const started = performance.now()
if (options.list) {
	const { root, pathOf } = openEffect(plain[0], options.path)
	const word = options.list.toLowerCase()
	let shown = 0
	const walk = (n) => { const path = pathOf(n); if (path.toLowerCase().includes(word) && !/ParticleEmitter|Beam|Script/.test(n.class) && shown++ < 200) console.log(`${n.class.padEnd(12)} ${path}`); n.children.forEach(walk) }
	walk(root)
	Deno.exit()
}
const [width, height] = (options.size ?? "960x540").split("x").map((n) => Math.round(Number(n) / 2) * 2)
const stages = options.stage === "both" ? ["obsidian", "baseplate"] : [options.stage ?? "obsidian"]
for (const s of stages) if (!stageNames.includes(s)) stop(`no stage "${s}": use ${stageNames.join(", ")} or both`)
const opened = options.place && openEffect(plain[0], options.path)
if (opened) put(opened, JSON.parse(options.place))
const gpu = await openGpu(), show = await openShow(gpu, plain[0], { opened: opened || undefined,
	path: options.path, script: options.noscript ? false : options.script, press: options.press, length: options.length && Number(options.length), seed: Number(options.seed ?? 1),
	floor: options.floor, only: words(options.only), skip: words(options.skip), stages,
}).catch((e) => stop(e.message))
const { root, code, timeline, need, pictures, effect, length, floor, notes: warnings } = show
for (const line of timeline?.log ?? []) console.log(`script says: ${line}`)

const fov = Number(options.fov ?? 40)
const cam = camera({ target: options.target ? numbers(options.target) : show.middle, distance: show.distance(width / height, fov) / Number(options.zoom ?? 1), yaw: Number(options.yaw ?? 0), pitch: Number(options.pitch ?? 10), fov, eye: options.eye && numbers(options.eye) })
// a script that moves the camera itself is watched through its camera, unless you place your own
const own = ["yaw", "pitch", "zoom", "fov", "eye", "target"].some((k) => k in options), shot = (t) => show.shot(t, (!own && show.scriptCamera(t)) || cam)

// half of the picture sheet's moments fall before half of the layers are over
const ends = effect.layers.filter((l) => l.end > 0).map((l) => l.end).sort((a, b) => a - b), bend = show.lead ? 1 : Math.min(Math.max(Math.log2(length / (ends[ends.length >> 1] ?? length)), 1.2), 3)

const name = (options.path ?? plain[0].replace(/^.*[/\\]/, "").replace(/(\.fx|\.niagara)?\.\w+$/, "")).split(".").pop().replace(/[^\w-]+/g, "-"), dir = outFolder(name), made = []
for (const stageName of stages) {
	const stage = openStage(gpu, stageName), target = openTarget(gpu, width, height, stage)
	const moments = options.at ? numbers(options.at) : Array.from({ length: 12 }, (_, i) => round(length * ((i + 0.5) / 12) ** bend, 3))
	const tiles = []
	await frames(gpu, target, floor, moments.length, (i) => shot(moments[i]), (data, i) => { tiles[i] = { width, height, data, label: `${moments[i]}s ${stageName}` } })
	const save = (file, bytes) => { Deno.writeFileSync(file, bytes); made.push(file) }
	if (tiles.length === 1) save(`${dir}${stageName}-${moments[0]}s.png`, encodePng(tiles[0]))
	else save(`${dir}${stageName}-sheet.png`, sheet(tiles, tiles.length <= 4 ? 2 : 3))
	countSheet(tiles.length)

	if (options.parts && stageName === stages[0]) {
		const w = 320, h = 180, little = openTarget(gpu, w, h, stage), alone = [], names = []
		for (const layer of effect.layers) {
			// brightest moment: most see-through-weighted area
			let best = -1, at = 0
			for (let i = 0; i <= 24; i++) {
				const t = layer.delay + (Math.min(layer.end, length) - layer.delay) * i / 24
				let area = 0
				for (const d of drawAt({ layers: [layer] }, t, cam)) { if (d.kind !== "particle") area += 1; else for (let j = 0; j < d.data.length; j += 24) area += d.data[j + 7] ** 2 * d.data[j + 15] }
				if (area > best) { best = area; at = t }
			}
			alone.push({ draws: drawAt({ layers: [layer] }, at, cam), cam }); names.push(`${round(at)}s ${layer.node.name}`)
		}
		const small = []
		await frames(gpu, little, floor, alone.length, (i) => alone[i], (data, i) => { small[i] = { width: w, height: h, data, label: names[i] } })
		for (let i = 0; i < small.length; i += 48) save(`${dir}parts${small.length > 48 ? `-${i / 48 + 1}` : ""}.png`, sheet(small.slice(i, i + 48), 6))
	}

	if (options.video || options.slow) {
		const file = `${dir}${stageName}.mp4`
		await saveVideo(gpu, target, floor, file, length, shot, options.slow, options.path ? null : soundOf(plain[0])).catch((e) => stop(e.message))
		made.push(file)
	}
}

if (options.rbxmx) { const { text, left } = toRbxmx(root, code && { ...code, module: timeline.module }); Deno.writeTextFileSync(`${dir}${name}.rbxmx`, text); made.push(`${dir}${name}.rbxmx`); const mine = need.textures.filter((u) => /\.(png|tex\.json)$/i.test(u) && !/^rbx/.test(u)); if (mine.length) warnings.add(`upload these to Roblox first (ask the owner), then put their ids in the effect: ${mine.join(", ")}`); if (left.length) warnings.add(`not written to the .rbxmx: ${left.join(", ")}`) }
if (options.shelf) { const full = (p) => (exists(p) ? Deno.realPathSync(p).replaceAll("\\", "/") : p); putOnShelf(JSON.parse(JSON.stringify({ name: options.shelf, file: full(plain[0]), path: options.path, script: options.script && full(options.script), press: options.press, length: options.length && Number(options.length) }))) }
if (options.layers) for (const l of effect.layers) {
	const p = l.p
	console.log(l.kind === "particle" ? `${l.path}\n    delay ${round(l.delay)} runs ${round(l.duration)} count ${l.particles.length} life ${p.Lifetime.map((x) => round(x))} size ${p.Size.map((k) => `${round(k[0])}:${round(k[1], 1)}`).join(" ")} speed ${p.Speed.map((x) => round(x, 1))} bright ${round(p.Brightness, 1)} glow ${round(p.LightEmission)} z ${round(p.ZOffset, 1)} ${p.Orientation} grid ${l.grid.join("x")} ${p.Texture.replace(/\D/g, "")}` : `${l.path}\n    ${l.kind} delay ${round(l.delay)} for ${round(l.duration)}`)
}
const count = (kind) => effect.layers.filter((l) => l.kind === kind).length, copies = [...pictures].filter(([, x]) => x.source === "thumbnail").length, gone = [...pictures].filter(([, x]) => x.source === "missing").map(([url]) => url)
console.log(`${name}: ${count("particle") + count("unreal")} emitters, ${count("beam")} beams, ${count("trail")} trails, ${count("solid")} parts or meshes, ${round(length)} s, floor ${round(floor)}, ${round((performance.now() - started) / 1000)} s to make`)
if (copies) console.log(`${copies} of ${pictures.size} textures are 700 px copies (the originals need a login)`)
if (gone.length) console.log(`MISSING textures: ${gone.join(" ")}`)
if (timeline?.cut) console.log(`the script was still going after ${options.length ?? 8} s: --length for more`)
for (const [what, n] of Object.entries(effect.notShown)) console.log(`NOT SHOWN: ${n} x ${what}`)
for (const w of warnings) console.log(`NOTE: ${w}`)
console.log(made.join("\n"))
Deno.exit() // wgpu keeps the program open otherwise
