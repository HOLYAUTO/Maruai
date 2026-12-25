# Design: 丸愛装業（maruai-sougyo）

The locked system. Change it on purpose; the file is the rule.
Direction (2026-12-25, the client found the site looked like an AI template): a local painter's own site. Colours come from the company's real things, and each section is laid out for its content. It replaces the navy + 朱 + soft-card look of 2026-11-18.

## System
- White ground, the logo's green as the company colour, navy (the name tag on まるあいくん's work clothes) for text and the footer.
- Ruled lines and plain type do the grouping. A box is only for something you operate or read as one unit (simulator, form, map).
- Section heads say what is in the section. Do not make them all questions.

## Do not bring back
- A photo darkened with a gradient with a white card floating on it.
- Rows of 3 or 4 identical cards; icons in circles; pill badges; soft shadows; large corner radii.
- The heading-left / lead-right split repeated on every section. The lead goes under the heading.
- Icons on buttons, arrows after links, check-mark lists. Icons stay for phone, LINE, Instagram and form controls.
- Beige grounds with a terracotta accent.

## Tokens
`app/tokens.css` is the source of truth; Tailwind names in `tailwind.config.ts` map 1:1.
- paper white · paper-2 `oklch(96.8% 0.008 175)` (pale green band) · paper-3 `oklch(87% 0.012 200)` (lines)
- ink (navy) `oklch(26% 0.035 255)` · ink-2 `oklch(40% 0.025 255)` · muted `oklch(50% 0.02 255)`
- accent (logo green, darkened so white text is readable) `oklch(47% 0.085 175)` · accent-deep `oklch(38% 0.07 175)` · accent-ink white · gold (name kept; now the logo's light green, footer labels only) `oklch(81% 0.09 173)`
- fonts: BIZ UDPGothic 400/700 for everything (`--font-display`, `--font-outlier` and `--font-body` are the same). Yuji Syuku only for the name in the opening.
- type rules: no 明朝 headings, no added letter-spacing, no English eyebrow labels, no decorative 01/02 numbering. Number only real steps. Hierarchy comes from size and weight.
- radius: card 0, control 3px · rule 1px · shadow-card none

## Components (app/globals.css)
- `.btn--primary` green / `.btn--secondary` white with navy border / `.btn--on-ink` outline on navy
- `.field` white, 1px border, navy focus ring · `StepList` (`components/site/StepList.tsx`) for every numbered procedure
- Never Tailwind opacity modifiers on var() colours (`bg-paper/95`); use `color-mix()` or `opacity-*`.

## Layout
- `.container` 1440 max; sections `py-[var(--section-gap)]`, mostly white, paper-2 only for the simulator and the message; one green contact band above the navy footer.
- Hero: full-width photo at natural brightness, the headline on a white block cut into its lower left, the price beside it without a box.
- Services: 外壁塗装 large, the other three as a list. Signs of wear: a table. Message: one continuous letter.
- Secondary pages: `PageHero` (paper-2 band, h1, lead below).
- Japanese line breaks: `word-break: auto-phrase`; phrase spans with `inline-block` where a line must not break.

## Photographs
The client's own photographs first. Until they arrive: freely licensed real photographs from Wikimedia Commons (streets, tools, the work), never a house shown as a job, a worker only from behind; each captioned 「イメージ写真」 and credited in the footer from `lib/photoCredits.ts`. No generated images.

## Motion
Quiet: hover colour changes, the header link underline. The floating mascot (まるあいくん) is kept as the client asked.
