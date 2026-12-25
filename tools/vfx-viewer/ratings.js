// What the owner thinks of each effect: stars, tags and a note, given in the app and kept in ratings.json.
// Read them, worst first: deno run -A ratings.js
import { createHash } from "node:crypto"
import { scriptBeside } from "./show.js"

const file = Deno.env.get("VFX_RATINGS") ?? decodeURIComponent(new URL("ratings.json", import.meta.url).pathname.replace(/^\/(\w:)/, "$1")) // the test uses its own file
export const Tags = ["Too plain", "Wrong colours", "Doesn't fit the unit", "Bad mesh", "Bad animation", "Too messy", "Too fast", "Love it"]
export const keyOf = (entry) => `${entry.file}|${entry.path ?? ""}`
const read = () => { try { return JSON.parse(Deno.readTextFileSync(file)) } catch (e) { if (e instanceof Deno.errors.NotFound) return {}; throw new Error(`ratings.json: ${e.message}`) } }

// an effect that was changed after its rating says so. By content: a rebuild writes every file again, even the ones that stay the same
const seen = new Map()
// The skills all end with the same player script (play.luau). An edit there is not a change to 87 skills, so only what stands above it counts
const shared = "\n-- plays the Steps above ("
function ownPart(bytes) { const text = new TextDecoder("latin1").decode(bytes), at = text.indexOf(shared); return at < 0 ? bytes : bytes.subarray(0, at) }
// ratings from before that rule (22 December) hold the print of the whole file: prints.json says what it is today
const Older = (() => { try { return JSON.parse(Deno.readTextFileSync(new URL("prints.json", import.meta.url))) } catch { return {} } })()
function print(entry) {
	const files = [entry.file, scriptBeside(entry.file)].filter(Boolean)
	try {
		const time = files.map((f) => Deno.statSync(f).mtime.getTime()).join(), old = seen.get(entry.file)
		if (old?.time === time) return old.print
		const hash = createHash("sha1"); for (const f of files) hash.update(ownPart(Deno.readFileSync(f)))
		const made = hash.digest("hex"); seen.set(entry.file, { time, print: made }); return made
	} catch { return null }
}
export const ratings = () => Object.fromEntries(Object.entries(read()).map(([key, r]) => { const now = print({ file: key.slice(0, key.lastIndexOf("|")) }); return [key, { ...r, changed: !!now && now !== (Older[r.print] ?? r.print) }] }))
export function rate(entry, { stars, tags, note }) {
	stars = Math.min(Math.max(Math.round(Number(stars) || 0), 0), 5); tags = Tags.filter((t) => tags?.includes(t)); note = String(note ?? "").trim().slice(0, 2000)
	const all = read()
	if (stars || tags.length || note) all[keyOf(entry)] = { name: entry.name, stars, tags, note, at: new Date().toISOString(), print: print(entry) }
	else delete all[keyOf(entry)]
	Deno.writeTextFileSync(`${file}.new`, JSON.stringify(all, null, "\t")); Deno.renameSync(`${file}.new`, file) // never half a file
}

if (import.meta.main) {
	const list = Object.values(ratings()).sort((a, b) => (a.stars || 9) - (b.stars || 9))
	for (const r of list) console.log(`${r.stars || "-"}/5  ${r.name}${r.changed ? " (changed since)" : ""}  ${r.tags.join(", ")}${r.note ? `  "${r.note}"` : ""}`)
	const count = {}; for (const r of list) for (const t of r.tags) count[t] = (count[t] ?? 0) + 1
	console.log(`${list.length} rated.`, count)
}
