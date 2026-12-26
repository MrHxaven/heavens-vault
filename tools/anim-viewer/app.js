// The animation viewer as a window for the owner. This part finds the films and keeps the fixed poses; app.html draws and edits. Runs on this computer only.
const here = decodeURIComponent(new URL(".", import.meta.url).pathname.replace(/^\/(\w:)/, "$1"))
const project = here.replace(/tools\/anim-viewer\/$/, ""), fixDir = `${here}fixes/`, noteDir = `${here}notes/`, drawDir = `${here}drawings/`, labelDir = `${here}labels/`, momentDir = `${here}moments/`
const Folders = ["tools/anim-viewer/live", "tools/anim-viewer/examples", "My Work"] // where raw animations lie; live = what Claude is working on right now
const Parts = ["Torso", "Head", "Right Arm", "Left Arm", "Right Leg", "Left Leg"]
const key = crypto.randomUUID() // other web pages must not reach the files behind this window

const known = new Map() // file -> { time, film }: is it a raw animation? asked once per saved version
function isFilm(file, time) {
	const old = known.get(file)
	if (old?.time === time) return old.film
	let film = false
	try { const d = JSON.parse(Deno.readTextFileSync(project + file)); film = !!(Array.isArray(d.frames) && d.boxes && d.frames[0]?.["0:Torso"]) && (d.album ? d.marks.length : -1) } catch { return false } // half written: the next change asks again
	known.set(file, { time, film })
	return film
}
function films() {
	const out = []
	const look = (dir) => {
		for (const e of Deno.readDirSync(project + dir)) {
			const path = `${dir}/${e.name}`
			if (e.isDirectory) look(path)
			else if (e.name.endsWith(".json")) { const s = Deno.statSync(project + path), time = s.mtime.getTime(); const poses = s.size > 5000 && isFilm(path, time); if (poses) out.push({ file: path, name: e.name.slice(0, -5), time, ...(poses > 0 && { poses }) }) }
		}
	}
	Folders.forEach((dir) => { try { look(dir) } catch (e) { if (!(e instanceof Deno.errors.NotFound)) throw e } })
	return out.sort((a, b) => b.time - a.time)
}
function mustBeFilm(file) { // only a film inside our folders, without walking through all of them
	let s; try { s = typeof file === "string" && Folders.some((dir) => file.startsWith(`${dir}/`)) && !/(^|[\\/])\.\.?([\\/]|$)/.test(file) && file.endsWith(".json") && Deno.statSync(project + file) } catch { /* gone */ }
	if (!s || s.size <= 5000 || isFilm(file, s.mtime.getTime()) === false) throw new Error("That animation is not there any more."); return file
}
const plain = (file) => file.replace(/\.json$/, "").replace(/[^\w-]+/g, "_"), fixFile = (file) => `${fixDir}${plain(file)}.json`, noteFile = (file) => `${noteDir}${plain(file)}.md`, drawFile = (file) => `${drawDir}${plain(file)}.json`, labelFile = (file) => `${labelDir}${plain(file)}.json`, momentFile = (file) => `${momentDir}${plain(file)}.json`
const noteOf = (file) => { try { return Deno.readTextFileSync(noteFile(file)) } catch (e) { if (e instanceof Deno.errors.NotFound) return ""; throw e } }
const fixesOf = (file, what = "frames") => { try { return JSON.parse(Deno.readTextFileSync(fixFile(file)))[what] ?? {} } catch (e) { if (e instanceof Deno.errors.NotFound) return {}; throw e } }
const drawnOn = (file) => { try { return JSON.parse(Deno.readTextFileSync(drawFile(file))).lines ?? [] } catch (e) { if (e instanceof Deno.errors.NotFound) return []; throw e } }
const labelsOf = (file) => { try { return JSON.parse(Deno.readTextFileSync(labelFile(file))).labels ?? [] } catch (e) { if (e instanceof Deno.errors.NotFound) return []; throw e } }
const momentsOf = (file) => { try { return JSON.parse(Deno.readTextFileSync(momentFile(file))).moments ?? null } catch (e) { if (e instanceof Deno.errors.NotFound) return null; throw e } }
const isMoment = (m) => m && typeof m === "object" && Number.isInteger(m.at) && m.at >= 0 && typeof m.name === "string" && m.name.length <= 80 && ["", "fast", "good", "slow"].includes(m.say)
const isLabel = (l) => l && typeof l === "object" && /^\d$/.test(l.who) && [0, 1, 2, 3].includes(l.row) && Number.isInteger(l.from) && Number.isInteger(l.to) && l.from >= 0 && l.to >= l.from && typeof l.word === "string" && l.word.length > 0 && l.word.length <= 60
const isLine = (l) => l && typeof l === "object" && /^\d:/.test(l.part) && Parts.includes(l.part.slice(2)) && Number.isInteger(l.frame) && Array.isArray(l.points) && l.points.length > 1 && l.points.length <= 20000 && l.points.every((p) => Array.isArray(p) && p.length === 4 && p.every(Number.isFinite))
const isPose = (p) => p && typeof p === "object" && Object.entries(p).every(([n, m]) => /^\d:/.test(n) && Parts.includes(n.slice(2)) && Array.isArray(m) && m.length === 4 && m.every((r) => Array.isArray(r) && r.length === 4 && r.every(Number.isFinite)))

const Calls = {
	list: () => films(),
	scores: () => { try { return JSON.parse(Deno.readTextFileSync(`${here}scores.json`)) } catch (e) { if (e instanceof Deno.errors.NotFound) return {}; throw e } }, // made by tools/anim/pose-board/scores.py
	fights: () => { try { return JSON.parse(Deno.readTextFileSync(`${here}fight-mode.json`)) } catch (e) { if (e instanceof Deno.errors.NotFound) return {}; throw e } }, // made by tools/anim/pose-board/fight_mode.py
	open: ({ file }) => ({ film: JSON.parse(Deno.readTextFileSync(project + mustBeFilm(file))), fixes: fixesOf(file), was: fixesOf(file, "was"), note: noteOf(file), lines: drawnOn(file), labels: labelsOf(file), moments: momentsOf(file) }),
	note({ file, text }) {
		mustBeFilm(file); if (typeof text !== "string" || text.length > 100000) throw new Error("This note is too long.")
		Deno.mkdirSync(noteDir, { recursive: true }); Deno.writeTextFileSync(`${noteFile(file)}.new`, text); Deno.renameSync(`${noteFile(file)}.new`, noteFile(file)); return {}
	},
	// labels: what the owner says is happening in a fight: { who, row (0 state, 1 move, 2 right arm, 3 left arm), from, to, word }. Read by tools/anim/pose-board/fight_labels.py
	labels({ file, labels }) {
		mustBeFilm(file); if (!Array.isArray(labels) || labels.length > 2000 || !labels.every(isLabel)) throw new Error("what you set is not whole")
		Deno.mkdirSync(labelDir, { recursive: true }); const to = labelFile(file); Deno.writeTextFileSync(`${to}.new`, JSON.stringify({ film: file, saved: new Date().toISOString(), labels })); Deno.renameSync(`${to}.new`, to); return {}
	},
	// moments: where the owner says a story moment starts, and how its pace feels: { at (frame), name, say: "", "fast", "good" or "slow" }. Read by tools/anim/pose-board/pacing.py
	moments({ file, moments }) {
		mustBeFilm(file); if (!Array.isArray(moments) || moments.length > 500 || !moments.every(isMoment)) throw new Error("these moments are not whole")
		Deno.mkdirSync(momentDir, { recursive: true }); const to = momentFile(file); Deno.writeTextFileSync(`${to}.new`, JSON.stringify({ film: file, saved: new Date().toISOString(), moments })); Deno.renameSync(`${to}.new`, to); return {}
	},
	// lines: what the owner drew over a film, with the time of every point: { part, frame, points: [[milliseconds, x, y, z], ...] }
	draw({ file, lines }) {
		mustBeFilm(file); if (!Array.isArray(lines) || lines.length > 200 || !lines.every(isLine)) throw new Error(lines?.some?.((l) => l?.points?.length > 20000) ? "this line is too long, draw it shorter" : "this drawing is not whole")
		Deno.mkdirSync(drawDir, { recursive: true }); const to = drawFile(file); Deno.writeTextFileSync(`${to}.new`, JSON.stringify({ film: file, saved: new Date().toISOString(), lines })); Deno.renameSync(`${to}.new`, to); return {}
	},
	// frames: { "50": { "0:Left Leg": 4x4, ... } }, only the parts that were changed. The film itself is never written
	save({ file, frames, was = {} }) {
		mustBeFilm(file)
		if (!frames || ![...Object.entries(frames), ...Object.entries(was)].every(([f, p]) => /^\d+$/.test(f) && isPose(p))) throw new Error("These poses are not whole.")
		Deno.mkdirSync(fixDir, { recursive: true })
		const to = fixFile(file); Deno.writeTextFileSync(`${to}.new`, JSON.stringify({ film: file, saved: new Date().toISOString(), frames, was })); Deno.renameSync(`${to}.new`, to)
		return {}
	},
}

// live: every window hears about a film the moment it is written
const sockets = new Set(), waiting = new Map()
Deno.mkdirSync(`${here}live`, { recursive: true })
async function listen() {
	for await (const { kind, paths } of Deno.watchFs([...Folders.map((dir) => project + dir).filter((dir) => { try { return Deno.statSync(dir).isDirectory } catch { return false } }), `${here}app.html`])) {
		if (kind === "access") continue
		for (const path of paths.filter((x) => /\.json$|app\.html$/.test(x))) { clearTimeout(waiting.get(path)); waiting.set(path, setTimeout(() => { waiting.delete(path); tell(path) }, 10)) } // 10 ms after the last piece was written; half a film is no film yet, its last piece asks again
	}
}
function tell(path) {
	if (path.endsWith("app.html")) return sockets.forEach((x) => x.readyState === 1 && x.send("reload"))
	const file = path.replaceAll("\\", "/").replace(project, "")
	try { const time = Deno.statSync(path).mtime.getTime(); if (!isFilm(file, time)) return; const news = JSON.stringify({ file, time }); sockets.forEach((x) => x.readyState === 1 && x.send(news)) } catch (e) { if (!(e instanceof Deno.errors.NotFound)) return console.error(e); if (known.delete(file)) sockets.forEach((x) => x.readyState === 1 && x.send("gone")) }
}
listen()

let windows = 0, closing
const server = Deno.serve({ hostname: "127.0.0.1", port: Number(Deno.env.get("ANIM_VIEWER_PORT") ?? 0), onListen: () => {} }, async (request) => {
	const [, given, what] = new URL(request.url).pathname.split("/")
	if (given !== key) return new Response("not found", { status: 404 })
	if (!what) return new Response(Deno.readTextFileSync(`${here}app.html`), { headers: { "content-type": "text/html; charset=utf-8" } })
	if (what === "watch") { // open as long as the window is; a reload comes straight back
		const { socket, response } = Deno.upgradeWebSocket(request)
		socket.onopen = () => { windows++; sockets.add(socket); clearTimeout(closing) }
		socket.onclose = () => { sockets.delete(socket); if (!--windows) closing = setTimeout(() => Deno.exit(), 4000) }
		return response
	}
	try { return Object.hasOwn(Calls, what) ? Response.json(Calls[what](await request.json())) : new Response("not found", { status: 404 }) } catch (e) { console.error(e); return Response.json({ error: e.message }, { status: 400 }) }
})
const address = `http://127.0.0.1:${server.addr.port}/${key}/`
if (Deno.args.includes("--no-window")) console.log(address)
else new Deno.Command("cmd", { args: ["/c", "start", "", "msedge", `--app=${address}`, "--window-size=1440,860"] }).spawn()
closing = setTimeout(() => Deno.exit(), 60000) // nobody came
