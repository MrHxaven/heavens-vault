// PNG in and out as plain RGBA bytes.
import { Buffer } from "node:buffer"
import { crc32, deflateSync, inflateSync } from "node:zlib"

export function encodePng({ width, height, data }, level = 1) {
	const raw = new Uint8Array((width * 4 + 1) * height)
	for (let y = 0; y < height; y++) raw.set(data.subarray(y * width * 4, (y + 1) * width * 4), y * (width * 4 + 1) + 1)
	const chunk = (name, body) => {
		const out = new Uint8Array(body.length + 12), view = new DataView(out.buffer)
		view.setUint32(0, body.length)
		out.set(new TextEncoder().encode(name), 4)
		out.set(body, 8)
		view.setUint32(body.length + 8, crc32(out.subarray(4, body.length + 8)))
		return out
	}
	const head = new Uint8Array(13), view = new DataView(head.buffer)
	view.setUint32(0, width); view.setUint32(4, height); head[8] = 8; head[9] = 6
	const parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", head), chunk("IDAT", deflateSync(raw, { level })), chunk("IEND", new Uint8Array(0))]
	const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0))
	let at = 0
	for (const p of parts) { out.set(p, at); at += p.length }
	return out
}

// 8 bit RGB or RGBA, which is all the cache holds
export function decodePng(bytes) {
	const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), idat = []
	let width, height, channels
	for (let p = 8; p < bytes.length;) {
		const size = view.getUint32(p), name = String.fromCharCode(...bytes.subarray(p + 4, p + 8)), body = bytes.subarray(p + 8, p + 8 + size)
		if (name === "IHDR") {
			width = view.getUint32(p + 8); height = view.getUint32(p + 12); channels = { 2: 3, 6: 4 }[body[9]]
			if (body[8] !== 8 || !channels || body[12]) throw new Error("PNG must be plain 8 bit RGB or RGBA")
		} else if (name === "IDAT") idat.push(body)
		p += size + 12
	}
	const raw = inflateSync(idat.length === 1 ? idat[0] : Buffer.concat(idat))
	const stride = width * channels, out = new Uint8Array(width * height * 4)
	let last = new Uint8Array(stride)
	for (let y = 0; y < height; y++) {
		const filter = raw[y * (stride + 1)], row = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1))
		if (filter) for (let i = 0; i < stride; i++) {
			const a = i >= channels ? row[i - channels] : 0, b = last[i], c = i >= channels ? last[i - channels] : 0
			if (filter === 1) row[i] += a
			else if (filter === 2) row[i] += b
			else if (filter === 3) row[i] += (a + b) >> 1
			else { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); row[i] += pa <= pb && pa <= pc ? a : pb <= pc ? b : c }
		}
		if (channels === 4) out.set(row, y * stride)
		else for (let x = 0; x < width; x++) { out.set(row.subarray(x * 3, x * 3 + 3), (y * width + x) * 4); out[(y * width + x) * 4 + 3] = 255 }
		last = row
	}
	return { width, height, data: out }
}
