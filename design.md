# Design: 丸愛装業（maruai-sougyo）

The locked system. Change it on purpose; the file is the rule.
Direction (2026-12-26, chosen by the client from two mock-ups, "A案"): **まるあいくんの看板** — a painter's shop sign. The mascot is the one thing no other painter has, so he carries the site. It replaces the quiet green-and-white versions of 2026-12-25/26, which the client found cheap and AI-looking.

## System
- Three flat colours like sign paint: green (work, the main action), yellow (attention: hero, page heads, simulator, contact band), navy (text, thick lines, footer). Ground is warm white.
- Thick navy lines divide things. No shadows, no rounded corners, no gradients.
- Headlines are short and spoken: 「営業も下請けも通しません。」「塗る。埋める。防ぐ。」「うちはいくら？」
- まるあいくん appears large on the hero, page heads (`PageHero`, `pose`) and the message. The floating one hides where a large one is on screen.

## Do not bring back
- Stock photographs, darkened photo heroes, floating white cards.
- Thin elegant type with wide empty space; beige grounds; pill badges; soft shadows; icons in circles.
- Faux bold: Dela Gothic One has one weight. `font-synthesis: none` is set on `html`; leave it.

## Tokens
`app/tokens.css` is the source of truth; Tailwind names in `tailwind.config.ts` map 1:1.
- paper (warm white) · paper-2 (pale yellow) · paper-3 (thin inner lines) · ink navy · accent green · gold = the sign yellow (old name kept)
- `--font-display` Dela Gothic One: headlines, prices, phone numbers, 18px and up. `--font-body` M PLUS 1p 500/800: everything else, including questions and card titles in small sizes. Yuji Syuku only for the name in the opening.
- `border-t-bar` 4px between blocks, 3px around boxes and buttons, 2px `border-paper-3` inside lists. Radius 0.

## Components (app/globals.css)
- `.btn--primary` green, `.btn--secondary` white, `.btn--sign` yellow (on navy). All have a navy frame.
- `.field` white with a navy frame · `StepList` for numbered procedures.
- Never Tailwind opacity modifiers on var() colours (`bg-paper/95`); use `color-mix()` or `opacity-*`.

## Layout
- Hero: yellow sign, a rolled-on green patch holding the headline, まるあいくん with the roller, the price large below, then three ways in (estimate, phone, LINE).
- Services: a price list, not cards. The roof's ＋20% must match `SimulationSection`.
- Japanese line breaks: `word-break: auto-phrase`; `inline-block` spans where a line must not break.

## Photographs
Only the client's own. Until they arrive there are none; generated before/after images are blocked in `lib/examples.ts`.

## Motion
Quiet: colour changes on hover. The opening and the floating まるあいくん stay as the client asked.
