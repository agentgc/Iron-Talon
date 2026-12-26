# Iron Talon: Air Combat
3D behind-the-jet dogfighting in the browser. Phone and desktop. No build step, no accounts, no tracking, no keys.

**Run it:** any static host. GitHub Pages works as is. To try it on your computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

| File | What it is |
|---|---|
| `index.html` | The whole game |
| `assets/` | Terrain, cloud, water and explosion textures. **The game needs this folder.** |
| `vendor/three.r128.min.js` | Three.js r128 (MIT, license beside it) |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline play and Add to Home Screen |
| `tools/` | Source that made the textures. Not needed to play |
| `docs/` | Checklist, honest limits, v2 analysis |

**Releasing a change:** edit `index.html`, then bump the version in `sw.js` (`iron-talon-3.0.0`) so returning players get it.

**Going back to v2:** in GitHub, open the commit list, find the v3 commit and revert it, then set the version in `sw.js` to something new such as `iron-talon-2.0.1` so phones drop the v3 copy. Saves work either way.

**Remaking the textures (optional):** needs gcc, Python, numpy, scipy and Pillow. In `tools/`: compile `bake.c` (command is in the file), run it once each for `canyon`, `island`, `cloudsea`, `clouds`, `boom` with a matching output folder, then `python3 pack.py RAWFOLDER ../assets`.
