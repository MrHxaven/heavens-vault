---
tags: [vfx, library]
---
# How to make a new effect

Follow these steps in order, every time the owner asks for a VFX. Say what you are doing at steps 1 to 3 before you build, in a few lines.

## 0. Ask the owner how to make it (P-007)

**Unit kits (P-217): existing effects first.** Read `OWNER_SWAPS.md`, then search the owner's effects (other units' kits, the OS library, `OWNER_PICKS.md`, Toolbox) and show 2-3 existing candidates side by side, recommended first. Every "use X" / "change Y" the owner gives goes in `OWNER_SWAPS.md` the same day.

Before building, ask (AskUserQuestion, or the wrap-up box when the owner may be on Remote Control):
- **Remake + recolour** an existing effect: name the 1–3 candidates from the owner's libraries (studied ones first, with a video or frames), and what would change (colour, size, timing).
- **Make my own**: an original effect built from studied traits (steps 1–4 below). **Read `MAKING_MY_OWN.md` first** and run its review (section 6) before sending.

**Slashes:** read `COMMON_SLASH_MISTAKES.md` first (P-204) and add any new mistake the same day.
**Explosions:** ask the owner the questions in `Handbook/VFX/Explosion Questions.md` (vault: Explosion Questions) first, each with my suggested answer. Then read `COMMON_EXPLOSION_MISTAKES.md` and aim for the owner's favourites, Ember Shock Blast (was Boom) and White Axe Slam (was AxeSlam) (`study/explosions-2026-12-09/`). Add any new mistake the same day.

**Hits / M1 impacts:** read `COMMON_HIT_MISTAKES.md` and `study/hits-2026-12-09/STUDY.md` first (HT-01 to HT-13, with TECHNIQUES.md). Aim for the owner's favourites, Violet Shard Hit (HT-01) and Crimson Void Welt (HT-02). A projectile's hit is a separate effect (P-209): build it from this study.

**Projectiles:** read `COMMON_PROJECTILE_MISTAKES.md` and `study/projectiles-2026-12-09/STUDY.md` first (PR-01 to PR-20, with TECHNIQUES.md). Aim for the owner's favourite, Crimson Lightning Spear (PR-02, `effects/Crimson Lightning Spear.md`).

**Slashes (P-202):** also ask whether to add a **Tip** (the weapon tip/edge flare, like SL-03 Crimson Blade Flare) so it's a full slash: make my own tip, recolour an existing one, or no tip.

**First try missed? (P-207):** if my own part doesn't work on its first watched try, the second try copies and recolours an existing owner piece for that part (Recommended), instead of a second try of my own.

**Recommend (P-206):** in every one of these questions, put the option I think gives the best result first, marked (Recommended), with one line saying why.

Keep asking while making it: after the brief (palette and look), and after the first watched draft. Don't save every question for the end.

## 1. Turn the request into a brief

Write down:

| Field | Question |
|---|---|
| Type | explosion, slash, aura, projectile, impact, beam, trail, charge-up, environmental, or another |
| Style | anime, stylized, realistic, magical, sci-fi, ... (several tags may apply) |
| Theme | fire, ice, lightning, shadow, holy, poison, ... (separate from style) |
| Scale | size in studs, and what it is attached to |
| Duration | one-shot length, or looping |
| Gameplay use | who sees it, from what camera, how many at once, what it must tell the player |

If the request leaves a field open, pick the most likely value, say so, and carry on. Ask about anything that changes the look (see step 0); guess only small details.

## 2. Apply the owner's recorded preferences

Read `PREFERENCES.md`. Apply every entry whose scope covers this job. Do not apply an effect-specific entry to a different effect.

## 3. Retrieve 2 to 4 references

0. Grep `OWNER_PICKS.md` / `catalog/owner_ratings.jsonl` first: owner Praised (manual before sorted), then Good, and read any OWNER FEEDBACK. Never suggest an `Ignore` effect. Watch it yourself before trusting the gallery's type or video (owner 12-10).
1. Grep `catalog/catalog.jsonl` for the type, style, theme and techniques. Studied effects come first because their look is known.
2. If that gives fewer than 2 good matches, grep `catalog/inventory.tsv`, then `TEMPLATES.md` and `refs/`.
3. If a needed reference has not been studied, study it first (see `ACCESS.md`): read it, watch it on the preview stage, and save a breakdown. If there is no time, use it as a **read-only** reference and say so.

Then state, for each reference: **which traits you take** and **how you transform them**. Traits are things like timing shape, layer roles, shape language, contrast method. Never take a whole effect.

## 4. Build one coherent effect

- **Original work.** Design the layers for this effect. Do not stack complete existing effects.
- **Forge-compatible** (owner rule P-001): emitters on Attachments; `EmitCount`, `EmitDelay`, `EmitDuration` on every emitter; Beams and Trails carry `EmitDelay` and `EmitDuration`; Sounds carry `Delay`; smooth Size and Transparency curves; clear layer names.
- **Assets:** use texture and mesh ids read from the owner's places or from `zonito_catalogue.tsv`. Preview a texture before relying on it. If nothing fits, name the missing asset. Never invent an id.
- **Where it goes:** a separate folder, never inside the originals.
  - In the reference place or a workshop place: `Workspace["Claude VFX"]`, one Model per effect.
  - In a game place: follow that place's convention. In the game match place, effect prefabs live under `ReplicatedStorage.Assets.VFX`. Check how neighbouring effects are triggered, attached and cleaned up before adding one, and tell the owner which Packages changed.

## 5. Expose controls

Put these attributes on the effect's root so the owner, or a script, can change the whole effect in one place:

| Attribute | Meaning |
|---|---|
| `FX_Scale` | size factor, 1 = as built |
| `FX_TimeScale` | duration factor, 1 = as built, 2 = twice as long |
| `FX_Intensity` | density and brightness factor, 1 = as built |
| `FX_Color` | main colour |
| `FX_Direction` | for directional effects: the axis the effect travels or faces |

`tools/vfx_controls.lua` applies them to **every** layer together:

| Control | What changes together |
|---|---|
| Scale | Size keypoints, Speed, Acceleration, attachment offsets, beam widths and curve sizes, trail widths, light Range |
| TimeScale | Lifetime, `EmitDelay`, `EmitDuration`, beam `Duration`, trail Lifetime, flipbook framerate |
| Intensity | `EmitCount`, Rate, Brightness, light Brightness |
| Color | hue of every layer's colour keypoints, keeping each layer's own lightness and saturation offsets, and leaving near-white and dark layers as they are |

It keeps the as-built values in attributes, so a control can be set again without drift.

## 6. Verify

**First in the viewer** (P-016): `tools/vfx-viewer/README.md`. Look at the sheet, `--parts`, and both stages, and fix it there. Only then copy it into Studio, where you check it once with real Forge.

Watch the new effect on the preview stage (`tools/vfx_stage.lua`) and save the frames.

| Check | Question |
|---|---|
| Silhouette | Is the shape clear at the game's camera distance and angle? |
| Timing | Do anticipation, main action and follow-through read as separate beats? |
| Palette | Does the colour match the brief and the owner's preferences? |
| Motion | Do streak directions, spread and stretch point the way the effect moves? |
| Readability | Can the player still see the unit or target? Is the centre blown out? |
| Cleanup | Does every layer end? Is anything left enabled, or left in Workspace? |
| Against the references | Does it carry the traits it was meant to take? |

Refine and re-check. **If playback is not possible, say the visual result is unverified.**

## 7. Hand over and record

- Tell the owner where the effect is, what it is built from, which controls it has, and what was verified and what was not.
- When the owner gives feedback, save the specific correction and its **scope** in `PREFERENCES.md` the same day. If the effect missed the style, add a "What not to do" entry.
- When the owner accepts an effect, add it to `catalog/made.jsonl` with its frames and references.

**Missing knowledge (P-009, owner 2026-12-09):** if the effect type, style or a needed texture is not covered by my studies, stop and ask the owner for a reference effect, or at least a texture. Do not improvise past what I have learned.
