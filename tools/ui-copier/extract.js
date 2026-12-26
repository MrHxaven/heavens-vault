// tools/ui-copier/extract.js
// The browser half of the HTML -> Roblox Studio importer (owner 2026-11-27: "do the importer, and make so you can use it").
// Run inside a page that shows a mockup (the built-in browser pane's javascript_tool, or any browser console):
//   1. load this file:  await new Promise(r => { const s = document.createElement('script'); s.src = '<file url of this file>'; s.onload = r; document.head.append(s) })
//   2. const json = uiExtract('.card')     // a CSS selector for the root element to import
// It returns a compact JSON string of what the browser actually RENDERS (computed styles + real boxes), which
// tools/ui-copier/HtmlImport.luau turns into static, scale-based Studio UI. Things Studio can't draw are listed
// in "warn" so they can be fixed in the mockup instead of surprising us after the import.
//
// Mockup conventions the importer understands (see README.md):
//   data-rbx="rbxassetid://123"      on <img> or any element: an ImageLabel with that image (never invent ids)
//   data-rbx-scale="Crop|Fit|Stretch" the image's ScaleType (default Fit; background art: Crop)
//   data-rbx-name="Title"            the instance's Name (else the first class name, else the tag)
//   data-rbx-skip                    leave this element (and its children) out
(function () {
	const round = (n, d = 2) => Math.round(n * 10 ** d) / 10 ** d;
	const warns = [];
	const warn = (msg) => { if (!warns.includes(msg)) warns.push(msg); };

	// "rgba(1, 2, 3, 0.5)" -> [1, 2, 3, 0.5]
	function color(str) {
		const m = str && str.match(/rgba?\(([^)]+)\)/);
		if (!m) return null;
		const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
		return [p[0], p[1], p[2], p.length > 3 ? round(p[3], 3) : 1];
	}

	// split "a(..), b(..)" at the top-level commas
	function splitTop(str) {
		const out = []; let depth = 0, cur = '';
		for (const ch of str) {
			if (ch === '(') depth++;
			if (ch === ')') depth--;
			if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
		}
		if (cur.trim()) out.push(cur.trim());
		return out;
	}

	// a CSS linear-gradient -> { rot (Roblox UIGradient rotation), stops: [[t, r, g, b, a]] }
	function linear(layer) {
		const inner = layer.slice(layer.indexOf('(') + 1, layer.lastIndexOf(')'));
		const parts = splitTop(inner);
		let angle = 180;
		const first = parts[0];
		if (/deg$/.test(first)) { angle = parseFloat(first); parts.shift(); }
		else if (/^to /.test(first)) {
			angle = { 'to top': 0, 'to right': 90, 'to bottom': 180, 'to left': 270 }[first] ?? 180;
			if (!(first in { 'to top': 1, 'to right': 1, 'to bottom': 1, 'to left': 1 })) warn('diagonal "to corner" gradients are imported as straight ones');
			parts.shift();
		}
		const stops = [];
		parts.forEach((p, i) => {
			const c = color(p); if (!c) return;
			const pct = p.match(/\)\s*([\d.]+)%/);
			stops.push([pct ? round(parseFloat(pct[1]) / 100, 3) : null, ...c]);
		});
		// spread stops without a position evenly between their neighbours
		stops.forEach((s, i) => { if (s[0] === null) s[0] = i === 0 ? 0 : (i === stops.length - 1 ? 1 : null); });
		for (let i = 1; i < stops.length - 1; i++) if (stops[i][0] === null) {
			let j = i; while (stops[j][0] === null) j++;
			const a = stops[i - 1][0], b = stops[j][0];
			for (let k = i; k < j; k++) stops[k][0] = round(a + (b - a) * (k - i + 1) / (j - i + 1), 3);
		}
		// CSS 90deg ("to right") is a left->right gradient = Roblox Rotation 0; CSS 180deg ("to bottom") = Roblox 90
		return { rot: round((angle - 90 + 360) % 360, 1), stops };
	}

	// background-image layers (top first) -> [{ grad } | { approx: color }]
	function bgLayers(cs) {
		const img = cs.backgroundImage;
		if (!img || img === 'none') return [];
		return splitTop(img).map((layer) => {
			if (layer.startsWith('linear-gradient')) return { grad: linear(layer) };
			if (layer.startsWith('radial-gradient')) {
				warn('radial-gradient has no Studio equivalent: imported as its middle colour (use a data-rbx image or a linear-gradient)');
				const g = linear(layer.replace('radial-gradient', 'linear-gradient').replace(/^linear-gradient\((circle|ellipse)[^,]*,/, 'linear-gradient('));
				const mid = g.stops[Math.floor(g.stops.length / 2)] || g.stops[0];
				return mid ? { approx: mid.slice(1) } : null;
			}
			if (layer.startsWith('url(')) { warn('CSS url() backgrounds are not imported: put the image on a data-rbx element'); return null; }
			return null;
		}).filter(Boolean);
	}

	// box-shadow -> { rings: [inset spread rings], glows: [outer soft shadows] }
	function shadows(cs) {
		const out = { rings: [], glows: [] };
		if (!cs.boxShadow || cs.boxShadow === 'none') return out;
		for (const part of splitTop(cs.boxShadow)) {
			const c = color(part); if (!c) continue;
			const nums = part.replace(/rgba?\([^)]+\)/, '').replace('inset', '').trim().split(/\s+/).map(parseFloat);
			const [dx = 0, dy = 0, blur = 0, spread = 0] = nums;
			if (/inset/.test(part)) {
				if (blur === 0) out.rings.push({ c, px: spread });
				else warn('inset box-shadows with blur become a hard inner ring');
			} else out.glows.push({ c, dx, dy, blur, spread });
		}
		return out;
	}

	const fontMap = [
		[/fredoka/i, 'FredokaOne'], [/bangers/i, 'Bangers'], [/creepster/i, 'Creepster'], [/grenze/i, 'GrenzeGotisch'],
		[/luckiest/i, 'LuckiestGuy'], [/builder/i, 'BuilderSans'], [/gotham/i, 'Gotham'], [/arial|helvetica|sans-serif/i, 'BuilderSans'],
	];
	function font(cs) {
		const fam = cs.fontFamily;
		const bold = parseInt(cs.fontWeight, 10) >= 600;
		for (const [re, name] of fontMap) if (re.test(fam)) return bold && (name === 'BuilderSans' || name === 'Gotham') ? name + 'Bold' : name;
		warn(`font "${fam.split(',')[0]}" has no Roblox match: FredokaOne used`);
		return 'FredokaOne';
	}

	// a node's own box: for rotated elements, the unrotated size around the visual centre
	function box(el, cs) {
		const r = el.getBoundingClientRect();
		let rot = 0;
		const t = cs.transform;
		if (t && t !== 'none') {
			const m = t.match(/matrix\(([^)]+)\)/);
			if (m) {
				const [a, b] = m[1].split(',').map(Number);
				rot = round(Math.atan2(b, a) * 180 / Math.PI, 1);
				const scale = Math.hypot(a, b);
				if (Math.abs(scale - 1) > 0.01) warn('CSS scale() transforms are baked into the size');
				if (rot !== 0) {
					const w = el.offsetWidth * scale, h = el.offsetHeight * scale;
					return { x: r.left + r.width / 2 - w / 2, y: r.top + r.height / 2 - h / 2, w, h, rot };
				}
			} else warn('3D transforms are ignored');
		}
		return { x: r.left, y: r.top, w: r.width, h: r.height, rot };
	}

	function directText(el) {
		const nodes = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim());
		if (!nodes.length) return null;
		const range = document.createRange();
		range.setStartBefore(nodes[0]); range.setEndAfter(nodes[nodes.length - 1]);
		const r = range.getBoundingClientRect();
		const text = nodes.map((n) => n.textContent).join('').replace(/\s+/g, ' ').trim();
		return { text, r, rects: range.getClientRects().length };
	}

	window.uiExtract = function (selector) {
		warns.length = 0;
		const root = typeof selector === 'string' ? document.querySelector(selector) : selector;
		if (!root) throw new Error('uiExtract: nothing matches ' + selector);
		const rootBox = root.getBoundingClientRect();
		const nodes = [];

		function visit(el, parentIndex, inheritedOpacity) {
			if (el.hasAttribute && el.hasAttribute('data-rbx-skip')) return;
			const cs = getComputedStyle(el);
			if (cs.display === 'none' || cs.visibility === 'hidden') return;
			const opacity = inheritedOpacity * parseFloat(cs.opacity || '1');
			if (cs.filter && cs.filter !== 'none') warn(`CSS filter (${cs.filter.split('(')[0]}) is not imported: bake it into colours or remove it`);
			if (cs.mixBlendMode && cs.mixBlendMode !== 'normal') warn('mix-blend-mode is not imported');
			for (const pseudo of ['::before', '::after']) {
				const p = getComputedStyle(el, pseudo);
				if (p.content && p.content !== 'none' && p.content !== 'normal') warn(`${pseudo} pseudo-elements are not imported: use a real <div>`);
			}
			const b = box(el, cs);
			if (b.w < 0.5 || b.h < 0.5) return;
			const bw = parseFloat(cs.borderTopWidth) || 0;
			const textClip = (cs.webkitBackgroundClip || cs.backgroundClip) === 'text';
			const node = {
				n: el.getAttribute('data-rbx-name') || (el.classList && el.classList[0]) || el.tagName.toLowerCase(),
				p: parentIndex,
				// the BORDER box: the builder draws the border as an Inner stroke on a top overlay frame (owner's method)
				x: round(b.x - rootBox.left), y: round(b.y - rootBox.top), w: round(b.w), h: round(b.h),
				rot: b.rot,
				clip: cs.overflow === 'hidden' || cs.overflowX === 'hidden',
			};
			if (opacity < 0.999) node.op = round(opacity, 3);
			const bg = color(cs.backgroundColor);
			if (bg && bg[3] > 0 && !textClip) node.bg = bg;
			const layers = textClip ? [] : bgLayers(cs);
			if (layers.length) node.layers = layers.reverse(); // bottom first
			const radius = parseFloat(cs.borderTopLeftRadius) || 0;
			if (radius > 0) node.rad = round(Math.min(radius, Math.min(b.w, b.h) / 2));
			if (bw > 0 && cs.borderTopStyle !== 'none') node.border = { c: color(cs.borderTopColor), px: bw };
			// CSS outline -> a third ring. Its offset decides the side (owner: "use inner, center, and outter strokes"):
			// offset -width/2 = Center (across the edge), offset >= 0 = Outer, offset <= -width = Inner;
			// data-rbx-stroke="inner|center|outer" overrides it
			const ow = parseFloat(cs.outlineWidth) || 0;
			if (ow > 0 && cs.outlineStyle !== 'none') {
				// measured from the border edge (the Studio frame)
				const off = parseFloat(cs.outlineOffset) || 0;
				let pos = off >= 0 ? 'Outer' : (off <= -ow ? 'Inner' : 'Center');
				const forced = el.getAttribute && el.getAttribute('data-rbx-stroke');
				if (forced) pos = forced[0].toUpperCase() + forced.slice(1).toLowerCase();
				node.outline = { c: color(cs.outlineColor), px: ow, pos };
			}
			const sh = shadows(cs);
			if (sh.rings.length) node.rings = sh.rings;
			if (sh.glows.length) node.glows = sh.glows;
			const image = el.getAttribute && el.getAttribute('data-rbx');
			if (image) node.img = { id: image, scale: el.getAttribute('data-rbx-scale') || (el.tagName === 'IMG' ? 'Fit' : 'Crop') };
			else if (el.tagName === 'IMG') warn('an <img> without data-rbx="rbxassetid://..." is imported as an empty frame');
			const t = directText(el);
			if (t) {
				const fs = parseFloat(cs.fontSize);
				const stroke = parseFloat(cs.webkitTextStrokeWidth) || 0;
				node.text = {
					s: t.text, font: font(cs), bold: parseInt(cs.fontWeight, 10) >= 600 || undefined, px: round(fs), c: color(textClip ? 'rgb(255,255,255)' : cs.color),
					x: round(t.r.left - rootBox.left), y: round(t.r.top - rootBox.top), w: round(t.r.width), h: round(t.r.height),
					align: { center: 'Center', right: 'Right', end: 'Right' }[cs.textAlign] || 'Left',
					lines: t.rects,
				};
				if (stroke > 0) node.text.stroke = { c: color(cs.webkitTextStrokeColor), px: stroke };
				if (textClip) { const g = bgLayers(cs).find((l) => l.grad); if (g) node.text.grad = g.grad; }
				if (cs.textShadow && cs.textShadow !== 'none') {
					const c = color(cs.textShadow), nums = cs.textShadow.replace(/rgba?\([^)]+\)/, '').trim().split(/\s+/).map(parseFloat);
					node.text.shadow = { c, dx: nums[0] || 0, dy: nums[1] || 0 };
					if ((nums[2] || 0) > 0) warn('text-shadow blur is ignored (Studio draws a hard shadow)');
				}
				if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(t.text)) warn(`emoji in "${t.text.slice(0, 20)}" won't draw in Roblox fonts: use a data-rbx icon`);
			}
			const index = nodes.length;
			nodes.push(node);
			for (const child of el.children) visit(child, index, opacity);
		}
		visit(root, -1, 1);
		return JSON.stringify({ v: 1, w: round(rootBox.width), h: round(rootBox.height), nodes, warn: warns });
	};
})();
