---
tags: [sfx, skill]
---

# sfx-designer (owner's own skill, 2026-12-14)

Claude cannot hear. Everything here exists to make up for that: the picture gives the timing, `measure` gives loudness, frequency balance and sync, and **the owner's ears give the final verdict**. Never call a sound "good" yourself; say what was measured and send the video.

Toolbox: `python "<this folder>/scripts/sfx.py" <command>` (Python 3 + ffmpeg only). Run `selftest` after any change to it.

| Command | What it does |
|---|---|
| `study <video> [--start --end] --out DIR` | Finds visual events (sudden motion/flash) and makes a contact sheet, 4 frames a second with timestamps. |
| `render <recipe.json> <out.ogg> [--measure]` | Builds the sound from a JSON layer recipe. |
| `measure <audio> [--events E.json --at S] [--spectrogram P.png]` | Loudness (LUFS), true peak, low/mid/high balance, onsets, and how far each onset sits from the nearest visual event. |
| `align <video> <clip> [--start --length]` | Finds where a known sound plays inside a recording. **Unreliable when other sounds play** (12-14: fooled in every skill recording); prefer logging the cast time when filming. |
| `mux <video> <audio> <out.mp4> --at S [--keep 0.3]` | Puts the sound on the video, optionally keeping the original audio quietly. |

## Rules (always)
- **Sources:** ElevenLabs output (owner's plan) and layers already in `Downloads\UI Sounds\skill-sfx\lib`. **Never** ripped or commercial sounds (`SFX\Combat`, Souls/Sekiro, Sound Ideas). Freesound only with the owner's OK per sound, CC0 preferred, credit CC-BY.
- **Uploads** only from `(a file on Heaven's computer) UI Sounds\` (the Roblox upload tool refuses other folders). Never publish the game without the owner's OK.
- Reuse first: an existing layer costs nothing; a new ElevenLabs take costs 8 credits. Never re-run a generation to "retry".
- After owner feedback, write it in `Handbook/SFX/SFX Preferences.md` the same day and rebuild the vault.

## Workflow
1. **Get the silent clip.** Owner's file, or record the skill in a safe Showcase Play test (video_capture on the Client; Studio must not be minimized). Recordings do include game audio. **Log the cast time** (server ms vs the manifest's `creation_timestamp_ms`) so the sound can be placed exactly.
2. **Study.** `study` the clip, then open the contact sheet and name each event: *wind-up, release, travel, impact, linger*. Events are found by motion; a slow glow may not register, so check the sheet.
3. **Interview** (AskUserQuestion, 2-4 questions, skip if the owner already said): style (hybrid game-cinematic / anime crisp / realistic), reference sound or game, weight (light, medium, huge), anything that must be heard (a voice, a specific material).
4. **Brief**, one line per event: role, materials, and the three bands to cover: **low** thump (<150 Hz), **mid** body (150 Hz-2 kHz), **high** crack/sparkle (>2 kHz).
5. **Gather.** Existing layers first (`layers.json` lists each with its kind: `swell` builds up, `hit` is the transient, `tail` lingers). New ones from ElevenLabs: one short sound per prompt, say "single", "no music", give the length.
6. **Recipe.** Build from roles: **transient** (attack), **body** (character), **sub** (weight), **detail** (sparkle, mechanics), **tail** (reverb, debris). Industry and Roblox rules with sources: `Handbook/SFX/SFX Rule Sources.md` (vault: SFX Rule Sources). **Ults, cutscenes, summons, boss intros:** use `Handbook/SFX/Cinematic SFX Rules.md` (riser into a beat of near-silence, braam + layered hit + sub drop on the impact frame, long dark tail, biggest hit last); normal skills stay short. **Hits and explosions:** `Handbook/SFX/Impact and Explosion SFX Rules.md` (hit = crack >1 kHz + body + sub 30-60 Hz falling over 200-400 ms, all on the contact frame; explosion = before / core with crackle 2-5 kHz, mid mass, sub 40-120 Hz / after; skill explosions use the small recipe, under 1 s). Rules of thumb:
   - Transient and body start on the same instant so they fuse; stacked copies get turned down so the total isn't harsh; big things are pitched down, then reverbed.
   - Hit transients land on the impact frame, 0-20 ms *before* the visual peak; a swell ends on the impact; tails start with the impact.
   - At most ~6 layers per beat. Cover all three bands.
   - Repeated layers get different pitch (0.93-1.07) so they never sound copy-pasted.
   - Light sounds (coins, chimes, sparkles) may be thin in the low band on purpose; physical hits need weight: add a sub-thump (a boom pitched ~0.7, lowpass 150 Hz, about -8 dB) under the last hit.
   - Shape with the chain: hits `compress` + `bass` + light `distort`; swells `highpass` 120 Hz; magic and holy hits a `reverb` tail.
6b. **Coverage (owner rule 12-15: the SFX covers everything).** Every visible moment gets a sound: each strong motion event from `study` needs a layer starting within 0.2 s before / 0.1 s after it, and anything that flies (cards, arrows, shots) gets a travel whoosh from launch to hit. `study` only sees sudden motion, so also check the contact sheet for slow movement.
7. **Render + measure.** True peak must stay under -1 dBTP (GANG standard). The whole game mix should average about -16 LUFS (GANG mobile target), so single sounds render at -14 and are turned down in game. Fix every warning: sync more than 80 ms off, a band 18 dB thinner than the rest, true peak above -1 dBTP, very quiet.
8. **Mux and send** the video (SendUserFile). Say what was measured, mark the sound itself **unheard by Claude**, and ask the owner to listen.
9. **Ship** (the game skills): edit the recipe, render into `out/`, rebuild the sheets, re-upload only the changed sheet, update `GameBehavior.SkillSounds`, save, ask before publishing. Details: `specs/sfx/README.md`.

## Recipe format
```json
{
 "master": {"lufs": -14, "glue": true, "boost_db": 0},
 "layers": [
  {"src": "lib/wind_gust.wav", "at": 0.0, "dur": 0.8, "gain_db": -3, "chain": [{"op": "highpass", "freq": 120}]},
  {"src": "lib/boom_big.wav", "at": 0.68, "dur": 2.5, "pitch": 0.95,
   "chain": [{"op": "compress"}, {"op": "bass", "gain_db": 4, "freq": 90}, {"op": "distort", "drive_db": 8}]},
  {"src": "lib/rock_debris.wav", "at": 0.72, "dur": 1.5, "gain_db": -4}
 ]
}
```
Master: `lufs` target, `glue` bus compressor, `boost_db` extra push into the -1.5 dB limiter (Vorbis adds ~0.5 dB) for spiky sounds that stay quiet. Layer fields: `src`, `at` (seconds after the cast), `start` / `dur` (cut from the source), `gain_db`, `pitch` (also changes speed), `fade_out`, `chain`. Chain ops: `highpass`, `lowpass`, `bandpass` (freq, width_oct), `bass` / `treble` (gain_db, freq), `distort` (drive_db), `compress` (threshold, ratio, attack_ms, release_ms), `reverb` (taps_ms, decay, tail), `reverse`, `fade_in` (d).

Source: `tools/sfx-designer/` (installed at `~/.claude/skills/sfx-designer`). Back to [[SFX Start Here]]
