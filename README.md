# Iron Talon: Air Combat
3D behind-the-jet dogfighting in the browser. Phone and desktop. No build step, no accounts, no tracking, no keys.

**Run it:** any static host. GitHub Pages works as is. To try it on your computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

| File | What it is |
|---|---|
| `index.html` | The whole game |
| `vendor/three.r128.min.js` | Three.js r128 (MIT, license beside it) |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline play and Add to Home Screen |
| `docs/` | Analysis, test checklist |

**Releasing a change:** edit `index.html`, then bump the version in `sw.js` (`iron-talon-2.0.0`) so returning players get it.
