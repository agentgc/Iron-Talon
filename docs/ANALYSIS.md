# v2 notes: what was wrong in version 1
Measured by running commit f011247 in Chrome. "Broken" changes how the game plays. "Cosmetic" only changes how it looks.

## Broken (all fixed)
| Problem | Evidence | Fix |
|---|---|---|
| Slow phones played in slow motion | 180° turn took 2.8 s at 60 fps, 5.6 s at 15 fps | Extra physics steps down to 10 fps; same time at 15, 30, 60, 120 fps |
| Enemies were almost harmless | A pilot who never fired survived the full 150 s in 59 of 60 runs across all three difficulties | Enemies match speed, lead shots, hit harder; shield heals slower and later |
| Restarting leaked memory | 3D models in memory went 261 to 1,092 after 10 restarts | Models built once and shared; 20 restarts add none |
| Pause button covered FLARE in portrait | Screenshot, 390×844 | Moved to top right |
| Flares did nothing when many effects were on screen | Decoy was tied to a capped particle | Decoys always register |
| Enemies and missiles could stall when the target was directly behind | Math error in the turning code | Replaced with a proper rotation |
| Keyboard could not press menu buttons with Space | Space was blocked everywhere | Blocked only in flight |
| Keys could stick after switching windows | No handling for lost focus | Inputs clear |
| No 3D library meant a blank page | One outside CDN, no message | Local copy, then hash-checked CDN, then a clear message |

## Cosmetic (all fixed)
- Jet camo looked near white: textures skipped color correction.
- Compass drew over the hull bars in portrait.
- Portrait jet filled 78% of the screen width.
- Mint HUD text was hard to read on the orange sky.
- Enemies were about 10 pixels wide at fighting range.
- Button font setting was invalid, so buttons used a default font.
- Clouds looked like rounded boxes.

## Still true
- **No loops.** Climb and dive stop at about 63°. This is the original arcade flight model, kept on purpose. Full loops would need a new flight and camera model.
- **City buildings have stretched windows** and you cannot collide with them.
- **You cannot crash into the ground.** The game pulls you up.
- **One player only.** Scores stay on the device; there is no online leaderboard.
- **Scores can be edited** by anyone who edits their own save file. Fine for a solo game.
