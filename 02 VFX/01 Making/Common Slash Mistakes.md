---
tags: [vfx, library]
---
# Common Slash Mistakes

Read this **before building any slash** (owner, 2026-12-09, P-204). Add every new mistake the same day: what went wrong, how it showed, and the fix. The goal is to get close to right first time, without going back.

| # | Mistake | How it showed | Fix | Found in |
|---|---|---|---|---|
| 1 | Flat layers (Orientation **VelocityPerpendicular**) with **Speed 0** | The whole arc, wind arc and any flat layer were **invisible** in the playtest; only sparks showed. | Use **Speed 0.1** on every flat layer, as the owner's Navy Ink and Azure X arcs do. | NEW-022 v1 |
| 2 | **Disc** shape, Outward, on a flat part, to spray sparks | Sparks shot **straight up** (along the part's up axis), not out round the slash. | Don't use Disc for in-plane spray. See #3 and #7. | NEW-022 v2 |
| 3 | **Cylinder** surface, Outward, on a flat part | Sparks flew flat but **mostly to one side**. | Not good enough for a sword slash (#7). Use the in-plane spread method below. | NEW-022 v3/v4 |
| 4 | Dark **backing** arc (`13805828128`) at full opacity from frame 1 | Its first flipbook frame showed as a **dark broken blob** before the arc formed. | Start the backing transparent (0 → 1, 0.12 → 0.25) and give it EmitDelay 0.02. | NEW-022 v2 |
| 5 | **Wind arc growing from size 0** at the slash centre | Read as a **separate ring** growing out of the middle, not part of the swing. | Start the wind at the arc's size (about 11) and grow it only a little; or make it trail the arc (same Rotation/RotSpeed). | NEW-022 v2 |
| 6 | Needle sparks too big and bright (size 2.2, Brightness 6) | **Large white blobs** that drew the eye away from the arc. | Size ~1.2–1.4, Brightness ~4. Keep them thin. | NEW-022 v1–v3 |
| 7 | Sword-slash sparks going one way | Owner: "in a sword slash, sparks should always fly all around" (P-203). | Spray all the way round in the slash plane. Check from above on video. | NEW-022 feedback |
| 8 | Trusting **EmitDelay on a Part or Attachment** | Forge reads EmitDelay **per emitter** only. | Put EmitDelay on every emitter itself. | Slash study (SL-03, SL-04) |
| 9 | Guessing a texture's **flipbook grid** | (N-007) Wrong grid = broken animation. | Use the grid the owner's own effect uses for that texture (`study/slashes-2026-12-09/textures.jsonl`), or count the frames in the preview. | NEW-021, N-007 |
| 11 | **VelocityParallel** texture drawn sideways, with Rotation 0 | The Tip's blade glint stood **across** the blade: from the side a tall white spike. | Most streak/needle textures are drawn horizontal: give VelocityParallel layers **Rotation 90**, as the needle sparks have. Check one frame from the side. | NEW-022 v5/v6 |
| 12 | Fixing the wrong layer | I shrank the Tip flare, but the spike was the TipEdge (#11). | Before changing a layer, find which layer makes the problem: play the suspects in different colours, or one at a time. | NEW-022 v6 |
| 13 | Tip **started at the centre** and pointed outward (ended 7 studs out on a size-12 arc) | Owner: the attachment must move forward to the **edge of the VFX**. The tip sat inside the arc, not on it. | Put the tip on the arc's **front edge**: straight ahead of the centre (-Z of the root), about **0.85–0.9 × the arc's particle Size** out, with the blade laid **along** the arc. See "The Tip" below. | NEW-022 v7, owner |
| 14 | Tip too small once it was on the edge (star 3, flare 3) | It was lost against the bright arc. | The owner's tips are big: Prism's tip slash is size 13 with a size-15 glow; Crimson's tip shards are 19–21. Use roughly the arc's size for the tip streak and about half of it for the star and flare. | NEW-022 v8 |
| 15 | Judging the tip's size by eye, alone on the stage | Owner: "the tip is way too small, compared to the references" (even after #14). | Play a reference tip next to mine on the same stage, same camera, and match its size before showing the owner. Or copy and recolour an existing tip (P-205). | NEW-022 v9, owner |
| 16 | Iterating on my own part after it missed the first time | NEW-022's own tip took v5–v9 and was still too small; the owner's recoloured tip worked in one try. | After one missed try, recommend the owner's existing piece, recoloured (P-207). | NEW-022, owner |
| 10 | Not playing it **twice** | The first Emit in a playtest can run before textures are loaded. | Emit once to warm up, wait ~1.5 s, then record. | NEW-022 |

## Methods that worked
- **The arc (owner: "the arc is perfect", NEW-022).** It is built from these layers:
  - Backing: the blue-baked arc `13805828128`, deep blue, LightEmission -1, ZOffset -0.5, delay 0.02.
  - Body: `13805841956`, the main colour, Brightness 10.
  - Echo: the same texture, near-white, 65% transparent, slower RotSpeed.
  - FlashEdge: `17325373335`, white → main colour, RotSpeed 550, life 0.22.
  - CoreEdge: `17325409764`, white.
  - Glint: the rainbow `17834345230`, tinted dark grey.
  - Bloom: soft glow `12160798454`.

  All are flat at Speed 0.1, Rotation ~100, size ~12.
- **Recording:**
  1. Copy the effect into ReplicatedStorage in Edit.
  2. Start the playtest.
  3. On the client, clone it, anchor it, PivotTo the stage and pin the camera.
  4. Play it the Forge way.
  5. Record two angles (above and side).
  6. Make frame sheets with `active_sheets2.py`.

## Spraying sparks all round in the slash plane (tested, NEW-022 v5)
Tested 4 settings side by side, one colour each, filmed from above:
- **Works:** an Attachment tilted like the arc, `EmissionDirection = Front`, `SpreadAngle = (0, 180)`. Sparks go out all the way round, flat in the slash plane.
- `Right` + `(0, 180)` also goes all round.
- `(180, 0)` makes a vertical fan, not a flat one: wrong.
- Needles use `Orientation = VelocityParallel`, `Rotation = 90`.

**Default tip (owner, P-205):** copy and recolour `Slash [TipOnly] / Crimson Blade Flare` at its own sizes, on the front edge, laid along the arc. NEW-022 v10 does this; its own-made tip (below) was too small.

## The Tip (P-202; researched in the owner's slashes, NEW-022 v9)
**Every full slash has a tip** (owner). The `Slash [TipOnly]` folder (Crimson Blade Flare) is the tip kit on its own. Crimson Slash + Hit uses that same kit (same Impact and shard textures) as its tip.

**Where the tip goes**: one point on the arc's **front edge**, straight ahead of the centre (-Z of the root):

| Slash | Arc particle size | Tip distance | Ratio |
|---|---|---|---|
| Navy Ink | 8–9 | 7.5 (StarA1) | 0.88 |
| Prism Burst | ~10 | 8.0 (Attachment2) | 0.8 |
| Crimson Slash + Hit | ~23.5 | 20.6 (Part + 4 attachments) | 0.88 |
| Violet Crescent | 12–13.6 | 9–10 (3 shard attachments) | ~0.75 |
| NEW-022 Sky Slash | 12 | **10.5** | 0.875 |

**What a tip holds:** a burst at that point, timed with the arc or just after (delay 0–0.1):
- a streak or blade glint laid along the arc;
- a star or flare;
- a glow;
- sparks and shards flying out.

The tip pieces are big, about the arc's size (see #14). Crimson's tip part (1.8 x 7.1 x 3.7) lies across the forward line, along the swing.

**NEW-022's tip:**
- An invisible Part 1.4 x 7 x 1.4, at `Root * Angles(0,0,15°) * (0,0,-10.5) * Angles(0,0,90°)`, so it lies along the arc's front.
- `TipMid` holds `TipEdge`: `18118860997`, size 12, VelocityParallel, **Rotation 90**, Speed 0.1.
- The Part holds `TipGlints`: 8, size 1.6, Rotation 90, speed -30 to 30.
- `TipEnd`, at the centre of the Part, holds:
  - `TipStar` 6;
  - `TipFlare` 8;
  - `TipBloom` 7;
  - `TipSpecks`.
- Delay 0.07–0.1.
