// Textures and meshes by Roblox id. Each is fetched once, without any login, and kept in cache/, up to cacheLimit:
// when it is full, what was not used for the longest time goes first.
import { decodePng } from "./png.js"
import { localTexture } from "./texture.js"

const here = new URL("./cache/", import.meta.url)
const path = (name) => decodeURIComponent(new URL(name, here).pathname.replace(/^\/(\w:)/, "$1"))
const exists = async (p) => !!(await Deno.stat(p).catch(() => null))
export const idOf = (url) => /(\d{4,})/.exec(url ?? "")?.[1]

let index
async function readIndex() { return (index ??= JSON.parse(await Deno.readTextFile(path("index.json")).catch(() => "{}"))) }
// several viewers may run at once: whole file first, then swapped in, so nobody reads half a file
async function saveIndex() {
	const half = path(`index-${Deno.pid}.json`)
	await Deno.writeTextFile(half, JSON.stringify(index))
	await Deno.rename(half, path("index.json")).catch(() => Deno.remove(half).catch(() => {})) // someone else is reading it: only a cache
}

// what Roblox would not give is not asked for again for a day: asking takes most of a second
const refused = (id) => Date.now() - (Number(index[id]?.split?.(" ")[1]) || 0) < 864e5
const refuse = (id) => (index[id] = `missing ${Date.now()}`)

const cacheLimit = 2 ** 30 // bytes: 1 GB (owner, 2026-12-21)
const used = (file) => Deno.utime(file, new Date(), new Date()).catch(() => {})
export async function trim(folders = ["textures", "meshes"].map(path), limit = cacheLimit) {
	const files = []
	for (const folder of folders) for await (const { name } of Deno.readDir(folder)) { const s = await Deno.stat(`${folder}/${name}`).catch(() => null); if (s) files.push({ file: `${folder}/${name}`, size: s.size, at: Number(s.mtime) }) }
	let total = files.reduce((n, f) => n + f.size, 0)
	if (total > limit) for (const { file, size } of files.sort((a, b) => a.at - b.at)) { if (total <= limit * 0.9) break; await Deno.remove(file).then(() => (total -= size)).catch(() => {}) }
	return total
}

let content
async function studioContent() {
	if (content) return content
	const versions = `${Deno.env.get("LOCALAPPDATA")}/Roblox/Versions`
	for await (const v of Deno.readDir(versions)) if (await exists(`${versions}/${v.name}/RobloxStudioBeta.exe`)) content = `${versions}/${v.name}`
	if (!content) throw new Error("Roblox Studio is not installed, so rbxasset:// textures are missing")
	return content
}

// from: a file to read instead of bytes (ffmpeg cannot tell a .dds from its bytes alone)
async function toPng(bytes, file, from) {
	const run = new Deno.Command("ffmpeg", { args: ["-v", "error", "-y", "-i", from ?? "pipe:0", "-frames:v", "1", "-pix_fmt", "rgba", "-f", "image2", "-c:v", "png", "-pred", "none", file], stdin: "piped", stderr: "piped" }).spawn()
	const writer = run.stdin.getWriter()
	await writer.write(bytes).catch(() => {}); await writer.close().catch(() => {})
	const { success, stderr } = await run.output()
	if (!success) throw new Error(new TextDecoder().decode(stderr).trim().split("\n")[0])
}

async function deliver(id, hops = 0) {
	const reply = await fetch(`https://assetdelivery.roblox.com/v1/asset?id=${id}`)
	const bytes = new Uint8Array(await reply.arrayBuffer())
	if (reply.status === 429 || reply.status >= 500) throw new Error("Roblox is busy, try again")
	if (!reply.ok) return null
	const head = new TextDecoder().decode(bytes.subarray(0, 3000))
	if (/^<roblox/.test(head)) { // a decal wraps the real image id
		const inner = idOf(/<url>([^<]+)<\/url>/.exec(head)?.[1])
		return inner && hops < 3 ? deliver(inner, hops + 1) : null
	}
	return bytes
}

async function thumbnails(ids) {
	const got = new Map()
	for (let i = 0; i < ids.length; i += 50) for (let tries = 0; tries < 6; tries++) {
		const want = ids.slice(i, i + 50).filter((id) => !got.has(id))
		if (!want.length) break
		const reply = await fetch(`https://thumbnails.roblox.com/v1/assets?assetIds=${want}&size=700x700&format=Png&isCircular=false`)
		if (reply.ok) for (const t of (await reply.json()).data) if (t.state === "Completed") got.set(String(t.targetId), t.imageUrl)
		else if (t.state === "Blocked") got.set(String(t.targetId), null)
		if (got.size < Math.min(ids.length, i + 50)) await new Promise((r) => setTimeout(r, 700))
	}
	return got
}

// Roblox answers some ids with its own "?" card (white, grey card): that is no texture
export const noPreview = ({ width, height, data }) => { const is = (x, y, v) => [0, 1, 2, 3].every((c) => data[(y * width + x) * 4 + c] === (c === 3 ? 255 : v)); return width === 700 && height === 700 && is(330, 408, 204) && is(5, 5, 255) && is(330, 300, 255) }

// urls -> Map(url -> { width, height, data, source })   source: full, thumbnail (700 px copy), studio, missing
export async function loadTextures(urls) {
	for (const folder of ["textures", "meshes"]) await Deno.mkdir(path(folder), { recursive: true })
	await readIndex()
	const out = new Map(), list = [...new Set(urls)].filter(Boolean), late = []
	let news = false
	const read = async (url, file, source) => { if (source !== "stage") await used(file); const picture = decodePng(await Deno.readFile(file)); if (!noPreview(picture)) out.set(url, { ...picture, source }) } // left out: missing
	await Promise.all(list.map(async (url) => {
		if (/\.(png|tex\.json)$/i.test(url) && !/^rbx/.test(url)) return void out.set(url, { ...localTexture(url), source: "mine" }) // a mistake in your own texture should stop the run
		if (url.startsWith("stage:")) return read(url, path(`../stages/${url.slice(6)}.png`), "stage")
		try {
			if (url.startsWith("rbxasset://")) {
				const name = url.slice(11), file = path(`textures/studio-${name.replace(/\W+/g, "-")}.png`)
				if (!await exists(file)) {
					if (refused(name)) return
					news = true
					const root = await studioContent()
					await toPng(new Uint8Array(), file, await exists(`${root}/content/${name}`) ? `${root}/content/${name}` : `${root}/PlatformContent/pc/${name}`)
					}
				return await read(url, file, "studio")
			}
			const id = idOf(url), file = path(`textures/${id}.png`)
			if (await exists(file)) return await read(url, file, index[id] ?? "full")
			if (!id || refused(id)) return
			news = true
			const bytes = await deliver(id)
			if (!bytes) return late.push(url)
			await toPng(bytes, file)
			index[id] = "full"
			await read(url, file, "full")
		} catch (e) { console.error(`texture ${url}: ${e.message}`); idOf(url) ? late.push(url) : refuse(url.slice(11)) }
	}))
	if (late.length) {
		const pictures = await thumbnails([...new Set(late.map(idOf))])
		await Promise.all(late.map(async (url) => {
			const id = idOf(url), link = pictures.get(id)
			if (!link) return void (link === null && refuse(id)) // null: moderated. undefined: try again next time
			const file = path(`textures/${id}.png`)
			await toPng(new Uint8Array(await (await fetch(link)).arrayBuffer()), file)
			index[id] = "thumbnail"
			await read(url, file, "thumbnail")
		}))
	}
	await saveIndex()
	if (news) await trim()
	for (const url of list) if (!out.has(url)) out.set(url, { width: 1, height: 1, data: new Uint8Array(4), source: "missing" })
	return out
}

// ---------------------------------------------------------------- meshes: Roblox .mesh versions 1 to 5
export function readMesh(bytes) {
	const head = new TextDecoder().decode(bytes.subarray(0, 13)), version = Number(/^version (\d+\.\d+)/.exec(head)?.[1])
	if (!version) throw new Error("not a Roblox mesh")
	const vertices = []
	if (version < 2) {
		const nums = [...new TextDecoder().decode(bytes).matchAll(/\[([^\]]+)\]/g)].map((m) => m[1].split(",").map(Number)), k = version < 1.01 ? 0.5 : 1
		for (let i = 0; i + 2 < nums.length; i += 3) vertices.push([...nums[i].map((x) => x * k), ...nums[i + 1], nums[i + 2][0], 1 - nums[i + 2][1]])
		return { vertices, faces: vertices.map((_, i) => i), version }
	}
	const v = new DataView(bytes.buffer, bytes.byteOffset), at = 13, header = v.getUint16(at, true)
	let vsize = 40, nv, nf, lods = 0, bones = 0
	if (version < 3) { vsize = bytes[at + 2]; nv = v.getUint32(at + 4, true); nf = v.getUint32(at + 8, true) }
	else if (version < 4) { vsize = bytes[at + 2]; lods = v.getUint16(at + 6, true); nv = v.getUint32(at + 8, true); nf = v.getUint32(at + 12, true) }
	else if (version < 6) { nv = v.getUint32(at + 4, true); nf = v.getUint32(at + 8, true); lods = v.getUint16(at + 12, true); bones = v.getUint16(at + 14, true) }
	else throw new Error(`mesh version ${version} is packed in a way this reader does not know`)
	let p = at + header
	for (let i = 0; i < nv; i++, p += vsize) vertices.push(Array.from({ length: 8 }, (_, k) => v.getFloat32(p + k * 4, true)))
	if (bones) p += nv * 8
	let last = nf
	if (lods > 1) { const end = v.getUint32(p + nf * 12 + 4, true); if (end > 0 && end <= nf) last = end } // the first level is the full mesh
	const faces = Array.from({ length: last * 3 }, (_, i) => v.getUint32(p + i * 4, true))
	return { vertices, faces, version }
}

// a model saved as .obj on this computer, one normal per corner. Give it to Roblox (with the owner's OK) before the effect goes there
export function readObj(text) {
	const at = [], normals = [], uvs = [], vertices = []
	for (const line of text.split("\n")) {
		const [kind, ...rest] = line.trim().split(/\s+/)
		if (kind === "v") at.push(rest.map(Number)); else if (kind === "vn") normals.push(rest.map(Number)); else if (kind === "vt") uvs.push(rest.map(Number))
		else if (kind === "f") for (let i = 2; i < rest.length; i++) for (const corner of [rest[0], rest[i - 1], rest[i]]) { const [a, b, c] = corner.split("/"), uv = uvs[b - 1] ?? [0, 0]; vertices.push([...at[a - 1], ...(normals[c - 1] ?? [0, 1, 0]), uv[0], 1 - uv[1]]) }
	}
	if (!vertices.length) throw new Error("this .obj has no faces")
	return { vertices, faces: vertices.map((_, i) => i) }
}

// a mesh with bones (.skin) and the animation beside it (.clip): both plain JSON, made by vfx-library/made/skills/meshes/dragon
async function readSkin(url) {
	const { at, corner, uv, bone, pull, soft, clip, size, middle } = JSON.parse(await Deno.readTextFile(url)), { move, count, bones, fps } = JSON.parse(await Deno.readTextFile(url.replace(/[^/\\]*$/, clip)))
	return { vertices: corner.map((_, i) => [0, 0, 0, 0, 1, 0, uv[i * 2], 1 - uv[i * 2 + 1]]), faces: [], lo: middle.map((m, i) => m - size[i] / 2), hi: middle.map((m, i) => m + size[i] / 2), skin: { at, corner, bone, pull, soft, move, count, bones, fps } }
}

export async function loadMeshes(urls) {
	await readIndex()
	for (const folder of ["textures", "meshes"]) await Deno.mkdir(path(folder), { recursive: true })
	const out = new Map()
	let news = false
	await Promise.all([...new Set(urls)].filter(Boolean).map(async (url) => {
		if (/\.obj$/i.test(url)) return void out.set(url, readObj(await Deno.readTextFile(url)))
		if (/\.skin$/i.test(url)) return void out.set(url, await readSkin(url))
		const id = idOf(url), file = path(`meshes/${id}.mesh`)
		const saved = await Deno.readTextFile(new URL(`meshes/owner/${id}.obj`, import.meta.url)).catch(() => null) // exported from the owner's Studio
		if (saved) return void out.set(url, readObj(saved))
		try {
			let bytes = await Deno.readFile(file).catch(() => null)
			if (!bytes) { if (!refused(id)) { bytes = await deliver(id); if (!bytes) refuse(id) } if (!bytes) return out.set(url, { missing: "needs a login: see README, Meshes" }); await Deno.writeFile(file, bytes); news = true } else await used(file)
			out.set(url, readMesh(bytes))
		} catch (e) { out.set(url, { missing: e.message }) }
	}))
	await saveIndex()
	if (news) await trim()
	return out
}
