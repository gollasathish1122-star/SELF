# Wishwell — HAPPY BIRTHDAY NISHALLUUUU

A 6-slide birthday celebration website with slow-motion typography, scroll-by-side animations, independent photo galleries for every slide, and one-click locking for your personal website.

## Slides

1. **Welcome**: Slow-motion character reveal of **"HAPPY BIRTHDAY NISHALLUUUU"** with opposing side curtains.
2. **Script Wishes**: Tilted Polaroids with 4 independent personal photos, handwritten captions, and birthday wishes sliding in from both sides.
3. **Family**: Two wax-sealed family notes paired with **9 independent family photo/clip slots** (`letters-0`..`letters-8`).
4. **Friends**: Asymmetric Bento photo collage (4 independent photos/clips) and friendship manifesto.
5. **Golden Reel**: 35mm cinema filmstrip with 3 independent widescreen memory frames and scene notes.
6. **Birthday Girl Book (Finale)**: Interactive 3-spread page-turning photo book (`Pages 01–02` full-bleed portrait covers + `Pages 03–06` at 4 photos/clips per page — **18 independent slots** `storybook-0`..`storybook-17`) and confetti celebration button.

## Lock Media & Publish for Your Personal Website

1. Attach separate photos or video clips (up to 2 minutes each), captions, notes, and story text across Slides 2–6 (click any card directly or use each slide's edit button). Longer videos open an interactive clip selector automatically.
2. Click **Personalize** in the top-right corner and tap **Lock Photos & Generate Link**.
3. `server.py` saves uploaded video clips into `media/` and locks all media, text, and `"locked": true` into `site-config.js`. Upload the folder (`index.html`, `styles.css`, `app.js`, `audio.js`, `effects.js`, `site-config.js`, and `media/`) to your web host so no visitor can modify your photos or clips.

## How to Run Locally

```powershell
python server.py 8000
```

Then open http://127.0.0.1:8000 in your browser.

### Unlocking Later (Owner Only)
To unlock and re-edit locally on your computer, replace `site-config.js` with:

```js
window.WISHWELL_SITE_CONFIG = null;
```

