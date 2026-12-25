---
tags: [vfx, library]
---
# Common Projectile Mistakes

Read this **before building or studying any projectile**. It is the projectile twin of `COMMON_SLASH_MISTAKES.md` and `COMMON_EXPLOSION_MISTAKES.md`. Found during the projectile study (`study/projectiles-2026-12-09/`, 2026-12-09).

| # | Mistake | How it showed | Fix | Found in |
|---|---|---|---|---|
| 1 | Playing an **unanchored** projectile part in a playtest | Red Spark Shot (was Small Quality / Projectile) fell out of the world and vanished from the place. | Stage an anchored copy (`ReplicatedStorage.ClaudeStageCopy`) and move it with CFrame. In game, move it with CFrame/tween or set its network owner; never let gravity take it. | PR-11 |
| 2 | Moving a **Model** by its pivot when the visible part is elsewhere | Ice Glow Meteor's model moved, but the rock stayed off camera: the pivot is far from the Sphere. | Move the part that holds the emitters (the Sphere), or check `GetBoundingBox` against the pivot first. | PR-20 |
| 3 | Leaving the body part visible | Blazing Fireball's ball is Transparency 0 and stays after the fire fades; Flaming Arrow's union at Transparency 0.9 shows as a grey box. | Body parts at Transparency 1, or hide/destroy the part when the particles stop. | PR-05, PR-07 |
| 4 | Warning about EmitCount on a projectile's **flight** layers | I said Water Orb Burst's EmitCount 1000 could spawn ~10,000 particles. Owner (2026-12-09): projectiles are always emitted, so that never happens. | Projectile flight layers run on Rate (Enabled); their EmitCount is not used. Only the off impact layers are emitted once. | PR-10 |
| 5 | Copying an extreme Brightness | Violet Stardust Bolt has one layer at Brightness 5000; it only blows out to white. | Keep Brightness ≤ 50 except one short flash (≤ 100). | PR-04 |
| 6 | Locking every layer | A fully locked shot has no tail: everything rides with the head. | Lock the head layers (core, glow, flare). Leave tail layers unlocked so the particles stay behind. | PR-01, PR-09 |
| 7 | Building the hit burst into the projectile | I first suggested putting the impact inside the projectile. Owner (P-209): the game plays a **separate impact effect** on hit. | Build the projectile without an impact; make the impact as its own effect (M1 effects are the next study). | PR-10 |
| 8 | Recording projectiles with a far camera | At 55 studs the shots were a few pixels; detail was unreadable. | Close side camera (~30 studs), shot flying across the frame. | Study |
| 9 | Recording more than ~30 s in one capture | Studio video capture stops at about 30 s; Blue Triple Darts was cut off. | Split into batches of 7–8 shots at ~3.5 s each. | Study |

| 10 | Calling a projectile's end look an "impact" without checking Enabled | I wrote that Crimson Lightning Spear has a built-in impact. All 17 of its emitters are Enabled: the "impact" was the head layers finishing where it stopped. | Check which layers are off before saying a projectile has an impact. Projectiles are always emitted (owner, 2026-12-09). | PR-02 |

## Methods that worked

- **Fly helper (client, playtest):** strip Scripts, anchor, move along +X past the stage over 18 studs in 2.2 s, then emit the layers that are off (the impact), disable all, wait 1.2 s, destroy. "fall" mode drops from above for meteors.
- **Frame sheets:** `fly_sheets3.py` cuts fixed 3.85 s windows from the first active frame and takes 8 frames per shot.
- **Names:** rename in Studio with the old name kept as an `OldName` attribute, then write the structure dumps with the new names so `gen_study.py` matches them.
