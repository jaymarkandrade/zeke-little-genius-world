# Zeke's Little Genius World

A personal, offline-capable learning world for Zeke (Akio Yzekiel G. Andrade), with Leo the baby lion as his guide.
Everything is stored on the device. There are no accounts, ads, analytics or external calls.

## Run it (Windows PowerShell)

```powershell
cd C:\Users\P102UNPH1\Downloads\Apps\Zeke
npm install        # first time only
npm run dev        # open http://localhost:3000
```

## Production build

```powershell
npm run build      # static site in .\out (+ offline precache list)
npm start          # serves .\out at http://localhost:3000
```

## Tests

```powershell
npm run build
npx playwright test                          # everything
npx playwright test --project=phone-390      # one screen size
npx playwright test --project=interactions-touch
```

Tests cover all routes at the 8 required screen sizes (no sideways scrolling, no console errors, tap targets ≥ 40px),
mouse, touch and keyboard interactions, tracing, coloring, persistence, the parent gate, and content rules
(names spelled correctly, never "Mommy"/"Daddy", no external network calls).

## Deploy

`out\` is a plain static site. Deploy it to Vercel (`npx vercel --prod` after `npm run build`, or connect the
folder in the Vercel dashboard with output directory `out`), Netlify, GitHub Pages, or any web server.
HTTPS is required for installation as an app and for offline mode.

## Install as an app (PWA)

- **Android (Chrome):** open the site → menu ⋮ → *Install app*.
- **iPad / iPhone (Safari):** Share → *Add to Home Screen*.
- **Windows (Edge/Chrome):** the install icon in the address bar.

After the first visit the whole app is cached and works offline.

## Project layout

| Folder | What's inside |
|---|---|
| `src/app` | Routes: home, `/learn/[category]/[activity]`, `/today`, `/rewards`, `/parents` |
| `src/data` | All learning content (alphabet, numbers, colors, shapes, categories, family) |
| `src/modules` | Activities per category, built from shared game templates |
| `src/components/game` | Game templates: quiz, match pairs, sort bins, sequence, trace, scene hunt, flashcards |
| `src/engine` | Pointer drag-and-drop + tap-to-place, tracing, painting, round/difficulty loop |
| `src/services` | Audio engine, settings, progress (IndexedDB), daily adventure |
| `src/illustrations` | Original SVG art (one consistent style) |
| `public` | Manifest, icons, service worker, `audio/voice` for optional recorded clips |
| `docs` | Plan and handoff notes |

## Audio

- Narration uses the browser's built-in voices for now (Parents → Voice to pick one).
- Drop pre-recorded clips into `public/audio/voice/` and list their keys in `manifest.json`; they are used automatically
  before the browser voice. (Phase 2 adds a generator script and in-app parent recordings.)
- Sound effects and music are generated in the browser, with no audio files.
