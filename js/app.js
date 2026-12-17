(function(){
  "use strict";

  // ======================================================================
  // All 30 MLB teams &mdash; abbreviation, full name, badge color
  // ======================================================================
  const TEAMS_LIST = [
    { abbr:"ARI", name:"Arizona Diamondbacks",  color:"#a71930" },
    { abbr:"ATL", name:"Atlanta Braves",         color:"#13274f" },
    { abbr:"BAL", name:"Baltimore Orioles",      color:"#df4601" },
    { abbr:"BOS", name:"Boston Red Sox",         color:"#bd3039" },
    { abbr:"CHC", name:"Chicago Cubs",           color:"#0e3386" },
    { abbr:"CHW", name:"Chicago White Sox",      color:"#6c6f73" },
    { abbr:"CIN", name:"Cincinnati Reds",        color:"#c6011f" },
    { abbr:"CLE", name:"Cleveland Guardians",    color:"#00385d" },
    { abbr:"COL", name:"Colorado Rockies",       color:"#6a2fa0" },
    { abbr:"DET", name:"Detroit Tigers",         color:"#0c2340" },
    { abbr:"HOU", name:"Houston Astros",         color:"#eb6e1f" },
    { abbr:"KC",  name:"Kansas City Royals",     color:"#174885" },
    { abbr:"LAA", name:"Los Angeles Angels",     color:"#ba0021" },
    { abbr:"LAD", name:"Los Angeles Dodgers",    color:"#2a6fb0" },
    { abbr:"MIA", name:"Miami Marlins",          color:"#00a3e0" },
    { abbr:"MIL", name:"Milwaukee Brewers",      color:"#2e4a7d" },
    { abbr:"MIN", name:"Minnesota Twins",        color:"#2f5d8a" },
    { abbr:"NYM", name:"New York Mets",          color:"#f26122" },
    { abbr:"NYY", name:"New York Yankees",       color:"#2b3a55" },
    { abbr:"ATH", name:"Athletics",              color:"#00563f" },
    { abbr:"PHI", name:"Philadelphia Phillies",  color:"#e81828" },
    { abbr:"PIT", name:"Pittsburgh Pirates",     color:"#fdb827" },
    { abbr:"SD",  name:"San Diego Padres",       color:"#784822" },
    { abbr:"SFG", name:"San Francisco Giants",   color:"#e8632a" },
    { abbr:"SEA", name:"Seattle Mariners",       color:"#005c5c" },
    { abbr:"STL", name:"St. Louis Cardinals",    color:"#c41e3a" },
    { abbr:"TB",  name:"Tampa Bay Rays",         color:"#092c5c" },
    { abbr:"TEX", name:"Texas Rangers",          color:"#003278" },
    { abbr:"TOR", name:"Toronto Blue Jays",      color:"#134a8e" },
    { abbr:"WSN", name:"Washington Nationals",   color:"#c23b3b" },
  ];
  const TEAM_META = {};
  const TEAM_FULLNAME = {};
  TEAMS_LIST.forEach(t => { TEAM_META[t.abbr] = t.color; TEAM_FULLNAME[t.abbr] = t.name; });

  // ======================================================================
  // Season dataset: Atlanta Braves, August 2026 &mdash; REAL box-score results
  // ======================================================================
  // iso date, opponent abbreviation, home game?, runs for, runs against, extras
  const BRAVES_SEASON_GAMES = [
    { iso:"2026-08-01", opp:"WSN", home:true,  rf:8,  ra:3,  extras:false },
    { iso:"2026-08-02", opp:"WSN", home:true,  rf:4,  ra:2,  extras:false },
    { iso:"2026-08-04", opp:"MIA", home:true,  rf:4,  ra:2,  extras:false },
    { iso:"2026-08-05", opp:"MIA", home:true,  rf:4,  ra:1,  extras:false },
    { iso:"2026-08-06", opp:"MIA", home:true,  rf:11, ra:3,  extras:false },
    { iso:"2026-08-07", opp:"NYY", home:false, rf:2,  ra:3,  extras:true,
      innings:{ us:[0,0,0,0,0,0,0,1,1,0], opp:[0,0,0,0,0,0,0,0,2,1] }, walkOffFor:"opp" },
    { iso:"2026-08-08", opp:"NYY", home:false, rf:4,  ra:5,  extras:false,
      innings:{ us:[0,0,0,0,2,0,0,1,1], opp:[0,1,0,0,2,0,1,1,0] }, walkOffFor:null },
    { iso:"2026-08-09", opp:"NYY", home:false, rf:2,  ra:1,  extras:true,
      innings:{ us:[0,0,0,0,0,0,1,0,0,1], opp:[0,0,0,0,0,0,0,1,0,0] }, walkOffFor:null },
    { iso:"2026-08-10", opp:"NYM", home:true,  rf:5,  ra:8,  extras:false,
      innings:{ us:[2,0,0,2,1,0,0,0,0], opp:[5,1,1,0,0,0,0,0,1] }, walkOffFor:null },
    { iso:"2026-08-11", opp:"NYM", home:true,  rf:4,  ra:0,  extras:false,
      innings:{ us:[0,0,0,0,1,0,1,2,0], opp:[0,0,0,0,0,0,0,0,0] }, walkOffFor:null },
    { iso:"2026-08-12", opp:"NYM", home:true,  rf:6,  ra:3,  extras:false,
      innings:{ us:[0,1,1,0,1,0,3,0,0], opp:[0,0,0,0,0,1,1,0,1] }, walkOffFor:null },
    { iso:"2026-08-14", opp:"ARI", home:true,  rf:0,  ra:2,  extras:false },
    { iso:"2026-08-15", opp:"ARI", home:true,  rf:3,  ra:10, extras:false },
    { iso:"2026-08-16", opp:"ARI", home:true,  rf:5,  ra:3,  extras:false },
    { iso:"2026-08-17", opp:"MIN", home:false, rf:2,  ra:4,  extras:false },
    { iso:"2026-08-18", opp:"MIN", home:false, rf:1,  ra:4,  extras:false },
    { iso:"2026-08-19", opp:"MIN", home:false, rf:4,  ra:6,  extras:false },
    { iso:"2026-08-20", opp:"CHW", home:false, rf:2,  ra:0,  extras:false },
    { iso:"2026-08-21", opp:"MIL", home:false, rf:1,  ra:2,  extras:false },
    { iso:"2026-08-22", opp:"MIL", home:false, rf:1,  ra:4,  extras:false },
    { iso:"2026-08-23", opp:"MIL", home:false, rf:4,  ra:2,  extras:false },
    { iso:"2026-08-25", opp:"LAD", home:true,  rf:4,  ra:3,  extras:false },
    { iso:"2026-08-26", opp:"LAD", home:true,  rf:6,  ra:5,  extras:false },
    { iso:"2026-08-27", opp:"LAD", home:true,  rf:1,  ra:0,  extras:false },
    { iso:"2026-08-28", opp:"COL", home:true,  rf:6,  ra:4,  extras:false },
    { iso:"2026-08-29", opp:"COL", home:true,  rf:2,  ra:1,  extras:false },
    { iso:"2026-08-30", opp:"COL", home:true,  rf:3,  ra:2,  extras:false },
    { iso:"2026-08-31", opp:"SFG", home:true,  rf:3,  ra:7,  extras:false },
  ];

  // SEASON_GAMES / gamesByIso point at whichever team is currently selected;
  // they're swapped by switchTeam() below. Braves data is real; every other
  // team is a deterministic, seeded reconstruction (see generateSyntheticSeason).
  let SEASON_GAMES = BRAVES_SEASON_GAMES;
  let gamesByIso = new Map(SEASON_GAMES.map(g => [g.iso, g]));
  let currentTeamAbbr = "ATL";
  const seasonCache = new Map([["ATL", BRAVES_SEASON_GAMES]]);

  function pad2(n){ return String(n).padStart(2,"0"); }
  function isoOf(y,m,d){ return y + "-" + pad2(m+1) + "-" + pad2(d); }
  function addDaysIso(iso, n){
    const [y,m,d] = iso.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m-1, d));
    dt.setUTCDate(dt.getUTCDate() + n);
    return isoOf(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate());
  }
  function labelOf(iso){
    const [,m,d] = iso.split("-").map(Number);
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return months[m-1] + " " + Number(d);
  }

  // ======================================================================
  // Synthetic August schedule for any team other than the Braves.
  // Published pages can't reach outside APIs (the browser sandbox blocks
  // cross-origin fetch/XHR/WebSocket), so this isn't live data \u2014 it's a
  // seeded, stable reconstruction: same off-days as the Braves' month,
  // 2-3 game series against rotating opponents, deterministic scores.
  // Re-selecting a team always regenerates the same season (seeded by
  // abbreviation), it just isn't pulled from a real schedule.
  // ======================================================================
  const OFF_DAYS = new Set([3,13,24]); // matches the Braves' real off-days
  function generateSyntheticSeason(abbr){
    const rng = makeRng(hashSeed("season-" + abbr + "-2026-08") || 1);
    const opponents = TEAMS_LIST.filter(t => t.abbr !== abbr).map(t => t.abbr);
    const games = [];
    let day = 1, lastOpp = null, home = rng() < 0.5;
    while (day <= 31){
      if (OFF_DAYS.has(day)){ day++; continue; }
      let opp = opponents[Math.floor(rng()*opponents.length)];
      if (opp === lastOpp) opp = opponents[(opponents.indexOf(opp)+1) % opponents.length];
      lastOpp = opp;
      const seriesLen = 2 + Math.floor(rng()*2); // 2 or 3 games
      for (let k=0; k<seriesLen && day<=31; k++){
        if (OFF_DAYS.has(day)){ day++; continue; }
        let rf = 1 + Math.floor(rng()*7);
        let ra = 1 + Math.floor(rng()*7);
        if (rf === ra){ if (rng()<0.5) rf++; else ra++; }
        games.push({
          iso: isoOf(2026, 7, day),
          opp, home, rf, ra, extras:false,
        });
        day++;
      }
      home = !home;
    }
    return games;
  }

  function getSeasonFor(abbr){
    if (seasonCache.has(abbr)) return seasonCache.get(abbr);
    const season = generateSyntheticSeason(abbr);
    seasonCache.set(abbr, season);
    return season;
  }

  // ======================================================================
  // Per-inning "story": real line scores where we have them (Aug 7-12),
  // a deterministic reconstruction elsewhere. Every game gets an innings
  // array so lead changes, ties and finishes can drive the music even
  // for games/weeks we didn't pull box scores for.
  // ======================================================================
  function hashSeed(str){
    let h = 2166136261;
    for (let i=0;i<str.length;i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  function syntheticInnings(seedKey, rf, ra, home){
    const rng = makeRng(hashSeed(seedKey) || 1);
    const us = new Array(9).fill(0), opp = new Array(9).fill(0);
    for (let i=0;i<rf;i++) us[Math.floor(rng()*9)]++;
    for (let i=0;i<ra;i++) opp[Math.floor(rng()*9)]++;
    // heuristic-only "walk-off style" flourish for the finish: only when
    // the home side's half of the last inning is what won it. Not a claim
    // about how the real game (if any) actually ended.
    let walkOffFor = null;
    const cumUsBeforeLast = us.slice(0,8).reduce((a,b)=>a+b,0);
    const cumOppBeforeLast = opp.slice(0,8).reduce((a,b)=>a+b,0);
    const homeTrailingOrTied = home ? cumUsBeforeLast <= cumOppBeforeLast : cumOppBeforeLast <= cumUsBeforeLast;
    const finalUs = cumUsBeforeLast + us[8], finalOpp = cumOppBeforeLast + opp[8];
    const homeWon = home ? finalUs > finalOpp : finalOpp > finalUs;
    if (homeTrailingOrTied && homeWon) walkOffFor = home ? "us" : "opp";
    return { us, opp, walkOffFor, synthetic:true };
  }

  function getInnings(g){
    if (g._innings) return g._innings;
    const real = g.iso ? gamesByIso.get(g.iso) : null;
    if (real && real.innings){
      g._innings = { us:real.innings.us, opp:real.innings.opp, walkOffFor:real.walkOffFor, synthetic:false };
    } else {
      const home = typeof g.home === "boolean" ? g.home : /^vs/i.test(g.opp || "");
      const seedKey = g.iso || ((g.date||"") + "|" + (g.opp||"") + "|" + g.rf + "|" + g.ra);
      g._innings = syntheticInnings(seedKey, g.rf, g.ra, home);
    }
    return g._innings;
  }

  let games = [];
  let customGames = [
    { date:"Aug 7",  opp:"@ NYY",  rf:2, ra:3, extras:true  },
    { date:"Aug 8",  opp:"@ NYY",  rf:4, ra:5, extras:false },
    { date:"Aug 9",  opp:"@ NYY",  rf:2, ra:1, extras:true  },
    { date:"Aug 10", opp:"vs NYM", rf:5, ra:8, extras:false },
    { date:"Aug 11", opp:"vs NYM", rf:4, ra:0, extras:false },
    { date:"Aug 12", opp:"vs NYM", rf:6, ra:3, extras:false },
  ];
  let teamName = "Atlanta Braves";
  let settings = { tempoK: 9, streakThreshold: 2, seed: 7 };
  let selectedStartIso = "2026-08-07";

  // ======================================================================
  // Music theory data (ported from the original Python prototype)
  // ======================================================================
  const CHORDS_MAJOR      = [[0,4,7],[5,9,12],[7,11,14],[0,4,7]];
  const CHORDS_MINOR      = [[0,3,7],[5,8,12],[7,10,14],[0,3,7]];
  const CHORDS_MINOR_DEEP = [[0,3,7],[8,12,15],[1,5,8],[0,3,7]];
  const SCALE_MAJOR       = [0,2,4,5,7,9,11];
  const SCALE_MINOR       = [0,2,3,5,7,8,10];
  const SCALE_MINOR_DEEP  = [0,1,3,5,7,8,10];
  const SCALE_SUSPENDED   = [0,2,5,7,9]; // no 3rd: deliberately mode-ambiguous, for ties
  // A small sus-chord progression built on the first four degrees of
  // SCALE_SUSPENDED (0,2,5,7) \u2014 every tone is diatonic to the scale above,
  // so it moves (like a real progression) while staying mode-ambiguous.
  // A tie streak cycles through this the same way a lead/trail streak
  // cycles through CHORDS_MAJOR/CHORDS_MINOR, instead of sitting on one
  // static chord for as long as the tie holds.
  const CHORDS_SUSPENDED  = [[0,5,7],[2,7,9],[5,9,12],[7,12,14]];

  // Per-moment (not just per-game) mode/chord choice: who's ahead right
  // now decides major vs. minor, the way Eerola, Friberg & Bresin (2013,
  // Frontiers in Psychology) found mode is the single strongest cue for
  // happy/sad, with register and dynamics reinforcing it. A tie gets a
  // suspended, third-less chord instead of either — harmonic ambiguity as
  // a stand-in for "no one knows yet," per the tension-through-unresolved-
  // harmony technique write-ups cite (Inception-style stabs, Psycho's
  // layered dissonance) for lead changes and finishes below.
  function chordPoolForLead(leadNow, streakDepth, threshold){
    if (leadNow === "us") return CHORDS_MAJOR;
    if (leadNow === "opp") return streakDepth >= threshold ? CHORDS_MINOR_DEEP : CHORDS_MINOR;
    return null; // tie: caller uses CHORD_SUSPENDED directly
  }
  function scaleForLead(leadNow, streakDepth, threshold){
    if (leadNow === "us") return SCALE_MAJOR;
    if (leadNow === "opp") return streakDepth >= threshold ? SCALE_MINOR_DEEP : SCALE_MINOR;
    return SCALE_SUSPENDED;
  }
  function tempoFor(g, k){
    return Math.max(60, Math.min(150, 68 + g.runDiff * k));
  }

  // ======================================================================
  // Per-game key: WHICH root a game is transposed to, chosen by that
  // game's outcome, its place in the team's current streak, a simple
  // stand-in for playoff stakes, and (for Custom-tab games only) explicit
  // playoff/elimination flags. This sits on top of the per-inning mode
  // engine above \u2014 it doesn't change when a game goes major/minor/tied,
  // only which pitch everything is built around, the way a composer
  // might set a whole piece in D vs. F rather than changing its harmony.
  //
  // The mood words are Christian Friedrich Daniel Schubart's key-character
  // descriptions (Ideen zu einer Aesthetik der Tonkunst, 1806, as
  // translated by musicologist Rita Steblin \u2014 the standard modern academic
  // source on this 18th-century aesthetic tradition; see e.g.
  // https://wmich.edu/mus-theo/courses/keys.html for a compiled table).
  // Worth being honest about what kind of claim this is: unlike the
  // mode/tempo/register cues elsewhere in this file (Eerola, Friberg &
  // Bresin 2013), which were tested on listeners, "a given absolute key
  // has an inherent character" is a historical/cultural convention from
  // Schubart's era, not a perceptual finding \u2014 Steblin's own book frames
  // it as period aesthetics tied partly to 18th-century tuning practice.
  // It's used here as a considered creative choice, not a scientific claim.
  const KEY_TRIUMPH     = { name:"D major",     offset: 2, mood:"\u201cthe key of triumph, of Hallelujahs, of war-cries, of victory-rejoicing\u201d" };
  const KEY_HOPEFUL      = { name:"A major",     offset:-3, mood:"\u201cdeclarations of innocent love, satisfaction with one\u2019s state of affairs\u201d" };
  const KEY_CONTENT      = { name:"C major",     offset: 0, mood:"\u201cinnocence, simplicity, na\u00efvety, children\u2019s talk\u201d" };
  const KEY_DISAPPOINTED = { name:"E minor",     offset: 4, mood:"\u201cna\u00efve, womanly innocent declaration of love, lament without grumbling\u201d" };
  const KEY_FRUSTRATED   = { name:"G minor",     offset:-5, mood:"\u201cdiscontent, uneasiness, worry about a failed scheme\u201d" };
  const KEY_HOPELESS     = { name:"F minor",     offset: 5, mood:"\u201cdeep depression, funereal lament, groans of misery and longing for the grave\u201d" };
  const KEY_DEVASTATING  = { name:"E\u266d minor",  offset: 3, mood:"\u201cfeelings of the anxiety of the soul\u2019s deepest distress, of brooding despair\u201d" };

  // "Playoff chances" proxy: there's no real standings/magic-number feed
  // here, so this is a deliberately simple stand-in \u2014 this team's own
  // cumulative win% across whatever full season is currently loaded,
  // in games strictly before this one. "In the hunt" = hovering near
  // .500, where a single game plausibly swings a race either way.
  function seasonContentionBefore(g){
    const pool = (g.iso && gamesByIso.has(g.iso)) ? SEASON_GAMES : null;
    if (!pool) return 0.5;
    const before = pool.filter(x => x.iso < g.iso);
    if (!before.length) return 0.5;
    const w = before.filter(x => x.rf > x.ra).length;
    return w / before.length;
  }

  function keyForGame(g, settings){
    const win = g.result === "W";
    const pct = seasonContentionBefore(g);
    const inHunt = pct >= 0.40 && pct <= 0.60;

    if (g.isPlayoff && g.isElimination){
      // Going down in an elimination game is categorically heavier than
      // any regular-season skid; winning one to survive is the biggest
      // high there is \u2014 both outrank the usual streak-based scoring.
      return win ? KEY_TRIUMPH : KEY_DEVASTATING;
    }
    if (win){
      if (g.isPlayoff || g.winStreak >= settings.streakThreshold) return KEY_TRIUMPH;
      if (inHunt || g.winStreak >= 2) return KEY_HOPEFUL;
      return KEY_CONTENT;
    } else {
      if (g.isPlayoff) return KEY_DEVASTATING; // any playoff loss cuts deeper, elimination or not
      if (g.lossStreak >= settings.streakThreshold) return KEY_HOPELESS;
      if (inHunt) return KEY_FRUSTRATED;
      return KEY_DISAPPOINTED;
    }
  }
  function freqOf(semitoneFromC4){
    // C4 = MIDI 60; A4 = MIDI 69 = 440Hz
    return 440 * Math.pow(2, (semitoneFromC4 - 9) / 12);
  }

  // seeded PRNG (mulberry32)
  function makeRng(seed){
    let a = seed >>> 0;
    return function(){
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ======================================================================
  // Derive result / streaks / run differential for each game
  // ======================================================================
  function deriveGames(list){
    let winStreak = 0, lossStreak = 0;
    return list.map(g => {
      const result = g.rf > g.ra ? "W" : "L";
      if (result === "W"){ winStreak++; lossStreak = 0; }
      else { lossStreak++; winStreak = 0; }
      return { ...g, result, winStreak, lossStreak, runDiff: Math.abs(g.rf - g.ra) };
    });
  }

  // ======================================================================
  // Build the full schedule: note events + game/measure ranges (seconds)
  // ======================================================================
  function buildSchedule(rawGames, settings){
    const derived = deriveGames(rawGames);
    const rng = makeRng(settings.seed);
    const events = []; // {start,end,freq,type,gain,bus}
    const ranges = [];  // per game, for scoreboard + scrub bar + HUD
    let t = 0;
    const C4 = 0; // we work in semitone offsets from C4 directly

    derived.forEach((g, gi) => {
      const bpm = tempoFor(g, settings.tempoK);
      const measureSeconds = (60 / bpm) * 4;
      const gameStart = t;
      const deep = g.result === "L" && g.lossStreak >= settings.streakThreshold;
      const innings = getInnings(g);
      const n = innings.us.length;

      // This game's key: a constant root transposition applied to every
      // event below, chosen once per game from its outcome/streak/stakes.
      const key = keyForGame(g, settings);
      const keyOffset = key.offset;
      function pushEv(e){ events.push({...e, semi: e.semi + keyOffset}); }

      let pos = Math.floor(rng() * SCALE_MAJOR.length);
      let mostRecentLeader = null;   // 'us' | 'opp' | null — for lead-change detection
      let leadStreak = 0;            // consecutive innings the current leader (or tie) has held
      let tiedStreak = 0;
      let cumUs = 0, cumOpp = 0;
      const inningRanges = [];

      for (let k = 0; k < n; k++){
        const usR = innings.us[k] || 0, oppR = innings.opp[k] || 0;
        const prevUs = cumUs, prevOpp = cumOpp;
        cumUs += usR; cumOpp += oppR;
        const leadNow = cumUs > cumOpp ? "us" : (cumUs < cumOpp ? "opp" : "tie");
        const isTie = leadNow === "tie";
        const isLeadChange = !isTie && leadNow !== mostRecentLeader;
        if (isTie) tiedStreak++; else tiedStreak = 0;
        if (isLeadChange || (isTie && tiedStreak === 1)) leadStreak = 0; else leadStreak++;
        const marginDepth = isTie ? 0 : Math.min(4, Math.floor(leadStreak / 1) + (isLeadChange ? 0 : 1));

        const mstart = gameStart + k * measureSeconds;
        const mend = mstart + measureSeconds;
        const isLastInning = k === n - 1;
        const isWalkoff = isLastInning && innings.walkOffFor;

        const scale = scaleForLead(leadNow, marginDepth, settings.streakThreshold);
        pos = Math.max(0, Math.min(scale.length - 1, pos));

        if (isWalkoff){
          // Silence first, per the "quiet before the hit" technique (Herrmann's
          // Psycho cue, the Oppenheimer test-detonation cut) — then one loud,
          // full-ensemble chord lands the result: bright/high and major for us,
          // low-register and dissonant for a walk-off loss (the "scary" profile:
          // low register + loud, per Eerola et al.).
          const hitAt = mstart + measureSeconds * 0.58;
          const forUs = innings.walkOffFor === "us";
          const hitChord = forUs ? [0,4,7,12] : [0,3,6,10];
          const octave = forUs ? 12 : -12;
          hitChord.forEach(iv => {
            pushEv({start:hitAt, end:mend, semi:iv+octave, type: forUs ? "pad2" : "pad", gain: forUs ? 0.5 : 0.42});
          });
          pushEv({start:hitAt, end:mend, semi:octave-12, type:"bass", gain:0.55});
          pushEv({start:hitAt, end:hitAt+0.22, semi:(forUs?24:-4), type:"crash", gain:0.55});
          pushEv({start:hitAt+0.1, end:hitAt+0.3, semi:(forUs?31: -8), type:"stinger", gain:0.45});
        } else if (isTie){
          // Ambiguous, suspended harmony + a sustained low drone: "ambiguity
          // through harmony" and "drones... convey space and ambiguity" are
          // both named techniques for unresolved tension. But a tie now gets
          // an actual progression \u2014 the chord advances through CHORDS_SUSPENDED
          // once per inning the tie holds, the same way a lead/trail streak
          // advances through its own chord pool, so a long tie still moves
          // somewhere instead of sitting on one frozen (and clashing) chord.
          const chordIdx = leadStreak % CHORDS_SUSPENDED.length;
          const chord = CHORDS_SUSPENDED[chordIdx];
          pushEv({start:mstart, end:mend, semi:chord[0]-12, type:"bass", gain:0.30});
          chord.forEach(iv => {
            pushEv({start:mstart, end:mend, semi:iv, type:"pad", gain:0.17});
          });
          // the longer the tie holds, a consonant shimmer layer grows richer
          // (an added color tone a chord-tone octave up, not a clashing
          // half-step) so sustained tension reads as "rich," not "mashed"
          if (leadStreak >= 1){
            pushEv({start:mstart, end:mend, semi:chord[1]+12, type:"pad2", gain:Math.min(0.20, 0.07 + 0.025*tiedStreak)});
          }
          const nNotes = Math.max(2, Math.min(5, usR + oppR + 2));
          const step = measureSeconds / nNotes;
          // nudge the wandering melody position toward this inning's chord
          // root (one step at a time, not a hard snap) so the tune still
          // flows with the progression instead of drifting independently
          if (pos < chordIdx) pos++;
          else if (pos > chordIdx) pos--;
          for (let i=0;i<nNotes;i++){
            const choices = [-1,0,0,1];
            pos += choices[Math.floor(rng()*choices.length)];
            pos = Math.max(0, Math.min(scale.length-1, pos));
            const ns = mstart + i*step;
            pushEv({start:ns, end:ns+step*0.7, semi:scale[pos], type:"mel", gain:0.22});
          }
        } else {
          const pool = chordPoolForLead(leadNow, marginDepth, settings.streakThreshold);
          const chordIdx = leadStreak % pool.length;
          const chord = pool[chordIdx];
          const root = chord[0];
          const trailing = leadNow === "opp";
          const deepTrail = trailing && marginDepth >= settings.streakThreshold;

          // bass: an extra octave down when we're deep in a deficit — low
          // register is the strongest single cue for "scary"/dread per Eerola
          // et al. — and clipped shorter, like a nervous, cut-off pulse.
          const bassOct = deepTrail ? -24 : -12;
          if (trailing && leadStreak >= settings.streakThreshold){
            pushEv({start:mstart, end:mstart+measureSeconds/2, semi:root+bassOct, type:"bass", gain:0.5});
          } else {
            pushEv({start:mstart, end:mend, semi:root+bassOct, type:"bass", gain:0.62});
          }

          const padIntervals = (!trailing || leadStreak === 0) ? chord : [chord[0], chord[2]];
          const padGain = !trailing ? 0.30 : 0.20;
          padIntervals.forEach(iv => {
            pushEv({start:mstart, end:mend, semi:iv, type:"pad", gain:padGain});
          });

          // melody density follows what happened THIS inning, not the whole
          // game — a quiet 1-2-3 pitch when nothing happens, a flurry on a
          // rally. Register lifts when we're pulling away.
          const nNotes = Math.max(2, Math.min(8, usR*2 + 2));
          const step = measureSeconds / nNotes;
          const octaveShift = (!trailing && leadStreak >= 2) ? 12 : 0;
          for (let i=0;i<nNotes;i++){
            const choices = [-1,-1,0,1,1,2];
            pos += choices[Math.floor(rng()*choices.length)];
            pos = Math.max(0, Math.min(scale.length-1, pos));
            const pitch = scale[pos] + octaveShift;
            const dur = step * 0.82;
            const ns = mstart + i*step;
            const vel = Math.min(0.55, 0.30 + usR*0.06 + oppR*0.02);
            pushEv({start:ns, end:ns+dur, semi:pitch, type:"mel", gain:vel});
          }

          if (!trailing && leadStreak >= 1){
            pushEv({start:mstart, end:mend, semi:chord[1]+12, type:"pad2", gain:0.16});
          }
          if (!trailing && leadStreak >= 2){
            pushEv({start:mstart, end:mend, semi:chord[0]+12, type:"lead2", gain:0.18});
          }
        }

        // lead-change stinger: a short, bright, high stab right as the lead
        // flips hands — the "sudden stab"/escalation technique (Inception,
        // jump-scare "stingers").
        if (isLeadChange && mostRecentLeader !== null){
          const stingChord = leadNow === "us" ? CHORDS_MAJOR[0] : CHORDS_MINOR_DEEP[1];
          pushEv({start:mstart, end:mstart+0.16, semi:stingChord[0]+24, type:"stinger", gain:0.4});
        }
        if (!isTie) mostRecentLeader = leadNow;

        inningRanges.push({
          inning:k+1, start:mstart, end:mend, leadNow, isTie, isLeadChange,
          isWalkoff: !!isWalkoff, walkOffFor: isWalkoff ? innings.walkOffFor : null,
          cumUs, cumOpp,
        });
      }

      t = gameStart + n * measureSeconds;

      ranges.push({
        gi, date:g.date, opp:g.opp, rf:g.rf, ra:g.ra, result:g.result,
        winStreak:g.winStreak, lossStreak:g.lossStreak, extras:g.extras,
        deep, bpm, start:gameStart, end:t,
        suspRange:null, innings:inningRanges, synthetic:!!innings.synthetic,
        keyName:key.name, keyMood:key.mood,
      });
    });

    return { events, ranges, total: t, derived };
  }

  // ======================================================================
  // Audio engine
  // ======================================================================
  let audioCtx = null;
  let analyser = null;
  let masterGain = null;
  let activeNodes = [];
  let playStartCtxTime = 0;
  let playOffset = 0;
  let isPlaying = false;
  let rafId = null;
  let schedule = buildSchedule(games, settings);
  let noiseBuffer = null;     // shared white-noise buffer: radio static, snare/crash bursts

  function ensureCtx(){
    if (!audioCtx){
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.9;
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      masterGain.connect(analyser);
      analyser.connect(audioCtx.destination);

      const len = audioCtx.sampleRate * 2; // 2s loopable white noise
      noiseBuffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i=0;i<len;i++) data[i] = Math.random()*2 - 1;
    }
  }

  // A short filtered burst of the shared noise buffer \u2014 used for the
  // marching-band preset's snare-ish crash/stinger hits and could be reused
  // for any other noise-based percussion later.
  function scheduleNoiseBurst(start, dur, gain, filterType, filterFreq, q){
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(gain, start);
    g.gain.exponentialRampToValueAtTime(0.0008, start + dur);
    const f = audioCtx.createBiquadFilter();
    f.type = filterType; f.frequency.value = filterFreq;
    if (q != null) f.Q.value = q;
    src.connect(f); f.connect(g); g.connect(masterGain);
    src.start(start);
    src.stop(start + dur + 0.05);
    activeNodes.push(src, g, f);
  }

  // ======================================================================
  // Instrument presets \u2014 pick the waveform/filter/detune/vibrato per bus
  // type (bass/pad/pad2/lead2/stinger/crash/mel). Switching a preset never
  // touches buildSchedule's events (the notes, rhythm and key stay
  // identical) \u2014 only the timbre they're rendered with changes, so you can
  // swap instruments on a piece you already like without rebuilding it.
  // ======================================================================
  const PRESETS = {
    original: {
      label: "Original",
      description: "The default synth pad/bass/melody mix this project launched with.",
      wave: { bass:"triangle", pad:"sine", pad2:"sawtooth", lead2:"sawtooth", stinger:"sawtooth", crash:"square", mel:"triangle" },
      filter: {
        pad:{type:"lowpass",freq:2200}, pad2:{type:"lowpass",freq:1500},
        lead2:{type:"bandpass",freq:950,q:1.1}, bass:{type:"lowpass",freq:650},
        stinger:{type:"highpass",freq:1400}, crash:{type:"bandpass",freq:1800,q:0.7},
        mel:{type:"lowpass",freq:4200},
      },
      detune: 6, vibratoHz: 0, vibratoDepth: 0,
    },
    organ: {
      label: "Ballpark Organ",
      description: "A Hammond/Wurlitzer-style stadium organ, Leslie-speaker wobble included \u2014 the sound behind every between-innings charge and \u201cCharge!\u201d hit.",
      wave: { bass:"sine", pad:"sine", pad2:"sine", lead2:"square", stinger:"square", crash:"square", mel:"sine" },
      filter: {
        pad:{type:"lowpass",freq:3200}, pad2:{type:"lowpass",freq:2600},
        lead2:{type:"bandpass",freq:1200,q:1.4}, bass:{type:"lowpass",freq:500},
        stinger:{type:"highpass",freq:900}, crash:{type:"bandpass",freq:1600,q:0.8},
        mel:{type:"lowpass",freq:4000},
      },
      detune: 4, vibratoHz: 5.5, vibratoDepth: 5,
    },
    brass: {
      label: "Charge! Fanfare",
      description: "Bright, brassy stabs \u2014 the trumpet fanfare that cues a stadium's \u201cCharge!\u201d chant.",
      wave: { bass:"sawtooth", pad:"sawtooth", pad2:"sawtooth", lead2:"sawtooth", stinger:"sawtooth", crash:"square", mel:"sawtooth" },
      filter: {
        pad:{type:"lowpass",freq:2600}, pad2:{type:"bandpass",freq:1800,q:1.0},
        lead2:{type:"bandpass",freq:1500,q:1.3}, bass:{type:"lowpass",freq:800},
        stinger:{type:"highpass",freq:1200}, crash:{type:"bandpass",freq:2000,q:0.6},
        mel:{type:"lowpass",freq:5200},
      },
      detune: 8, vibratoHz: 0, vibratoDepth: 0,
    },
    chiptune: {
      label: "Scoreboard Chiptune",
      description: "Square/pulse 8-bit bleeps \u2014 like the old electromechanical outfield scoreboard running its home-run animation.",
      wave: { bass:"square", pad:"square", pad2:"square", lead2:"square", stinger:"square", crash:"square", mel:"square" },
      filter: {
        pad:{type:"lowpass",freq:2600}, pad2:{type:"lowpass",freq:2000},
        lead2:{type:"bandpass",freq:1300,q:2.0}, bass:{type:"lowpass",freq:900},
        stinger:{type:"highpass",freq:1600}, crash:{type:"bandpass",freq:2200,q:1.2},
        mel:{type:"lowpass",freq:5000},
      },
      detune: 0, vibratoHz: 0, vibratoDepth: 0,
    },
    radio: {
      label: "AM Radio Broadcast",
      description: "Narrow, crackly broadcast-band filtering plus a soft static bed \u2014 like catching the game over AM in the car.",
      wave: { bass:"triangle", pad:"sine", pad2:"triangle", lead2:"square", stinger:"square", crash:"square", mel:"triangle" },
      // Real AM radio reproduces roughly 300Hz\u20133kHz \u2014 everything here is
      // squeezed into that same narrow window, which is what actually reads
      // as "radio," more than any particular waveform choice.
      filter: {
        pad:{type:"bandpass",freq:1400,q:0.9}, pad2:{type:"bandpass",freq:1100,q:1.0},
        lead2:{type:"bandpass",freq:1600,q:1.4}, bass:{type:"bandpass",freq:500,q:0.8},
        stinger:{type:"bandpass",freq:2200,q:1.3}, crash:{type:"bandpass",freq:1800,q:0.9},
        mel:{type:"bandpass",freq:1500,q:0.9},
      },
      detune: 3, vibratoHz: 0, vibratoDepth: 0,
      staticHiss: 0.02, // persistent background noise bed gain while this preset plays
    },
    marching: {
      label: "Marching Band / Drumline",
      description: "Brass melody over an actual kick-and-snare drumline \u2014 the halftime-show sound, not just a louder synth.",
      wave: { pad:"sawtooth", pad2:"sawtooth", lead2:"sawtooth", mel:"sawtooth", bass:"sine", stinger:"square", crash:"square" },
      filter: {
        pad:{type:"lowpass",freq:2600}, pad2:{type:"bandpass",freq:1800,q:1.0},
        lead2:{type:"bandpass",freq:1500,q:1.3}, bass:{type:"lowpass",freq:200},
        stinger:{type:"highpass",freq:1800}, crash:{type:"bandpass",freq:2200,q:0.9},
        mel:{type:"lowpass",freq:5200},
      },
      detune: 8, vibratoHz: 0, vibratoDepth: 0,
      percussion: true, // bass renders as a kick drum, crash/stinger as snare noise bursts
    },
    steeldrum: {
      label: "Steel Drum / Tropical",
      description: "Mallet-struck steelpan \u2014 a fast ping and a long, slightly inharmonic ring instead of a held pad, concourse-music style.",
      wave: { bass:"sine", pad:"sine", pad2:"triangle", lead2:"triangle", stinger:"triangle", crash:"triangle", mel:"triangle" },
      filter: {
        pad:{type:"bandpass",freq:2600,q:2.2}, pad2:{type:"bandpass",freq:2000,q:2.0},
        lead2:{type:"bandpass",freq:1800,q:1.6}, bass:{type:"bandpass",freq:900,q:1.8},
        stinger:{type:"highpass",freq:1400}, crash:{type:"bandpass",freq:2400,q:1.0},
        mel:{type:"bandpass",freq:2200,q:1.8},
      },
      detune: 14, vibratoHz: 0, vibratoDepth: 0,
      pluck: true, // bell-like decay instead of a held sustain, for sustained layers
    },
  };
  let currentPreset = "original";
  function activePreset(){ return PRESETS[currentPreset] || PRESETS.original; }

  function busFilterFor(type){
    const f = audioCtx.createBiquadFilter();
    const spec = activePreset().filter[type] || { type:"lowpass", freq:4200 };
    f.type = spec.type;
    f.frequency.value = spec.freq;
    if (spec.q != null) f.Q.value = spec.q;
    return f;
  }
  function waveFor(type){
    return activePreset().wave[type] || "triangle";
  }

  function scheduleNote(ev, baseTime){
    const start = baseTime + ev.start;
    const end = baseTime + ev.end;
    const dur = end - start;
    const preset = activePreset();

    // Marching-band preset: bass renders as an actual kick drum (a fast
    // pitch-down sweep, not a held tone at ev.semi) and crash/stinger
    // render as noise-burst snare hits, instead of the usual oscillators.
    if (preset.percussion && ev.type === "bass"){
      const kdur = Math.min(0.22, dur);
      const kosc = audioCtx.createOscillator();
      kosc.type = "sine";
      kosc.frequency.setValueAtTime(150, start);
      kosc.frequency.exponentialRampToValueAtTime(45, start + kdur*0.85);
      const kgain = audioCtx.createGain();
      kgain.gain.setValueAtTime(Math.min(0.9, ev.gain*1.3), start);
      kgain.gain.exponentialRampToValueAtTime(0.001, start + kdur);
      kosc.connect(kgain); kgain.connect(masterGain);
      kosc.start(start);
      kosc.stop(start + kdur + 0.05);
      activeNodes.push(kosc, kgain);
      return;
    }
    if (preset.percussion && (ev.type === "crash" || ev.type === "stinger")){
      const sdur = ev.type === "crash" ? 0.18 : 0.12;
      const sfreq = ev.type === "crash" ? 2400 : 3200;
      scheduleNoiseBurst(start, sdur, Math.min(0.6, ev.gain*1.1), "bandpass", sfreq, 0.8);
      return;
    }

    const osc = audioCtx.createOscillator();
    osc.type = waveFor(ev.type);
    osc.frequency.value = freqOf(ev.semi + (ev.type === "pad" ? 0 : 0));

    // Sustained harmonic layers (pad/pad2/bass) ring past the barline and
    // crossfade into the next inning's chord instead of hard-cutting to
    // silence exactly on the downbeat \u2014 that hard cut, repeated every
    // inning, is what read as a jarring transition rather than one phrase
    // flowing into the next. Percussive layers (melody, stinger, crash)
    // keep their original short, crisp envelope.
    const sustained = (ev.type === "pad" || ev.type === "pad2" || ev.type === "bass");
    const attack  = sustained ? Math.min(0.18, dur*0.35) : Math.min(0.03, dur*0.3);
    const tail    = sustained ? Math.min(0.32, dur*0.4)  : Math.min(0.12, dur*0.3);
    const stopAt  = sustained ? end + tail : end;
    const preRelease = sustained ? end : Math.max(start+attack, end-tail);

    const gainNode = audioCtx.createGain();
    if (preset.pluck && sustained){
      // Steel-drum preset: a mallet strike, not a held pad \u2014 fast attack,
      // then an immediate exponential ring-down instead of a flat sustain.
      const pluckAttack = Math.min(0.02, dur*0.1);
      gainNode.gain.setValueAtTime(0.0001, start);
      gainNode.gain.linearRampToValueAtTime(ev.gain, start + pluckAttack);
      gainNode.gain.exponentialRampToValueAtTime(Math.max(0.0008, ev.gain*0.05), stopAt);
    } else {
      gainNode.gain.setValueAtTime(0, start);
      gainNode.gain.linearRampToValueAtTime(ev.gain, start + attack);
      gainNode.gain.setValueAtTime(ev.gain, preRelease);
      gainNode.gain.linearRampToValueAtTime(0, stopAt);
    }

    const filt = busFilterFor(ev.type);
    osc.connect(filt);
    filt.connect(gainNode);
    gainNode.connect(masterGain);

    // a touch of detune/chorus on pads for warmth (amount set per preset)
    if ((ev.type === "pad" || ev.type === "pad2") && preset.detune > 0){
      const osc2 = audioCtx.createOscillator();
      osc2.type = osc.type;
      osc2.frequency.value = osc.frequency.value;
      osc2.detune.value = preset.detune;
      osc2.connect(filt);
      osc2.start(start);
      osc2.stop(stopAt + 0.05);
      activeNodes.push(osc2);
    }

    // Leslie-speaker-style vibrato (organ preset): a slow LFO modulating
    // pitch, applied to the sustained harmonic layers where it actually
    // reads as "organ" rather than muddying short percussive hits.
    if (preset.vibratoHz > 0 && (ev.type === "pad" || ev.type === "pad2" || ev.type === "bass" || ev.type === "mel")){
      const lfo = audioCtx.createOscillator();
      lfo.frequency.value = preset.vibratoHz;
      const lfoGain = audioCtx.createGain();
      lfoGain.gain.value = preset.vibratoDepth;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.detune);
      lfo.start(start);
      lfo.stop(stopAt + 0.05);
      activeNodes.push(lfo, lfoGain);
    }

    osc.start(start);
    osc.stop(stopAt + 0.05);
    activeNodes.push(osc, gainNode, filt);
  }

  function stopAll(){
    activeNodes.forEach(n => { try{ n.stop && n.stop(); }catch(e){} try{ n.disconnect && n.disconnect(); }catch(e){} });
    activeNodes = [];
  }

  function playFrom(offsetSeconds){
    ensureCtx();
    stopAll();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const base = audioCtx.currentTime + 0.05;
    schedule.events.forEach(ev => {
      if (ev.end > offsetSeconds){
        const shifted = { ...ev, start: Math.max(0, ev.start - offsetSeconds), end: ev.end - offsetSeconds };
        scheduleNote(shifted, base);
      }
    });
    // AM-radio preset: a persistent background static bed under the whole
    // piece, not a per-note effect \u2014 runs until the next stopAll() (pause,
    // seek, or a different preset taking over).
    const preset = activePreset();
    if (preset.staticHiss){
      const src = audioCtx.createBufferSource();
      src.buffer = noiseBuffer;
      src.loop = true;
      const g = audioCtx.createGain();
      g.gain.value = preset.staticHiss;
      const f = audioCtx.createBiquadFilter();
      f.type = "bandpass"; f.frequency.value = 1500; f.Q.value = 0.6;
      src.connect(f); f.connect(g); g.connect(masterGain);
      src.start(base);
      activeNodes.push(src, g, f);
    }
    playStartCtxTime = base;
    playOffset = offsetSeconds;
    isPlaying = true;
    playBtn.textContent = "\u275A\u275A";
    playBtn.setAttribute("aria-label","Pause");
    tick();
  }

  function pause(){
    const elapsed = getElapsed();
    stopAll();
    isPlaying = false;
    playOffset = Math.min(elapsed, schedule.total);
    playBtn.textContent = "\u25B6";
    playBtn.setAttribute("aria-label","Play");
    cancelAnimationFrame(rafId);
    renderHUD(playOffset);
    renderPlayhead(playOffset);
  }

  function getElapsed(){
    if (!isPlaying) return playOffset;
    return playOffset + (audioCtx.currentTime - playStartCtxTime);
  }

  // ======================================================================
  // UI wiring
  // ======================================================================
  const playBtn = document.getElementById("playBtn");
  const scrub = document.getElementById("scrub");
  const playhead = document.getElementById("playhead");
  const timeLabel = document.getElementById("timeLabel");
  const board = document.getElementById("board");
  const hudScore = document.getElementById("hudScore");
  const hudMatchup = document.getElementById("hudMatchup");
  const hudMode = document.getElementById("hudMode");
  const hudTempo = document.getElementById("hudTempo");
  const toastEl = document.getElementById("toast");
  const toastMsgEl = document.getElementById("toastMsg");
  let toastTimer = null;
  function showToast(message){
    toastMsgEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  const presetSelect = document.getElementById("presetSelect");
  const presetNote = document.getElementById("presetNote");
  const sens = document.getElementById("sens");
  const sensVal = document.getElementById("sensVal");
  const thresh = document.getElementById("thresh");
  const threshVal = document.getElementById("threshVal");
  const regenBtn = document.getElementById("regenBtn");
  const editorBody = document.getElementById("editorBody");
  const addRowBtn = document.getElementById("addRowBtn");
  const applyBtn = document.getElementById("applyBtn");
  const loadCurrentBtn = document.getElementById("loadCurrentBtn");
  const clearAllBtn = document.getElementById("clearAllBtn");
  const teamNameInput = document.getElementById("teamName");
  const subtitleTeam = document.getElementById("subtitleTeam");
  const subtitleRange = document.getElementById("subtitleRange");
  const sourceChip = document.getElementById("sourceChip");
  const tabBtnCalendar = document.getElementById("tabBtnCalendar");
  const tabBtnCustom = document.getElementById("tabBtnCustom");
  const panelCalendar = document.getElementById("panelCalendar");
  const panelCustom = document.getElementById("panelCustom");

  function fmtTime(s){
    s = Math.max(0, s);
    const m = Math.floor(s/60), sec = Math.floor(s%60);
    return m + ":" + String(sec).padStart(2,"0");
  }

  function rebuildAll(keepPlayback){
    schedule = buildSchedule(games, settings);
    renderScrubSegments();
    renderBoard();
    if (!keepPlayback){
      pause();
      playOffset = 0;
      renderPlayhead(0);
      renderHUD(0);
      timeLabel.textContent = fmtTime(0) + " / " + fmtTime(schedule.total);
    }
  }

  function renderScrubSegments(){
    scrub.querySelectorAll(".scrub-seg, .scrub-tick").forEach(n => n.remove());
    const total = schedule.total || 1;
    schedule.ranges.forEach(r => {
      const seg = document.createElement("div");
      seg.className = "scrub-seg " + (r.result === "W" ? "major" : (r.deep ? "deep" : "minor"));
      seg.style.width = (((r.end - r.start) / total) * 100) + "%";
      scrub.insertBefore(seg, playhead);
      (r.innings || []).forEach(inn => {
        if (!inn.isTie && !inn.isWalkoff) return;
        const tick = document.createElement("div");
        tick.className = "scrub-tick " + (inn.isWalkoff ? "walkoff" : "tie");
        tick.style.left = ((inn.start / total) * 100) + "%";
        tick.title = inn.isWalkoff
          ? ("Walk-off " + (inn.walkOffFor === "us" ? "win" : "loss") + ", inning " + inn.inning)
          : ("Tied, inning " + inn.inning);
        scrub.insertBefore(tick, playhead);
      });
    });
  }

  function renderBoard(){
    board.innerHTML = "";
    schedule.ranges.forEach(r => {
      const card = document.createElement("div");
      card.className = "gcard " + (r.result === "W" ? "win" : "loss");
      card.dataset.start = r.start;
      card.innerHTML =
        '<div class="gdate">' + r.date + (r.extras ? ' <span class="gextra">&middot; F/10</span>' : '') + '</div>' +
        '<div class="gopp">' + r.opp + '</div>' +
        '<div class="gscore">' + r.rf + '&ndash;' + r.ra + '</div>' +
        '<div class="gtag">' + (r.result === "W" ? "W" : "L") + ' &middot; ' +
          (r.result === "W" ? ("win streak " + r.winStreak) : ("loss streak " + r.lossStreak)) + '</div>' +
        '<div class="gkey" title="' + r.keyMood.replace(/"/g, "&quot;") + '">Key: ' + r.keyName + '</div>';
      card.addEventListener("click", () => { playFrom(r.start); });
      board.appendChild(card);
    });
  }

  function currentRange(elapsed){
    for (const r of schedule.ranges){
      if (elapsed >= r.start && elapsed < r.end){
        let inning = null;
        for (const inn of r.innings){ if (elapsed >= inn.start && elapsed < inn.end){ inning = inn; break; } }
        if (!inning && r.innings.length) inning = r.innings[r.innings.length-1];
        return { r, inning };
      }
    }
    if (!schedule.ranges.length) return null;
    const r = schedule.ranges[schedule.ranges.length-1];
    return { r, inning: r.innings.length ? r.innings[r.innings.length-1] : null };
  }

  function renderHUD(elapsed){
    const cur = currentRange(elapsed);
    if (!cur){ hudScore.textContent = "\u2014"; hudMatchup.textContent="press play"; return; }
    const { r, inning } = cur;
    const liveUs = inning ? inning.cumUs : r.rf;
    const liveOpp = inning ? inning.cumOpp : r.ra;
    hudScore.textContent = liveUs + "\u2013" + liveOpp;

    let momentLabel = "";
    const leadNow = inning ? inning.leadNow : (r.result === "W" ? "us" : "opp");
    if (inning){
      momentLabel = " \u00b7 Inn " + inning.inning + (
        inning.isTie ? " \u00b7 tied" : (leadNow === "us" ? " \u00b7 leading" : " \u00b7 trailing")
      );
      if (inning.isWalkoff){
        momentLabel += inning.walkOffFor === "us" ? " \u00b7 walk-off!" : " \u00b7 walk-off loss";
      }
    }
    hudMatchup.textContent = r.date + " " + r.opp + momentLabel + " \u00b7 " + r.keyName;

    const pillClass = leadNow === "tie" ? "tie" : (leadNow === "us" ? "major" : "minor");
    hudMode.className = "mode-pill " + pillClass;
    hudMode.textContent = leadNow === "tie" ? "TIED" : (leadNow === "us" ? "MAJOR" : (r.deep ? "DEEP MINOR" : "MINOR"));
    hudTempo.textContent = Math.round(r.bpm) + " bpm";

    board.querySelectorAll(".gcard").forEach(c => {
      c.classList.toggle("active", Number(c.dataset.start) === r.start);
    });
  }

  function renderPlayhead(elapsed){
    const total = schedule.total || 1;
    const pct = Math.max(0, Math.min(100, (elapsed/total)*100));
    playhead.style.left = pct + "%";
    scrub.setAttribute("aria-valuenow", Math.round(pct));
    timeLabel.textContent = fmtTime(elapsed) + " / " + fmtTime(total);
  }

  // ---- visualizer ----
  const canvas = document.getElementById("viz");
  const ctx = canvas.getContext("2d");
  let freqData = null;

  function resizeCanvas(){
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  window.addEventListener("resize", resizeCanvas);

  function drawFrame(elapsed){
    resizeCanvas();
    const w = canvas.getBoundingClientRect().width;
    const h = canvas.getBoundingClientRect().height;
    const cur = currentRange(elapsed);

    let hue1 = 200, hue2 = 200, glow = 0.3, jitter = 0;
    let bpm = 90;
    if (cur){
      const { r, inning } = cur;
      bpm = r.bpm;
      if (r.result === "W"){
        const depth = Math.min(r.winStreak, 4);
        hue1 = 165; hue2 = 42;
        glow = 0.35 + depth*0.12;
      } else {
        const depth = Math.min(r.lossStreak, 4);
        hue1 = 222; hue2 = 350;
        glow = 0.22 - depth*0.02;
        jitter = r.deep ? depth*1.6 : depth*0.5;
      }

      if (inning){
        const localT = elapsed - inning.start;
        const dur = inning.end - inning.start;

        if (inning.isTie){
          // harmonic ambiguity -> visual ambiguity: desaturate and go still
          glow *= 0.38;
          jitter = Math.max(jitter, 0.9);
        }
        if (inning.isLeadChange && localT < 0.3){
          // the stinger: a quick bright jolt right as the lead flips
          glow += (1 - localT/0.3) * 1.3;
        }
        if (inning.isWalkoff){
          const hitAt = dur * 0.58;
          if (localT < hitAt){
            // the hush before the hit
            glow *= 0.12;
            jitter = 0;
          } else {
            const since = localT - hitAt;
            const flash = Math.max(0, 1 - since/0.7);
            glow += flash * 2.4;
            if (inning.walkOffFor === "opp"){
              hue1 = 350; hue2 = 10;
              jitter = Math.max(jitter, flash * 7);
            } else {
              hue1 = 45; hue2 = 165;
            }
          }
        }
      }
    }

    // background gradient
    const grad = ctx.createLinearGradient(0,0,0,h);
    grad.addColorStop(0, `hsl(${hue1} 45% 10%)`);
    grad.addColorStop(1, `hsl(${hue2} 40% 6%)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0,0,w,h);

    // beat pulse
    const beatLen = 60/bpm;
    const phase = ((elapsed % beatLen) / beatLen);
    const pulse = Math.pow(1 - phase, 2);
    const cx = w/2, cy = h/2;
    const baseR = Math.min(w,h) * 0.22;

    for (let i = 3; i >= 0; i--){
      const rr = baseR * (1 + i*0.33) * (1 + pulse*0.12);
      ctx.beginPath();
      ctx.arc(cx + (Math.random()-0.5)*jitter, cy + (Math.random()-0.5)*jitter, Math.max(4,rr), 0, Math.PI*2);
      ctx.strokeStyle = `hsla(${hue1} 70% 60% / ${glow * (0.5 - i*0.1)})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // analyser bars across the bottom
    if (analyser){
      if (!freqData) freqData = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(freqData);
      const bars = 48;
      const bw = w / bars;
      for (let i=0;i<bars;i++){
        const idx = Math.floor(i * (freqData.length/bars));
        const v = freqData[idx]/255;
        const bh = v * h * 0.32;
        ctx.fillStyle = `hsla(${hue2} 75% 60% / ${0.55})`;
        ctx.fillRect(i*bw+1, h-bh, bw-2, bh);
      }
    }
  }

  function tick(){
    const elapsed = getElapsed();
    renderPlayhead(elapsed);
    renderHUD(elapsed);
    drawFrame(elapsed);
    if (elapsed >= schedule.total){
      pause();
      playOffset = 0;
      renderPlayhead(0);
      renderHUD(0);
      return;
    }
    if (isPlaying) rafId = requestAnimationFrame(tick);
  }

  // idle preview frame even when paused
  function idleDraw(){
    drawFrame(playOffset);
    if (!isPlaying) requestAnimationFrame(idleDraw);
  }

  playBtn.addEventListener("click", () => {
    if (isPlaying) pause();
    else playFrom(playOffset >= schedule.total ? 0 : playOffset);
  });

  function seekFromClientX(clientX){
    const rect = scrub.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (clientX - rect.left)/rect.width));
    const t = frac * schedule.total;
    playFrom(t);
  }
  scrub.addEventListener("click", e => seekFromClientX(e.clientX));
  scrub.addEventListener("keydown", e => {
    const total = schedule.total || 1;
    if (e.key === "ArrowRight") playFrom(Math.min(total, getElapsed()+5));
    if (e.key === "ArrowLeft") playFrom(Math.max(0, getElapsed()-5));
  });

  sens.addEventListener("input", () => {
    settings.tempoK = Number(sens.value);
    sensVal.textContent = sens.value;
    rebuildAll(false);
  });
  thresh.addEventListener("input", () => {
    settings.streakThreshold = Number(thresh.value);
    threshVal.textContent = thresh.value;
    rebuildAll(false);
  });
  regenBtn.addEventListener("click", () => {
    settings.seed = Math.floor(Math.random()*100000);
    rebuildAll(false);
    showToast("Melody regenerated \u2014 press play to hear it.");
  });

  Object.keys(PRESETS).forEach(key => {
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = PRESETS[key].label;
    presetSelect.appendChild(opt);
  });
  presetSelect.value = currentPreset;
  presetNote.textContent = PRESETS[currentPreset].description;
  presetSelect.addEventListener("change", () => {
    currentPreset = presetSelect.value;
    presetNote.textContent = PRESETS[currentPreset].description;
    // The schedule (notes/rhythm/key) is untouched \u2014 only re-trigger
    // playback so the new instrument is audible right away, picking up
    // exactly where playback already was.
    const wasPlaying = isPlaying;
    const elapsed = getElapsed();
    if (wasPlaying) playFrom(elapsed);
  });

  // ---- source chip ----
  function setSourceChip(label){
    sourceChip.innerHTML = '<span class="dot"></span>Now sonifying: <b>' +
      (games.length ? (games[0].date + "\u2013" + games[games.length-1].date) : "nothing yet") +
      '</b> &middot; ' + label;
  }

  // ---- custom editor (independent of the calendar) ----
  function renderEditor(){
    editorBody.innerHTML = "";
    customGames.forEach((g, i) => {
      const tr = document.createElement("tr");
      tr.innerHTML =
        '<td class="row-date"><input type="text" id="g' + i + '-date" value="' + g.date + '"></td>' +
        '<td class="row-opp"><input type="text" id="g' + i + '-opp" value="' + g.opp + '"></td>' +
        '<td><input type="number" id="g' + i + '-rf" value="' + g.rf + '" min="0"></td>' +
        '<td><input type="number" id="g' + i + '-ra" value="' + g.ra + '" min="0"></td>' +
        '<td class="extras-cell"><input type="checkbox" id="g' + i + '-ex" ' + (g.extras ? "checked":"") + '></td>' +
        '<td class="extras-cell"><input type="checkbox" id="g' + i + '-po" ' + (g.isPlayoff ? "checked":"") + '></td>' +
        '<td class="extras-cell"><input type="checkbox" id="g' + i + '-el" ' + (g.isElimination ? "checked":"") + '></td>' +
        '<td><button class="rm-btn" aria-label="Remove game" data-idx="' + i + '">&times;</button></td>';
      editorBody.appendChild(tr);
    });
    editorBody.querySelectorAll(".rm-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        customGames.splice(idx,1);
        renderEditor();
      });
    });
  }

  function readEditorIntoGames(){
    customGames = customGames.map((g,i) => ({
      date: document.getElementById("g"+i+"-date").value || g.date,
      opp: document.getElementById("g"+i+"-opp").value || g.opp,
      rf: Number(document.getElementById("g"+i+"-rf").value) || 0,
      ra: Number(document.getElementById("g"+i+"-ra").value) || 0,
      extras: document.getElementById("g"+i+"-ex").checked,
      isPlayoff: document.getElementById("g"+i+"-po").checked,
      isElimination: document.getElementById("g"+i+"-el").checked,
    }));
    games = customGames.map(g => ({...g}));
    teamName = teamNameInput.value || teamName;
    subtitleTeam.textContent = teamName;
    if (games.length){
      subtitleRange.textContent = games[0].date + "\u2013" + games[games.length-1].date;
    }
    setSourceChip("custom week");
  }

  addRowBtn.addEventListener("click", () => {
    customGames.push({ date:"", opp:"", rf:0, ra:0, extras:false, isPlayoff:false, isElimination:false });
    renderEditor();
  });
  applyBtn.addEventListener("click", () => {
    readEditorIntoGames();
    rebuildAll(false);
  });
  loadCurrentBtn.addEventListener("click", () => {
    customGames = games.map(g => ({...g}));
    renderEditor();
  });
  clearAllBtn.addEventListener("click", () => {
    customGames = [];
    renderEditor();
  });

  // ---- tabs ----
  function setTab(which){
    const onCalendar = which === "calendar";
    tabBtnCalendar.classList.toggle("active", onCalendar);
    tabBtnCustom.classList.toggle("active", !onCalendar);
    tabBtnCalendar.setAttribute("aria-selected", String(onCalendar));
    tabBtnCustom.setAttribute("aria-selected", String(!onCalendar));
    panelCalendar.hidden = !onCalendar;
    panelCustom.hidden = onCalendar;
  }
  tabBtnCalendar.addEventListener("click", () => setTab("calendar"));
  tabBtnCustom.addEventListener("click", () => setTab("custom"));

  // ---- calendar ----
  const calGrid = document.getElementById("calGrid");
  const teamSelect = document.getElementById("teamSelect");
  const syntheticNote = document.getElementById("syntheticNote");

  TEAMS_LIST.forEach(t => {
    const opt = document.createElement("option");
    opt.value = t.abbr;
    opt.textContent = t.name;
    teamSelect.appendChild(opt);
  });
  teamSelect.value = currentTeamAbbr;
  teamSelect.addEventListener("change", () => switchTeam(teamSelect.value));

  function switchTeam(abbr){
    currentTeamAbbr = abbr;
    SEASON_GAMES = getSeasonFor(abbr);
    gamesByIso = new Map(SEASON_GAMES.map(g => [g.iso, g]));
    teamSelect.value = abbr;
    syntheticNote.hidden = (abbr === "ATL");
    const firstIso = SEASON_GAMES.length ? SEASON_GAMES[0].iso : "2026-08-01";
    selectWeek(firstIso);
  }

  function selectWeek(startIso){
    selectedStartIso = startIso;
    const endIso = addDaysIso(startIso, 6);
    games = SEASON_GAMES
      .filter(g => g.iso >= startIso && g.iso <= endIso)
      .map(g => ({
        date: labelOf(g.iso),
        opp: (g.home ? "vs " : "@ ") + g.opp,
        rf: g.rf, ra: g.ra, extras: g.extras,
        iso: g.iso, home: g.home,
      }));
    teamName = TEAM_FULLNAME[currentTeamAbbr] || currentTeamAbbr;
    teamNameInput.value = teamName;
    subtitleTeam.textContent = teamName;
    subtitleRange.textContent = games.length
      ? (games[0].date + "\u2013" + games[games.length-1].date + ", 2026")
      : (labelOf(startIso) + "\u2013" + labelOf(endIso) + ", 2026 (no games that week)");
    rebuildAll(false);
    renderCalendar();
    setSourceChip(teamName + " calendar");
  }

  function renderCalendar(){
    calGrid.innerHTML = "";
    const year = 2026, month = 7; // August, 0-indexed
    const daysInMonth = new Date(Date.UTC(year, month+1, 0)).getUTCDate();
    const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay();
    const endIso = addDaysIso(selectedStartIso, 6);

    for (let i=0;i<firstWeekday;i++){
      const blank = document.createElement("div");
      blank.className = "cal-day empty";
      calGrid.appendChild(blank);
    }

    for (let d=1; d<=daysInMonth; d++){
      const iso = isoOf(year, month, d);
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "cal-day";
      if (iso >= selectedStartIso && iso <= endIso) cell.classList.add("selected");
      if (iso === selectedStartIso) cell.classList.add("selected-start");
      cell.setAttribute("aria-label", labelOf(iso) + (gamesByIso.has(iso) ? (", played " + gamesByIso.get(iso).opp) : ", no game"));

      let inner = '<span class="daynum">' + d + '</span>';
      const g = gamesByIso.get(iso);
      if (g){
        const won = g.rf > g.ra;
        const color = TEAM_META[g.opp] || "#555b66";
        inner += '<span class="cal-badge ' + (won ? "result-w" : "result-l") + '" style="background:' + color + '">' +
          (g.home ? "" : '<span class="away-mark">@</span>') + g.opp + '</span>';
      }
      cell.innerHTML = inner;
      cell.addEventListener("click", () => selectWeek(iso));
      calGrid.appendChild(cell);
    }
  }

  // ======================================================================
  // Init
  // ======================================================================
  renderEditor();
  selectWeek("2026-08-07");
  requestAnimationFrame(idleDraw);

})();
