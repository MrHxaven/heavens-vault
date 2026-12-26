// Draws the engine's lists on the graphics card: in the window (WebGPU) or, for the command line, as RGBA pixels (Deno's wgpu).
// Colour path, fitted to Studio swatches: blend in square root space, square it, add bloom, exposure 0.72, ACES curve,
// then the stage's ColorCorrection (saturation, then contrast, on display colours).
import { meshFloats, particleFloats, ribbonFloats, vec } from "./engine.js"

const { sub, dot, cross, unit, add, mul } = vec

const shared = /* wgsl */ `
// eye.w haze, back.w floor height, view near far and the floor's middle, lit: LightInfluence 1 colour, base.w ground texture alpha, light.w ground haze, sun.w has floor
// parts: high and low are the light from the sky and from below, beam the sun's, shine its highlight, fog what the haze adds. shade: the floor's colour in shadow, w how many studs the shadow picture reaches (0: no shadows)
struct Scene { clip: mat4x4f, eye: vec4f, right: vec4f, up: vec4f, back: vec4f, view: vec4f, lit: vec4f, base: vec4f, light: vec4f, sun: vec4f,
	high: vec4f, low: vec4f, beam: vec4f, shine: vec4f, fog: vec4f, shade: vec4f, sunClip: mat4x4f }
@group(0) @binding(0) var<uniform> scene: Scene;
@group(0) @binding(1) var castMap: texture_depth_2d;
@group(0) @binding(2) var castTest: sampler_comparison;
@group(1) @binding(0) var pic: texture_2d<f32>;
@group(1) @binding(1) var smp: sampler;
@group(2) @binding(0) var depthMap: texture_depth_2d;
fn toLinear(c: vec3f) -> vec3f { return select(pow((c + 0.055) / 1.055, vec3f(2.4)), c / 12.92, c <= vec3f(0.04045)); }
fn eyeDepth(d: f32) -> f32 { return scene.view.x * scene.view.y / (scene.view.y - d * (scene.view.y - scene.view.x)); }
// ZOffset moves the depth toward the camera, never the size
fn place(world: vec3f, zoff: f32) -> vec4f {
	let spot = scene.clip * vec4f(world, 1.);
	if (spot.w < scene.view.x) { return spot; } // a corner behind the camera: the graphics card cuts the picture there by itself
	let near = scene.clip * vec4f(world + normalize(scene.eye.xyz - world) * zoff, 1.);
	return vec4f(spot.xy, max(near.z / max(near.w, 1e-3), 0.) * spot.w, spot.w);
}
// 1 in the sun, 0 in a shadow, with an edge about half a stud soft
fn sunlit(world: vec3f, normal: vec3f) -> f32 {
	let reach = scene.shade.w;
	if (reach <= 0.) { return 1.; }
	let q = (scene.sunClip * vec4f(world + normal * (.16 + reach / 350.), 1.)).xyz;
	let uv = q.xy * vec2f(.5, -.5) + .5;
	var sum = 0.;
	for (var y = -2.; y < 3.; y += 1.) { for (var x = -2.; x < 3.; x += 1.) { sum += textureSampleCompareLevel(castMap, castTest, uv + vec2f(x, y) * max(.07 / reach, .0005), min(q.z, 1.)); } }
	return select(1., sum / 25., all(abs(q.xy) < vec2f(.99)));
}
// particles fade out over their own radius where they cut into something solid
fn soft(at: vec4f, reach: f32) -> f32 {
	let behind = eyeDepth(textureLoad(depthMap, vec2i(at.xy), 0));
	return clamp((behind - eyeDepth(at.z)) / max(reach, 0.01), 0., 1.);
}
// LightEmission below 0 darkens what is behind, down to black
fn paint(tex: vec4f, color: vec3f, alpha: f32, glow: f32, lit: f32, depth: f32) -> vec4f {
	let a = tex.a * alpha;
	let c = toLinear(tex.rgb / max(tex.a, 1e-4)) * color * mix(vec3f(1.), scene.lit.rgb, lit) * exp(-scene.eye.w * eyeDepth(depth));
	return vec4f(sqrt(max(c, vec3f(0.))) * a, clamp(a * (1. - glow), 0., 1.));
}`

const particleCode = shared + /* wgsl */ `
struct Out { @builtin(position) at: vec4f, @location(0) uv: vec2f, @location(1) @interpolate(flat) color: vec4f, @location(2) @interpolate(flat) misc: vec4f, @location(3) @interpolate(flat) flip: vec3f, @location(4) @interpolate(flat) grid: vec2f }
@vertex fn vs(@builtin(vertex_index) i: u32, @location(0) a: vec4f, @location(1) x: vec4f, @location(2) y: vec4f, @location(3) c: vec4f, @location(4) f: vec4f, @location(5) g: vec4f) -> Out {
	let q = vec2f(f32(i & 1u), f32(i >> 1u)) * 2. - 1.;
	var o: Out;
	o.at = place(a.xyz + x.xyz * q.x + y.xyz * q.y, a.w);
	o.uv = vec2f(q.x, -q.y) * .5 + .5;
	o.color = c; o.misc = vec4f(f.x, y.w, x.w, 0.); o.flip = f.yzw; o.grid = g.xy;
	return o;
}
fn cell(uv: vec2f, n: f32, grid: vec2f, dx: vec2f, dy: vec2f) -> vec4f {
	let edge = .5 * grid / vec2f(textureDimensions(pic));
	let p = (clamp(uv, edge, 1. - edge) + vec2f(n % grid.x, floor(n / grid.x))) / grid;
	return textureSampleGrad(pic, smp, p, dx / grid, dy / grid);
}
@fragment fn fs(i: Out) -> @location(0) vec4f {
	let dx = dpdx(i.uv); let dy = dpdy(i.uv);
	let tex = mix(cell(i.uv, i.flip.x, i.grid, dx, dy), cell(i.uv, i.flip.y, i.grid, dx, dy), i.flip.z);
	return paint(tex, i.color.rgb, i.color.a * soft(i.at, i.misc.z), i.misc.x, i.misc.y, i.at.z);
}`

const ribbonCode = shared + /* wgsl */ `
struct Out { @builtin(position) at: vec4f, @location(0) uv: vec2f, @location(1) color: vec4f, @location(2) misc: vec2f }
@vertex fn vs(@location(0) a: vec4f, @location(1) b: vec4f, @location(2) c: vec4f) -> Out {
	var o: Out;
	o.at = place(a.xyz, a.w); o.uv = b.xy; o.color = vec4f(b.zw, c.xy); o.misc = c.zw;
	return o;
}
@fragment fn fs(i: Out) -> @location(0) vec4f { return paint(textureSample(pic, smp, i.uv), i.color.rgb, i.color.a, i.misc.x, i.misc.y, i.at.z); }`

const meshCode = shared + /* wgsl */ `
struct Out { @builtin(position) at: vec4f, @location(0) uv: vec2f, @location(1) normal: vec3f, @location(2) color: vec4f, @location(3) glow: vec2f, @location(4) world: vec3f }
@vertex fn vs(@location(0) a: vec4f, @location(1) b: vec4f, @location(2) c: vec4f, @location(3) d: vec4f) -> Out {
	var o: Out;
	o.at = scene.clip * vec4f(a.xyz, 1.); o.uv = vec2f(a.w, b.w); o.normal = b.xyz; o.color = c; o.glow = d.xy; o.world = a.xyz;
	return o;
}
@fragment fn fs(i: Out) -> @location(0) vec4f {
	let tex = textureSample(pic, smp, i.uv);
	if (i.glow.y > 1.5 && dot(i.normal, scene.eye.xyz - i.world) < 0.) { discard; } // DoubleSided false: Roblox does not draw the back
	let n = normalize(i.normal); let toSun = normalize(scene.sun.xyz); let sun = max(dot(n, toSun), 0.) * sunlit(i.world, n);
	let shine = pow(max(dot(n, normalize(toSun + normalize(scene.eye.xyz - i.world))), 0.), 60.) * min(sun * 8., 1.) * select(1., 0., i.glow.y > .5);
	let pic = toLinear(tex.rgb / max(tex.a, 1e-4));
	let decal = i.glow.y > .5;
	let base = select(mix(i.color.rgb, pic, tex.a), pic * i.color.rgb, decal);
	let a = i.color.a * select(1., tex.a, decal);
	let c = select(base * (mix(scene.high.rgb, scene.low.rgb, clamp(-n.y, 0., 1.)) + scene.beam.rgb * sun) + scene.shine.rgb * shine, min(i.color.rgb * i.color.rgb * 17.5, vec3f(4.)), i.glow.x > .5);
	return vec4f(sqrt(mix(scene.fog.rgb, c, exp(-scene.eye.w * eyeDepth(i.at.z)))) * a, a);
}`

const backCode = shared + /* wgsl */ `
@group(1) @binding(2) var sky: texture_2d<f32>;
struct Out { @builtin(position) at: vec4f, @location(0) p: vec2f }
@vertex fn vs(@builtin(vertex_index) i: u32) -> Out { let q = vec2f(f32((i << 1u) & 2u), f32(i & 2u)) * 2. - 1.; return Out(vec4f(q, 0., 1.), q); }
struct Px { @location(0) color: vec4f, @builtin(frag_depth) depth: f32 }
// the sky pictures are Studio's finished colours, so undo the ACES curve and the exposure
fn untone(d: vec3f) -> vec3f {
	let y = min(toLinear(d), vec3f(.985));
	let a = 2.51 - 2.43 * y; let b = .03 - .59 * y;
	return max((-b + sqrt(b * b + .56 * a * y)) / (2. * a) / .72, vec3f(0.));
}
fn skyAt(dir: vec3f) -> vec3f { return untone(textureSampleLevel(sky, smp, vec2f(atan2(dir.x, -dir.z) / 6.2831853 + .5, .5 - asin(dir.y) / 3.1415927), 0.).rgb); }
@fragment fn fs(i: Out) -> Px {
	let ray = -scene.back.xyz + scene.right.xyz * i.p.x * scene.right.w + scene.up.xyz * i.p.y * scene.up.w;
	let t = (scene.back.w - scene.eye.y) / ray.y;
	let w = scene.eye.xyz + ray * t;
	let uv = w.xz / 8.;
	let tex = textureSampleGrad(pic, smp, uv, dpdx(uv), dpdy(uv));
	let dir = normalize(ray);
	var o: Px;
	o.color = vec4f(sqrt(skyAt(dir)), 1.); o.depth = 1.;
	let edge = abs(w.xz - scene.view.zw); // the plate is 2048 studs wide
	if (t > 0. && scene.sun.w > 0. && max(edge.x, edge.y) < 1024.) {
		let far = length(ray) * t; let clear = exp(-scene.light.w * far);
		let ground = mix(scene.base.rgb, toLinear(tex.rgb / max(tex.a, 1e-4)), tex.a * scene.base.w) * scene.light.rgb * mix(scene.shade.rgb, vec3f(1.), sunlit(w, vec3f(0., 1., 0.)));
		o.color = vec4f(sqrt(ground * clear + skyAt(normalize(vec3f(dir.x, 0., dir.z))) * (1. - clear)), 1.);
		o.depth = clamp(scene.view.y / (scene.view.y - scene.view.x) * (1. - scene.view.x / t), 0., 1.);
	}
	return o;
}`

// what the sun sees, for the shadows
const castCode = `@group(0) @binding(0) var<uniform> sunClip: mat4x4f; @vertex fn vs(@location(0) a: vec4f) -> @builtin(position) vec4f { return sunClip * vec4f(a.xyz, 1.); }`

const postCode = /* wgsl */ `
@group(0) @binding(0) var a: texture_2d<f32>;
@group(0) @binding(1) var b: texture_2d<f32>;
@group(0) @binding(2) var s: sampler;
struct Knobs { k: vec4f, tint: vec4f, soft: vec4f }
@group(0) @binding(3) var<uniform> knobs: Knobs;
@group(0) @binding(4) var far: texture_2d<f32>;
struct Out { @builtin(position) at: vec4f, @location(0) uv: vec2f }
@vertex fn vs(@builtin(vertex_index) i: u32) -> Out { let q = vec2f(f32((i << 1u) & 2u), f32(i & 2u)); return Out(vec4f(q * 2. - 1., 0., 1.), vec2f(q.x, 1. - q.y)); }
@fragment fn bright(i: Out) -> @location(0) vec4f {
	let k = knobs.k;
	var sum = vec3f(0.);
	let px = 1. / vec2f(textureDimensions(a));
	for (var y = -1.5; y < 2.; y += 1.) { for (var x = -1.5; x < 2.; x += 1.) { let c = textureSampleLevel(a, s, i.uv + vec2f(x, y) * px, 0.).rgb; let l = c * c; let m = max(max(l.r, l.g), max(l.b, 1e-4)); sum += l * min(1., 4. / m) * max(1. - k.z / min(m, 4.), 0.); } } // the glow keeps its hue
	return vec4f(sum / 16., 1.);
}
@fragment fn blur(i: Out) -> @location(0) vec4f {
	let k = knobs.k;
	var sum = vec3f(0.); var w = 0.;
	let px = 1. / vec2f(textureDimensions(a)); let r = k.w;
	for (var n = -8.; n <= 8.; n += 1.) { let g = exp(-n * n / 18.); sum += textureSampleLevel(a, s, i.uv + k.xy * px * n * r / 3., 0.).rgb * g; w += g; } // r: the blur's sigma in pixels
	return vec4f(sum / w, 1.);
}
@fragment fn finish(i: Out) -> @location(0) vec4f {
	let k = knobs.k;
	var c = textureSampleLevel(a, s, i.uv, 0.).rgb; c = c * c;
	if (knobs.soft.x > 0.) { // a script's BlurEffect: 64 spots in a soft round patch, soft.x = its reach as a share of the picture's height
		let size = vec2f(textureDimensions(a)); let wide = knobs.soft.x * vec2f(size.y / size.x, 1.); var w = 1.;
		for (var n = 1.; n < 64.; n += 1.) { let r = sqrt(n / 64.); let v = textureSampleLevel(a, s, i.uv + vec2f(cos(n * 2.39996), sin(n * 2.39996)) * r * wide, 0.).rgb; let g = exp(-r * r * 2.); c += v * v * g; w += g; }
		c /= w;
	}
	let x = (c + textureSampleLevel(b, s, i.uv, 0.).rgb * k.x + textureSampleLevel(far, s, i.uv, 0.).rgb * k.y) * .72;
	let t = clamp(x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14), vec3f(0.), vec3f(1.));
	var d = select(1.055 * pow(t, vec3f(1. / 2.4)) - .055, t * 12.92, t <= vec3f(.0031308));
	let grey = dot(d, vec3f(.299, .587, .114));
	d = ((grey + (d - grey) * (1. + k.w) - .5) * (1. + k.z) + .5 + knobs.tint.w) * knobs.tint.rgb;
	return vec4f(clamp(d, vec3f(0.), vec3f(1.)), 1.);
}`

export async function openGpu() {
	const adapter = await navigator.gpu?.requestAdapter({ powerPreference: "high-performance" })
	if (!adapter) throw new Error("no graphics card found (run with: deno run -A viewer.js)")
	const device = await adapter.requestDevice()
	device.addEventListener?.("uncapturederror", (e) => { console.error("GPU:", e.error.message); globalThis.Deno?.exit(1) })
	const V = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT, F = GPUShaderStage.FRAGMENT
	const g0 = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: V, buffer: {} }, { binding: 1, visibility: F, texture: { sampleType: "depth" } }, { binding: 2, visibility: F, sampler: { type: "comparison" } }] })
	const gCast = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: GPUShaderStage.VERTEX, buffer: {} }] })
	const g1 = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: F, texture: {} }, { binding: 1, visibility: F, sampler: {} }] })
	const g2 = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: F, texture: { sampleType: "depth" } }] })
	const layout = device.createPipelineLayout({ bindGroupLayouts: [g0, g1, g2] })
	const over = { srcFactor: "one", dstFactor: "one-minus-src-alpha" }, blend = { color: over, alpha: over }
	const attributes = (n) => Array.from({ length: n }, (_, i) => ({ shaderLocation: i, offset: i * 16, format: "float32x4" }))
	const gSky = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: F, texture: {} }, { binding: 1, visibility: F, sampler: {} }, { binding: 2, visibility: F, texture: {} }] })
	const solidLayout = device.createPipelineLayout({ bindGroupLayouts: [g0, g1] })
	const make = (code, topology, floats, stepMode, solid) => {
		const module = device.createShaderModule({ code })
		return device.createRenderPipeline({
			layout: solid ? solidLayout : layout, vertex: { module, entryPoint: "vs", buffers: [{ arrayStride: floats * 4, stepMode, attributes: attributes(floats / 4) }] },
			fragment: { module, entryPoint: "fs", targets: [{ format: "rgba16float", blend }] }, primitive: { topology },
			depthStencil: { format: "depth32float", depthWriteEnabled: !!solid, depthCompare: "less-equal" },
		})
	}
	const backModule = device.createShaderModule({ code: backCode }), postModule = device.createShaderModule({ code: postCode })
	const post = (entryPoint, format) => device.createRenderPipeline({ layout: device.createPipelineLayout({ bindGroupLayouts: [postLayout] }), vertex: { module: postModule, entryPoint: "vs" }, fragment: { module: postModule, entryPoint, targets: [{ format }] } })
	const postLayout = device.createBindGroupLayout({ entries: [{ binding: 0, visibility: F, texture: {} }, { binding: 1, visibility: F, texture: {} }, { binding: 2, visibility: F, sampler: {} }, { binding: 3, visibility: F, buffer: {} }, { binding: 4, visibility: F, texture: {} }] })
	const gpu = {
		device, g0, g1, g2, gSky, gCast, postLayout, textures: new Map(),
		pipes: {
			particle: make(particleCode, "triangle-strip", particleFloats, "instance"), beam: make(ribbonCode, "triangle-list", ribbonFloats, "vertex"), mesh: make(meshCode, "triangle-list", meshFloats, "vertex", true), ghost: make(meshCode, "triangle-list", meshFloats, "vertex"),
			cast: device.createRenderPipeline({
				layout: device.createPipelineLayout({ bindGroupLayouts: [gCast] }), primitive: { topology: "triangle-list" }, depthStencil: { format: "depth32float", depthWriteEnabled: true, depthCompare: "less" },
				vertex: { module: device.createShaderModule({ code: castCode }), entryPoint: "vs", buffers: [{ arrayStride: meshFloats * 4, attributes: attributes(1) }] },
			}),
			back: device.createRenderPipeline({ layout: device.createPipelineLayout({ bindGroupLayouts: [g0, gSky] }), vertex: { module: backModule, entryPoint: "vs" }, fragment: { module: backModule, entryPoint: "fs", targets: [{ format: "rgba16float" }] }, depthStencil: { format: "depth32float", depthWriteEnabled: true, depthCompare: "always" } }),
			bright: post("bright", "rgba16float"), blur: post("blur", "rgba16float"), finish: post("finish", "rgba8unorm"),
		},
		clamp: device.createSampler({ magFilter: "linear", minFilter: "linear", mipmapFilter: "linear", maxAnisotropy: 4 }),
		repeat: device.createSampler({ magFilter: "linear", minFilter: "linear", mipmapFilter: "linear", addressModeV: "repeat", maxAnisotropy: 4 }),
		castTest: device.createSampler({ magFilter: "linear", minFilter: "linear", compare: "less-equal" }),
		tile: device.createSampler({ magFilter: "linear", minFilter: "linear", mipmapFilter: "linear", addressModeU: "repeat", addressModeV: "repeat", maxAnisotropy: 8 }),
	}
	addTexture(gpu, "clear", { width: 1, height: 1, data: new Uint8Array(4) })
	addTexture(gpu, "white", { width: 1, height: 1, data: new Uint8Array(4).fill(255) })
	return gpu
}

// colours are stored times alpha, so clear pixels never bleed dark or white edges into the picture
export function addTexture(gpu, id, { width, height, data }) {
	let level = new Uint8Array(data.length)
	for (let i = 0; i < data.length; i += 4) { const a = data[i + 3] / 255; for (let c = 0; c < 3; c++) level[i + c] = data[i + c] * a + 0.5; level[i + 3] = data[i + 3] }
	const mipLevelCount = Math.floor(Math.log2(Math.max(width, height))) + 1
	const texture = gpu.device.createTexture({ size: [width, height], format: "rgba8unorm", mipLevelCount, usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST })
	let w = width, h = height
	for (let mip = 0; mip < mipLevelCount; mip++) {
		gpu.device.queue.writeTexture({ texture, mipLevel: mip }, level, { bytesPerRow: w * 4 }, [w, h])
		const nw = Math.max(1, w >> 1), nh = Math.max(1, h >> 1), next = new Uint8Array(nw * nh * 4)
		for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) for (let c = 0; c < 4; c++) {
			const x1 = Math.min(x * 2 + 1, w - 1), y1 = Math.min(y * 2 + 1, h - 1)
			next[(y * nw + x) * 4 + c] = (level[(y * 2 * w + x * 2) * 4 + c] + level[(y * 2 * w + x1) * 4 + c] + level[(y1 * w + x * 2) * 4 + c] + level[(y1 * w + x1) * 4 + c] + 2) >> 2
		}
		level = next; w = nw; h = nh
	}
	const group = (sampler) => gpu.device.createBindGroup({ layout: gpu.g1, entries: [{ binding: 0, resource: texture.createView() }, { binding: 1, resource: sampler }] })
	const tile = group(gpu.tile)
	gpu.textures.get(id)?.texture.destroy()
	gpu.textures.set(id, { particle: group(gpu.clamp), beam: group(gpu.repeat), mesh: tile, ghost: tile, texture, view: texture.createView() })
}

// Pictures stay on the graphics card, so going back to an effect is quick. Over 1 GB, the ones not used for the longest time go.
export function keepTextures(gpu, keep, limit = 2 ** 30) {
	const size = ({ texture: t }) => t.width * t.height * 16 / 3 // 4 bytes a pixel, and a third more for the smaller copies
	for (const id of keep) { const t = gpu.textures.get(id); if (t) { gpu.textures.delete(id); gpu.textures.set(id, t) } } // the newest go last
	let total = [...gpu.textures.values()].reduce((n, t) => n + size(t), 0)
	for (const [id, t] of gpu.textures) { if (total <= limit) return; if (!keep.has(id)) { total -= size(t); t.texture.destroy(); gpu.textures.delete(id) } }
}

// a camera from a CFrame, as a script sets it
export function cameraFrom({ position, rotation: r }, fov) { const back = [r[2], r[5], r[8]]; return { eye: position, target: sub(position, mul(back, 50)), back, right: [r[0], r[3], r[6]], up: [r[1], r[4], r[7]], fov } }
export function camera({ target, distance, yaw = 0, pitch = 10, fov = 40, eye }) {
	const y = yaw * Math.PI / 180, p = pitch * Math.PI / 180
	const at = eye ?? add(target, mul([Math.sin(y) * Math.cos(p), Math.sin(p), Math.cos(y) * Math.cos(p)], distance))
	const back = unit(sub(at, target), [0, 0, 1]), right = unit(cross([0, 1, 0], back), [1, 0, 0])
	return { eye: at, target, back, right, up: cross(back, right), fov }
}

// Measured in Studio, 2026-12-21. bloom: [threshold, near gain, near size, far gain, far size], sizes as a share of the picture's height
const Stages = {
	// the owner's place "VFX Obsidian Testing"
	obsidian: { sky: "obsidian", floor: "rbxassetid://7850725254", floorAlpha: 1, base: [0.0203, 0.0203, 0.0424], light: [0.586, 0.52, 0.594], floorHaze: 0.001, haze: 0.0049, lit: [0.59, 0.536, 0.654], bloom: [1.2, 1.55, 0.0093, 0.42, 0.0232], contrast: 0.1, saturation: 0.3,
		sun: [0.8225, 0.4749, 0.3129], high: [0.488, 0.459, 0.551], low: [0.485, 0.452, 0.543], beam: [0.111, 0.107, 0.104], shine: [0.027, 0.027, 0.025], fog: [0.142, 0.16, 0.219] },
	// Roblox's own Baseplate template, without its stud pattern (owner, 2026-12-21): floorAlpha 0.11 brings that back
	baseplate: { sky: "baseplate", floor: "rbxassetid://6372755229", floorAlpha: 0, base: [0.15, 0.15, 0.15], light: [1.01, 1.18, 1.58], floorHaze: 0.00018, haze: 0.0008, lit: [2.641, 2.756, 3.31], bloom: [2, 1.2, 0.008, 0.4, 0.02], contrast: 0, saturation: 0,
		sun: [-0.5583, 0.7276, -0.3987], high: [0.309, 0.451, 0.72], low: [0.337, 0.37, 0.393], beam: [1.504, 1.559, 1.795], shine: [0.54, 0.56, 0.625], fog: [0.2, 0.28, 0.36], shade: [0.157, 0.25, 0.405] },
	// flat test walls: what one layer really looks like
	black: { flat: [0, 0, 0], sun: [0.5, 0.8, 0.4], high: [0.45, 0.45, 0.45], low: [0.45, 0.45, 0.45], beam: [0.55, 0.55, 0.55], lit: [1, 1, 1], bloom: [2, 1.2, 0.0062, 0.42, 0.0155] },
	tan: { flat: [177, 162, 123], sun: [0.5, 0.8, 0.4], high: [0.45, 0.45, 0.45], low: [0.45, 0.45, 0.45], beam: [0.55, 0.55, 0.55], lit: [1, 1, 1], bloom: [2, 1.2, 0.0062, 0.42, 0.0155] },
}
export const stageNames = Object.keys(Stages)
export const stageTextures = (name) => (Stages[name].floor ? [Stages[name].floor, `stage:${Stages[name].sky}-sky`] : [])

export function openStage(gpu, name) {
	const look = Stages[name], key = look.sky ? `stage:${look.sky}-sky` : `stage-${name}`
	const flat = (rgb) => ({ width: 1, height: 1, data: new Uint8Array([...rgb, 255]) })
	if (look.flat) addTexture(gpu, key, flat(look.flat))
	if (!look.floor) addTexture(gpu, "stage-floor", flat([0, 0, 0]))
	const group = gpu.device.createBindGroup({ layout: gpu.gSky, entries: [{ binding: 0, resource: gpu.textures.get(look.floor ?? "stage-floor").view }, { binding: 1, resource: gpu.tile }, { binding: 2, resource: gpu.textures.get(key).view }] })
	return { ...look, name, group }
}

// the picture the sun takes, just big enough for everything that casts a shadow: [matrix, how far it reaches in studs]
const boxes = new WeakMap(), castSize = 2048
const kept = new WeakMap()
function sunView(look, casters) {
	const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]
	for (const { data } of casters) {
		let box = boxes.get(data)
		if (!box) {
			box = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]
			for (let j = 0; j < data.length; j += meshFloats) for (let c = 0; c < 3; c++) { const v = data[j + c]; if (v < box[c]) box[c] = v; if (v > box[c + 3]) box[c + 3] = v }
			boxes.set(data, box)
		}
		for (let c = 0; c < 3; c++) { lo[c] = Math.min(lo[c], box[c]); hi[c] = Math.max(hi[c], box[c + 3]) }
	}
	const back = unit(look.sun, [0, 1, 0]), right = unit(cross([0, 1, 0], back), [1, 0, 0]), up = cross(back, right), middle = mul(add(lo, hi), 0.5), reach = Math.hypot(...sub(hi, lo)) / 2 * 1.04 + 0.5
	return [[...[0, 1, 2].flatMap((c) => [right[c] / reach, up[c] / reach, -back[c] / reach / 2, 0]), -dot(right, middle) / reach, -dot(up, middle) / reach, 0.5 + dot(back, middle) / reach / 2, 1], reach]
}

export const inFlight = 12 // Deno answers a finished frame only every ~13 ms, so ask for many at once
export function openTarget(gpu, width, height, look, canvas) {
	const { device } = gpu, U = GPUTextureUsage, use = U.RENDER_ATTACHMENT | U.TEXTURE_BINDING
	const tex = (format, usage, w = width, h = height) => device.createTexture({ size: [Math.max(1, w), Math.max(1, h)], format, usage })
	const row = Math.ceil(width * 4 / 256) * 256, small = [width >> 2, height >> 2]
	const color = tex("rgba16float", use), depth = tex("depth32float", use), b0 = tex("rgba16float", use, ...small), b1 = tex("rgba16float", use, ...small), near = tex("rgba16float", use, ...small), wide = tex("rgba16float", use, ...small), last = tex("rgba8unorm", U.RENDER_ATTACHMENT | U.COPY_SRC, ...(canvas ? [1, 1] : []))
	const buffer = (values) => { const b = device.createBuffer({ size: 48, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST }); device.queue.writeBuffer(b, 0, new Float32Array(values)); return b }
	const plain = device.createSampler({ magFilter: "linear", minFilter: "linear" })
	const group = (a, b, k, c = b) => device.createBindGroup({ layout: gpu.postLayout, entries: [{ binding: 0, resource: a.createView() }, { binding: 1, resource: b.createView() }, { binding: 2, resource: plain }, { binding: 3, resource: { buffer: k } }, { binding: 4, resource: c.createView() }] })
	const [threshold, , nearSize, , wideSize] = look.bloom, reach = (share) => Math.max(share * height / 4, 0.3), views = (list) => list.map((t) => t.createView())
	const finish = buffer([0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0]), uniform = (size) => device.createBuffer({ size, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST })
	const scene = uniform(400), cast = uniform(64), castMap = tex("depth32float", use, ...(look.shade ? [castSize, castSize] : [1, 1]))
	return {
		close() { for (const t of [castMap, color, depth, b0, b1, near, wide, last]) t.destroy(); this.vertices?.destroy() },
		finish, width, height, row, color: color.createView(), depth: depth.createView(), last, look, frame: 0,
		post: [
			["bright", group(color, color, buffer([0, 0, threshold, 0]))], ["blur", group(b0, color, buffer([1, 0, 0, reach(nearSize)]))], ["blur", group(b1, color, buffer([0, 1, 0, reach(nearSize)]))],
			["blur", group(b0, color, buffer([1, 0, 0, reach(wideSize)]))], ["blur", group(b1, color, buffer([0, 1, 0, reach(wideSize)]))],
			["finish", group(color, near, finish, wide)],
		],
		postViews: views([b0, b1, near, b1, wide, last]),
		scene, cast, castMap: castMap.createView(), canvas,
		sceneGroup: device.createBindGroup({ layout: gpu.g0, entries: [{ binding: 0, resource: { buffer: scene } }, { binding: 1, resource: castMap.createView() }, { binding: 2, resource: gpu.castTest }] }),
		castGroup: device.createBindGroup({ layout: gpu.gCast, entries: [{ binding: 0, resource: { buffer: cast } }] }), reads: canvas ? [] : Array.from({ length: inFlight }, () => device.createBuffer({ size: row * height, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ })),
		depthGroup: device.createBindGroup({ layout: gpu.g2, entries: [{ binding: 0, resource: depth.createView() }] }), vertices: null,
	}
}

// Draws one frame: onto the target's canvas, or promising its RGBA pixels. Never have more than inFlight promises open.
// grade: what the script's ColorCorrection effects add on top of the stage's own
export async function render(gpu, target, draws, cam, floor = 0, grade = { contrast: 0, saturation: 0, brightness: 0, tint: [1, 1, 1] }) {
	const { device, pipes } = gpu, { width, height, look } = target, read = target.reads[target.frame++ % inFlight], none = [0, 0, 0]
	const near = 0.1, far = 5000, ty = Math.tan(cam.fov * Math.PI / 360), tx = ty * width / height
	const { eye, right: r, up: u, back: b } = cam, A = far / (far - near)
	const clip = [r[0] / tx, u[0] / ty, -b[0] * A, -b[0], r[1] / tx, u[1] / ty, -b[1] * A, -b[1], r[2] / tx, u[2] / ty, -b[2] * A, -b[2], -dot(r, eye) / tx, -dot(u, eye) / ty, dot(b, eye) * A - near * A, dot(b, eye)]
	const casters = look.shade ? draws.filter((d) => d.casts) : [], [cast, reach] = casters.length ? sunView(look, casters) : [Array(16).fill(0), 0]
	device.queue.writeBuffer(target.scene, 0, new Float32Array([...clip, ...eye, look.haze ?? 0, ...r, tx, ...u, ty, ...b, floor, near, far, cam.target[0], cam.target[2], ...look.lit, 0, ...(look.base ?? none), look.floorAlpha ?? 0, ...(look.light ?? none), look.floorHaze ?? 0, ...look.sun, look.floor ? 1 : 0,
		...look.high, 0, ...look.low, 0, ...look.beam, 0, ...(look.shine ?? none), 0, ...(look.fog ?? none), 0, ...(look.shade ?? none), reach, ...cast]))
	if (reach) device.queue.writeBuffer(target.cast, 0, new Float32Array(cast))
	device.queue.writeBuffer(target.finish, 0, new Float32Array([look.bloom[1], look.bloom[3], (look.contrast ?? 0) + grade.contrast, (look.saturation ?? 0) + grade.saturation, ...grade.tint, grade.brightness, grade.blur ?? 0, 0, 0, 0]))
	const { sceneGroup } = target

	// what never moves goes to the graphics card once
	for (const d of draws) if (d.keep && !kept.has(d.data)) { const b = device.createBuffer({ size: d.data.byteLength, usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST }); device.queue.writeBuffer(b, 0, d.data); kept.set(d.data, b) }
	const fresh = draws.filter((d) => !d.keep), size = fresh.reduce((n, d) => n + d.data.byteLength, 0), place = (p, d) => (d.keep ? p.setVertexBuffer(0, kept.get(d.data)) : p.setVertexBuffer(0, target.vertices, d.offset, d.data.byteLength))
	if (size && (!target.vertices || target.vertices.size < size)) {
		target.vertices?.destroy()
		target.vertices = device.createBuffer({ size: size * 2, usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST })
	}
	let offset = 0
	for (const d of fresh) { d.offset = offset; device.queue.writeBuffer(target.vertices, offset, d.data); offset += d.data.byteLength }

	const e = device.createCommandEncoder()
	const pass = (view, more = {}) => e.beginRenderPass({ colorAttachments: [{ view, loadOp: "clear", storeOp: "store", clearValue: [0, 0, 0, 1] }], ...more })
	let p
	if (reach) {
		p = e.beginRenderPass({ colorAttachments: [], depthStencilAttachment: { view: target.castMap, depthLoadOp: "clear", depthClearValue: 1, depthStoreOp: "store" } })
		p.setPipeline(pipes.cast); p.setBindGroup(0, target.castGroup)
		for (const d of casters) { place(p, d); p.draw(d.data.length / meshFloats) }
		p.end()
	}
	p = pass(target.color, { depthStencilAttachment: { view: target.depth, depthLoadOp: "clear", depthClearValue: 1, depthStoreOp: "store" } })
	p.setPipeline(pipes.back); p.setBindGroup(0, sceneGroup); p.setBindGroup(1, look.group); p.draw(3)
	const show = (d) => {
		p.setPipeline(pipes[d.kind]); p.setBindGroup(0, sceneGroup); p.setBindGroup(1, gpu.textures.get(d.texture)[d.kind])
		place(p, d)
		if (d.kind === "particle") p.draw(4, d.data.length / particleFloats)
		else p.draw(d.data.length / (d.kind === "beam" ? ribbonFloats : meshFloats))
	}
	for (const d of draws) if (d.kind === "mesh") show(d)
	p.end()
	p = e.beginRenderPass({ colorAttachments: [{ view: target.color, loadOp: "load", storeOp: "store" }], depthStencilAttachment: { view: target.depth, depthReadOnly: true } })
	p.setBindGroup(2, target.depthGroup)
	for (const d of draws) if (d.kind !== "mesh") show(d)
	p.end()
	target.post.forEach(([pipe, group], i) => { p = pass(target.canvas && pipe === "finish" ? target.canvas.getCurrentTexture().createView() : target.postViews[i]); p.setPipeline(pipes[pipe]); p.setBindGroup(0, group); p.draw(3); p.end() })
	if (target.canvas) return device.queue.submit([e.finish()])
	e.copyTextureToBuffer({ texture: target.last }, { buffer: read, bytesPerRow: target.row }, [width, height])
	device.queue.submit([e.finish()])
	await read.mapAsync(GPUMapMode.READ)
	const all = new Uint8Array(read.getMappedRange()), out = new Uint8Array(width * height * 4)
	for (let y = 0; y < height; y++) out.set(all.subarray(y * target.row, y * target.row + width * 4), y * width * 4)
	read.unmap()
	return out
}
