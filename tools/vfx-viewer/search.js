// Finds textures and meshes by word in the lists we already wrote: vfx-library/forge-library, circles, owner_textures, Zonito.
import { idOf, loadTextures } from "./assets.js"
import { decodePng } from "./png.js"

const library = decodeURIComponent(new URL("../../vfx-library/", import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), read = (name) => Deno.readTextFileSync(library + name)
const cells = (line) => line.split("|").slice(1, -1).map((c) => c.trim())

function all(mesh) {
	const out = new Map(), put = (id, name, grid, note) => { if (id && !out.has(id)) out.set(id, { id, name, grid, note }) }
	if (mesh) { for (const line of read("forge-library/meshes.md").split("\n")) if (/^\| *\d{6,}/.test(line)) { const c = cells(line); put(c[0], c[1], "mesh", c.slice(2, -2).concat(c.at(-1)).join(", ")) } return out }
	for (const line of read("owner_textures.md").split("\n")) if (/rbxassetid/.test(line) && line.startsWith("|")) { const c = cells(line); put(idOf(c[1]), c[0], "1x1", `OWNER'S OWN. ${c[3]}`) }
	for (const line of read("circles/README.md").split("\n")) if (/^\| *\d+ *\|/.test(line)) { const c = cells(line); put(c[3], c[1], /(\dx\d)/.exec(c[2])?.[1] ?? "1x1", `circle, ${c[2]}, ${c[4]}`) }
	for (const file of Deno.readDirSync(library + "forge-library")) if (/^textures.*\.md$/.test(file.name)) for (const line of read(`forge-library/${file.name}`).split("\n")) if (/^\| *\d{6,}/.test(line)) { const c = cells(line); put(c[0], c[1], c[2].replace("single", "1x1"), c.slice(3, -2).concat(c.at(-1)).join(", ")) }
	for (const line of read("zonito_catalogue.tsv").split("\n").slice(1)) { const [section, , name, id, grid] = line.split("\t"); if (section === "T") put(id?.trim(), name, /^\d+$/.test(grid?.trim() ?? "") ? `${grid.trim()}x${grid.trim()}` : grid?.trim() || "1x1", "Zonito") }
	return out
}

// every word must match; a hit in the name counts most
export function search(words, mesh) {
	const want = words.map((w) => w.toLowerCase()), found = []
	for (const x of all(mesh).values()) {
		const name = x.name.toLowerCase(), text = `${name} ${x.grid} ${x.note.toLowerCase()}`
		if (want.every((w) => text.includes(w))) found.push({ ...x, score: want.filter((w) => name.includes(w)).length + (x.note.startsWith("OWNER") ? 5 : 0), picture: () => thumb(x.id) })
	}
	return found.sort((a, b) => b.score - a.score)
}

// 150 px on dark grey
async function thumb(id) {
	const size = 150, out = new Uint8Array(size * size * 4).fill(255), file = `${library}forge-library/thumbs/Forge-${id}.png`
	let pic
	try { const run = await new Deno.Command("ffmpeg", { args: ["-v", "error", "-i", file, "-pix_fmt", "rgba", "-pred", "none", "-f", "image2pipe", "-c:v", "png", "-"] }).output(); if (!run.success) throw 0; pic = decodePng(run.stdout) }
	catch { pic = (await loadTextures([`rbxassetid://${id}`])).values().next().value }
	const k = size / Math.max(pic.width, pic.height)
	for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
		const px = Math.floor((x - (size - pic.width * k) / 2) / k), py = Math.floor((y - (size - pic.height * k) / 2) / k), o = (y * size + x) * 4, p = (py * pic.width + px) * 4, inside = px >= 0 && py >= 0 && px < pic.width && py < pic.height, a = inside ? pic.data[p + 3] / 255 : 0
		for (let c = 0; c < 3; c++) out[o + c] = 45 * (1 - a) + (inside ? pic.data[p + c] * a : 0)
	}
	return out
}
