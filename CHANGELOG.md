# Changelog

## 3.0.5 Ultra-realism, phone-safe
- Lighting: sky/ground hemisphere bounce matched to each mission (jet undersides pick up terrain colour); softer shadow radius on the lower tiers.
- Terrain/water: near-ground micro normal + albedo detail and micro wave detail, upper graphics tiers only (tier 4+/6) — lower tiers and the governor are untouched. Grazing sky sheen on flat land.
- Sky/clouds: stars twinkle at night; clouds get warm forward-scatter when looking toward the sun.
- Jets/post: tighter clearcoat and canopy reflections, brighter player paint env response; highlights desaturate gently before ACES so sun and explosions clip like film, not neon.
- No new render passes, draw calls, textures or downloads. Performance tiers/governor unchanged.

## 3.0.4
- Scenery ships as real files under `assets/`; the multi-MB base64 script payload is gone, so boot parses far less. Service worker runtime-caches scenery after first load.

## 3.0.3 Ultra-realism pass (shipped in 3.0.4)
- PBR: clearcoat physical paint/canopy/accent on player jets, true normal map from panel relief, capped anisotropy; cockpit, combiner glass and mirrors physical.
- Sky/clouds: forward-scatter horizon glow, finer cirrus layer, cloud vertical shading (dark bases, lit tops), stronger silver lining.
- Terrain: GGX-style sun glint + slope AO on land, cloud-sea glint, and your jet's projected shadow on ground/sea/city/cloud deck, fading with height. Height fog/haze unchanged.
- Post: aspect-correct vignette, split-tone grade (cool shadows, warm highlights), tier-gated sharpening on top of existing ACES/bloom/rays/grain.
- Performance: shadow map size + PCF-soft follow the auto tier (512/1024/2048); governor also watches p90 hitches, drops two tiers when badly behind, and persists the auto tier. Fly now path unchanged.

## 3.0.0 Realism pass
Built on the v2 code in this repo (commit 927bb47). Flight, enemies, damage, missions, prices, grades and medals are unchanged. Saves carry over, and a v3 save still opens in v2.

### World
- Sky computed from real light-scattering math for each mission's sun. Haze takes its color from the sky behind it.
- Clouds are ray-marched ahead of time and relit live. Flying into one whites out the view and shakes the jet.
- Canyon carved by simulated rain, with baked sun shadows. Ocean has islands, shallows, surf, waves and sun glitter. Night city has thousands of buildings, traffic, a river and a cratered moon. The cloud deck is now real relief.
- Fixed from v2: stretched city windows, clouds that tilted with the camera.

### Jets
- New models for all jets: shaped bodies, airfoil wings, intakes, nozzles, weapons, lights. Same spans and hit sizes.
- Paint with panel lines, rivets, wear, soot and markings. Metal and glass reflect the actual sky. Your jet shadows itself.
- Afterburner with shock diamonds, wing-tip trails, vapor over the wings in hard turns, contrails up high.
- The escort transport now looks like a transport.

### Combat effects
- Fireballs that cool into smoke, sparks, burning debris with smoke trails, a flash that lights your jet.
- Continuous missile smoke trails instead of puffs.

### Camera and film look
- Two cockpit views (V key or the round button): full cockpit with working displays, or a clear view with no frame.
- G meter, dimming edges in long hard turns, buffet, head movement.
- Bloom, light shafts, lens flare that hides when the sun is covered, heat haze, color grade per mission.

### Sound
- New Cinematic set: layered engine, burner, cannon, missile, distance-delayed explosions with echo, enemy fly-bys, muffled cockpit, breathing under G. The v2 set is still there as Classic.

### Settings added
View, G-force effect, Film effects, Sound design.

### Performance and hosting
- Six quality levels rebuilt for the new graphics. Auto still moves between them, and measures your device again on first run.
- Start-up check picks a simpler path on devices that cannot do the full one.
- New `assets/` folder (5 MB), stored for offline play. All made for this game by the code in `tools/`; no outside art.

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
