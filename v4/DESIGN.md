# Design spec — v4

Colour and type are v3's, unchanged. What changes is how the product surfaces are drawn: a
Notion-like, paper-first interface where the gradient is an object on the page, never the page.

The gradient is specified in full in [`GRADIENT.md`](./GRADIENT.md). This file carries the same
rules, in context, so the whole system can be read in one place.

Source of truth for anything built: `src/index.css` (`.grad`, `:root[data-version="v4"]`) and
`src/AppScreens.tsx`.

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

### The technique

The mesh is one relative box with two pseudo-elements, so the markup is a single `<div>`:

| Part | Element | What it does |
|---|---|---|
| Canvas | `.grad` | Base fill `#2D6B44`, `overflow: hidden`, `isolation: isolate` |
| Mesh | `.grad::before` | The eight layers of `--grad-blobs`, `inset: -15%`, `blur(2px) contrast(1.2)` |
| Grain | `.grad::after` | Two noise tiles, `overlay` at `0.35`, covers the box edge to edge |
| Content | a `relative z-10` wrapper | Sits above both layers |

```css
.grad {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background: var(--grad-base); /* #2d6b44 */
}

.grad::before {
  content: "";
  position: absolute;
  inset: -15%;
  z-index: 0;
  background: var(--grad-blobs);
  filter: blur(2px) contrast(1.2);
}

.grad::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  opacity: var(--grain, 0.35);
  mix-blend-mode: overlay;
  background-image: /* two feTurbulence data URIs — see GRADIENT.md §5 */;
}
```

`inset: -15%` makes the mesh 130% of the box and hangs it off every edge, so a shape reads as
running past the box instead of fitting inside it. `overflow: hidden` crops the bleed at the
radius. `isolation: isolate` keeps the grain's blend mode inside the box.

### Colours — locked

Five colours, all fully opaque. No `rgba()`, no alpha hex, no `opacity` on the mesh.

| Role | Hex | Where |
|---|---|---|
| Forest | `#2D6B44` | base fill, ground guard, two ground radials |
| Moss | `#80B579` | the diagonal sweep and the upper-left mass |
| Accent green | `#9DC672` | one centre mass |
| Accent pink | `#F5B3BE` | one splash on the right |
| Accent orange | `#F7B380` | one splash bottom-right |

Pink and orange never leave the right-hand third. Forest stays the ground. There are no ink
anchors — the corners are forest, not near-black, which is what v2 and v3 did.

### Proportions — locked

A radial is `ellipse <rx> <ry> at <x> <y>, <colour> 0%, <colour> <hold>%, transparent <fade>%`.
The percentages are of the box, so one arrangement holds on a 550px card and a 240px strip.

| Family | Hold → fade |
|---|---|
| Ground radials | solid `26–32%` → `70–74%` |
| Splashes (pink, orange) | solid `16–18%` → `70–72%` |
| Accent green | solid `30%` → `66%` |
| Moss sweep (`linear`) | `18%` → `64%` → `84%` |

- Always `ellipse`, never a circle — boxes are wide, circles look like stickers.
- Always a hold: the colour sits solid before it fades. `colour 0%, transparent 70%` is a soft
  wash, not this mesh.
- Always fades to `transparent`, never to another colour, so layers mix rather than tile.

### Layering — locked

`background-image` paints the first layer on top, so the stack is written top-to-bottom in
paint order:

| # | Layer | Why it is there |
|---|---|---|
| 1 | Pink splash | On top so it survives the greens |
| 2 | Orange splash | On top so it survives the greens |
| 3 | Ground guard | Pulls the left column back to forest, for legible paper text |
| 4 | Accent green | The one bright mass in the middle |
| 5 | Moss sweep | A band across the green, not a horizon |
| 6 | Moss mass | Movement in the upper left, over the ground |
| 7 | Forest ground | Upper-left base |
| 8 | Forest ground | Lower-right base, so that corner is never empty |

### Grain — locked

Two `feTurbulence` tiles are stacked, which is what stops the noise reading as one repeating
pattern:

| | Tile A | Tile B |
|---|---|---|
| Tile size | `260px` | `520px` |
| `baseFrequency` | `0.9` | `0.35` |
| `numOctaves` | `4` | `3` |
| `seed` | `3` | `9` |
| `stitchTiles` | `stitch` | `stitch` |
| Saturation | `0` (monochrome) | `0` |
| Transfer | `slope 2.6, intercept -0.8` | `slope 2, intercept -0.5` |

- **Fine + coarse.** A is tight speck, B is a broad mottled cloud. One without the other looks
  digital or dirty.
- **Monochrome.** Grain is luminance only; coloured noise tints the greens.
- **`overlay` at `0.35`.** Overlay keeps the hue while lifting and dropping luminance. Lower and
  it disappears on a card; higher and the greens go chalky.
- **Whole box, above the mesh, below the text.** Not masked, not feathered, not varied per
  surface.

### Blend — locked

Blend mode lives on the grain only. The mesh uses normal blending; its colour mixing comes from
transparency fades, not `mix-blend-mode`. Do not add blend modes to the mesh layer.

### Rearranging the shapes

The only thing you may change. Rules for a new arrangement:

1. Keep the eight layers, in order, with their colours and hold/fade stops.
2. Move `at x y` and the ellipse radii only.
3. Splashes stay at `x ≥ 80%`, near the bottom for orange, mid-height for pink, with enough
   vertical radius that a short strip does not crop them into a flat band.
4. The moss sweep stays roughly `100–120deg`.
5. The ground guard keeps `at 2% 42%`, a wide horizontal radius and a vertical radius over
   `100%`.
6. Accent green is one mass, centre-to-right, never overlapping a splash.
7. Leave at least one forest-dominant region on the left for text.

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

Values as they exist today in `src/index.css`. Where the CSS and an earlier draft of this file
disagree, the CSS is right.

```css
:root {
  --color-ink: #121213;
  --color-ink-box: #1f1f21;
  --color-paper: #faf9f6;
  --color-paper-box: #f0efe9;
  --color-forest: #2d6b44;   /* v4 override */
  --color-moss: #80b579;     /* v4 override */

  --grad-base: #2d6b44;
  --grad-accent-green: #9dc672;
  --grad-accent-pink: #f5b3be;
  --grad-accent-orange: #f7b380;
  --grain: 0.35;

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

| Token | Value | Used for |
|---|---|---|
| `--grad-base` | `#2d6b44` | `.grad` background, first stop of every forest layer |
| `--grad-accent-*` | green / pink / orange | the four accent layers only |
| `--grain` | `0.35` | `.grad::after` opacity; identical on every surface |
| `--hairline` | `rgba(18,18,19,0.1)` | the one edge on every white object |
| `--radius-card` | `24px` | outer page cards and panels in the spec |
| `--radius-panel` | `16px` | product cards, the gradient card |
