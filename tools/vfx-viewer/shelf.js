// The effects listed in the app, newest first. viewer.js --shelf "Name" puts one there for the owner to look at.
const file = new URL("shelf.json", import.meta.url)
export const shelf = () => { try { return JSON.parse(Deno.readTextFileSync(file)) } catch (e) { if (e instanceof Deno.errors.NotFound) return []; throw new Error(`shelf.json: ${e.message}`) } }
const write = (list) => Deno.writeTextFileSync(file, "[\n" + list.map((x) => "\t" + JSON.stringify(x)).join(",\n") + "\n]\n")
const same = (a, b) => a.file === b.file && (a.path ?? "") === (b.path ?? "")
export function putOnShelf({ updated, ...entry }) { const list = shelf(), at = list.findIndex((x) => same(x, entry)); if (at < 0) list.unshift({ ...entry, added: Date.now() }); else list[at] = { ...list[at], ...entry }; write(list) } // one that is already there keeps its place
export const takeOffShelf = (entry) => write(shelf().filter((x) => !same(x, entry)))
