# Changelog

## 2.0.0
Built on the existing index.html (commit f011247). Same jets, prices, upgrades, medals and mission order. Existing saves carry over.

### Flight
- Turning eases in and out instead of snapping. 180° at cruise: 2.45 s (was 2.8 s).
- New brake: 1.9 s for a 180. Afterburner turns wider: 3.1 s.
- Speed is the same on slow and fast devices. Before, 15 fps meant half-speed play.
- Jet takes 22% of screen width in landscape (was 27–32%) and 41% in portrait (was 78%).
- Wind streaks, speed-based view width, smoother shake, afterburner rumble.
- Touch stick base follows the thumb. BURN is tap on/off. BRAKE added. MISSILE and GUN are the big buttons.
- Barrel roll now sidesteps.
- Optional aim assist and auto-fire (both on for touch: high assist, auto-fire on).
- Settings: turn speed, stick sensitivity, center softness, invert, self-leveling, jet size, speed effect, camera roll, shake, button size and side, HUD size and color, enemy paint, graphics, vibration. All reachable from Pause.

### Combat and HUD
- Camo colors fixed (textures were being washed out to near white). New hard-edged patterns.
- Enemies are larger, brightly painted by type, outlined, and leave tinted trails. "Realistic" paint is a setting.
- Lock ring fills up, turns red, then LOCK and a steady tone. MISSILE button turns red when locked.
- Gun lead circle, SHOOT cue, hit and kill markers, HIT / MISS / SPLASH, damage direction arc.
- Missile warning beeps faster as it closes and shows distance.
- HUD text outlined and on dark plates. Layouts for portrait, short landscape and desktop.
- New sound: engine, wind, guns, explosions, launches, lock tone. Mute button in flight (M).

### Missions and enemies
- Enemies keep up with you, lead their shots, fire in bursts, and take turns attacking.
- Interceptors hit and run, aces drop flares, bombers run with a tail gun, the boss has two phase changes.
- Timed strike now has bombers to catch. New Endless mode, Free flight, and 8-step flight school.
- Briefings, S/A/B/C grades, bonuses, best per mission, top 10 scores.
- Shield refills and hull is patched a little between waves.
- Pause works from flight with Restart and Settings. Short countdown on resume.
- Save file download, copy and load. Scores as CSV. Loaded saves are checked and cleaned.

### Performance and hosting
- Automatic quality control (6 levels) with manual override.
- About a third as many draw calls (132 down to 45 in the same mission).
- Memory leak on restart fixed.
- Three.js is served from this repo. Works offline after the first visit.
