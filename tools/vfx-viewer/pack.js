// Sends an opened effect to the window: nodes point at each other in circles, which plain JSON cannot hold.
// Every object becomes one row; [7] means row 7, {n} a number JSON has no word for, {} nothing.
export function pack(top, swap = (x) => x) {
	const ids = new Map(), all = [], rows = []
	const put = (v) => {
		if (typeof v === "number") return Number.isFinite(v) ? v : { n: String(v) }
		if (v === undefined || typeof v === "function") return {}
		if (v === null || typeof v !== "object") return v
		if (!ids.has(v)) { ids.set(v, all.length); all.push(swap(v)) }
		return [ids.get(v)]
	}
	put(top)
	for (let i = 0; i < all.length; i++) {
		const v = all[i]
		if (v instanceof Map) rows.push({ m: [...v].map(([k, x]) => [put(k), put(x)]) })
		else if (Array.isArray(v) || ArrayBuffer.isView(v)) rows.push(Array.from(v, put))
		else rows.push({ o: Object.entries(v).map(([k, x]) => [k, put(x)]) })
	}
	return JSON.stringify(rows)
}

export function unpack(text) {
	const rows = JSON.parse(text), all = rows.map((r) => (Array.isArray(r) ? r : r.m ? new Map() : {}))
	const get = (v) => (v === null || typeof v !== "object" ? v : Array.isArray(v) ? all[v[0]] : v.n && Number(v.n))
	rows.forEach((r, i) => {
		if (Array.isArray(r)) for (let j = 0; j < r.length; j++) r[j] = get(r[j])
		else if (r.m) for (const [k, v] of r.m) all[i].set(get(k), get(v))
		else for (const [k, v] of r.o) all[i][k] = get(v)
	})
	return all[0]
}
