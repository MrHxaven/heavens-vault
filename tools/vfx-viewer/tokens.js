// Tokens Saved counter, for the VFX Viewer. Only when the person turned it on, and only for Claude or Codex. Same file as tools/tokens_saved.py
export function countSheet(frames) {
	try {
		const env = Deno.env.toObject(), ai = env.CLAUDECODE ? "claude" : Object.keys(env).some((k) => k.startsWith("CODEX_")) ? "codex" : null
		const file = new URL("../../My Work/tokens-saved.json", import.meta.url), d = JSON.parse(Deno.readTextFileSync(file))
		if (!d.on || !ai || !frames) return
		const row = ((d[ai] ??= {}).vfx ??= [0, 0]); row[0]++; row[1] += frames
		Deno.writeTextFileSync(file, JSON.stringify(d))
	} catch { /* off, or not writable: a counter must never stop the real work */ }
}
