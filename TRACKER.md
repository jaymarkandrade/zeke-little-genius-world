# Zeke's Little Genius World — Tracker

The one place to check before changing the site: what it is now, where things live, how to make common
changes safely, what is still open, and what changed when. **Add a line to the History at the bottom every
time you change something.**

---

## 1. Current state (2026-12-08)

| | |
|---|---|
| Status | Complete and tested. Hosted on GitHub Pages (see Hosting). |
| Content | 20 categories, ~130 games, parent dashboard, offline mode, install as an app |
| Teacher voice | Papa's cloned voice: 2,244 clips in `public/audio/voice/`; every spoken sentence has a clip (checked 2026-12-11) |
| Real sounds | 57 recordings (animals, vehicles, nature, instruments), credits in `docs/AUDIO-CREDITS.md` |
| Tests | ~1,550 checks, all passing (last full run 2026-12-08) |
| Hosting | **GitHub Pages**: https://jaymarkandrade.github.io/zeke-little-genius-world/ — built by `.github/workflows/pages.yml` on every push to `main`. Also works on Vercel (`vercel.json`) / Netlify (`public/_headers`) |

**Privacy:** the repository contains the family's full names (`src/data/family.ts`) and Papa's cloned voice.
The GitHub repo is currently **public** (needed for free GitHub Pages), so anyone with the link can see these. Only share the site link with family; make the repo private (paid GitHub plan, or move to Vercel) if that matters. Photos and recordings added in the
Parents area are never in the repo — they stay on each device.

---

## 2. Run, build, test (PowerShell)

```powershell
cd C:\Users\P102UNPH1\Downloads\Apps\Zeke
npm install            # first time / after pulling
npm run dev            # http://localhost:3000 (development)
npm run build          # static site in .\out (also makes the offline file list and sound credits)
npm start              # serve .\out at http://localhost:3000 (what visitors get)
npm test               # full test suite, ~1.3 h  (one area: npx playwright test --project=phase2)
npm run find-unused    # list code nothing uses (before a cleanup)
```

---

## 3. Where things live

| What | Where |
|---|---|
| Pages (home, categories, games, today, stars, parents) | `src/app/` |
| **All learning content** (words, animals, vehicles, body parts…) | `src/data/*.ts` |
| Category list & which games each has | `src/data/categories.ts` |
| Family names (single source of truth — always "Mama" / "Papa") | `src/data/family.ts` |
| Games, one folder per category | `src/modules/<category>/` (loaded on demand via `src/modules/registry.tsx`) |
| Reusable game types (quiz, match, sort, trace, memory…) | `src/components/game/templates/` |
| Drag & drop, tracing, painting, rounds/difficulty | `src/engine/` |
| Illustrations (original SVG) | `src/illustrations/*.tsx` — style guide `docs/ART-STYLE.md` |
| Leo the lion | `src/components/mascot/Leo.tsx` |
| Audio engine (voice, effects, music) | `src/services/audio/` |
| Progress, settings, backup, offline, photos | `src/services/` |
| Parent area | `src/app/parents/page.tsx`, `src/components/parents/`, `src/components/family/` |
| Colours, fonts, spacing | `src/styles/globals.css` (use `*-deep` colours for white text — contrast) |
| Offline service worker | `public/sw.js` (+ `scripts/build-precache.mjs`) |
| Sounds | `public/audio/{animals,vehicles,nature,sfx}/` + `public/audio/sounds.json` |
| Teacher voice clips | `public/audio/voice/<key>.mp3` + `manifest.json` |
| Tests | `tests/*.spec.ts`, config `playwright.config.ts` |
| Deeper technical notes & gotchas | `docs/HANDOFF.md` |

**Voice tools are NOT in the repo:** `C:\Users\P102UNPH1\Downloads\Apps\zeke-voice\` holds Papa's original
recording, the voice-cloning model and `generate.py` / `make-voice.ps1`. Keep that folder private and backed up
separately if you want to make new voice lines later.

---

## 4. How to… (common changes)

### Change a word, fact or sentence
1. Edit the text in `src/data/*.ts` (or the game file in `src/modules/...`).
2. The new sentence has **no voice clip yet** → it plays in the device voice until you make one (see "Add voice").

### Add an animal / fruit / vehicle / object
1. Add an entry to the matching `src/data/*.ts` file.
2. Draw its picture as a new export in `src/illustrations/<group>.tsx` (follow `docs/ART-STYLE.md`),
   check it at http://localhost:3000/dev/gallery/?set=<group>.
3. Optional real sound: put `public/audio/<group>/<id>.mp3`, add the id to `public/audio/sounds.json`,
   credit it in `docs/AUDIO-CREDITS.md`.
4. `npm test` — the content test fails if a picture is missing or a name is duplicated.

### Add a new game to a category
1. Write it in `src/modules/<category>/index.tsx`, preferably with a template from
   `src/components/game/templates/`.
2. Export it in that file's `..._ACTIVITIES` object and list it in `src/data/categories.ts`.
3. `npm run build` (makes the page) and add a test in `tests/`.

### Add or redo teacher-voice lines (Papa's voice)
1. In `..\zeke-voice\` see `STATUS.md` → collect the new lines (`scripts/collect-lines.mjs`,
   `scripts/voice-sentences.mjs`), then run `make-voice.ps1` — it only makes clips that don't exist yet.
2. To redo one line: delete its `public/audio/voice/<key>.mp3` and run `make-voice.ps1` again.
3. `npm run build`, then commit `public/audio/voice/`.
- Parents can also record any line on the device (Parents → Family & voice); a recording always wins.

### Change family names or how they're pronounced
- Written names: `src/data/family.ts` only (tests check exact spelling — update `tests/content.spec.ts` too).
- Pronunciation for the device voice: Parents → Family & voice → "How names are said".

### Change the look
- Colours/fonts in `src/styles/globals.css`. Keep text contrast ≥ 4.5:1 (`npx playwright test --project=a11y`).

### Publish a new version
1. `npm test` (or at least the area you touched), then commit.
2. `git push origin master:main` → GitHub builds and publishes in ~3 min (repo → Actions tab shows progress). Installed apps update on next open.

### Files the app loads directly (sounds, json, sw.js)
- Always wrap the path in `asset("/audio/...")` from `src/utils/base.ts`, otherwise it breaks on GitHub Pages
  (the site lives under `/zeke-little-genius-world/` there). `<Link href>` and `router.push` handle it by themselves.

---

## 5. Known issues / ideas (open)

- Some sounds are stand-ins: "monkey" is a gibbon hoot; police/fire sirens are European-style.
- Weakest drawings: modern jeepney looks like a bus; the eagle.
- The cloned voice may occasionally stress a word oddly — redo single lines as above.
- Voice spelling rules live in `scripts/voice-sentences.mjs` (they change the VOICE only, never the screen text):
  Zeke → "Zeek"; CAPITAL words → normal case (otherwise they are spelled out letter by letter);
  Yzekiel → "Ezekiel" (Papa approved 2026-12-10). Names use normal spellings — made-up phonetic
  spellings like "Ah-kee-oh" came out wrong.
- Voice checking tools are in `..\zeke-voice\` (see its STATUS.md): `scan.py` + `judge.py` (does each clip say
  the right words?), `voicecheck.py` (does it sound like Papa?), `redo.py` (remake a list, best of N tries).
- A few letter/sound clips are still judged slightly off by the checker but are understandable:
  "Ay", "Eye", "Toooot", "Whoooosh", "Tick tock", "Brrrm", "the bangka", "the ferry".
- Lines added in future need a new voice run (otherwise the device's male voice speaks them).
- Real-device testing (iPad, Android tablet) only done in simulators so far.
- Ideas: numbers beyond 20, Filipino words, phonics, story time.

---

## 6. History

Newest first. One line per change: date — what changed — where.

| Date | Change | Where |
|---|---|---|
| 2026-12-11 | Voice fix pass: 493 clips remade + 88 retried — names, CAPITAL words that were spelled out ("E-Y-E-S"), mispronounced words ("move" for mouth), 178 lines that used the device voice, 1 broken clip. "Akio Yzekiel" is the FIRST name (two words); "middle name" removed from the app. Names use normal spellings | `public/audio/voice/`, `src/modules/name/`, `src/services/names.ts`, `scripts/voice-sentences.mjs` |
| 2026-12-09 | GitHub Pages hosting: app works under a sub-folder (`BASE_PATH`), build-and-publish workflow, offline/voice/sounds verified under `/zeke-little-genius-world/` | `next.config.ts`, `src/utils/base.ts`, `public/sw.js`, `.github/workflows/pages.yml` |
| 2026-12-08 | Cleanup before hosting: removed unused code (7 unused drawings, 8 unused helpers), editor config untracked, `npm start` no longer downloads a server, added `npm run find-unused`, this tracker | `src/`, `package.json`, `.gitignore`, `TRACKER.md` |
| 2026-12-08 | Teacher voice finished: 2,077 clips in Papa's cloned voice; device voice fallback is male; clips play at natural speed | `public/audio/voice/`, `src/services/audio/audio-manager.ts` |
| 2026-12-04 | Voice pipeline: per-sentence clips stitched by the app; bot that collects every spoken line | `src/services/audio/speech-key.ts`, `scripts/collect-lines.mjs`, `scripts/voice-sentences.mjs` |
| 2026-12-02 | Phase 6: games load on demand; offline status + "Download everything"; install guide; WCAG AA fixes; Safari fixes (photo storage, phone overflow); deploy config with strict security headers | `src/modules/registry.tsx`, `src/services/offline.ts`, `vercel.json` |
| 2026-12-01 | Phase 5: parent dashboard (progress chart, practice list, achievements), backup/restore, recordings & artwork manager; parent page gated even by direct URL | `src/app/parents/`, `src/components/parents/`, `src/services/backup.ts` |
| 2026-12-01 | Phase 4: Memory, Puzzles, Matching, Patterns (22 games) | `src/modules/brain/` |
| 2026-12-01 | Phase 3: My Name is Zeke, My Lovely Family, family photos, name pronunciation, voice recording | `src/modules/name/`, `src/modules/family/` |
| 2026-12-01 | Phase 2: animals, body, senses, fruits & food, vehicles, Philippine rides, objects, nature, music; ~250 drawings; 57 real sounds | `src/modules/`, `src/illustrations/`, `public/audio/` |
| 2026-12-01 | Phase 1: foundation, Leo, audio engine, ABC/Numbers/Colors/Shapes, rewards, PWA, tests | everything |
