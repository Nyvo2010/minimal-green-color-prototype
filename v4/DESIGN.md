# Design spec — v4

Colour and type are v3's, unchanged. What changes is how the product surfaces are drawn: a
Notion-like, paper-first interface where the gradient is an object on the page, never the page.

---

## Colour

| Token | Hex | Role |
|---|---|---|
| Ink | `#121213` | Dark background; also a box on light |
| Ink box | `#1F1F21` | Boxes on dark |
| Paper | `#FAF9F6` | Light background (warm off-white) |
| Paper box | `#F0EFE9` | Boxes on light; also a box on dark |
| Forest | `#2D6B44` | Green, dark — primary accent |
| Moss | `#80B579` | Green, light — secondary accent |

Three splash colours, used **only inside gradients** — never as fills, text or UI:

| Accent green | Accent pink | Accent orange |
|---|---|---|
| `#9DC672` | `#F5B3BE` | `#F7B380` |

Text hierarchy comes from opacity, not extra greys: secondary `55–70%`, labels `45%`,
placeholders `40%`. Text sitting on the gradient is Paper at full strength.

---

## Type

- **Display: Newsreader** — `opsz 96`, weight `430`, tracking `-0.02em`. Italic for accent phrases.
- **Interface: Inter** — weights `400` and `500` only.

| Use | Size |
|---|---|
| Page title | 48px → 60px at `sm` |
| Screen title (exam, auth) | 32–34px, tight leading |
| Section heading | 36–48px |
| Statement | 30px |
| Technique name | 13px, weight 500 |
| Body | 12–14px |
| Meta | 11px |
| Label | 10–11px, uppercase, tracking `.14em`, 45–50% opacity |
| Tag | 11px, weight 500 |

---

## Surfaces

Notion-like: paper page, white objects, a hairline between them, almost no shadow.

| Element | Surface | Edge | Radius |
|---|---|---|---|
| Page | Paper | — | — |
| Card, section block | White | `1px` ink at `10%` | 16px |
| Box inside a card | Paper or paper box | `1px` ink at `10%` | 12px |
| Row, chip, swatch | Paper box | `1px` ink at `10%` when it sits on white | 10px |
| Screen frame | Paper, inside the spec page | `1px` ink at `10%` | 20px |
| Cover strip | Gradient (opaque) | none | 0, flush to the page edge |
| Button | Forest | none | 10px |
| Input | White on paper | `1px` ink at `10%`, focus `2px` forest | 8px |

Consistency wins over variety: if a box is new, it is one of these five rows. Radii never
improvise — 16 or 12, 10 for chips, 8 for inputs and buttons.

Radii nest **concentrically**: the inner radius is the outer radius minus the inset. A screen
frame is 20px outside, 8px of white mat, 12px for the screen inside — so the gradient or the
screen meets the frame corner on the same curve instead of bulging past it.

No shadows. Things sit on the page or on the gradient with a hairline edge, never a drop
shadow — a card over the gradient (onboarding) is a paper box with a `1px` ink `10%` ring.

---

## Gradient

The same grainy mesh as v3, drawn from the same colours — but it only ever appears **as an opaque
surface at full strength**: a cover strip flush to the page edge, or a card.

```
base: #2D6B44

/* Splashes — drawn on top, kept to the right half, away from text */
radial-gradient(ellipse 26% 42% at 93% 46%, #F5B3BE 18%, transparent 72%)
radial-gradient(ellipse 26% 28% at 86% 100%, #F7B380 16%, transparent 70%)

/* Ground guard — the left column stays deep forest for paper text */
radial-gradient(ellipse 58% 150% at 2% 42%, #2D6B44 45%, transparent 80%)

/* Accent green — centre */
radial-gradient(ellipse 32% 58% at 64% 56%, #9DC672 30%, transparent 66%)

/* Moss — one sweep, one mass */
linear-gradient(112deg, transparent 18%, #80B579 40%, #80B579 64%, transparent 84%)
radial-gradient(ellipse 44% 80% at 28% 26%, #80B579 38%, transparent 70%)

/* Forest ground — one base, no wash */
radial-gradient(ellipse 68% 130% at 10% 15%, #2D6B44 32%, transparent 74%)
radial-gradient(ellipse 58% 120% at 92% 88%, #2D6B44 26%, transparent 70%)
```

Grain sits on top at `0.35` (`overlay`, two `feTurbulence` tiles at 260px and 520px). Mesh layers
are inset `-15%`, `blur(2px) contrast(1.2)`.

### Rules

1. **A strip or a card.** On the exam page it is a strip flush to the top edge, full width and
   square. Elsewhere it is a card, a panel, a tile. Never a page background behind content, never
   behind the plan.
2. **Full opacity, edge to edge.** There is no reduced-opacity or faded gradient anywhere. The
   mesh fills its box completely; a gradient that only bleeds halfway across a surface is not
   part of this system.
3. **Selected pages only.** Not every page carries one, and a page carries one — never two. On
   the onboarding step it is the rounded panel the card sits on; on the exam page the top cover
   strip; on the dashboard the suggestion card.
4. **The cover is part of the page, not a card.** It spans the full width with square edges, and
   the plan starts below it. The gradient never sits behind the plan.
5. **Never text, fill or icon.** Forest and moss carry UI; pink and orange only exist inside the
   mesh, on its right half, where the copy does not sit.
6. **Text on it is Paper.** Full strength for the title, `75–85%` for labels and meta.

### Cover strip

200–260px tall, full width, no radius, flush to the top of the exam page. Paper pill top-left with
Forest text, Newsreader title below it, meta under that. The plan begins below the strip.

---

## Brand in use

Rules for applying the brand in product UI, not just in the spec sheet.

| Rule | Principle | In practice |
|---|---|---|
| Surface | Paper is the page. White is the object. | White cards on paper, one hairline edge, no shadows. 16px outside, 12px inside. |
| Colour | Green means action. | Forest for primary actions, active states and links. Moss for secondary fills, progress and the next session. Nothing else is coloured. |
| Type | Serif names, sans runs. | Newsreader for titles, session names and numbers. Inter 400/500 for labels, body and buttons. Hierarchy by opacity, never extra greys. |
| Gradient | A surface on selected pages, at full strength. | A cover strip flush to the page edge, or a card. Only some pages have one. Opaque, never the page behind content, never text or a fill, never a faded wash. |

Two rules that keep it brand-friendly rather than decorative:

1. **Some screens have one moment.** Where a gradient appears it is the only one, alongside one
   primary action and one serif headline. Everything else steps back to paper and hairlines.
2. **The palette never changes meaning.** Forest does not become a decorative fill, moss does not
   become text, and pink and orange never leave the mesh. If a new element needs colour, it takes
   an existing role rather than a new colour.

---

## Components

- **Buttons** — Forest fill on Paper, Paper fill on the gradient, hairline outline for
  "Continue with Google". 12px label, weight 500.
- **Tags** — pill, 11px: `white/20` on gradient, `white + hairline` on paper.
- **Inputs** — white, 12px radius, hairline ring, 2px Forest focus ring.
- **Chips (dates)** — paper, 8px radius, hairline; the next one is `moss/15` with a Forest ring.
- **Progress** — 8px in the spec preview. No bar in the phase cards; the `Now` tag carries it.
- **Phase card** — white, hairline; the active phase swaps the ring for `forest/50`.

## Browser surfaces

The parts we did not draw are painted from the palette. Selection is Moss with Ink text,
carets are Forest, `a` and `button` focus is a 2px Forest outline at 3px offset, the page
scrollbar is Ink at `22%`, numerals are `tabular-nums` everywhere, and reduced-motion turns
transitions into an instant state change rather than removing feedback.

---

## Tokens

```css
:root {
  --color-ink: #121213;
  --color-ink-box: #1f1f21;
  --color-paper: #faf9f6;
  --color-paper-box: #f0efe9;
  --color-forest: #2d6b44;
  --color-moss: #80b579;

  --grad-base: #2d6b44;
  --grad-accent-green: #9dc672;
  --grad-accent-pink: #f5b3be;
  --grad-accent-orange: #f7b380;

  --radius-card: 24px;
  --radius-panel: 16px;
  --radius-control: 12px;
  --radius-chip: 8px;

  --hairline: rgba(18, 18, 19, 0.1);
  --container: 1152px;
  --gutter: 24px;
  --card-padding: 28px;
  --grid-gap: 16px;
  --section-gap: 48px;

}
```
