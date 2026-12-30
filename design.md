# Design: 丸愛装業（maruai-sougyo）

The locked system. Change it on purpose; the file is the rule.
Direction (2026-12-27): **落ち着いた看板**. The structure of the client's chosen "A案" (まるあいくん painting the wall, the price in the open, a price list instead of photo cards) in a sober finish. The first finish (yellow fields, Dela Gothic One, 4px navy lines, huge mascot) was live for a day and the client found it too pop.
Since 2026-12-30 the client also asked for real paint on the site, and a natural mix of sharp and rounded corners: a craftsman's world, rooted in the town, with a younger hand in it. The two sections below hold that.

## System
- Large fields: deep green and pale green-white only. Navy for text, footer and the estimate box. Ochre (`gold`) only on the button inside navy and small footer labels.
- Thin lines (1px inside, 2px at the head of a list). No shadows, no gradients.
- Headings say what the section is, in plain words. No slogans except the first headline.
- まるあいくん: hero, service detail, contact and the message, at a size that leaves the words in charge. The floating one stays, hidden where a large one is on screen.

## Paint
- Material: `public/images/paint/*.webp`, alpha masks made by `scripts/make_paint.py`. Never drawn by hand, never a stock splat with long arms (that reads as a sticker).
- `.roll` (a field rolled sideways, dry at its right end): hero and `PageHero`. `.rolled-top` (roller stops along the top edge): a green band that follows a pale section. `<Paint>`: `throw-1`/`throw-2` start at a page edge or a rolled end, `burst` lands in empty space, `spatter`/`fling` for small places.
- Never under or over words, and never on every section: lists, tables, forms and maps stay clean, as if masked. The first version was quiet; on 2026-12-30 the client said it may be violent, so make it large where there is room rather than sprinkling small ones. Turn or flip a repeated shape, and never let the image's straight edge show.
- Colour: green on pale; white or `accent-deep` on green; ochre only on the estimate box; green on navy.

## Corners
- Sharp, because it was masked: tables, lists, charts' grey parts, maps, photographs, the top and bottom of a rolled field.
- Rounded, because a hand touches it: buttons, inputs, choices (`rounded-control`).
- Cards: only the lower right is round, where the roller leaves (`rounded-card`). The green bar in the 100万円 chart ends the same way.
- A person's words or a place to talk: all round but the upper left, where speech starts (`rounded-talk`): voices, forms, "ask us" boxes.

## Town
The footer lists the towns served, from `lib/area.ts`; a town with a page is a link.

## Do not bring back
- Yellow fields, display faces such as Dela Gothic One, thick outlines around boxes, the mascot on every page head.
- Stock photographs, darkened photo heroes, floating white cards, pill badges, icons in circles, beige grounds.
- Headings at weight 400-500: the client read that as cheap. Headings are 700, the first headline and its price 900.

## Tokens
`app/tokens.css` is the source of truth; Tailwind names in `tailwind.config.ts` map 1:1.
- One family, Zen Kaku Gothic Antique, 500/700/900. Yuji Syuku only for the name in the opening. `font-synthesis: none` stays.

## Components (app/globals.css)
- `.btn--primary` green, `.btn--secondary` white with a thin line, `.btn--sign` ochre (on navy), `.btn--on-ink` outline (on green or navy).
- `.field` for inputs · `StepList` for numbered procedures.
- Never Tailwind opacity modifiers on var() colours (`bg-paper/95`); use `color-mix()` or `opacity-*`.

## Layout
- Hero: pale wall, a rolled-on green field holding the headline, まるあいくん with the roller, the price below, then three ways in (estimate, phone, LINE).
- Services: a price list, not cards. The roof's ＋20% must match `SimulationSection`.
- Japanese line breaks: `word-break: auto-phrase`; `inline-block` spans where a line must not break.

## Photographs
Only the client's own. Until they arrive there are none; generated before/after images are blocked in `lib/examples.ts`.

## Motion
Quiet: colour changes on hover; the main button is rolled over with a deeper green. Paint itself never moves. The opening and the floating まるあいくん stay as the client asked.
