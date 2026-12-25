---
tags: [sfx, reference, impacts, explosions]
---
# Impact and Explosion SFX Rules

How to make hits feel heavy and explosions feel big. Normal skills: [[Perfect SFX]]. Ults and cutscenes: [[Cinematic SFX Rules]]. Owner rules win ([[SFX Rules]], SFX Preferences). Read 2026-12-14; sources at the bottom.

> [!tldr] TL;DR
> - Every hit is **three layers on the same instant**: crack (high), body (mid), sub (low).
> - Every explosion is **before → core → after**: air whoosh, then crack + mass + sub + crackle, then debris and a tail that fits the place.
> - In a game it fires dozens of times: **short, tight, phone-readable**. The hit must work without its sub.

## Impacts (hits)
### The three layers
| Layer | Job | Typical source | Where it sits |
|---|---|---|---|
| **Transient (crack)** | The contact, the snap | Short bright noise burst, snare, crack; cut its tail so only the crack is left | Mostly above 1 kHz |
| **Body** | The meat | Tom, kick, metal, gong, synth; reversed cymbal for a lead-in | Mids (around 200 Hz and up) |
| **Sub** | The weight | One sine whose pitch falls over 200-400 ms, quick decay | 30-60 Hz |
| *(tail)* | Ring or rumble | Short reverb or debris | After the hit |

### Rules
- **Same instant:** all layers start on one downbeat, and the sound lands on the exact frame of visual contact. Late audio makes a hit feel disconnected.
- **Hit-stop:** when the animation freezes for a few frames on contact, the sound fills the freeze; charged attacks freeze longer and get a bigger sound.
- **Build-up:** duck everything else during a wind-up, a rising whoosh builds expectation, then the hit.
- **Reverse lead-in:** trim it so its peak lands just *before* the transient.
- **Saturate** the body and transient for harmonics; **keep the sub dry**; long dark reverb only on the body.
- **Glue, don't squash:** bus-compress gently. Too much compression kills the transient.
- **One band per layer:** two bodies both around 200 Hz cancel each other and turn to mud. Cut rumble below 25 Hz.
- **Games are different from trailers:** trailers let the sub ring 800 ms+; in a game, trim the body to a few hundred ms and keep the sub short, so it doesn't mask other sounds. Long reverb gets tiring because hits repeat dozens of times.
- **Phone check:** the hit must read without the sub (a strong transient and a saturated body).
- **Vary** hits by situation and pitch so repeats don't get boring.

## Explosions
### Anatomy (in order)
1. **Before:** fuse, whistle, countdown, or an air whoosh being sucked in (air displacement).
2. **Blast core** (at least three layers, keyed to the same onset):
   - **sub / low body** 40-120 Hz (scale),
   - **mid mass**,
   - **high crackle / transient** with clarity at 2-5 kHz (power; tame harshness there).
3. **After:** an outward whoosh (blast wave), debris (gravel, glass, shrapnel), secondary blasts, fire, settling dust, echoes.

### Rules
- **The transient is the power.** A flat boom with no crack sounds weak; if only the sub shows the size, the design isn't finished.
- **Keep transient, low end and texture as separate layers**, lined up so they don't cancel; sidechain the sub to the transient so it doesn't smother the crack.
- **Density:** parallel compression or gentle saturation; bass drum or timpani can add power. Use transient shapers sparingly.
- **Size:**
  - **Small:** under 1 s, tight tail, little sub.
  - **Large:** pre-whoosh → impact → shockwave → debris → long tail.
- **Distance:**
  - **Near:** crisp attack, short early reflections.
  - **Far:** the transient goes first; cut above 3 kHz, boost 60-90 Hz, longer reverb with a little pre-delay.
- **Place:** outdoors gives a shorter, drier tail. Streets and rooms give longer tails with audible echoes; trim the low end a little indoors so it doesn't get muddy.
- **Don't make it thunder:** the tail matches the shot.
- **Vary** timing, character and intensity across repeats.
- **Check** it quiet, normal, and on a small speaker.

## For the game
- **Skill hits:** transient + body + short sub, all on the impact frame. Phone-readable, under ~1.5 s (Skill SFX System).
- **Skill explosions:** "small" recipe (under 1 s, tight tail). Save the "large" anatomy for ults and boss moments ([[Cinematic SFX Rules]]).
- In ElevenLabs, generate **one layer per prompt** ("single sharp crack transient, no reverb", "deep sub thump, 0.4 s", "falling gravel debris, 1.5 s") and stack them in the recipe; that's how /sfx-designer builds them ([[SFX Designer Skill]]).

## Sources
- [Violet Recording: how to make impact and hit sounds](https://violetrecording.com/how-to-make-impact-sounds/): layers, sub, processing, game vs trailer
- [Pixflow: explosion sound effects, a complete guide](https://pixflow.net/blog/explosion-sound-effects-a-complete-guide): anatomy, bands, distance, size
- [eXputer: what makes combat hits feel heavy](https://exputer.com/features/what-makes-combat-hits-feel-heavy-action-games/): sync, hit-stop, build-up
- Also seen: [Sonilo explosion guide](https://sonilo.com/ai-music/explosion-sound-effect-guide), [Morphic explosion sounds](https://morphic.com/resources/sounds/explosion-sound-effect), [Bugnet: layering for impact](https://bugnet.io/blog/how-to-layer-sounds-for-impact)
- Could not be read: [Native Instruments trailer impacts](https://blog.native-instruments.com/5-quick-tips-for-epic-movie-trailer-impacts/) (redirected away), [gamedev.net FMOD explosion tutorial](https://gamedev.net/tutorials/audio/music-and-sound-fx/using-fmod-designer-to-create-explosion-sound-e-r2752) (blocked)

These are working sound designers' methods, not formal standards; the numbers are starting points.

Back to [[SFX Start Here]]
