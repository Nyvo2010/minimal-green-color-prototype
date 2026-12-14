# The v4 gradient — locked spec

Everything in this file is fixed. **The only variable is the arrangement**: where the shapes sit
in the box. Colours, opacity, grain, blend mode, blur, layering order and the rules for where a
gradient may appear are all locked, because changing any one of them stops it being this
gradient and starts it being a new one.

If you are recreating the look, copy the CSS below verbatim and change **only** the positions,
sizes and stops inside `--grad-blobs` (see [Rearranging](#rearranging-the-shapes)) so the
splashes still land where the rules put them.

Source of truth: `.grad` and `:root[data-version="v4"]` in `src/index.css`.
Prose summary: `v4/DESIGN.md`.

---

## 1. Locked — the colours

There are exactly five colours in the mesh. Nothing else goes in.

| Role | Hex | Used in the mesh as |
|---|---|---|
| Forest (ground) | `#2D6B44` | the base, the ground guard, and the two base radials |
| Moss (main green) | `#80B579` | the diagonal sweep and the upper-left mass |
| Accent green | `#9DC672` | one centre mass |
| Accent pink | `#F5B3BE` | one right-hand splash |
| Accent orange | `#F7B380` | one bottom-right splash |

Locked, and not up for arrangement:

- **All colours are fully opaque.** `0% → 18% → transparent` means *solid then fade out*.
  There are no `rgba()` values, no `bf`/alpha hex suffixes, no `opacity` on the mesh layer v3
  used. v4's whole difference from v3 is that the mesh is opaque.
- **Pink and orange never leave the right-hand third.** They warm the green there and that is
  all. They are never a fill, text, icon or badge colour.
- **Forest stays the ground.** Every arrangement must keep a deep forest region on the left,
  wide enough to hold text (see [Ground guard](#3-locked-the-layering-order)).
- **No ink anchors.** v2 and v3 darkened the corners with `rgba(18,18,19,…)`. v4 has none —
  the corners are forest, not near-black.

---

## 2. Locked — proportions

A radial is `ellipse <rx> <ry> at <x> <y>, <colour> 0%, <colour> <hold>%, transparent <fade>%`.
The numbers are percentages **of the box**, so one arrangement works on a 550px card and on a
full-width 240px cover strip.

The hold/fade pattern is locked per shape family. Only the `ellipse` size and the `at` point move.

| Family | Hold → fade | Meaning |
|---|---|---|
| Base / ground radials | solid `26–32%` → `70–74%` | wide, soft, reads as ground |
| Splashes (pink, orange) | solid `16–18%` → `70–72%` | a compact core, a quick falloff |
| Accent green | solid `30%` → `66%` | one medium mass in the middle |
| Moss sweep (`linear`) | `18%` → `64%` → `84%` | a band, no hard edge at either end |

Locked for every radial:

- Always `ellipse`, never a circle — boxes are wide, circles look like stickers on them.
- Always a **hold**: the colour has to sit solid for a stretch before it fades. A plain
  `colour 0%, transparent 70%` is a soft wash, not this mesh.
- Always fades to `transparent`, never to another colour, so layers mix rather than tile.
- Radii stay in the ranges above. A shape twice the box is a background; a shape a fifth of it
  is a fleck. Neither belongs here.

---

## 3. Locked — the layering order

CSS `background-image` paints the **first** layer on top. v4 is written top-to-bottom in
paint order: splashes, guard, accent, greens, base. Keep that order.

```
1  pink splash           right, mid-height
2  orange splash         right, bottom
3  ground guard          left, full-height forest "wall"
4  accent green          centre
5  moss sweep            diagonal band
6  moss mass             upper-left
7  forest base radial    upper-left
8  forest base radial    lower-right
── base colour — fill of .grad itself: #2D6B44
── blur + contrast       on the mesh layer
── grain                 two tiles, overlay blend
── content               z-index above all of it
```

Why each layer exists (don't delete one when rearranging):

- **Splashes first** so pink and orange survive on top of the greens. Under the moss they
  disappear.
- **Ground guard third** so the left column is pulled back to forest after the accents are
  placed. It is what makes paper text on the left legible. No arrangement may cover it.
- **Moss over forest base** so the green reads as movement on a ground, not flat blocks.
- **Two forest base radials** so the lower-right does not sit empty when the splashes are
  small.

---

## 4. Locked — the canvas, edges and content

```css
.grad {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background: var(--grad-base); /* #2d6b44 */
}

.grad::before {            /* the mesh */
  content: "";
  position: absolute;
  inset: -15%;
  z-index: 0;
  background: var(--grad-blobs);
  filter: blur(2px) contrast(1.2);
}
```

- **`inset: -15%`** — the mesh is 130% of the box and hangs off every edge. This is locked: it
  is what keeps a blur from revealing pale corners, and what makes the shapes feel like they
  run past the box rather than fit inside it.
- **`filter: blur(2px) contrast(1.2)`** — locked. The blur softens the band edges; the
  contrast pushes the hold regions back to full saturation so the fade-outs do not dull them.
- **`overflow: hidden`** on `.grad` is part of the look. The mesh bleed is cropped at the
  radius, never visible outside it.
- **`isolation: isolate`** so the grain's blend mode stays inside the box.
- **Content sits above.** `.grad`'s children need a stacking context above `z-index: 1` (the
  app uses a `relative z-10` wrapper). Grain and mesh both ignore pointer events.

---

## 5. Locked — grain

```css
.grad::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  opacity: 0.35;              /* --grain */
  mix-blend-mode: overlay;
  background-image: /* tile A 260px + tile B 520px — exact data URIs in src/index.css */;
}
```

Two `feTurbulence` tiles are stacked, which is what stops the noise reading as a single
repeating pattern:

| | Tile A | Tile B |
|---|---|---|
| Tile size | `260px` | `520px` |
| `baseFrequency` | `0.9` | `0.35` |
| `numOctaves` | `4` | `3` |
| `seed` | `3` | `9` |
| `stitchTiles` | `stitch` | `stitch` |
| Saturation | `0` (monochrome noise) | `0` |
| Transfer | `slope 2.6, intercept -0.8` | `slope 2, intercept -0.5` |

Locked meaning:

- **Fine + coarse.** A is tight, high-frequency speck; B is a broad, mottled cloud. One
  without the other looks either digital (fine only) or dirty (coarse only).
- **Monochrome.** `feColorMatrix saturate 0` — grain is luminance only. Coloured noise tints
  the greens and breaks the palette.
- **`overlay` at `0.35`.** Overlay preserves the underlying hue while lifting and dropping
  luminance, so the mesh gets texture without going grey. Lower and it vanishes on a card;
  higher and the greens go chalky and the title loses bite.
- **Grain covers the whole box, edge to edge, above the mesh and below the text.** It is not
  masked, feathered or faded towards the edges.
- **The grain is identical in every instance.** Same tiles, same opacity. There is no
  `--grain` override in v4 — do not vary it per surface.

---

## 6. Locked — blend and composition rules

- **Blend mode lives on the grain only.** The mesh itself uses normal blending; its colour
  mixing comes from transparency fades, not from `mix-blend-mode`. Do not add blend modes to
  the mesh layer.
- **The mesh is opaque.** No reduced-opacity variant, no "faded gradient". A gradient that
  only bleeds halfway across its box is not part of this system.
- **A strip or a card, never a page.** A cover strip flush to the top edge (full width, square
  corners, ~200–260px tall) or a card/panel/tile. Never behind running content, never behind
  the study plan.
- **One per page.** Where a gradient appears it is the only one.
- **Full strength, edge to edge.** The mesh fills its box; the box holds it with `overflow:
  hidden`.
- **Text on the mesh is Paper `#FAF9F6`** — full strength for titles, `75–85%` for labels.
- **The left third is text territory.** Splashes, in any arrangement, stay in the right
  two-thirds. The ground guard covers the left.

---

## 7. Rearranging the shapes

This is the only thing you may change. Rules for a new arrangement:

1. Keep the eight layers, in order, with their colours and hold/fade stops.
2. Move `at x y` and the ellipse radii only.
3. Splashes: `x ≥ 80%`, with a vertical radius large enough that a short strip does not crop
   them into a flat band. Orange lives at or near the bottom, pink at mid-height.
4. The moss sweep angle stays roughly `100–120deg` (down-right). It is a band across the green,
   not a horizon.
5. The ground guard keeps `at 2% 42%`, a wide horizontal radius, and a vertical radius over
   `100%`, so it always spans the full height.
6. Accent green is one mass, in the middle-to-right of the green field, never overlapping a
   splash.
7. Leave at least one forest-dominant region on the left for text.

Swap only the `--grad-blobs` block:

```css
:root[data-version="v4"] {
  --grad-blobs:
    /* 1 pink splash */            radial-gradient(ellipse 26% 42% at 93% 46%, #f5b3be 0%, #f5b3be 18%, transparent 72%),
    /* 2 orange splash */          radial-gradient(ellipse 26% 28% at 86% 100%, #f7b380 0%, #f7b380 16%, transparent 70%),
    /* 3 ground guard */           radial-gradient(ellipse 58% 150% at 2% 42%, #2d6b44 0%, #2d6b44 45%, transparent 80%),
    /* 4 accent green */           radial-gradient(ellipse 32% 58% at 64% 56%, #9dc672 0%, #9dc672 30%, transparent 66%),
    /* 5 moss sweep */             linear-gradient(112deg, transparent 18%, #80b579 40%, #80b579 64%, transparent 84%),
    /* 6 moss mass */              radial-gradient(ellipse 44% 80% at 28% 26%, #80b579 0%, #80b579 38%, transparent 70%),
    /* 7 forest base */            radial-gradient(ellipse 68% 130% at 10% 15%, #2d6b44 0%, #2d6b44 32%, transparent 74%),
    /* 8 forest base */            radial-gradient(ellipse 58% 120% at 92% 88%, #2d6b44 0%, #2d6b44 26%, transparent 70%);
}
```

That block, with `.grad` and `.grad::before` / `.grad::after` from sections 4 and 5, is the
entire technique. Anywhere you reuse it, the box needs only `--grad-base: #2d6b44` and
`data-version="v4"` on `:root`.
