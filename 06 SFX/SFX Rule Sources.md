---
tags: [sfx, reference]
---
# SFX Rule Sources

Where the rules of sound effects come from, and what each one says. Read 2026-12-14. **Owner rules always win** ([[SFX Rules]], SFX Preferences).

## Where to look
| Source | What it is | Trust |
|---|---|---|
| [GANG IESD Mix Reference Levels v03.02 (2015)](https://www.audiogang.org/wp-content/uploads/2015/04/IESD-Mix-Ref-Levels-v03.02.pdf) | The Game Audio Network Guild's loudness standard, agreed with Sony, Microsoft and Nintendo | **Industry standard** |
| [Designing Sound: Loudness in game audio (2013)](https://designingsound.org/2013/02/loudness-in-game-audio/) | How the loudness standard came about, how to measure it | Good, dated |
| [Roblox: Sound design (Beyond the Dark)](https://create.roblox.com/docs/en-us/resources/beyond-the-dark/sound-design) | Roblox's own case study: buses, ducking, variety | **Official Roblox** |
| [Roblox: Sound docs](https://create.roblox.com/docs/sound) and [Sound groups](https://create.roblox.com/docs/sound/groups) | How Sounds, groups and effects work | **Official Roblox** |
| [Violet Recording: designing SFX for games](https://violetrecording.com/how-to-design-sound-effects-for-games/), [weapon sounds](https://violetrecording.com/how-to-design-weapon-sounds/), [Splice: weapon sound](https://splice.com/blog/?p=16617) | Sound designers' layering method | Practitioner blogs: methods, not standards |
| [The Game Audio Tutorial (book, ch. 8)](https://www.oreilly.com/library/view/the-game-audio/9781351016414/chapter08.xhtml) | Textbook: layering, transient staging, frequency slotting | Book (not read in full) |

## The rules

### Loudness (GANG IESD standard)
- **Mobile/handheld games: -16 LUFS average** (±2 LU), loudness range 10-15 LU. **Console: -24 LUFS** (±2).
- **True peak never above -1 dBTP.**
- Measured with ITU-R BS.1770 over 30+ minutes of real play, so it's the *whole game mix*, not one sound.
- For us: most Roblox players are on phones, so the game as a whole should land near **-16 LUFS**. Single skill sounds are rendered louder (-14) and turned down in game (Volume 0.6 + the SFX group).

### Building one sound (layering)
- Build every sound from **roles**: **transient** (the sharp attack), **body** (its character), **sub** (low weight), **detail** (mechanical bits, sparkle), **tail** (reverb, debris, distance).
- **Line the transient and body up on the same instant** so they fuse into one hit; small shifts between them change how big and punchy it feels.
- **Frequency lanes:** give each layer its own band (low / mid / high) and EQ out the overlap, so layers don't mud each other.
- **Variation:** repeated sounds get random pitch; swapping one layer or rebalancing gives new variants from the same build.
- **Stacked sounds** (many rocks, many hits): turn each one down, so the total is loud without being harsh.
- **Big things:** pitch the source down, then add reverb.
- **Check on small speakers** (phone): punchy on good speakers can be harsh on a phone.

### Mixing in Roblox (official)
- Use **SoundGroups by category, nested, ranked by importance**: ability sounds above environment. Assign with the `SoundGroup` property (parenting does nothing). Group Volume multiplies its sounds (0 to 10).
- **Duck** less important groups with a `CompressorSoundEffect` side-chained to the important one (threshold -80 to 0 dB, attack/release 0.001 to 1 s, ratio 1 to 50). Never copy compressor settings between projects.
- A sound parented to a part or Attachment is 3D; in Workspace or SoundService it is everywhere. Use the `RollOff` properties (EmitterSize/MinDistance/MaxDistance are deprecated).
- Looping beds: two loops of different lengths stay fresh longer (6 s + 5 s repeat only every 30 s).
- Note: Roblox now calls SoundGroups "discouraged" in favour of the newer **audio objects** (docs/audio/objects). Check before building a new mix system.

## How the skill uses this
[[SFX Designer Skill]] step 6 (recipe) uses the layering rules; step 7 (measure) checks true peak, bands and sync; the game-wide -16 LUFS target needs a full-match recording to measure.

Back to [[SFX Start Here]]
