---
tags: [vfx, guide]
---
# Perfect VFX

For unit kits, begin with Owner swaps and [[P-217]]. Check [[P-216]] for motion and [[P-218]] before changing an existing effect. Finish with Match review.

The guide for making an effect that's right the first time. Rules: [[VFX Rules]]. Start each new effect from the [[VFX Brief]] template.

## The three beats (every effect)
Common game-VFX practice (owner remembered it 12-09; sources below):
1. **Anticipation**: the wind-up that warns the player. Its length is set by gameplay.
2. **Impact / climax**: the hit. Most layers, biggest size, highest contrast and saturation. Save the brightest flash for this instant.
3. **Dissipation**: the fade. Low contrast, low opacity, and short, so it doesn't distract once the effect is over.

Sources: [80.lv: VFX for games explained](https://80.lv/articles/vfx-for-games-explained/) · [VFX Apprentice: League of Legends VFX style guide tips](https://www.vfxapprentice.com/blog/10-league-of-legends-vfx-design-tips) · [Riot VFX style guide (PDF)](https://nexus.leagueoflegends.com/wp-content/uploads/2017/10/VFX_Styleguide_final_public_hidpjqwx7lqyx0pjj3ss.pdf)

## 0. Ask how to make it (P-007)
- [ ] Ask the owner first: **remake + recolour an existing effect** (name the candidates, show a video) **make my own**, or a **mix** of both (recoloured existing pieces + my own layers)?
- [ ] Slash? Read `vfx-library/COMMON_SLASH_MISTAKES.md` first (P-204). Sword-slash sparks fly all round (P-203).
- [ ] Explosion? Read `vfx-library/COMMON_EXPLOSION_MISTAKES.md` first, and compare with Ember Shock Blast and White Axe Slam (the owner's favourites, were Boom and AxeSlam).
- [ ] Slash? Also ask whether to add a **Tip** (weapon tip/edge flare) so it's a full slash (P-202).
- [ ] In each question, mark the option I think gives the best result as (Recommended), with why (P-206).
- [ ] My own part missed on its first try? Recommend a recoloured existing owner piece instead (P-207).
- [ ] Keep asking while building: after the brief, and after the first watched draft.

## 1. Brief (write it before building)
- [ ] **Type**: explosion, slash, aura, projectile, impact, beam, charge-up, ... → open its type folder in [[Effects by Type]] for real examples (filled by the new study).
- [ ] **Theme + palette**: 2 to 3 colours plus a dark. Take the unit's own colours first (its existing effects, its model).
- [ ] **Gameplay size**: the radius or length that does damage. **The effect must fill it**; the first a unit draft was half its 7-stud circle.
- [ ] **Camera**: matches are seen from high and far. Test at that distance, not close up.
- [ ] **Beats**: anticipation (wind-up), action (burst), follow-through (fade). Write each beat's time.
- [ ] **Who it's for**: the character's lore and personality (`lore/units.md`).

## 2. Preferences
- [ ] Read [[VFX Preferences Index]]; apply only entries whose scope covers this job.

## 3. References (2 to 4)
- [ ] Search the studied effects by type, theme or technique (in [[Effects by Type]] once the new study is in).
- [ ] Find textures: start in Textures Start Here (once the new study is in), then grep `vfx-library/zonito_catalogue.tsv` by name, then **preview every texture** before using it; names are only hints.
- [ ] Write, for each reference, **which trait you take and how you change it**.

## 4. Build
- [ ] Original layers; clear layer names.
- [ ] `EmitCount` / `EmitDelay` / `EmitDuration` on every emitter; `FX_Scale`, `FX_TimeScale`, `FX_Intensity`, `FX_Color` on the root.
- [ ] **Flipbooks: open the texture and count its frames yourself.** The Zonito catalogue's grid column is often wrong. Set FlipbookLayout to match and fit Lifetime to the frames (N-007).
- [ ] Ground decals: `VelocityPerpendicular`, Speed 0.01, EmitCount 1.
- [ ] **Area emitters (Cylinder/Box spread) go on the Part, not an Attachment**; an Attachment emits from one point.
- [ ] Solid 3D shapes (spikes, rocks, ice) are **meshes risen with `VFXService.Rise`**, not flat particles. Particles can't look solid from a high camera.
- [ ] Dark layers: dark colour + `LightEmission` 0, not negative light.
- [ ] In a match: the server calls `VFXService.Burst/Rise/Indicator`; the client plays it (Forge emit).

## 5. Look at it (freeze frames)
- [ ] Watch it in the Showcase (Skills) or on the preview stage (`tools/vfx_stage.lua`).
- [ ] **Freeze a moment**: emit, then set each emitter's `TimeScale = 0` after N seconds, then screenshot. Do this for every beat.
- [ ] **Pin the camera** with `RunService:BindToRenderStep` (priority Last + 10), otherwise the game camera moves it back.
- [ ] Check one layer at a time when something looks wrong: emit only that layer.

## 6. Quality check
| Check | Ask |
|---|---|
| Silhouette | Is the shape clear from the match camera? |
| Size | Does it fill the hit area exactly, matching the indicator? |
| Beats | Can you see wind-up, burst and fade as separate moments? |
| Palette | 2 to 3 colours + a dark; nothing off-palette; no light blue in UI parts. |
| Readability | Can you still see the unit and enemies? Is the centre a white blob? |
| Texture read | Does any texture turn into blobs or dots at game size? (The Skull Circle's dots read as red discs; swapped for a spiked ring.) |
| Cleanup | Does every layer end, and is nothing left in Workspace? |

## 7. Hand over and record
- [ ] Tell the owner what it is, what it's made from, what was watched and what wasn't.
- [ ] Record it in `vfx-library/made/NEW-xxx-name/record.md`, bump "Next free" in INDEX.
- [ ] Feedback goes into [[PREFERENCES]] the same day, with its scope.
- [ ] Rerun `python tools/obsidian/build_handbook.py` to refresh the vault.

## Lessons from past effects
- **a skill (NEW-021), owner review:** "the spike idea is good, but this is horrible vfx design. Your not using the flipbook correctly." Flipbook grids were wrong, and the design was a pile of layers with no single idea (N-007).
- **a skill (NEW-021), while building:** too small for the hit circle at first; dot textures read as discs; Cylinder emitters on an Attachment came from one point; flat bone-spike particles were swapped for the unit spike mesh in bone colour.
- **Fire Meteor (NEW-020):** "meteor" meant fire, not a better ice version (P-111, N-006).
- **a unit an ultimate:** when the owner names a reference ("exactly like 3dos"), match its structure, not just its look (P-108).
- **a unit floor aura:** "comes out too slow" meant it should **burst open**, not fade in sooner (P-115 → P-116).

## Big moves: change, quiet, blast, chunks

Learned from a reference Heaven sent (2026-12-24, a [Roblox effect by Venomec](https://www.youtube.com/watch?v=NjpCQmGyq6s)).

1. **Change before power.** A thin ring draws itself and closes, then the light catches. An orb never just appears.
2. **Quiet before the blast.** Everything turns to dust and goes darker, with one or two lightning strikes.
3. **The blast.** Nearly nothing for a tenth of a second, then white.
4. **Chunks.** The blast breaks into pieces that fly past the camera and shrink.
