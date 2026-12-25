---
tags: [sfx, reference, cinematic]
---
# Cinematic SFX Rules

How film and trailer sound designers make things feel **huge**. Use it for ults, cutscenes, summons, boss intros and big reveals. Normal skills use [[Perfect SFX]]; owner rules win over everything ([[SFX Rules]], SFX Preferences). Read 2026-12-14; sources at the bottom.

> [!tldr] TL;DR
> - **Contrast beats loudness.** A split second of near-silence before the hit makes it feel bigger than turning it up.
> - **Build up, then pay off:** riser → (tiny gap) → hit on the exact frame → long dark tail.
> - **Save the biggest hit for the end.** Don't peak early, and don't fill every second.

## The cinematic toolkit
| Sound | What it is | How it's built |
|---|---|---|
| **Hit / impact** | The payoff | Layers with one job each: sharp transient on top, mid body, sub for weight, attacks lined up. Start low (kick, taiko, cut the highs), add metal or orchestral percussion on top, then a long dark reverb tail. |
| **Braam** | The huge low horn blast | Long, loud low brass note around C1-C2, stacked an octave apart (C0 / C1 / C2), each layer a slightly different sound. Distortion moving on one layer, slowly pitched down, reverb on the group, sub underneath. |
| **Riser** | Builds tension into the hit | A few seconds long, pitch and filter climbing, wobble getting faster. Pair a pitched riser with a noise riser. Its peak lands **exactly** on the hit frame. |
| **Whoosh** | Speed and movement | Filtered noise with pitch and volume moving; panned across the screen with the motion; placed just before an impact to sell its speed. |
| **Sub drop** | Weight you feel | A falling sine under a hit. Sub under every big hit, but the **deepest** sub only on the key ones; high-pass the rest or the low end turns to mush. Short fade-in so it punches without a click. |
| **Reverse swell** | Sucks you into the hit | A reversed sound whose end is lined up on the hit point, with a 2 ms fade at the end. |
| **Drone / bed** | Tension underneath | A low pad that slowly swells (filter and volume moving); it ducks for a split second under each hit. |

## Rules
### Timing
- Mark every picture accent (cut, flash, impact, logo, ult name) and put hits and drop-outs **on those frames**.
- Frame-accurate: 2-3 frames off the picture already sounds sloppy (our sync check flags 80 ms, about 2 frames at 30 fps).
- Riser peak = hit frame. A whoosh ends where the impact starts.
- Tiny fades of a few milliseconds on every cut so nothing clicks.

### Contrast and silence
- Pull everything out for a split second before the big hit: it feels louder **without using more volume**.
- A sharp drop in level right before a blast is what makes it land.
- Don't overuse silence or contrast, or it stops working.

### Shape of a whole moment
- Waves: quiet start → rising middle (risers, braams) → biggest, most layered impact at the climax.
- **Don't peak early.** Save the largest hit for the final button.
- **Don't fill every second.** Wall-to-wall sound leaves nothing to contrast against.

### Layering, EQ and space
- Several layers that the brain fuses into one sound; balance them, don't max them all.
- EQ each low layer separately; carve space so sub and hits don't fight the music's low end.
- Distortion adds overtones: EQ and compress after it. EQ bass-heavy hits **before** reverb.
- Long, dense, dark reverb tails on hits and booms make them cinematic, but use reverb in moments, not everywhere.
- Use the stereo field: pan layers, move whooshes with the action.
- Compress the parts, limit the whole.

## For the game
- **Ults and cutscenes** get the full toolkit: riser into the ult name, a beat of near-silence, then a braam + layered hit + sub drop on the impact frame, and a long tail. Duck the music for the hit.
- **Normal skills** stay short ([[Perfect SFX]]): no braams or long risers on every cast, or the battlefield becomes wall-to-wall noise and the ults stop feeling special.
- Mobile speakers have almost no sub: the hit must still read from its mid and high layers ([[SFX Rule Sources]]).
- ElevenLabs can make each piece (prompt one element at a time: "single cinematic braam, low brass, C1, 3 seconds, no music").

## Sources
- [Ableton: high-impact sounds for movies and trailers](https://www.ableton.com/en/blog/learn-how-to-make-high-impact-sounds-for-movies-and-trailers/) (hits, braams, risers)
- [Violet Recording: sound design for trailers](https://violetrecording.com/sound-design-for-trailers/) (structure, sub drops, risers, silence)
- [Krotos: trailer sound design tips](https://www.krotosaudio.com/trailer-sound-design-tips-tricks/) (contrast, riser then cut)
- [MusicRadar: widescreen cinematic sound design tips](https://musicradar.com/how-to/8-widescreen-cinematic-sound-design-tips) (reverb, EQ order, reverse sounds)
- [Sound On Sound: sound design for visual media](https://www.soundonsound.com/techniques/sound-design-visual-media-radio) (silence before impact, frame accuracy, fades)
- [Boom Library: trailer sound design tips](https://www.boomlibrary.com/?p=263157), [Walter Murch on worldizing (Kottke)](https://kottke.org/20/01/worldizing---how-walter-murch-brought-more-immersive-sound-to-film) (background)

These are working sound designers' methods, not formal standards; the numbers are starting points.

Hits and explosions in detail: [[Impact and Explosion SFX Rules]].

Back to [[SFX Start Here]]
