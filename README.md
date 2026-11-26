# The Power of Positive Thinking

A cinematic, interactive 6-slide presentation (about 5 minutes).

**Presenters:** Hridoy Dhar (Roll 5442) and Md. Sakibul Hasan Rohan (Roll 5458) · Batch 74B · World University of Bangladesh

| Speaker | Slides |
|---|---|
| Hridoy Dhar | 1–3: opening, what positive thinking is, why it is important |
| Md. Sakibul Hasan Rohan | 4–6: two mindsets, five habits, final message |

## The quickest way to present

Download **`presentation-offline.html`** and double-click it. It is one self-contained file (fonts and photos are inside), so it works offline in Chrome, Edge, Firefox or Safari.

## Controls

| Action | How |
|---|---|
| Next (or next build) | `→`, `Space`, `Enter`, `Page Down`, or the gold ▸ button |
| Previous | `←`, `Page Up`, `Backspace`, or ◂ |
| First / last slide | `Home` / `End` |
| Fullscreen | `F` or the ⛶ button |
| Speaker notes + 5-minute timer | `N` or the notes button |
| Jump to a slide | Click one of the six lines in the control bar |
| Phone / tablet | Swipe left or right |

The controls fade away while you present and come back when you move the mouse.

## The six slides

| # | Slide | Interaction |
|---|---|---|
| 1 | The Power of Positive Thinking | Cinematic opening with presenter details |
| 2 | What Is Positive Thinking? | **Next** (or "Choose hope") turns the rainy scene into a golden sunrise and changes "I can't do this." into "I will try again." |
| 3 | Why Is It Important? | Four benefits appear one by one |
| 4 | Two Different Mindsets | **Next** (or the switch, or a click on either side) moves from the negative to the positive mindset |
| 5 | How Can We Think Positively? | Each **Next** lights one step of the staircase (5 habits); you can also click a step |
| 6 | Your Mindset Matters | Final quote, closing line and thank-you |

On slides 2, 4 and 5, pressing **Next** first plays the slide's interaction, then moves on. **Previous** steps back the same way.

The speaker script is in [`SCRIPT.md`](SCRIPT.md) and in the notes panel (`N`).

## For developers

Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide icons.

```bash
npm install
npm run dev            # local dev server
npm run build          # dist/ (static site, works on GitHub Pages)
npm run build:single   # dist-single/index.html (one offline file)
```

- Slide content and scripts: `src/data/content.ts`
- Slides: `src/slides/`
- Shared visuals (particles, rain, cinematic background): `src/components/`
- Colours (Midnight Gold): `tailwind.config.js`

## Photo credits

All photos are from [Unsplash](https://unsplash.com) and used under the Unsplash License:
Mario von Rotz (mountain summit), Igor Karimov (rainy road), farfar (golden sunrise), Guillaume de Germain (arms raised), Jonny Gios (misty river), Liana S (light bulb; sun through grass), Tim Foster (sunrise hike), Jonas Smith (night street), Soroush Alavi (walking toward the sunrise).

Fonts: Playfair Display and Inter (SIL Open Font License).
