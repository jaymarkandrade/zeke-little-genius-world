# Zeke's Little Genius World

A personal, offline-capable learning world for Zeke (Akio Yzekiel G. Andrade), with Leo the baby lion as his guide.
20 categories and about 130 games: ABCs, numbers, colours, shapes, animals and their sounds, body parts and the five
senses, fruits, vegetables and healthy food, 76 vehicles (including Philippine rides), everyday things, nature and
weather, music, his own name, his family (Mama & Papa), memory, puzzles, matching and patterns.

**Changing the site later? Start with [TRACKER.md](TRACKER.md)** (where things live, how-tos, change history).

Everything is stored on the device. There are no accounts, ads, analytics, external links or third-party calls.

## Run it (Windows PowerShell)

```powershell
cd C:\Users\P102UNPH1\Downloads\Apps\Zeke
npm install        # first time only
npm run dev        # open http://localhost:3000
```

## Production build

```powershell
npm run build      # static site in .\out, plus the offline file list and sound credits
npm start          # serves .\out at http://localhost:3000
```

## Deploy (free)

`out\` is a plain static site.

- **GitHub Pages** (current host: https://jaymarkandrade.github.io/zeke-little-genius-world/): every push to `main`
  runs `.github/workflows/pages.yml`, which builds with `BASE_PATH=/zeke-little-genius-world` (the site lives in a
  sub-folder there) and publishes `out`. One-time setting: repo **Settings → Pages → Source: GitHub Actions**.
  Test a sub-folder build locally: `$env:BASE_PATH="/zeke-little-genius-world"; npm run build; npm start`, then open
  http://localhost:3000/zeke-little-genius-world/ (clear `BASE_PATH` afterwards; the tests expect a normal build).
  GitHub Pages ignores `public/_headers`, so the strict security headers only apply on Vercel/Netlify/Cloudflare.

- **Vercel**: `npx vercel --prod` from this folder (uses `vercel.json`: build `npm run build`, output `out`,
  security headers incl. a strict Content-Security-Policy). Or import the folder in the Vercel dashboard.
- **Netlify / Cloudflare Pages**: build command `npm run build`, publish directory `out` (headers come from `public/_headers`).
- Any web server works. **HTTPS is required** for installing as an app and for offline mode (localhost is exempt).

## Install as an app

The app can be installed from any HTTPS address (or http://localhost on this PC):

- **Android (Chrome):** menu ⋮ → *Install app* / *Add to Home screen*.
- **iPad / iPhone (Safari):** Share → *Add to Home Screen* → *Add*.
- **Windows / Mac (Edge or Chrome):** the install icon at the right of the address bar.

Parents → *Data & backup* also has an **Install** button (where the browser offers one) and the same instructions.

## Offline

After the first visit the service worker saves every page, picture, game and sound (about 870 files, ~10 MB).
Parents → *Data & backup* → *Offline & install* shows **"Ready to play offline"** only when every file is really
saved, with a **Download everything** button to finish an interrupted save. The home page shows a small
"works offline" note once this is true.

## For Mama & Papa (parent area)

Open it with the 🔒 button: press and hold 3 seconds, then answer the sum. It locks again after 30 minutes or with **Lock**.

| Tab | What's there |
|---|---|
| Progress | Stars, games finished, minutes this week, days played, a minutes-per-day chart (with table view), what Zeke explored in each area, most played, "could use more practice", recent achievements, badges |
| Family & voice | Replace the cartoons of Zeke, Mama and Papa with real photos; family album photos; how names are *pronounced* (written names never change); record your own voice for names and key lines |
| Settings | Sound, music and volumes, voice and speaking speed, difficulty, Today's Adventure size, break reminder, calm mode, which areas show |
| Data & backup | Offline status and install, backup and restore (one file with everything), voice recordings, saved artwork, sound credits, reset |

## Audio

- **Voice:** Leo speaks in Papa's own cloned voice (2,077 pre-made clips, made on this PC with the open-source
  Chatterbox model; every clip carries its inaudible "AI-generated" watermark). Any recording made in the Parents
  area replaces a clip; anything without a clip uses the device's male voice.
- **Sounds:** 57 real recordings (animals, vehicles, nature, instruments) from Wikimedia Commons under
  public-domain / CC0 / CC BY / CC BY-SA licences, shown in-app under *Sound credits* and listed in
  `docs/AUDIO-CREDITS.md`. Every sound also has a built-in synthesized fallback.
- **Music, songs, effects:** original, generated in the browser.
- **Adding or replacing sounds:** put an MP3 at `public/audio/<animals|vehicles|nature|sfx>/<id>.mp3`, add the id
  to `public/audio/sounds.json`, add a credits row to `docs/AUDIO-CREDITS.md`, then `npm run build`.

## Tests

```powershell
npm run build
npx playwright test --workers=2                     # everything (~1 hour)
npx playwright test --workers=2 --project=phone-390 # one screen size
npx playwright test --project=offline               # real offline test
npx playwright test --project=a11y                  # WCAG 2.1 AA audit (axe-core)
```

About 1,600 checks: every page at 8 screen sizes; mouse, touch, keyboard; Chrome, Firefox and WebKit (Safari's
engine, as iPad and iPhone); every game played to its celebration; offline mode; accessibility; content rules
(names spelled exactly, always Mama/Papa, every picture present, no external calls). Use `--workers=2`: more
parallel browsers overload this PC's test server.

## Project layout

| Folder | What's inside |
|---|---|
| `src/app` | Routes: home, `/learn/[category]/[activity]`, `/today`, `/rewards`, `/parents` |
| `src/data` | All learning content (alphabet, numbers, colours, shapes, animals, food, vehicles, body, world, family, categories) |
| `src/modules` | Games per category, loaded on demand, built from shared templates |
| `src/components/game` | Game templates: quiz, match pairs, sort bins, sequence, trace, scene hunt, flashcards, explore grid, memory |
| `src/engine` | Pointer drag-and-drop + tap-to-place, tracing, painting, rounds with adaptive difficulty |
| `src/services` | Audio, settings, progress, insights, backup, offline, family photos, names |
| `src/illustrations` | ~250 original SVG illustrations (style guide: `docs/ART-STYLE.md`) |
| `public` | Manifest, icons, service worker, sounds |
| `docs` | Plan, handoff notes, art style, audio credits |
