---
tags: [start]
---
# Claude And Codex

Heaven's best results come from **two AIs working together**. Claude leads and knows these notes. Codex paints pictures, builds models and thinks along. You only talk to Claude: it asks Codex by itself.

> [!warning] Some things need Codex
> Claude can't do everything in this vault alone. Without Codex you miss these:
>
> | | Who | Why |
> |---|---|---|
> | **SFX** | 🟢 **Codex** | Sounds are Codex's job here. Claude can't hear and can't make a sound by itself. It only plans which sound goes on which frame, and layers sounds you already have. (With an ElevenLabs account connected, Claude can make them there) |
> | **Painting pictures:** references, concept art, storyboards, materials | 🟢 **Codex** | Claude can't paint. It can only describe the picture |
> | **Detailed 3D bodies:** bosses, monsters | 🟢 **Codex** is best | Claude can build simple ones with Sculta or Blender |
> | **Animation, VFX, cutscenes, fixing poses** | 🟠 **Claude** | These notes are written for it. Codex gives a second opinion |

## Who does what
| Codex | Claude |
|---|---|
| **Paints the reference picture** (monster, weapon, storyboard) | Asks you which one you like |
| Builds the detailed 3D body around the skeleton | Makes the skeleton and the moves |
| Turns your one line into a whole scene, so nothing is left to guess | Animates that scene |
| Looks at Claude's work and says what is weak | Checks it, fixes it, and shows you |

## Set it up once
1. Install **Node.js** (https://nodejs.org).
2. Install Codex (about 490 MB):

```powershell
npm install -g @openai/codex
```

3. Sign in with your own ChatGPT account. A browser window opens, and this part is yours:

```powershell
codex login
```

Every question to Codex counts toward your ChatGPT plan.

## Just say it
> Let Codex make the sounds for this video. Read the SFX skill first.

> Ask Codex what it thinks of this pose.

> Let Codex paint three versions of this monster and show me.

> Let Codex write the whole scene for a 10 second sword fight, and show me before you animate.

## For Claude: how to talk to it
Check first: `codex --version` and `codex login status`.

| You want | Command |
|---|---|
| **A question or an opinion.** It can read, not change anything | `codex exec --sandbox read-only --skip-git-repo-check "your message"` |
| **To go on in the same talk** | `codex exec resume --last "your answer"` |
| **To show it pictures** | add `-i picture.png` |
| **To let it make files** | `codex exec --sandbox workspace-write --skip-git-repo-check -C "My Work/monster" "Read JOB.md and do it"` |
| **Its last answer as a file** | add `-o answer.md` |

- **It waits for more input** if nothing closes it. In Bash put `< /dev/null` at the end. In PowerShell start with `$null |`.
- It can take minutes. Give it time, run it in the background, and tell the person that you are waiting for Codex.
- **Long jobs go in a file:** write `JOB.md` with the goal, the limits, the exact files you need back, and "look at your own renders next to the reference, be harsh, fix the worst thing, at least 4 times".
- Give it **its own folder**. Never let both of you change the same file.
- Never use the options that switch off its approvals and sandbox.
- **Don't just believe it.** Open what it made and check it yourself. Show the person what Codex said when it matters.
- Send no private things: names, passwords or keys.
