// Runs an effect's Luau script against roblox.luau and turns what it did into a timeline the engine can play.
const file = (name) => decodeURIComponent(new URL(name, import.meta.url).pathname.replace(/^\/(\w:)/, "$1"))
const quote = (s) => `"${String(s).replace(/[^\x20-\x7e]|["\\]/g, (c) => [...new TextEncoder().encode(c)].map((b) => `\\${String(b).padStart(3, "0")}`).join(""))}"`
const v3 = (v) => `V3.new(${v})`, color = (c) => `C3.new(${c})`
const Effects = new Set(["ParticleEmitter", "Beam", "Trail"])
const Enumed = { EmissionDirection: "NormalId", Orientation: "ParticleOrientation", Shape: "ParticleEmitterShape", ShapeStyle: "ParticleEmitterShapeStyle", ShapeInOut: "ParticleEmitterShapeInOut", FlipbookLayout: "ParticleFlipbookLayout", FlipbookMode: "ParticleFlipbookMode", TextureMode: "TextureMode", Material: "Material", MeshType: "MeshType", Face: "NormalId" }

function literal(node, key, v, ids) {
	const fx = Effects.has(node.class), list = Array.isArray(v)
	if (v === null || v === undefined) return null
	if (v.position && v.rotation) return `CF.new(${v.position},${v.rotation})`
	if (ids.has(v)) return `N[${ids.get(v)}]`
	if (typeof v === "object" && "ref" in v) { const n = [...ids.keys()].find((x) => x.ref === v.ref); return n ? `N[${ids.get(n)}]` : null }
	if (fx && key === "Color") return `CS.new({${v.map(([t, c]) => `CK.new(${t},${color(c)})`)}})`
	if (fx && ["Size", "Transparency", "Squash", "WidthScale"].includes(key)) return `NS.new({${v.map(([t, x, e]) => `NK.new(${t},${x},${e ?? 0})`)}})`
	if (list && v.length === 2 && ["Lifetime", "Speed", "Rotation", "RotSpeed", "FlipbookFramerate"].includes(key)) return `NR.new(${v})`
	if (list && v.length === 2 && v.every((x) => typeof x === "number")) return `V2.new(${v})`
	if (/Color3?$/.test(key) && key !== "VertexColor" && list && v.length === 3) return color(v)
	if (list && v.length === 3 && v.every((x) => typeof x === "number")) return v3(v)
	if (Enumed[key] && (typeof v === "string" || (fx && typeof v === "number"))) return typeof v === "string" ? `E.${Enumed[key]}.${v}` : null
	if (typeof v === "number" || typeof v === "boolean") return Enumed[key] ? null : String(v)
	return typeof v === "string" ? quote(v) : null
}

// the owner's own game modules, in modules/: require(anything.RockModule) runs the real one
const ownModules = () => [...Deno.readDirSync(file("modules"))].filter((f) => f.name.endsWith(".luau")).map((f) => `[${quote(f.name.slice(0, -5))}]=${quote(Deno.readTextFileSync(file(`modules/${f.name}`)))}`).join(",")

// nodes must already be tidy (see tidy in engine.js). Gives { tracks, emits, extra, end, log, module }
export async function runScript(root, tidy, { source, name, node, length, seed, press = [], floor = 0 }) {
	const list = [], ids = new Map()
	const walk = (n, parent) => { list.push([n, parent]); ids.set(n, list.length); n.children.forEach((c) => walk(c, n)) }
	walk(root, null)
	const tree = list.map(([n, parent]) => {
		const props = Object.entries(tidy(n)).map(([k, v]) => [k, literal(n, k, v, ids)]).filter(([, v]) => v !== null).map(([k, v]) => `[${quote(k)}]=${v}`)
		const attributes = Object.entries(n.attributes).map(([k, v]) => [k, Array.isArray(v) ? (v.length === 2 ? `NR.new(${v})` : v.length === 3 ? v3(v) : null) : typeof v === "string" ? quote(v) : ["number", "boolean"].includes(typeof v) ? String(v) : null]).filter(([, v]) => v !== null).map(([k, v]) => `[${quote(k)}]=${v}`)
		return `{id=${ids.get(n)},class=${quote(n.class)},name=${quote(n.name)},parent=${parent ? ids.get(parent) : "nil"},props=function(V3,V2,C3,CF,NS,NK,CS,CK,NR,E,N) return {${props}} end,attributes=function(NR,V3,C3) return {${attributes}} end}`
	})
	const shim = Deno.readTextFileSync(file("roblox.luau")).replace(/^local Tree, .*$/m, () => `local Tree = {${tree.join(",\n")}}\nlocal Modules = {${ownModules()}}\nlocal modulesAt = ${quote(file("modules/").replaceAll("\\", "/"))}\nlocal Source, scriptName, maxTime, seed, isGame, mainId, presses, floorY = ${quote(source)}, ${quote(name)}, ${length}, ${seed}, ${!!root.game}, ${ids.get(node) ?? "nil"}, {${press.map((p) => `{key=${quote(p.key)},at=${p.at}}`)}}, ${floor}`)
	const temp = Deno.makeTempFileSync({ suffix: ".luau" })
	let text
	try {
		Deno.writeTextFileSync(temp, shim)
		const run = new Deno.Command(file("bin/luau.exe"), { args: [temp], stdout: "piped", stderr: "piped" }).spawn()
		const stopper = setTimeout(() => run.kill(), 10000) // a loop without task.wait() never ends
		const { stdout, stderr, success } = await run.output()
		clearTimeout(stopper)
		text = new TextDecoder().decode(stdout)
		if (!success) throw new Error(`the script stopped: ${new TextDecoder().decode(stderr).trim() || text.split("\n").filter((l) => !l.startsWith("@@")).join(" ").trim() || "it ran 10 s without a task.wait()"}`)
	} finally { Deno.removeSync(temp) }

	const nodes = new Map([...ids].map(([n, id]) => [id, n])), result = { tracks: new Map(), emits: [], clears: new Map(), extra: [], end: 0, log: [], module: false, cut: false }, broken = []
	const value = (json) => { const v = JSON.parse(json); return v && typeof v === "object" && "node" in v ? nodes.get(v.node) ?? { world: v.node === 0 } : v }
	for (const line of text.split(/\r?\n/)) {
		if (!line.startsWith("@@")) continue
		const [kind, id, ...rest] = line.slice(2).split("\t"), node = nodes.get(Number(id))
		if (kind === "N") { const n = { name: JSON.parse(rest[1]), class: rest[0], props: { ...nodes.get(Number(rest[2]))?.props }, attributes: {}, children: [], parent: null, ref: { id }, madeByScript: true }; nodes.set(Number(id), n); result.extra.push(n) }
		else if (kind === "P" && node) {
			const [t, key, json] = rest, v = value(json), all = result.tracks.get(node) ?? result.tracks.set(node, {}).get(node), track = (all[key] ??= [])
			if (track.at(-1)?.[0] === Number(t)) track.at(-1)[1] = v
			else track.push([Number(t), v])
			if (key === "Parent" && node.madeByScript && v?.children) { if (node.parent) node.parent.children = node.parent.children.filter((c) => c !== node); node.parent = v; v.children.push(node) }
		} else if (kind === "B") result.emits.push({ node, t: Number(rest[0]), count: Number(rest[1]) })
		else if (kind === "F") result.emits.push({ node, t: Number(rest[0]), forge: true })
		else if (kind === "C") (result.clears.get(node) ?? result.clears.set(node, []).get(node)).push(Number(rest[0]))
		else if (kind === "T") result.end = Number(id)
		else if (kind === "M") result.module = true
		else if (kind === "L") result.log.push(id)
		else if (kind === "X") result.cut = true
		else if (kind === "E") broken.push(id)
	}
	// in Roblox one broken thread does not stop the rest, so show what did play
	if (broken.length && !result.emits.length && !result.tracks.size) throw new Error(`script error: ${broken[0]}`)
	for (const e of new Set(broken)) result.log.push(`ERROR ${e}`)
	return result
}
