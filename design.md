# Design: 丸愛装業（maruai-sougyo）

The locked system. Change it on purpose; the file is the rule.
Direction (2026-12-27): **calm shop sign**. The yellow sign version of 2026-12-26 was too pop for the client ("ポップになりすぎた"); the quiet versions before it looked cheap and AI-made. So: keep the bold content and まるあいくん, take away the loud colour, the display face and the thick frames.

## System
- White ground, one deep green (hero, message, main action), navy (text, footer), pale green for quiet bands (page heads, simulator, contact band).
- Thin lines divide things. No shadows, no gradients.
- Headlines are short statements: 「営業も下請けも通しません。」. No joking or shouting labels.
- まるあいくん stands inside the hero and page heads at a moderate size; he does not fill the screen.

## Do not bring back
- Yellow as a ground, Dela Gothic One, 3–4px navy frames, paint-splash shapes.
- Stock photographs, darkened photo heroes, floating white cards.
- Beige grounds; pill badges; soft shadows; icons in circles; English eyebrow labels.

## Tokens
`app/tokens.css` is the source of truth; Tailwind names in `tailwind.config.ts` map 1:1.
- paper white · paper-2 pale green · paper-3 thin lines · ink navy · accent deep green · gold a muted yellow for footer labels only, never a ground
- M PLUS 1p for everything: 800 for headlines, prices, phone numbers; 500 for text. Yuji Syuku only for the name in the opening.
- `border-t-bar` 2px navy starts a block; `border-paper-3` 1px for boxes, sections and lists. Radius: control 4px, card 0.

## Components (app/globals.css)
- `.btn--primary` green, `.btn--secondary` white with a thin navy frame, `.btn--sign` white (on navy).
- `.field` white with a 1px frame · `StepList` for numbered procedures.
- Never Tailwind opacity modifiers on var() colours (`bg-paper/95`); use `color-mix()` or `opacity-*`.

## Layout
- Hero: green ground, headline and one sentence, まるあいくん at the right; the price in a white band below; then three ways in (estimate, phone, LINE).
- Services: a price list, not cards. The roof's ＋20% must match `SimulationSection`.
- Areas served: `lib/area.ts` only.
- Japanese line breaks: `word-break: auto-phrase`; `inline-block` spans where a line must not break.

## Photographs
Only the client's own. Until they arrive there are none; generated before/after images are blocked in `lib/examples.ts`.

## Motion
Quiet: colour changes on hover. The opening and the floating まるあいくん stay as the client asked.
