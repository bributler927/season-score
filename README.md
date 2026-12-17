# 162: A Season Sonified

A browser-based tool that turns a baseball team's games into generative music and a synced visualizer — built as one self-contained HTML page (Web Audio API + Canvas, no build step, no external audio libraries).

**Live page:** https://claude.ai/artifact/8upMAP95qckSC1t75Wgqz7
**Entry point:** `index.html` (all CSS/JS inline, single file)

> This README is maintained alongside the code. Whenever the page is changed through Claude, this file is updated in the same pass — see the Changelog at the bottom.

---

## What it does

- **Listen** — play/pause/scrub a generated piece. A canvas visualizer and a live HUD (score, inning, "leading / trailing / tied", walk-off calls) read from the exact same schedule driving the audio, so nothing is pre-rendered.
- **Calendar tab** — the Atlanta Braves' real August 2026 schedule. Click any day to sonify the 7 days starting there; each day carries a small team-colored badge (win = teal ring, loss = crimson ring, dot = away game).
- **Custom tab** — an independent, hand-editable week. Add/remove games, rename opponents, toggle extra innings, pull in whatever's currently playing as a starting point, or clear it and build from scratch. Doesn't touch the calendar's data.
- **Tune the mapping** — two sliders (tempo sensitivity; how many straight losses before harmony drops into the deepest minor) plus a melody-reseed button.

## Data

- `SEASON_GAMES` — the Braves' August 2026 schedule and results, sourced from Baseball-Reference's team schedule and box-score pages.
- Six games (**Aug 7–12**) carry **real inning-by-inning line scores** and a `walkOffFor` flag, pulled directly from Baseball-Reference box scores and cross-checked against ESPN/CBS Sports game recaps.
- Every other date in August has only a final score (no play-by-play was pulled for the full month). Its inning-by-inning "story" is reconstructed by a seeded, deterministic function (`syntheticInnings`) that distributes the known final runs across 9 innings. **This is a plausible sketch, not a record of what actually happened inning-to-inning**, for any date outside Aug 7–12.
- Games built in the **Custom** tab always use the synthetic reconstruction, seeded by date + opponent + score, so a given entry plays the same way every time until you edit it.

## How the sound is built

Each game becomes one measure per inning (not a fixed block), so the music tracks the game's actual shape:

| Game state | Musical treatment |
|---|---|
| We're leading | Major-mode chord progression (cycles through a small I–IV–V–I-style pool); brighter, higher register the longer the lead holds |
| We're trailing | Minor chord pool; drops into a deeper, more dissonant "remote" minor the longer the deficit holds; bass drops an extra octave when the deficit is severe |
| Tied | A third-less "suspended" chord + a sustained low drone, softer dynamics; a dissonant layer creeps in the longer the tie holds |
| Lead change | A short, bright, high "stinger" note fires right as the lead flips |
| Walk-off finish | Everything goes quiet for the first ~60% of the final measure, then one loud chord lands the result — bright/major/high-register for a walk-off win, low-register/dissonant for a walk-off loss |
| Across the week | Each game inside a win streak adds an instrument layer (strings, then a bright lead); loss streaks strip the chords down to bare root-and-fifth |
| Tempo | Set by that game's final run differential (adjustable via the "tempo sensitivity" slider) — a close win can be slower than a lopsided loss |

### Research behind the mapping

- **Eerola, T., Friberg, A., & Bresin, R. (2013). "Emotional Expression in Music: Contribution, Linearity, and Additivity of Primary Musical Cues." *Frontiers in Psychology*.**
  https://pmc.ncbi.nlm.nih.gov/articles/PMC3726864
  Used for: mode (major/minor) as the strongest single cue for happy/sad; tempo as a cue for happy/sad/peaceful; register — low register reads as "scary," high register as happy/peaceful; dynamics — loud reads as "scary," soft as peaceful. This is the basis for tying chord mode to who's leading, dropping bass register during a deep deficit, and pairing the walk-off-loss hit with low register + loud dynamics rather than just "minor key."

- **"What makes a film score frightening? An expert explains the techniques that build tension and make us jump." *The Conversation*, 2023.**
  https://theconversation.com/what-makes-a-film-score-frightening-expert-explains-the-techniques-that-build-tension-and-make-us-jump-216121
  Used for: unresolved/dissonant harmony and drones as a stand-in for ambiguity (tied innings); sudden "stingers" for abrupt reversals (lead changes); silence immediately before a sound to heighten its impact (the hush before the walk-off hit).

## Where things live in `index.html`

| Concern | Function(s) |
|---|---|
| Season data, team colors | `SEASON_GAMES`, `TEAM_META`, `gamesByIso` |
| Real vs. reconstructed per-inning data | `getInnings`, `syntheticInnings`, `hashSeed` |
| Win/loss streaks across the week | `deriveGames` |
| Mode/chord/scale selection by live lead state | `chordPoolForLead`, `scaleForLead` |
| Turning games + settings into timed note events | `buildSchedule` |
| Web Audio synthesis (oscillators, filters, envelopes) | `scheduleNote`, `busFilterFor`, `waveFor`, `playFrom` |
| Visualizer (canvas, reacts to inning state + live audio analyser) | `drawFrame`, `currentRange` |
| HUD / scoreboard / scrub bar | `renderHUD`, `renderBoard`, `renderScrubSegments` |
| Calendar tab | `renderCalendar`, `selectWeek` |
| Custom tab | `renderEditor`, `readEditorIntoGames` |

## Known limitations

- Instruments are simple Web Audio oscillators through basic filters (sine/triangle/sawtooth/square) — a mapping sketch, not a finished mix.
- Only Aug 7–12 has verified real inning-by-inning data and a confirmed walk-off; extra-innings flags for other August dates default to off since that detail wasn't pulled from the source.
- Only August 2026 is loaded for the calendar; other months/teams aren't wired up (use the Custom tab for anything else).

---

## Changelog

**v1 — Initial sonification prototype**
Six-game Braves stretch (Aug 7–12, 2026), offline Python/MIDI/fluidsynth render exported as MP3.

**v2 — Converted to a live web app**
Rebuilt entirely in-browser with Web Audio + Canvas: play/pause/scrub, per-game scoreboard, tempo-sensitivity and darkness-threshold sliders, melody reseed.

**v3 — Calendar picker**
Added the August 2026 Braves calendar with team badges; replaced the static example with click-to-select-a-week.

**v4 — Tabs: Calendar vs. Custom**
Split "pick a real week" from "build any week by hand" into two tabs with independent state; added the "now sonifying" source chip.

**v5 — Per-inning story (current)**
Real inning-by-inning line scores for Aug 7–12 (incl. the confirmed Aug 7 walk-off loss); synthetic per-inning reconstruction for every other date; music now reflects live lead changes, ties and walk-offs within a game, not just the final score. Added research citations above.
