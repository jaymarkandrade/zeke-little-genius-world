# Zeke's Little Genius World — Build Plan

Status: **all six phases built** (2026-12-01). See `HANDOFF.md` for what was done and `README.md` to run it.
Root: `C:\Users\P102UNPH1\Downloads\Apps\Zeke` (was empty when inspected).
Environment found: Node 22.23, npm 10.9, git 2.53, Chrome + Edge, Playwright Chromium + Firefox already installed. npm registry reachable (slow, ~30–60 s per lookup). Latest Next.js = 16.4.

---

## 1. Key technical decisions

| Area | Decision | Why |
|---|---|---|
| Framework | Next.js 16 (App Router) + React + TypeScript, **static export** (`output: 'export'`) | Whole app is client-side; static export = no server needed, trivially offline-cacheable, deploys to Vercel/Netlify/any static host or even a USB stick. `npm run dev` → http://localhost:3000. |
| Styling | Tailwind CSS v4 + CSS custom-property design tokens | Requested; tokens make the design system reusable. |
| Animation | `motion` (Framer Motion) + CSS keyframes, all gated by `prefers-reduced-motion` and a parent "calm mode" setting | Requested. |
| Icons | `lucide-react` (UI chrome only — never for learning content) | Requested. |
| Illustrations | **Original SVG, written as React components** in one consistent style (thick soft outlines, pastel fills, round shapes). Vehicles use a parametric "vehicle kit" (bodies, wheels, windows, wings, propellers, lights) that also powers *Build Your Own Vehicle*. | ~250 items needed; no copyrighted art; tiny, crisp at any size, colorable (coloring book reuses the same paths). Emoji rejected: inconsistent across devices. |
| Mascot | **"Leo" — an original baby lion** with a fluffy mane, built as a layered SVG with states: idle, wave, talk (mouth synced to narration), cheer, think, encourage, sleep. | One character used everywhere. |
| Voice | **Pre-generated clips** using Piper TTS (free, open-source, runs offline on Windows) for every word/phrase in the content files, via `scripts/generate-voice.ts`. Browser Web Speech API is the runtime fallback for anything without a clip. Parents can record their own pronunciation (MediaRecorder → IndexedDB) which overrides both. | Web Speech voices vary wildly per device (and iOS ones are robotic); clips give one warm, consistent voice that works offline. |
| Animal / vehicle sounds | Real **CC0 / public-domain** recordings (credited in `docs/AUDIO-CREDITS.md`), with a **Web Audio synthesized fallback** (sirens, horns, choo-choo, engine rumble, vroom synthesize well). | Real animal sounds can't be synthesized convincingly. |
| Music & songs | Original melodies played by a small Web Audio synth engine (no audio files); body-movement song = original lyrics as a rhythmic chant voiced by the clips over the synth backing track. | No copyright issues, zero download size. Honest limit: TTS can chant, not truly sing. |
| Audio engine | Single `AudioManager` service: one narration channel (new speech cancels old), separate SFX + music channels, master/voice/music volumes, mute, unlocked only after first tap (autoplay rules), graceful fallback chain recording → clip → Web Speech → silent. | Requirements §20. |
| Storage | `localStorage` for settings; IndexedDB (small hand-written wrapper, no dependency) for progress, activity history, photos, recordings, saved artwork. Export/import backup as JSON. | Local-first, no accounts. |
| PWA | Hand-written service worker + manifest. After `next build`, a script generates the precache list from `out/`. "Download everything for offline" button in the parent area with a real progress bar; offline badge only shows when assets are actually cached. | `next-pwa` plugins are unreliable with App Router; static export makes a custom SW simple. |
| Interaction engine | `usePointerDrag`, `useTapToPlace`, `<DropZone>`, `<TraceCanvas>`, `<PaintCanvas>`, `<FlipCard>`, `<ChoiceGrid>` built on Pointer Events with pointer capture, `touch-action: none` on play surfaces, keyboard support (Tab/Enter/Space/arrows/Esc). Every drag activity also works by tap-select → tap-place. | Requirements §25. |
| Dependencies | next, react, react-dom, tailwindcss, motion, lucide-react. Dev: typescript, eslint, @playwright/test. Nothing else unless needed. | "Avoid unnecessary dependencies." |
| Privacy | No analytics, ads, external links, fonts or CDN calls at runtime (fonts self-hosted). CSP header in deploy config. Family names live in one data file + parent-editable settings. | Requirements §27. |

## 2. Folder structure

```
Zeke/
  public/  audio/{voice,animals,vehicles,sfx}  icons/  images/  manifest.webmanifest  sw.js
  scripts/ generate-voice.ts  build-precache.ts  check-content.ts
  src/
    app/            routes: / , /learn/[category], /learn/[category]/[activity], /parents, /rewards, /today
    components/     ui/ (Button, Card, BigTile, Modal, ProgressPath…) mascot/ layout/ rewards/
    engine/         pointer drag, tap-to-place, trace, paint, flip, choice, game-loop + scoring hooks
    illustrations/  animals/ food/ vehicles/(kit) body/ objects/ nature/ letters/ family/
    modules/        alphabet/ numbers/ colors/ shapes/ animals/ body-parts/ five-senses/
                    fruits-vegetables/ vehicles/ transportation/ everyday-objects/ nature/
                    brain-games/ my-name/ my-family/ music-movement/
    services/       audio/ storage/ progress/ settings/ daily-adventure/ offline/
    data/           one typed file per content set (alphabet.ts, animals.ts, vehicles.ts, family.ts …)
    hooks/  styles/  utils/
  tests/   e2e (Playwright) + unit
  docs/    PLAN.md  HANDOFF.md  PARENT-GUIDE.md  AUDIO-CREDITS.md  DEPLOY.md
```

Each module = `data` (content) + generic activity components. Most activities are configurations of ~10 reusable game templates, so 20 categories don't mean 200 bespoke games:

**Templates:** Flashcards · Explore Scene (tap hotspots) · Find-It (spoken prompt → choice grid) · Listen-and-Pick · Match (drag/tap pairs) · Sort into Bins · Sequence/Pattern · Trace · Color/Paint · Memory Flip · Puzzle · Count-Along · Compare (more/fewer, big/small) · What's Missing · Path Guide (vehicle movement).

## 3. Phases (each ends with a verification gate)

### Phase 1 — Foundation
1. Scaffold Next.js/TS/Tailwind in the folder, npm scripts (`dev`, `build`, `start`, `test`, `voice`, `check`), git init.
2. Design system: tokens (palette, type scale with `clamp()`, radii, shadows, spacing), Button/Card/BigTile/Modal/ProgressPath, focus rings, reduced motion.
3. App shell: responsive nav (top bar on desktop/laptop, bottom bar on mobile, large rail on tablet), sound + music toggles always visible, parent-gate entry.
4. Leo the lion mascot with all states + speech bubble.
5. Audio engine + Web Speech fallback + synth SFX (success chime, gentle "try again", pop, whoosh) + first-tap unlock screen ("Tap to start, Zeke!").
6. Interaction engine (drag, tap-to-place, trace, choice, flip).
7. Homepage: greeting, big PLAY, 20 category cards, Continue Learning, today's adventure preview, stars.
8. Modules: **ABC** (flashcards, find letter, upper/lower match, listen & pick, tracing A–Z with stroke guides, sequencing, missing letter, letter scene), **Numbers 1–20** (count-along, find number, match quantity, more/fewer, sequence, tracing; data ready to extend to 100), **Colors** (11 colors, find/match/sort, paint, find-in-scene), **Shapes** (10 shapes, identify, shape-sorter holes, puzzles, shape↔object, tracing).
9. Rewards: stars, confetti, badges, celebration overlay, gentle-mistake flow (never "wrong", shows answer, retry).
10. Progress tracking into IndexedDB from day one.

**Gate:** Playwright suite at all 8 required viewports (no horizontal overflow, no console errors, every card opens), mouse + touch-emulated drag, tap-to-place, tracing, `next build` passes, manual check in Chrome & Edge.

### Phase 2 — Discovery
Animals (20+, sounds, baby↔parent, farm/wild sort, sound guess), Body (full head/upper/lower/internal lists, tappable character with highlight + function, "Find your nose!", matching, flashcards, 5 levels, movement song with animated character), Five Senses (sense↔organ, sound listening, smell/taste pictures, texture matching), Fruits/Vegetables/Healthy Food (all 26 items, fruit basket, sort, color match), Vehicles (all ~80 across land/heavy/emergency/special/air/water/rail, sounds, identification, sound guess, matching to place/purpose/category, sorting, How Vehicles Work, coloring book with brush/eraser/undo/clear/save, Build Your Own Vehicle, 6 path-guide games, flashcards, 5 levels), Philippine Transportation (jeepney, modern jeepney, tricycle, pedicab, UV Express, bus, motorcycle, bangka, ferry), Nature & Weather & Plants, Everyday Objects, Music & Movement.

**Gate:** content checker script (every item has illustration + voice clip or fallback + sound where required), full e2e pass.

### Phase 3 — Zeke personalization
My Name (ZEKE letters, spell by drag/tap, find ZEKE, missing letter, upper/lower, AKIO, full name AKIO YZEKIEL G. ANDRADE word-by-word, name tracing), My Family (Zeke, Mama Charmaine G. Andrade, Papa Jay Mark B. Andrade cartoon portraits; Who Am I, Find Mama/Papa/Zeke, name matching, family letters, Family Album with optional local photo upload that can replace the cartoon). Automated test greps the whole build output for "Mommy"/"Daddy" and checks every spelling of the names.

### Phase 4 — Super Brain Adventure
Memory matching (2 pairs → up to 8), find the different one, complete the pattern, object sorting, jigsaw puzzles (2 → 9 pieces), shadow matching, what's missing, big or small, more or less, follow-the-instructions. Adaptive difficulty: gently steps up after successes, down after struggles. No "IQ"/assessment language.

### Phase 5 — Parent experience
Adult gate (press-and-hold 3 s + simple arithmetic question). Dashboard: per-category explored/practiced counts, approximate time, most-used activities, recent achievements, "needs more practice" list. Settings: sound/music/voice (voice picker, speed, volume), difficulty, enable/disable categories, daily adventure size, screen-time reminder (Leo yawns → "Time for a break, Zeke!"), reset progress, manage photos & recordings (record any word's pronunciation), backup/restore.

### Phase 6 — PWA & polish
Manifest + icons (Leo), service worker, offline download with progress, install instructions (Android Chrome, iPad Safari "Add to Home Screen", desktop Edge/Chrome), Lighthouse pass (performance, a11y, PWA), WebKit run via Playwright (closest available stand-in for Safari — **real iPhone/iPad testing must be done by you**), final visual polish, docs: README, HANDOFF, PARENT-GUIDE, DEPLOY (Vercel), AUDIO-CREDITS.

## 4. Testing approach
- Playwright projects for the 8 required sizes, with `hasTouch` mobile/tablet profiles for real touch event paths; Chromium + Firefox (+ WebKit installed in Phase 6).
- Per-page assertions: `scrollWidth <= innerWidth`, zero console errors, zero failed requests, images/audio references resolve.
- Interaction tests per template (drag by mouse, drag by touch, tap-to-place, keyboard, tracing completion, paint strokes).
- Screenshots per viewport reviewed by me before each phase is called done.
- `next build` + type-check + lint clean at every gate.

## 5. Risks / honest limits
- **Scope is very large** (≈250 illustrations, ~15 game templates, ~60 activity configurations). Expect several working sessions; I'll keep `docs/HANDOFF.md` current so each session resumes cleanly and tell you exactly what is done vs. not.
- Hand-made SVG art will be cute and consistent, but simpler than a commercial studio's painted art.
- Piper voice quality is good but still synthetic; your own recordings (Parent → Pronunciations) are the best option for "Zeke", "Akio", "Yzekiel", "Charmaine", "Andrade". Filipino names may need phonetic spelling tweaks in the voice script.
- Real animal sounds need a one-time download of CC0 recordings during development (internet required then, not at runtime).
- Stylus and real iOS behavior can only be emulated here; final device testing is on you.
