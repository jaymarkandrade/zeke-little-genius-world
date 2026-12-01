# Illustration style guide (all art in `src/illustrations/`)

Audience: a toddler (about 2–4 years old) who cannot read. Every picture must be **instantly recognizable**:
exaggerate the one feature that defines the thing (giraffe = long neck, fire truck = red + ladder,
excavator = arm + bucket, pineapple = crown of leaves + criss-cross skin).

## Format
- Each illustration is a named export in its group file:
  ```tsx
  import { line, thin, INK, Eyes, Cheeks, Smile, r2, type ArtProps } from "./kit";
  export const goat = ({ color = "#f4efe6" }: ArtProps) => (
    <g>…</g>
  );
  ```
- Drawn in a **100 × 100** box (`viewBox="0 0 100 100"` is applied by the caller). Keep everything inside
  roughly x 4–96, y 4–96, centred, filling the box well (not tiny, not cropped).
- `color` = the **main body colour**. It must recolour the largest mass (colour games and the colouring
  book pass other colours). Choose a pleasing default.
- Only plain SVG elements (`g, path, circle, ellipse, rect, polygon, line`). No `<text>`, no images, no
  filters, no gradients, no `<defs>`/ids (the same art appears many times on one page).
- **Deterministic**: no `Math.random`, no `Date`. If you compute coordinates with trig, wrap every value in
  `r2()` (server and browser must render identical numbers).

## Look
- Chunky outline: spread `{...line}` (ink `#3a2e4f`, width 3, round joins) on main shapes, `{...thin}` (width 2)
  for details. Same ink colour everywhere; never pure black.
- Soft, friendly, rounded shapes; bright but warm colours; a small white highlight (opacity ~0.6) on round
  shiny things is welcome.
- Animals: big round heads, `Eyes`, rosy `Cheeks`, small `Smile`. Babies = rounder, bigger eyes, smaller body
  than the parent, same colours as the parent art in `animals.tsx`.
- Food & objects: no faces (except where a face *is* the object, e.g. a clock face).
- Vehicles: **side view facing right**, wheels resting on the ground line at y ≈ 86, dark ink tyres with light
  grey hubs (see `car` in `objects.tsx`), light-blue windows `#cdeeff`. Air vehicles fly level facing right;
  boats sit on a short wavy water line near y ≈ 82.
- Study `animals.tsx` and `objects.tsx` first and match them.

## Check your work
The dev server runs on http://localhost:3000 (do not start or stop it).
```bash
npx tsc --noEmit
MSYS_NO_PATHCONV=1 node scripts/shoot.mjs "/dev/gallery/?set=<group>" .shots/<group>.png 1400 900
```
Then open the PNG and look at it critically: would a 2-year-old name it? Is anything cropped, overlapping
wrongly, or inconsistent with the rest? Fix and re-shoot until every item passes.
