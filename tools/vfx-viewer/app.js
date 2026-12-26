// The viewer as a window for the owner. This part reads files and runs scripts; app.html draws, straight on the graphics card. Runs on this computer only.
import { loadTextures } from "./assets.js"
import { listen } from "./blender.js"
import { openEffect, put } from "./effect.js"
import { addTexture, camera, openGpu, openStage, openTarget, render, stageNames, stageTextures } from "./gpu.js"
import { pack } from "./pack.js"
import { encodePng } from "./png.js"
import { find, pathOf, readRbx } from "./rbx.js"
import { playShow } from "./play.js"
import { loadShow, saveVideo, scriptBeside, soundOf } from "./show.js"
import { rate, ratings, Tags } from "./ratings.js"
import { putOnShelf, shelf, takeOffShelf } from "./shelf.js"

const here = decodeURIComponent(new URL(".", import.meta.url).pathname.replace(/^\/(\w:)/, "$1"))
Deno.chdir(here)
const key = crypto.randomUUID() // other web pages must not reach the files behind this window
const Drawn = new Set(["ParticleEmitter", "Beam", "Trail"])
const stagePictures = await loadTextures(stageNames.flatMap(stageTextures))
let gpu // only for saving: the window has its own

let show = null, now = null, stamp = 0
const kept = new Map() // big files, read once
function docOf(file) {
	const time = Deno.statSync(file).mtime.getTime(), old = kept.get(file)
	if (old?.time === time) return old.doc
	const doc = readRbx(Deno.readFileSync(file))
	kept.clear(); kept.set(file, { time, doc })
	return doc
}
const count = (n) => (Drawn.has(n.class) ? 1 : 0) + n.children.reduce((sum, c) => sum + count(c), 0)
const scriptsIn = (n) => [...(["Script", "LocalScript"].includes(n.class) ? [n.name] : []), ...n.children.flatMap(scriptsIn)]
const newest = (files) => Math.max(...files.filter(Boolean).map((f) => { try { return Deno.statSync(f).mtime.getTime() } catch { return 0 } }))

const Sorts = ["added", "updated", "az", "za"], sortFile = "cache/sort.txt"
const sortedBy = () => { try { const by = Deno.readTextFileSync(sortFile); return Sorts.includes(by) ? by : "added" } catch { return "added" } }
const born = (file) => { try { const s = Deno.statSync(file); return (s.birthtime ?? s.mtime).getTime() } catch { return 0 } }
const ownPictures = () => [...(show?.pictures.keys() ?? [])].filter((url) => !/^(rbx|http|stage)/.test(url))
const filesOf = (entry) => [entry.file, entry.script || scriptBeside(entry.file), soundOf(entry.file), ...(entry === now ? ownPictures() : [])]

const Calls = {
	// added: when it came on the list (older entries: when its file came on this computer). updated: when its file or script last changed
	shelf: () => shelf().map((x) => ({ ...x, added: x.added ?? born(x.file), updated: newest(filesOf(x)) })),
	ratings: () => ({ all: ratings(), tags: Tags, sort: sortedBy() }),
	sort: ({ by }) => { if (!Sorts.includes(by)) throw new Error("no such order"); Deno.writeTextFileSync(sortFile, by); return {} }, // kept here: the window's own memory goes with its address
	rate: ({ entry, rating }) => (rate(entry, rating), {}),
	forget: ({ entry }) => (takeOffShelf(entry), {}),
	// what is inside a file, one level at a time, or everything whose name holds the word
	inside({ file, path, word }) {
		const doc = docOf(file), start = path ? find(doc, path) : null
		if (path && !start) throw new Error(`nothing at ${path}`)
		let list = start ? start.children : doc.roots
		if (word) { const out = [], look = (n) => { if (out.length < 200 && !Drawn.has(n.class) && n.name.toLowerCase().includes(word.toLowerCase())) out.push(n); n.children.forEach(look) }; list.forEach(look); list = out }
		return list.map((n) => ({ name: n.name, class: n.class, path: pathOf(n), count: count(n), more: n.children.some((c) => !Drawn.has(c.class) && count(c)) })).filter((x) => x.count)
	},
	async open({ entry, keep = true }) {
		const { file, path, script, press, length, floor } = entry
		if (!/\.(rbxl|rbxm|json)$/i.test(file)) throw new Error("Pick a .rbxl, .rbxm or .fx.json file. In Studio: right-click the effect, Save to File, .rbxm.")
		const opened = openEffect(file, path, undefined, /\.json$/i.test(file) ? undefined : docOf(file))
		put(opened, entry.place)
		if (opened.root.game && !script) return { choose: true, scripts: [...new Set(scriptsIn(opened.root))] }
		const next = await loadShow(null, file, { path, script, press, length, floor, opened })
		if (keep) putOnShelf(entry)
		show = next; now = entry; stamp = newest(filesOf(entry))
		const { root, timeline, pictures, meshes, cast } = show, missing = [...pictures].filter(([, p]) => p.source === "missing").length, lost = [...meshes.values()].filter((m) => m.missing).length
		// what lies around the effect in its file stays here, or a whole place would travel along
		const around = new Map(); for (let up = root.parent, below = root; up; below = up, up = up.parent) around.set(up, { ...up, children: [below] })
		return {
			show: pack({ root, timeline, meshes, cast, length, floor }, (o) => around.get(o) ?? o), textures: [...pictures.keys()], scripts: [...new Set(scriptsIn(root))], saved: stamp, sound: !!soundOf(file),
			notes: [...(timeline?.log ?? []).filter((x) => /ERROR|waits/.test(x)), ...(timeline?.cut && (length || next.length > (length ?? 8) - 0.5) ? [`The script was still going after ${length ?? 8} s. Raise Length to see more.`] : []), ...(missing ? [`${missing} textures could not be downloaded`] : []), ...(lost ? [`${lost} meshes could not be loaded`] : []), ...show.notes],
		}
	},
	async save({ what, view, off }) {
		gpu ??= await openGpu()
		if (!show.shot) show = { ...show, ...playShow(show) }
		for (const [url, picture] of [...stagePictures, ...show.pictures]) addTexture(gpu, url, picture)
		const w = 1920, h = 1080, target = openTarget(gpu, w, h, openStage(gpu, view.stage)), dir = `${here}out/saved/`, layers = layersBut(off)
		Deno.mkdirSync(dir, { recursive: true })
		const base = `${dir}${(now.name ?? "effect").replace(/[^\w-]+/g, "-")}-${new Date().toISOString().slice(0, 19).replace(/\D/g, "")}`
		const shot = (t) => show.shot(t, look(view, t), layers, view.people)
		if (what === "video") { await saveVideo(gpu, target, show.floor, `${base}.mp4`, show.length, shot, view.slow, view.quiet ? null : soundOf(now.file)); return { file: `${base}.mp4` } }
		const { draws, cam, grade } = shot(view.t)
		Deno.writeFileSync(`${base}.png`, encodePng({ width: w, height: h, data: await render(gpu, target, draws, cam, show.floor, grade) }))
		return { file: `${base}.png` }
	},
	reveal: ({ file }) => { if (!file.startsWith(`${here}out/saved/`)) throw new Error("not a saved file"); new Deno.Command("explorer", { args: [`/select,${file.replaceAll("/", "\\")}`] }).spawn(); return {} },
}
const layersBut = (off) => { const hidden = new Set(off); return show.effect.layers.filter((_, id) => !hidden.has(id)) }
const look = (v, t) => (v.own && show.scriptCamera(t)) || camera({ target: v.target, distance: v.distance, yaw: v.yaw, pitch: v.pitch, fov: v.fov ?? 40 })

// one socket per window: it says when the open effect was saved again, when another one was made or saved (Live), and when the window is gone
let windows = 0, closing
// this program was changed: start the new one and send the window there. If the new one cannot start, stay
const codeTime = () => newest([...Deno.readDirSync(".")].filter((f) => /\.(js|luau|html|wasm)$/.test(f.name)).map((f) => f.name))
let started = codeTime(), moving = false
async function move(socket, time) {
	moving = true; started = time
	try {
		const next = new Deno.Command(Deno.execPath(), { args: ["run", "-A", "app.js", "--no-window"], stdout: "piped", stderr: "null", detached: true }).spawn(); next.unref()
		const reader = next.stdout.getReader(), said = new TextDecoder().decode((await reader.read()).value).trim(); reader.releaseLock()
		if (/^http/.test(said)) socket.send(`move ${said}`)
	} catch (e) { console.error(e) } finally { moving = false }
}
function watch(socket) {
	windows++; clearTimeout(closing)
	let seen = Date.now(), listed = newest(["shelf.json"])
	const settled = (time, since) => time > since && Date.now() - time > 300 // not while it is still being written
	const timer = setInterval(() => {
		if (socket.readyState !== 1) return
		const code = codeTime(); if (!moving && code > started && Date.now() - code > 3000) return void move(socket, code)
		const list = newest(["shelf.json"]); if (settled(list, listed)) { listed = list; socket.send("shelf") }
		const time = now ? newest(filesOf(now)) : 0; if (settled(time, stamp)) { stamp = seen = Math.max(time, seen); return socket.send("changed") }
		const [other, at] = shelf().filter((x) => /\.json$/i.test(x.file) && x.file !== now?.file).map((x) => [x, newest(filesOf(x))]).sort((a, b) => b[1] - a[1])[0] ?? []
		if (settled(at, seen)) { seen = at; socket.send(JSON.stringify(other)) }
	}, 700)
	let hangUp // the Blender button: "blender on", "blender off"
	socket.onmessage = ({ data }) => { hangUp?.(); hangUp = data === "blender on" ? listen((news) => socket.readyState === 1 && socket.send(`blender ${JSON.stringify(news)}`)) : null }
	socket.onclose = () => { hangUp?.(); clearInterval(timer); if (!--windows) closing = setTimeout(() => Deno.exit(), 4000) } // a reload comes straight back
}
const Shared = new Set(["blender.js", "engine.js", "gpu.js", "niagara.js", "pack.js", "play.js", "solids.js"]) // the code the window draws with

const server = Deno.serve({ hostname: "127.0.0.1", port: 0, onListen: () => {} }, async (request) => {
	const { pathname } = new URL(request.url), [, given, what] = pathname.split("/")
	if (given !== key) return new Response("not found", { status: 404 })
	if (!what) return new Response(Deno.readTextFileSync("app.html"), { headers: { "content-type": "text/html; charset=utf-8" } })
	if (Shared.has(what)) return new Response(Deno.readTextFileSync(what), { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store" } })
	if (what === "niagara.wasm") return new Response(Deno.readFileSync(what), { headers: { "content-type": "application/wasm", "cache-control": "no-store" } })
	if (what === "watch") { const { socket, response } = Deno.upgradeWebSocket(request); socket.onopen = () => watch(socket); return response }
	try {
		if (what === "texture") { const { url } = await request.json(), p = show?.pictures.get(url) ?? stagePictures.get(url); if (!p) throw new Error("no such picture"); return new Response(p.data, { headers: { "x-size": `${p.width} ${p.height}` } }) }
		if (what === "sound") { const file = now && soundOf(now.file); if (!file) throw new Error("no sound"); return new Response(await Deno.readFile(file), { headers: { "cache-control": "no-store" } }) }
		if (what === "drop") { // a file dropped on the window: the page may read it but never learns where it lies
			const name = decodeURIComponent(request.headers.get("x-name")).replace(/[^\w .()-]+/g, "_"), dir = `${here}out/dropped/`
			Deno.mkdirSync(dir, { recursive: true })
			await Deno.writeFile(dir + name, request.body)
			return Response.json({ file: dir + name })
		}
		return Object.hasOwn(Calls, what) ? Response.json(await Calls[what](await request.json())) : new Response("not found", { status: 404 })
	} catch (e) { console.error(e); return Response.json({ error: e instanceof Deno.errors.NotFound ? "That file is not there any more. Was it moved or renamed?" : e.message }, { status: 400 }) }
})
const address = `http://127.0.0.1:${server.addr.port}/${key}/`
if (Deno.args.includes("--no-window")) console.log(address)
else new Deno.Command("cmd", { args: ["/c", "start", "", "msedge", `--app=${address}`, "--window-size=1440,860"] }).spawn()
closing = setTimeout(() => Deno.exit(), 60000) // nobody came
