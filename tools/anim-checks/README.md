# Animation Checks, an add-on

Heaven's own check scripts. They read an animation and say where something looks wrong: legs, arms, jumps, stops, spikes, fights.

> **It helps, but it makes the Animation Viewer very confusing.** You get more boxes, more numbers and more warnings on the screen. Learn the viewer without it first. You can switch it off again at any time.

## Set it up
It needs Python and three packages: `python -m pip install numpy scipy pillow`. Claude: ask before installing.

| What you want | Type in the vault folder |
|---|---|
| Check one animation, the viewer stays simple | `python tools/anim-checks/run.py "tools/anim-viewer/live/My Move.json"` |
| The same, and you know the frames of the hits | `python tools/anim-checks/run.py "tools/anim-viewer/live/My Move.json" 24,50` |
| Fill the **Scores** and **Fighting mode** boxes in the viewer | `python tools/anim-checks/run.py viewer` |
| Empty them again | `python tools/anim-checks/run.py off` |

Close the viewer and open it again after `viewer` or `off`.

## Fast, and easy on your PC
All 23 checks on the 2 second Snap take about 1.6 seconds (it was 5.4). `helper.py` keeps one Python on, instead of starting 23 of them. It starts by itself with the first check, runs at low priority, uses no CPU while it waits, and turns itself off after 15 minutes. Turn it off right away: `python tools/anim-checks/helper.py stop`.

## Good to know
- **A finding means: look there.** It is not always wrong. Heaven's own Snap, the example, gets 8 findings.
- **No finding does not mean it is good.** Watch it yourself.
- **The % is a hint, never a judge.** 40% = probably needs work, 100% = the best of Heaven's own clips.
- **Fighting mode guesses** which punch, block or dodge it sees. It is wrong sometimes.
- Every number comes from animations on **Claude's R6 rig** (`tools/ClaudeR6.blend`). On a rig with other sizes they do not fit.
- Two of Heaven's checks are not here, because they need Heaven's private pose library.

## More scripts, one at a time
Run them inside this folder. The first line of each file says what it does.
- `punch_frames.py`: wind-up, strike and carry-on of a hit, in frames
- `arm_trail.py`: draws the trail of a fist
- `exaggeration.py`: how far the body goes in a hit
- `stop_go.py`: does a fight stop, go, stop, go?

**For Claude:** use `run.py film.json` on your own drafts as much as you like, that changes nothing in the viewer. Only run `run.py viewer` when the person asks for it.
