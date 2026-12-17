# 162: A Season Sonified

A browser-based tool that turns a baseball team's games into generative music and a synced visualizer — Web Audio API + Canvas, no build step, no framework, no external audio libraries.

**Live page:** https://claude.ai/artifact/8upMAP95qckSC1t75Wgqz7

## File layout

```
index.html       markup + <head> only
css/styles.css   all styles
js/app.js        the whole application (one IIFE, organized into the sections below)
README.md        this file
```

Originally a single file with everything inline; split into the above once the project outgrew that (see the Changelog's "Project structure" entry). `index.html` loads the other two by relative path — supported natively by how this page is published, no build step involved. `js/app.js` is organized top-to-bottom as: team/season data → music-theory constants and per-game key selection → schedule builder (`buildSchedule`) → audio engine and instrument presets → UI rendering (calendar, scoreboard, HUD, visualizer) → event wiring → init. The mandatory inline snapshot script at the very end of `index.html`'s `<body>` (form-field persistence across republishes) has to stay inline and untouched — it's boilerplate the hosting platform requires, not app code.

> This README is maintained alongside the code. Whenever the page is changed through Claude, this file is updated in the same pass — see the Changelog at the bottom.

---

## What it does

- **Listen** — play/pause/scrub a generated piece. A canvas visualizer and a live HUD (score, inning, "leading / trailing / tied", walk-off calls) read from the exact same schedule driving the audio, so nothing is pre-rendered.
- **Calendar tab** — pick any of the 30 MLB teams from the dropdown in the calendar header; its August 2026 schedule loads instantly. Click any day to sonify the 7 days starting there; each day carries a small team-colored badge (win = teal ring, loss = crimson ring, dot = away game).
- **Custom tab** — an independent, hand-editable week. Add/remove games, rename opponents, toggle extra innings, pull in whatever's currently playing as a starting point, or clear it and build from scratch. Doesn't touch the calendar's data.
- **Tune the mapping** — two sliders (tempo sensitivity; how many straight losses before harmony drops into the deepest minor) plus a melody-reseed button.
- **Per-game key** — every game is also transposed to one of 7 keys, chosen by that game's outcome, its place in the current streak, a simple playoff-stakes proxy, and (in the Custom tab) explicit playoff/elimination flags. Each scoreboard card shows which key it landed in (hover for the mood it's meant to evoke). See "Choosing a key per game" below.
- **Instrument presets** — a dropdown above the tuning sliders swaps the whole piece's timbre (waveforms, filters, chorus, vibrato, even drum/noise synthesis) without touching the notes, rhythm, or key underneath. Seven presets: Original, Ballpark Organ, Charge! Fanfare, Scoreboard Chiptune, AM Radio Broadcast, Marching Band/Drumline, and Steel Drum/Tropical. See "Instrument presets" below.
- **Regenerate toast** — clicking "Regenerate melody" pops a brief confirmation so it's clear the reshuffle actually happened (the melody seed changes but the page doesn't visibly move).

## Data

- `BRAVES_SEASON_GAMES` — the Braves' real August 2026 schedule and results, sourced from Baseball-Reference's team schedule and box-score pages. This is the **only** team backed by real data.
- Six Braves games (**Aug 7–12**) carry **real inning-by-inning line scores** and a `walkOffFor` flag, pulled directly from Baseball-Reference box scores and cross-checked against ESPN/CBS Sports game recaps.
- Every other Braves date in August has only a final score (no play-by-play was pulled for the full month). Its inning-by-inning "story" is reconstructed by a seeded, deterministic function (`syntheticInnings`) that distributes the known final runs across 9 innings. **This is a plausible sketch, not a record of what actually happened inning-to-inning**, for any date outside Aug 7–12.
- **All 29 other teams** get a full August schedule from `generateSyntheticSeason(abbr)`: a seeded, deterministic generator that rotates opponents in 2–3 game series, alternates home/away, and invents plausible scores. It is **not pulled from any real source** — picking a team other than the Braves shows a visible "reconstructed, not live data" note under the calendar for exactly this reason. The schedule is stable (same seed → same season every time) but entirely synthetic.
- Games built in the **Custom** tab always use the synthetic reconstruction, seeded by date + opponent + score, so a given entry plays the same way every time until you edit it.

### Why there's no live API

The page is published as a self-contained artifact that runs in a sandboxed browser frame — by design, that sandbox blocks `fetch`/`XMLHttpRequest`/`WebSocket` to any host other than the page's own origin. That means the page itself can never reach a live baseball-stats API, no matter how it's wired up; "constantly up to date" isn't something client-side code running here can do on its own. The only way real data gets into this project is Claude pulling it (via its own tools, during a chat like this one) and baking it into the code as a new release — which is exactly how the Braves' Aug 7–12 data got in. If you want another team's real schedule, ask for it by name and it can be fetched and added the same way.

## How the sound is built

Each game becomes one measure per inning (not a fixed block), so the music tracks the game's actual shape:

| Game state | Musical treatment |
|---|---|
| We're leading | Major-mode chord progression (cycles through a small I–IV–V–I-style pool); brighter, higher register the longer the lead holds |
| We're trailing | Minor chord pool; drops into a deeper, more dissonant "remote" minor the longer the deficit holds; bass drops an extra octave when the deficit is severe |
| Tied | A third-less "suspended" chord progression (cycles the same way the lead/trail pools do) + a sustained low drone, softer dynamics; a consonant shimmer layer grows richer (not harsher) the longer the tie holds |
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

## Choosing a key per game

Everything above (mode, chord progression, melody) happens *within* a game that's already anchored on a fixed root — previously always C, for every game, every team, every week. This update adds a second, independent layer: each game is transposed to one of 7 roots, chosen once per game by its outcome and context, so a statement win and a gutting loss don't just differ in mode (major/minor) but land in a different key altogether.

| Tier | Key | When it's chosen | Mood (Schubart, see citation below) |
|---|---|---|---|
| Triumph | D major | Win extending a streak past the threshold, any playoff win, or surviving an elimination game | "the key of triumph, of Hallelujahs, of war-cries, of victory-rejoicing" |
| Hopeful | A major | Win while the team's record is hovering near .500 ("in the hunt"), or a short 2-game win streak | "declarations of innocent love, satisfaction with one's state of affairs" |
| Content | C major | A routine win with no real streak or stakes behind it | "innocence, simplicity, naïvety, children's talk" |
| Disappointed | E minor | A loss with low stakes, not yet part of a real skid | "naïve, womanly innocent declaration of love, lament without grumbling" |
| Frustrated | G minor | A loss while in the playoff hunt | "discontent, uneasiness, worry about a failed scheme" |
| Hopeless | F minor | A loss extending a skid past the threshold | "deep depression, funereal lament, groans of misery and longing for the grave" |
| Devastating | E♭ minor | Any playoff loss, and especially an elimination loss | "feelings of the anxiety of the soul's deepest distress, of brooding despair" |

A win or loss in a declared **elimination game** (Custom tab only — see below) always resolves to the two extreme tiers (D major if the team survives, E♭ minor if the season ends), overriding the usual streak-based scoring, since going down in a win-or-go-home game is categorically heavier than any regular-season skid.

**"Playoff stakes" proxy:** there's no real standings/magic-number feed here, so "in the hunt" is a deliberately simple stand-in — the team's own cumulative win% across whatever full season is currently loaded, in games strictly before this one, treated as "in the hunt" between .400 and .600. It's an honest simplification, not real playoff math.

**Playoff/elimination flags:** the real Braves schedule and every synthetic team schedule are regular-season August games, so they're never flagged as playoff games. Two checkboxes in the **Custom tab**'s editor ("Playoff" and "Elim.") let you mark a hand-built game as a playoff game or a win-or-go-home elimination game, which is the only way to reach the Triumph/Devastating tiers through anything other than a long streak.

### Citation and an honesty note

The mood descriptions are Christian Friedrich Daniel Schubart's key-character table from *Ideen zu einer Aesthetik der Tonkunst* (1806), as translated by musicologist Rita Steblin — the standard modern academic reference for this 18th-century aesthetic tradition (Steblin's book, *A History of Key Characteristics in the Eighteenth and Early Nineteenth Centuries*, is the authoritative secondary source; a compiled table is at https://wmich.edu/mus-theo/courses/keys.html).

Worth being upfront about what kind of claim this is: unlike the mode/tempo/register cues used elsewhere in this project (Eerola, Friberg & Bresin 2013, cited above), which were tested on listeners and found to actually carry emotional information, "a specific absolute key like D major inherently sounds triumphant" is a historical and cultural convention from Schubart's era — tied partly to 18th-century instrument and tuning characteristics — not a modern perceptual finding. It's used here as a considered, well-sourced creative choice for flavor and structure (and because it gives each severity tier a genuinely different root to transpose to), not a scientific claim that listeners without absolute pitch will perceive D major as more triumphant than, say, G major in isolation.

## Instrument presets

A preset is a per-bus-type table of waveform, filter, chorus-detune amount, and optional vibrato — swapping it only changes how `scheduleNote` renders the already-built schedule, not the schedule itself (the notes, rhythm, and per-game key from the sections above are identical in every preset). Switching mid-playback re-triggers the current moment so the new instrument is audible immediately.

| Preset | What it is |
|---|---|
| **Original** | The default mix this project launched with — triangle bass, sine pads, sawtooth/square accents. |
| **Ballpark Organ** | A Hammond/Wurlitzer-style stadium organ: mostly sine/square tones, brighter pad filtering, and a slow pitch-wobble LFO on sustained notes modeling a Leslie speaker. The one the request specifically asked for — the sound behind a ballpark's between-innings organ fills. |
| **Charge! Fanfare** | All-sawtooth, brighter and more aggressively filtered — the brassy stab of a stadium's trumpet "Charge!" fanfare. |
| **Scoreboard Chiptune** | All square/pulse waves, no chorus — the bleepy, 8-bit-adjacent sound of an old electromechanical outfield scoreboard running its home-run animation. |
| **AM Radio Broadcast** | Every bus narrowed into roughly the 300Hz–3kHz window real AM radio reproduces, plus a quiet, continuous static bed (a shared noise buffer, bandpass-filtered) running under the whole piece — like catching the game over the car radio. |
| **Marching Band / Drumline** | Brass-toned pads/melody over an actual drumline: `bass` events synthesize as a kick drum (a fast pitch-down sweep, ignoring the note's own pitch) and `crash`/`stinger` events become noise-burst snare hits, instead of the usual tuned oscillators. |
| **Steel Drum / Tropical** | Sustained layers (pad/pad2/bass) get a mallet-strike envelope — fast attack, then an immediate exponential ring-down — instead of a held sustain, plus wider chorus detune for that slightly-inharmonic steelpan shimmer. Concourse-music vibes. |

Two of these (marching band, radio) needed more than a filter/wave swap: a shared white-noise buffer (`noiseBuffer`, built once in `ensureCtx`) backs the drumline's snare hits (`scheduleNoiseBurst`) and the radio preset's background static, and the steel drum preset introduces a second gain-envelope shape (`preset.pluck`) alongside the original held-sustain one.

## Where things live in `js/app.js`

| Concern | Function(s) |
|---|---|
| Team list, colors, full names | `TEAMS_LIST`, `TEAM_META`, `TEAM_FULLNAME` |
| Season data (active team) | `SEASON_GAMES`, `gamesByIso`, `currentTeamAbbr` (swapped by `switchTeam`) |
| Braves' real schedule | `BRAVES_SEASON_GAMES` |
| Synthetic schedule for any other team | `generateSyntheticSeason`, `getSeasonFor`, `seasonCache` |
| Real vs. reconstructed per-inning data | `getInnings`, `syntheticInnings`, `hashSeed` |
| Win/loss streaks across the week | `deriveGames` |
| Mode/chord/scale selection by live lead state | `chordPoolForLead`, `scaleForLead` |
| Turning games + settings into timed note events | `buildSchedule` |
| Web Audio synthesis (oscillators, filters, envelopes) | `scheduleNote`, `busFilterFor`, `waveFor`, `playFrom` |
| Visualizer (canvas, reacts to inning state + live audio analyser) | `drawFrame`, `currentRange` |
| HUD / scoreboard / scrub bar | `renderHUD`, `renderBoard`, `renderScrubSegments` |
| Calendar tab, team dropdown | `renderCalendar`, `selectWeek`, `switchTeam` |
| Per-game key selection | `keyForGame`, `seasonContentionBefore`, `KEY_TRIUMPH`/`KEY_HOPEFUL`/etc. |
| Instrument presets | `PRESETS`, `activePreset`, `waveFor`, `busFilterFor`, `scheduleNoiseBurst` |
| Regenerate-melody toast | `showToast` |
| Custom tab | `renderEditor`, `readEditorIntoGames` |

## Known limitations

- Instruments are simple Web Audio oscillators through basic filters (sine/triangle/sawtooth/square) — a mapping sketch, not a finished mix.
- Only Aug 7–12 has verified real inning-by-inning data and a confirmed walk-off; extra-innings flags for other August dates default to off since that detail wasn't pulled from the source.
- Only August 2026 is loaded for the calendar; other months aren't wired up (use the Custom tab for anything else).
- Of the 30 MLB teams in the dropdown, only the Braves have a real schedule; every other team's games are synthetic (see "Why there's no live API" above) — the page cannot fetch live data for them no matter which team is picked.
- "Playoff chances" is a simple win% proxy over whatever season is loaded, not real standings, magic numbers, or wild-card math — and playoff/elimination status can currently only be declared by hand in the Custom tab, since the loaded schedules are all regular-season August games.
- The key-character mapping (see "Choosing a key per game") is a sourced creative choice grounded in 18th-century music aesthetics, not a claim that specific keys carry universal emotional meaning to listeners — see the honesty note in that section.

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

**v5 — Per-inning story**
Real inning-by-inning line scores for Aug 7–12 (incl. the confirmed Aug 7 walk-off loss); synthetic per-inning reconstruction for every other date; music now reflects live lead changes, ties and walk-offs within a game, not just the final score. Added research citations above.

**v6 — Team switcher**
Added a 30-team dropdown to the calendar header. The Braves keep their real pulled schedule; every other team gets a full August schedule from a new seeded `generateSyntheticSeason` generator (stable but synthetic), with an on-page note flagging it as reconstructed, not live. Documented the sandbox constraint that rules out a true live API feed from inside the page.

**v7 — Tied sections now progress**
Tied innings previously sat on one frozen suspended chord for as long as the tie lasted, with a tension layer that added a clashing half-step the longer it held — boring and dissonant by design flaw, not by intent. Replaced the single static chord with `CHORDS_SUSPENDED`, a 4-chord sus progression built entirely from `SCALE_SUSPENDED`'s own degrees, which now cycles once per tied inning exactly like the lead/trail pools already did; the escalating tension layer was changed from a clashing interval to a consonant chord-tone shimmer; and the melody's wandering position now nudges toward each inning's chord root so it flows with the (now-moving) harmony instead of drifting independently of it.

**v8 — Smoother inning-to-inning transitions**
Every sustained pad/bass note previously hard-cut to silence exactly on the inning barline, with only a 30ms fade-in for the next chord — a clean cut repeated every single inning, which read as jarring rather than one phrase flowing into the next. `scheduleNote` now gives pad/pad2/bass layers a longer attack (up to ~180ms) and lets them ring past the barline into a longer release tail (up to ~320ms) that overlaps the next inning's own attack — a real crossfade between chords. Percussive layers (melody, stinger, crash) are unchanged, so lead-change stabs and walk-off hits still land sharp.

**v9 — Per-game key, chosen by outcome and stakes**
Previously every game, every team, every week was anchored on the same root (C) — only the mode shifted. Added `keyForGame`, which transposes each game to one of 7 roots based on its result, its place in the current win/loss streak, a simple cumulative-win% "playoff stakes" proxy, and new Custom-tab-only "Playoff"/"Elim." flags — from D major (triumph) down through C major (content), to E minor/G minor/F minor (disappointed → frustrated → hopeless), to E♭ minor (devastating, reserved for a playoff loss). Mood descriptions are Schubart's 1806 key-character table (trans. Rita Steblin); see "Choosing a key per game" above for the full tier table and an honesty note on what kind of claim this is. Each scoreboard card now shows its game's key.

**v10 — Instrument presets**
Added a dropdown that swaps the whole piece's timbre on top of the existing notes/rhythm/key — Original (the launch mix), Ballpark Organ (Hammond/Wurlitzer tone + Leslie-speaker vibrato LFO), Charge! Fanfare (brassy sawtooth stabs), and Scoreboard Chiptune (8-bit square waves). `scheduleNote`, `waveFor`, and `busFilterFor` now read from whichever preset is active instead of hardcoded values; switching mid-playback re-triggers from the current position so the new instrument is heard immediately.

**v11 — Three more presets, plus a regenerate-melody toast**
Added AM Radio Broadcast (narrow broadcast-band filtering + a continuous static bed from a new shared noise buffer), Marching Band/Drumline (bass events synthesize as a kick drum, crash/stinger events as noise-burst snare hits, via the same noise buffer), and Steel Drum/Tropical (a new "pluck" envelope shape — fast attack, exponential ring-down — instead of the held sustain every other preset uses). Also added a toast popup (`showToast`) confirming when "Regenerate melody" has finished reshuffling, since that action doesn't otherwise visibly change anything on the page.

**v12 — Project structure: split into index.html / css / js (current)**
Everything used to live inline in one ~2,100-line HTML file. Split it into `index.html` (markup + `<head>` only), `css/styles.css` (all styles), and `js/app.js` (the full application, same code, no logic changes) — this page's hosting supports loading a page's own files by relative path, so this needed no build step and no behavior changed. Re-verified every major feature (team switcher, all 7 instrument presets, per-game keys, the regen toast) headlessly post-split with zero console errors and zero failed asset requests before publishing. The mandatory inline snapshot script stays inline in `index.html`, as the platform requires.
