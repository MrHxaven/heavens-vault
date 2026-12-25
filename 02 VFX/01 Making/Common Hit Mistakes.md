---
tags: [vfx, library]
---
# Common Hit Mistakes

Read this **before building or studying any hit (M1) effect**. It is the hit twin of `COMMON_SLASH_MISTAKES.md`, `COMMON_EXPLOSION_MISTAKES.md` and `COMMON_PROJECTILE_MISTAKES.md`. Found during the hit study (`study/hits-2026-12-09/`, 2026-12-09).

| # | Mistake | How it showed | Fix | Found in |
|---|---|---|---|---|
| 1 | Filming a hit from too far | At 14 studs the kit hits were a few pixels and over in 0.2 s; nothing could be read. | Film hits close (camera ~6 studs for kit hits, 12–18 for bigger ones, 40 for Welt) and cut 30 fps sheets. | HT-03 to HT-10 |
| 2 | Finding bursts by camera cuts or a plain background diff | Cut detection found no cuts on the dark sky; a plain diff counted the stars and grid as activity, giving one 16 s "event". | Gate on bright pixels *and* change (`max>120` and diff `>40`), count >300 pixels, and merge gaps under 12 frames. | all |
| 3 | Gating on brightness for a dark hit | Sword Hit (dull red blood, Brightness 1) was caught a frame late. | For dark or unlit hits, lower the brightness gate or use the known emit time. | HT-10 |
| 4 | Keeping the test label | Each kit Part has a BillboardGui with the hit type's name; it shows in game. | Disable or delete the BillboardGui when using a kit hit. | HT-03 to HT-10 |
| 5 | Studying a duplicate again | blueFW, orangeFW and starsplosion were already EX-10 and EX-11. | Compare names, layer counts and textures with the catalog before watching; note duplicates and skip them. | dup. of EX-10/EX-11 |
| 6 | Making every hit glow white | The bright kit hits read as light; the owner's favourites read heavier because they go dark. | For a heavy hit, fade to near-black at LightEmission 0, or cut a void with LightEmission -3. | HT-01, HT-02 |
| 7 | A hit with no direction | Kit sparks go every way, so the hit's direction is lost. | Add one directed spray (small spread, or a rotated attachment) pointing the way the attack went. | HT-01, HT-10 |
| 8 | Reading fractional EmitCount as a mistake | Violet Shard Hit has EmitCount 0.34, 1.64, 8.32. | These come from Forge's scaling (`BaseEmitCount`). On my stage I rounded them; check Forge before copying exact counts. | HT-01 |
| 9 | Copying a reference's flipbook layout onto a different use | I used 82753688755156 as small sparks with the 2x2 layout copied from Violet Shard Hit. The sheet is really 4x4, so each spark showed a clump of 4 frames (owner spotted it on a skill, 12-09). | Count the sheet's frames yourself for every flipbook you use (N-007), even when a reference sets it; the reference may use the wrong grid on purpose for a different look. | NEW-026 |
| 10 | Copying a close-up hit's timing into the game | NEW-026's hit used Violet Shard Hit's lives (flash 0.1, shock 0.2, spray ≤0.35 s) and was over in ~0.35 s; owner 12-09: "hit effects are too fast". | Follow P-211: the whole hit reads for ~1 s (flash 0.2-0.3, ring ~0.4, sparks 0.4-0.7, dust 0.8-1.2 s). | NEW-026 |

## Methods that worked

- **Recording hits:**
  1. Copy the hits into `ReplicatedStorage.ClaudeStageCopy` in Edit.
  2. Start the playtest.
  3. On the client, clone one, anchor it, move it by translation to the stage, and disable its BillboardGui and emitters.
  4. Wait 0.6 s, then emit each emitter after its `EmitDelay` attribute, using its `EmitCount` attribute.
  5. Play several hits 2–3 s apart in one video, under 30 s.
- **Sheets:** `python tools/vfx-study/hit_bursts.py <video> <outdir> "<names,comma>" [crop]` finds each burst and saves one 30 fps strip per hit. The first event may be the camera move, so check the count.
- **Textures:** `python tools/vfx-study/texture_sheet.py <structure dump> <out.jpg>` fetches every texture in a dump from the thumbnails API and labels it with the layers that use it.
- **Every side:** film each hit from the front, side, back and top (`_G.ClaudeHit(name, dist, angle)`, several shots per 30 s video). Burst detection fails once the camera moves, because the background changes; cut by time instead with `python tools/vfx-study/angle_sheets.py <video> <outdir> <t0> <spec.json>`, taking t0 from one burst you can find.
- **All textures:** `python tools/vfx-study/texture_pages.py vfx-library/study <batch>` makes pages of every texture that has no look note yet (any batch), plus `all-tex-index.tsv`. Write the looks by page number and add them with `python tools/vfx-study/add_looks.py <batchDir>` (stdin: `n<TAB>kind<TAB>look`). `gen_study.py` reads the looks of every batch.

- NEW-038 Deadeye · Opaque corners on 12718516710 and 13560395718 showed black squares. Check indexed alpha and test on pale ground. Replaced with 18303512091 and 18281460865.
