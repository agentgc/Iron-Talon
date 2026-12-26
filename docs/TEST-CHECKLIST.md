# Test checklist, v3

## Already tested (automated, desktop Chrome with software graphics)
- [x] Flight path matches v2 exactly: 4 scripted flights, 2 jets, 60 and 30 fps, with burner, brake, roll
- [x] Bot finished missions 1, 2, 3, 4, 5, 8, 10 on Easy, Normal and Hard, and reached wave 6 of Endless (fully upgraded top jet)
- [x] v2 save loads whole in v3; v3 save opens in v2
- [x] Random input on all 4 jets, 3 views and 6 quality levels: no errors
- [x] 24 restarts add no graphics memory
- [x] Two-finger touch: steering while firing. View button. Flight school finishes
- [x] Quality control steps down and recovers (fed fake frame times)
- [x] Runs with: no HDR, no edge smoothing, old WebGL 1, assets folder missing (warns, still plays)
- [x] Loads and starts a mission with the server off
- [x] Sound levels measured: no clipping, mute is silent
- [x] Screenshots at 390x844, 844x390, 1280x720

## NOT verified: needs a real phone
Turn on **Settings > Show frame rate** first.

**Speed and heat**
- [ ] iPhone: play mission 1 for 3 minutes. Note fps and the "auto n/6" number
- [ ] Pixel: same
- [ ] Mission 3 (city) and a big fight, same numbers
- [ ] 10 minutes: does it get too hot, or drop quality step by step?
- [ ] Cockpit view on each phone (it draws more)

**Picture**
- [ ] No black screen, flicker, or blocky water on iPhone
- [ ] Enemies still easy to spot
- [ ] Clouds do not hide too much of a fight
- [ ] Night mission readable in daylight
- [ ] G dimming feels good, not annoying (G-force effect)
- [ ] No motion sickness in cockpit (Camera roll, Screen shake)

**Sound** (nobody has listened to it yet)
- [ ] Engine, burner, gun, missile, explosion, on speaker and headphones
- [ ] Lock tone and missile warning are still easy to hear
- [ ] Cinematic or Classic: which do you prefer?

**Hosting**
- [ ] After upload the menu shows the new jet (reload once if the old one appears)
- [ ] Your progress is still there
- [ ] Airplane mode from the Home Screen icon
