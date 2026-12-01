# DESIGN-V2.md

## The complete brand and product design system

**Edition 2 · Brand v3 · Written for humans and for design agents**

> **Read this first.** This is the second, expanded edition of the design documentation. It describes
> **brand v3 only**. It is not brand v1 and it is not brand v2.
>
> If you see `#2C5F2D`, `#97BC62`, `#2D775B`, `#68AD90`, `#A7C790`, `#FCDCF4`, `#DAF6FD`,
> `#FFFFFF`, or `#F2F2F3` anywhere, you are looking at legacy values. Do not use them.
>
> The brand is six core colours, three gradient-only splash colours, two typefaces, one grainy green
> field, and a strict set of spacing and radius values. Everything else in this document is an
> application of those decisions.
>
> **Two non-negotiables:** no mock data ships to production, and no legacy v1/v2 values. See §39 and
> §12.

---

## Contents

**Part I — Brand**
1. What this brand is
2. The design thesis
3. Brand personality
4. Voice and copy
5. The twelve design principles

**Part II — Colour**
6. The palette
7. Colour roles in light and dark
8. The opacity system
9. Accent rules
10. Semantic states without new colours
11. Contrast rules
12. Colour prohibitions
13. Dark mode

**Part III — The signature gradient**
14. What the gradient is
15. The complete gradient CSS
16. Composition principles
17. Gradient usage rules
18. The floating card
19. Gradient prohibitions

**Part IV — Typography**
20. The two typefaces
21. Serif or sans: the decision rule
22. The type scale
23. Typesetting details
24. Numbers, labels, and metadata
25. Typography prohibitions

**Part V — Space, layout, shape**
26. The spacing system
27. Layout, container, and the bento grid
28. Density and responsive behaviour
29. Radius, surface, and depth
30. Page archetypes

**Part VI — Components**
31. Buttons and links
32. Forms and controls
33. Tags, cards, lists, and tables
34. Navigation and overlays
35. Feedback, loading, and data
36. Composition patterns

**Part VII — Motion and interaction**
37. Motion
38. Interaction states and accessibility

**Part VIII — Content and anti-slop**
39. Microcopy and data integrity
40. The anti-AI-slop catalogue

**Part IX — Implementation**
41. Design tokens
42. Implementation rules

**Part X — Quality**
43. Definition of done
44. Quick reference

---

## How to use this document

### Normative language

| Word | Meaning |
|---|---|
| **MUST** | Required for brand compliance. Do not ship without it. |
| **SHOULD** | The default. Deviate only when you can state a concrete reason. |
| **MAY** | Optional. Use judgement. |
| **NEVER** | Prohibited. This is how the system stops being the system. |

### Order of precedence

1. **This document** for how to design and build.
2. **`v3/DESIGN.md`** for the raw brand values.
3. **The existing v3 implementation** (`src/SpecPage.tsx`, `src/styles/v3.css`) as a visual reference only.
   It contains one known colour typo: `#F5B3D5` instead of the brand pink `#F5B3BE`. Use `#F5B3BE`.
4. **Ignore** `docs/design/v1.md`, `docs/design/v2.md`, and all `v1` / `v2` CSS. They describe retired palettes.

### The workflow for a new screen

1. Name the **human**, the **one task**, and the **feeling** in one sentence each.
2. Name the **focal point** before choosing layout.
3. Decide **light or dark** for the first rendering. Light is the default brand expression.
4. Choose **one signature moment**: the gradient if the screen needs atmosphere; the serif statement if it
   needs a point of view; the accent card if it needs a single emphasis; the stat if the number is the
   story. Pick one.
5. Lay out with **space and type first**, then add boxes, then add green.
6. Design **every state**: default, hover, active, focus, disabled, loading, empty, error.
7. Run the **anti-slop tests** in §40.
8. Run the **definition of done** in §43.

### What "brand v3" means

Brand v3 is the midpoint of the two earlier green directions: a forest that is deeper and less teal
than v2, and a moss that is warmer and less acidic than v1. The neutrals are the warm paper and the
near-black ink introduced in v2. The splashes are more saturated than v2, and cyan is gone.

The result is **not** an eco brand, a spa brand, a fintech brand, or a generic SaaS brand. It is a
quiet, editorial, grounded system that uses paper, ink, and a living green field.

---

# Part I — Brand

## 1. What this brand is

This brand is built from three materials:

1. **Paper and ink.** Warm off-white surfaces, near-black text, and a small family of tonal boxes.
   These carry almost all information.
2. **Green.** Two greens, forest and moss, used as signal: the primary action, the active state, the
   link, the one emphasised card. Green is not a background wash and not decoration.
3. **The field.** A single, large, grainy organic gradient in forest, moss, and three soft splashes.
   It is the one place where the brand allows itself to be atmospheric. It appears once per view.

Everything else — the radii, the spacing, the type — exists to make those three materials feel
inevitable.

### The mental image

A well-made paper notebook on a wooden desk. A window open onto a green field. The light is warm, not
golden. Nothing is shouting. The notebook is not a prop; it is where the work happens.

Use that image when you are unsure. Would this screen belong on that desk? If it looks like a
crypto dashboard, a wellness app, or a generic AI landing page, it does not.

### What this brand is not

- Not **eco**: no leaf illustrations, no recycled-paper texture, no "sustainable" greenwashing.
- Not **luxury spa**: no beige-on-beige, no thin didone type, no soft-focus photography.
- Not **fintech**: no navy, no electric blue, no glass cards, no tiny all-caps labels everywhere.
- Not **playful SaaS**: no purple, no blobs with faces, no emoji, no confetti.
- Not **brutalist**: no exposed grids, no monospace body copy, no harsh black borders.
- Not **minimal to the point of empty**: negative space is structural, not an excuse to remove meaning.

---

## 2. The design thesis

> **Paper and ink carry the information. Green carries the meaning. The field carries the feeling.**

Three consequences follow, and they resolve most design arguments:

1. **If information is unclear, fix the type, spacing, and hierarchy — not the colour.** Adding green
   to a confusing layout makes it louder, not clearer.
2. **If a screen feels flat, add one green moment or one gradient panel — not five accents.** The
   system is built on restraint. Contrast is the tool.
3. **If a screen feels generic, the problem is specificity, not decoration.** Use real product
   content, real numbers, real states, and a composition that belongs to this product.

### The 60 / 30 / 10 distribution

| Share | Material | Examples |
|---|---|---|
| ~60% | Neutral ground | Paper or Ink page background |
| ~30% | Tonal structure | Paper box / Ink box cards, rows, wells |
| ~10% | Green signal | Primary buttons, active states, one accent card, links |

The gradient panel is the exception. When it appears, it replaces a large neutral area and becomes
the green moment. It does not sit on top of an already green page.

### One signature per view

A view gets **one** of these, not all of them:

- a large gradient panel with a floating card;
- a very large serif statement;
- one accent-filled card in a field of neutral cards;
- one oversized stat number.

Two signatures compete. A page with a gradient hero, a giant serif statement, three accent cards, and
a floating orb has no focal point.

### If you are unsure

| Decision | Rule |
|---|---|
| Serif or sans? | Serif only for display at 24px+. Sans for everything functional. |
| Forest or moss? | Forest on light, moss on dark. Light: forest = primary, moss = secondary. Dark: moss = primary, forest = secondary. |
| Card or no card? | A card only when the content is a distinct object. Otherwise use space. |
| Gradient or solid? | One gradient per view for atmosphere. Solid surfaces for everything else. |
| Pill or 12px radius? | Pill for buttons, tags, toggles, tabs. 12px for inputs and rows. 24px for cards. |
| Shadow or border? | Neither by default. One shadow only on a floating card. A 1px border only where two same-tone surfaces meet. |
| Light or dark? | Light is the default brand expression. Dark is a second design, not a filter. |
| One more accent? | No. Use contrast, space, or type weight instead. |

### Do not invent

Do not invent a logo, a brand name, a testimonial, a metric, a colour, a typeface, a radius, an icon
set, or a new component pattern. If it is not in this document, ask or omit it. The system is complete
because it is bounded.

---

## 3. Brand personality

| Trait | What it looks like | What it never looks like |
|---|---|---|
| **Warm** | Paper `#FAF9F6`, soft boxes, plain language | Beige gradients, sepia filters, fake texture |
| **Grounded** | Forest green, ink, generous space | Floating glass, neon, weightless gradients |
| **Editorial** | Newsreader display, strong hierarchy, short lines | Magazine pastiche, drop caps on every section |
| **Quiet** | Low contrast in structure, high contrast in meaning | Whispering grey text that cannot be read |
| **Exact** | 4px grid, one shadow, named states | "Close enough" spacing, random radii |
| **Human** | Specific copy, real content, gentle motion | Chatty errors, emoji, fake enthusiasm |
| **Confident** | One clear action, one clear statement | Badges, exclamation marks, "New ✨" |

### The emotional target

| Screen | Should feel like |
|---|---|
| Marketing hero | A calm, confident introduction. One idea, one action. |
| Onboarding | A guide, not a tour. Short steps, visible progress. |
| Dashboard | A well-organised desk. The important number is obvious. |
| Settings | A tidy form. Nothing surprising. |
| Empty state | An open page, not a dead end. |
| Error | A clear correction, not a scolding. |
| Success | A quiet confirmation. No celebration. |

---

## 4. Voice and copy

Copy is part of the design system. Generic copy makes a careful layout look generated.

### The voice

- **Plain.** Say the thing in the fewest words that are still specific.
- **Warm, not friendly-cute.** "That email is already in use" is warm enough. "Oopsie!" is not.
- **Declarative.** Prefer "Changes saved" to "Your changes have been successfully saved."
- **Specific.** Name the object, the action, and the next step.
- **Quietly confident.** No hype, no exclamation marks, no emoji.

### Rules

| Rule | Do | Don't |
|---|---|---|
| Sentence case | "Invite a teammate" | "Invite A Teammate" |
| Verb first on actions | "Save changes" | "Submit" |
| Name the object | "Delete project" | "Delete" |
| One idea per headline | "Green leads." | "Green leads the way into a new era of work." |
| Short body | Two sentences maximum in UI | A paragraph in a toast |
| No hype adjectives | "Fast, private, local" | "Blazing-fast, seamless, magical" |
| No exclamation marks | "Done." | "Done!" |
| No emoji in UI | A 1.5px line icon | ✅ 🚀 ✨ |
| No blame | "Check the date and try again." | "You entered an invalid date." |
| No fake urgency | "Your trial ends on 30 Nov." | "Hurry! Only 2 days left!" |
| No lorem ipsum in shipped UI | Real or honest placeholder copy | "Lorem ipsum dolor sit amet" |
| No invented proof | A real quote, or nothing | "Trusted by 10,000+ teams" with no source |

### The serif headline pattern

The brand's display lines usually pair a **full-opacity phrase** with a **quieter continuation**:

> **Green leads.** Paper holds it down.
>
> **Your work, in one place.** Nothing lost between tools.
>
> **A quiet inbox.** Everything that matters, nothing that does not.

Rules:

- The first phrase is 2–6 words and carries the idea.
- The continuation is one short clause, at 50–60% opacity.
- The pattern works at 24px and above. Never use it for body copy.
- Use it once per page. It is a signature, not a template for every heading.
- On a forest fill, the continuation must be at 70% and the type must be 30px or larger.

### Words to remove

`elevate`, `seamless`, `unlock`, `empower`, `supercharge`, `revolutionise` / `revolutionize`,
`game-changing`, `cutting-edge`, `next-gen`, `AI-powered`, `effortless`, `robust`, `leverage`,
`synergy`, `transform`, `reimagine`, `curated`, `bespoke`, `delight`, `magical`, `blazing-fast`,
`world-class`, `best-in-class`, `future-proof`, `in today's fast-paced world`, `take it to the next
level`, `built for modern teams`, `the future of work`.

These words are not banned because they are long. They are banned because they are interchangeable.
If the sentence still works with another brand's name in it, it is not saying anything.

### Button and link labels

| Context | Use | Avoid |
|---|---|---|
| Create | "Create project" | "Get started" |
| Save | "Save changes" | "Submit" |
| Invite | "Invite teammate" | "Add" |
| Delete | "Delete project" | "Remove" (ambiguous) |
| Upgrade | "Upgrade plan" | "Go premium" |
| Learn more | "How billing works" | "Learn more" (alone) |
| Cancel | "Cancel" | "No, thanks" |
| Confirm destructive | "Delete 3 projects" | "Yes" |

### Error copy formula

1. **What happened**, in plain language.
2. **How to fix it**, as an action.
3. **No blame, no jargon, no error codes in the primary line.**

> "That email is already in use. Try another address or sign in."
>
> "We could not save your changes. Check your connection and try again."
>
> "This file is larger than 25 MB. Choose a smaller file."

### Empty state formula

1. A serif headline of 2–5 words.
2. One sentence of explanation.
3. One primary action.

> **No projects yet.**
> Create your first project to see it here.
> [Create project]

### Success copy formula

> "Changes saved." — and only add a next step if there is one.
>
> "Invite sent to sam@example.com."

No "Success!", no confetti, no modal unless the action was destructive or irreversible.

---

## 5. The twelve design principles

### 1. One focal point per view

Every screen has one thing the person came to do. It wins through size, contrast, position, or the
space around it. Everything else is deliberately demoted.

**Test:** squint at the screen. Can you still tell what matters? If three things compete, you have no
focal point.

### 2. Neutral first; green is a signal

Start with paper, ink, and tonal boxes. Add green only when it means action, selection, success, or
identity. A screen with green everywhere has no signal left.

**Test:** cover the green. The layout should still be readable and hierarchical. If it collapses,
green was doing structural work that space and type should do.

### 3. Type before boxes

Hierarchy comes from size, weight, opacity, and spacing before it comes from cards, borders, or
pills. Do not put a box around every group. Do not use a pill to label something that a heading could
label.

**Test:** remove the boxes. Is the hierarchy still clear? If not, the type scale is too flat.

### 4. Space before borders

Use proximity and negative space to group. A border is a last resort for a real boundary, not a
default container. The most expensive-looking interfaces are mostly invisible structure.

**Test:** count the borders. If more than two are visible at once on a card, remove one.

### 5. One signature moment

The gradient panel, the giant serif statement, the oversized stat, the single accent card. Pick one.
A page of competing moments reads as noise.

**Test:** point to the moment. If you cannot point to one in three seconds, there is not one.

### 6. Warmth comes from the paper, not from beige gradients

The warmth is in `#FAF9F6`, the slightly warm box `#F0EFE9`, and the plain language. Do not add
peach gradients, sepia photos, or cream-on-cream text to make it warmer.

**Test:** desaturate the screen. It should still feel warm because the neutrals are warm.

### 7. Asymmetry with purpose

The bento grid is not a grid of equal cards. One card is the anchor; the others support it. Use 7/5,
8/4, 5/4/3. Avoid 4/4/4 and 6/6 everywhere.

**Test:** if every card is the same size, the content probably is not equally important.

### 8. Density is chosen, not defaulted

Marketing is airy. Product UI is tighter. Both are deliberate, and each holds its values everywhere.
Do not mix brochure padding with workbench rows in the same surface.

**Test:** name the density before you build. "Airy: 28px card padding, 56px sections." Then hold it.

### 9. Motion explains, never performs

Motion shows cause and effect, spatial continuity, or state change. It does not exist to prove the
page is interactive. No infinite loops, no scroll-jacking, no parallax on text.

**Test:** remove the animation. If nothing is lost, remove it permanently.

### 10. Specific beats generic

Real content, real numbers, real states, real product behaviour. A layout built around the actual
task will not look like a template. A layout built around "three features" will.

**Test:** swap the product name for a competitor's. If the page still works unchanged, it is generic.

### 11. Every state is designed

Default, hover, active, focus, disabled, loading, empty, error, success, selected. Missing states are
the fastest way to make a careful interface feel unfinished.

**Test:** tab through the screen. Does focus land somewhere visible every time? Trigger an empty
state. Does it explain the next step?

### 12. Craft is the details

Alignment, optical spacing, tabular numbers, consistent radii, correct line lengths, no clipped text,
no layout shift. Craft is not a style; it is the absence of small errors.

**Test:** look at the screen at 320px, 768px, and 1440px. Look at it with 200% text zoom. Look at it
in dark mode. Nothing should break.

---

# Part II — Colour

## 6. The palette

### The six core colours

| Token | Hex | RGB | Role | Never |
|---|---|---|---|---|
| **Ink** | `#121213` | `18 18 19` | Dark background; primary text on light; inverted dark surface | Never as body text on forest or moss |
| **Ink box** | `#1F1F21` | `31 31 33` | Boxes on dark; inverted box on light | Never as a page background on light |
| **Paper** | `#FAF9F6` | `250 249 246` | Light background; primary text on dark; inverted light surface | Never replace with pure white |
| **Paper box** | `#F0EFE9` | `240 239 233` | Boxes on light; inverted box on dark | Never use as body text |
| **Forest** | `#2D6B44` | `45 107 68` | Primary accent on light; deep accent panel; primary fill | Never body text on forest or moss |
| **Moss** | `#80B579` | `128 181 121` | Secondary accent on light; primary accent on dark; secondary fill | Never text on paper; never dim ink on moss |

### The three splash colours

These exist **only inside the gradient**. They are not UI colours.

| Token | Hex | RGB | Where it lives |
|---|---|---|---|
| **Accent green** | `#9DC672` | `157 198 114` | The brightest green inside the field; full strength |
| **Accent pink** | `#F5B3BE` | `245 179 190` | A warm splash in the field; 75% opacity (`BF`) |
| **Accent orange** | `#F7B380` | `247 179 128` | A warm splash in the field; 75% opacity (`BF`) |

> **Colour correction.** `#F5B3D5` appears in older v3 code and in the v3 spec page. It is a typo.
> The brand pink is **`#F5B3BE`**. Use `#F5B3BE` everywhere, including the conic layer in the
> reference CSS in §15.

### What is not a token

There are no greys. There is no red, yellow, blue, cyan, teal, purple, indigo, or violet. There is no
pure white and no pure black. There is no second green beyond forest and moss. There is no "brand
blue." If a design needs one of these, the design is wrong, not the palette.

### Why these greens

- **Forest** is deep enough to carry paper text at 6.05:1, so it can be a primary button or a large
  panel without changing its text colour.
- **Moss** is light enough to carry ink text at 7.85:1, so it can be a secondary button or an accent
  card on dark.
- They are close enough in hue to read as one family, but far enough apart in lightness to create a
  clear primary/secondary relationship.

Do not "improve" the greens by making them more saturated, more teal, more olive, or more neon. The
midpoint is the brand.

---

## 7. Colour roles in light and dark

The same six colours are used in both modes. **Roles swap; values do not.**

| Role | Light | Dark |
|---|---|---|
| Page background | Paper | Ink |
| Primary text | Ink 100% | Paper 100% |
| Secondary text | Ink 70% | Paper 70% |
| Tertiary text / label | Ink 50% (see §8) | Paper 50% |
| Placeholder | Ink 40% | Paper 40% |
| Box / card surface | Paper box | Ink box |
| Inverted box | Ink box | Paper box |
| Primary action fill | Forest + Paper text | Moss + Ink text |
| Secondary action fill | Moss + Ink text | Forest + Paper text |
| Accent text / link | Forest | Moss |
| Focus ring | Forest | Moss |
| Divider / border | Ink 10% | Paper 10% |
| Disabled | 40% opacity | 40% opacity |
| Gradient | Identical | Identical |
| Scrim | Ink 40% | Ink 70% |

### The fixed text-on-fill pairs

This is a hard rule. The fills and their text colours are a pair. Do not mix them.

| Fill | Text | Contrast | Allowed? |
|---|---|---|---|
| Forest | Paper | 6.05:1 | Yes |
| Forest | Ink | 2.94:1 | **No** |
| Moss | Ink | 7.85:1 | Yes |
| Moss | Paper | 2.27:1 | **No** |
| Paper | Ink | 17.78:1 | Yes |
| Paper box | Ink | 16.25:1 | Yes |
| Ink | Paper | 17.78:1 | Yes |
| Ink box | Paper | 15.63:1 | Yes |

**Why this matters:** a forest button with ink text looks "muted" and fails contrast. A moss button
with paper text looks washed out and fails contrast. The pairing is not a suggestion.

### The role of each colour, in one line

- **Paper** is the room.
- **Ink** is the writing.
- **Paper box** is a sheet of paper on the desk.
- **Ink box** is a dark tray on the desk.
- **Forest** is the decision on light; the deeper counterpoint on dark.
- **Moss** is the confirmation on light; the decision on dark.
- **The gradient** is the window.

Use those metaphors when choosing. If you are reaching for a green to decorate a heading, ask whether
it is a decision, a confirmation, or neither. If it is neither, use ink or paper.

---

## 8. The opacity system

Text hierarchy comes from **opacity**, not from additional greys. This is one of the defining
decisions of the brand. There are no `gray-500` tokens.

| Level | Opacity | Use | Light contrast | Dark contrast |
|---|---|---|---|---|
| Primary | 100% | Body, headings, values, active labels | 17.78:1 | 17.78:1 |
| Secondary | 70% | Supporting copy, descriptions, inactive nav | 6.84:1 | 9.02:1 |
| Tertiary | 60% | Metadata, helper text, table meta | 4.83:1 | 6.89:1 |
| Label | 50% | Uppercase group labels, eyebrows, column headers | 3.46:1 | 5.13:1 |
| Placeholder | 40% | Input placeholders only | 2.58:1 | 3.68:1 |

### The accessibility override

The brand's label value is 50%. On light paper, 50% ink is **3.46:1**, which does not meet WCAG AA for
small text. The rule is:

- **50% is for non-essential labels**: an eyebrow above a card, a decorative group name, a column
  header that is repeated by the content itself.
- **60% is the minimum for functional labels**: form labels, required field names, settings labels,
  navigation labels, anything a person must read to complete the task.
- **Never go below 40% for text.** Placeholders at 40% are hints, not labels. Every input needs a
  visible label outside the field.

This is not a new colour. It is the same ink or paper, one step stronger. The system stays intact.

**Placeholders are the one contrast exception.** 40% is a hint, not content. Never use a placeholder as
the only label. If a placeholder carries information the user needs before typing, raise it to 60%
and add a visible label.

### Opacity on accent fills

Opacity behaves differently on green. Test it before using it.

| Surface | 100% text | 70% text | 60% text | Rule |
|---|---|---|---|---|
| Paper | Ink 17.78:1 | Ink 6.84:1 | Ink 4.83:1 | Fine |
| Ink | Paper 17.78:1 | Paper 9.02:1 | Paper 6.89:1 | Fine |
| Forest | Paper 6.05:1 | Paper 3.86:1 | Paper 3.28:1 | Dim only at 30px+; body stays 100% |
| Moss | Ink 7.85:1 | Ink 4.42:1 | Ink 3.51:1 | **Do not dim.** Use 100% ink. |

**On moss, never dim the text.** Even 70% ink is below 4.5:1. If you need secondary text on moss,
move it to a paper/ink card or use a darker surface.

**On forest, secondary text at 70% is only for large display type** (30px+), where 3:1 is the
threshold. Body copy, labels, and buttons on forest stay at 100% paper.

### The two-tone serif line

The signature serif pattern uses a full-opacity phrase and a quieter continuation. The continuation
is **60% on paper** and **70% on forest**, and only at 24px+ (paper) or 30px+ (forest). On moss, do
not dim at all.

### Prohibited opacity values

- No text below 40%.
- No 45%, 55%, 65% one-offs. Use the five levels: 100, 70, 60, 50, 40.
- No opacity on borders below 8% or above 15% unless it is a focus ring.
- No opacity animation on text as a hover effect. Use colour/opacity on the whole control, not the
  label alone.

---

## 9. Accent rules

### Forest and moss are the only UI accents

| Use | Light | Dark |
|---|---|---|
| Primary button | Forest fill + Paper text | Moss fill + Ink text |
| Secondary button | Moss fill + Ink text | Forest fill + Paper text |
| Link / accent text | Forest | Moss |
| Active tab / selected segment | Forest fill + Paper text | Moss fill + Ink text |
| Focus ring | Forest | Moss |
| Active icon | Forest | Moss |
| Accent card | Forest fill + Paper text | Moss fill + Ink text |
| Chart primary series | Forest | Moss |

### One accent family per view

Forest and moss are two weights of the same signal. A view can use both (primary and secondary), but
it should not use forest, moss, **and** a splash colour as three competing accents. The splash colours
are not available for UI.

### Green as text

- On paper, green text is **forest**, never moss. Moss on paper is 2.27:1 and fails.
- On ink, green text is **moss**, never forest. Forest on ink is 2.94:1 and fails.
- Green text is for links, active states, small emphasis, and icons. It is not for body paragraphs.
- A green heading is allowed only when it is the single accent phrase in a serif line. Do not make
  every heading green.

### Green as fill

- A green fill always carries the fixed text colour from §7.
- Do not use green as a page background. The page is paper or ink.
- Do not use green as a section background behind body copy. Use a box, a card, or the gradient.
- A green card is an emphasis device. One per group. If every card is green, none is.

### Splash colours

The three splashes are **gradient pigment**, not UI colours. Never use them for:

- buttons, links, tags, badges, icons, borders, focus rings, charts, data, illustrations, avatars;
- text of any kind;
- error, warning, success, or info states;
- backgrounds, except inside the one signature gradient;
- hover states, selected states, or progress bars.

They pass contrast on ink (9.59:1, 10.76:1, 10.44:1), which makes them tempting. Do not use them.
Accessibility is necessary, not sufficient. The brand rule is stricter.

---

## 10. Semantic states without new colours

The palette has no red, amber, or blue. This is intentional. Severity is communicated by **contrast,
icon, copy, and placement**, not by hue. Do not add a semantic colour.

### Success

- Accent text/icon: forest on paper, moss on ink.
- A success banner can be a **forest fill with paper text** on light, or a **moss fill with ink text**
  on dark.
- Pair with a check icon and a specific sentence: "Changes saved."
- Do not use a green tinted background with green text. Use the fill/text pair.

### Error

- **Do not add red.** Error is the strongest neutral state.
- Field error: 2px **ink** ring (light) or 2px **paper** ring (dark), plus a 12px error line in 100%
  ink/paper with a 16px alert icon.
- Error banner: **inverted box** (ink box on light, paper box on dark) with 100% text and an alert icon.
- Destructive button: **inverted fill** (ink box on light, paper box on dark) with an explicit verb:
  "Delete project." Never a red button.
- Irreversible actions get a confirmation dialog. Reversible actions get an undo toast, not a dialog.
- Never rely on colour alone. The icon and the sentence carry the meaning.

### Warning

- Use a **paper box / ink box** with a 16px alert icon and 100% text.
- For a warning that must interrupt, use the inverted box, same as error, but with a different icon and
  a calmer sentence.
- Do not use the orange splash. It is gradient pigment.

### Info

- Paper box / ink box, 60–70% text, optional info icon.
- Info should not look like an error. No inverted box unless the information is critical.

### Neutral / draft

- Paper box / ink box, 60% text, no icon.
- Use a tag if the state is metadata: "Draft", "Archived".

### The severity ladder

| Level | Treatment | When |
|---|---|---|
| Quiet | 60% text + small icon | Helper, tip, inline note |
| Standard | Paper box / ink box + 100% text + icon | Warning, non-blocking error |
| Strong | Inverted box + 100% text + icon + action | Blocking error, destructive confirmation |
| Action | Accent fill (forest/moss) + fixed text | Primary action, not status |

If you find yourself wanting a red, ask whether the message is actually **blocking**. If it is, use
the strong neutral treatment and put the fix in the copy. If it is not, it does not need red.

---

## 11. Contrast rules

### The numbers you can rely on

| Pair | Ratio | AA normal (4.5) | AA large (3.0) |
|---|---|---|---|
| Ink on Paper | 17.78:1 | Pass | Pass |
| Ink on Paper box | 16.25:1 | Pass | Pass |
| Paper on Ink | 17.78:1 | Pass | Pass |
| Paper on Ink box | 15.63:1 | Pass | Pass |
| Forest on Paper | 6.05:1 | Pass | Pass |
| Forest on Paper box | 5.53:1 | Pass | Pass |
| Paper on Forest | 6.05:1 | Pass | Pass |
| Moss on Ink | 7.85:1 | Pass | Pass |
| Moss on Ink box | 6.90:1 | Pass | Pass |
| Ink on Moss | 7.85:1 | Pass | Pass |
| Ink 70% on Paper | 6.84:1 | Pass | Pass |
| Ink 60% on Paper | 4.83:1 | Pass | Pass |
| Ink 50% on Paper | 3.46:1 | **Fail** | Pass |
| Ink 40% on Paper | 2.58:1 | Fail | Fail |
| Paper 70% on Ink | 9.02:1 | Pass | Pass |
| Paper 60% on Ink | 6.89:1 | Pass | Pass |
| Paper 50% on Ink | 5.13:1 | Pass | Pass |
| Paper 40% on Ink | 3.68:1 | **Fail** | Pass |
| Paper 70% on Forest | 3.86:1 | Fail | Pass |
| Paper 60% on Forest | 3.28:1 | Fail | Pass |
| Ink 70% on Moss | 4.42:1 | **Fail** | Pass |
| Ink 60% on Moss | 3.51:1 | Fail | Pass |
| Moss on Paper | 2.27:1 | Fail | Fail |
| Forest on Ink | 2.94:1 | Fail | Fail |
| Ink on Forest | 2.94:1 | Fail | Fail |
| Paper on Moss | 2.27:1 | Fail | Fail |

### The rules that follow

1. **Body text at 14px needs 4.5:1.** That means 100% or 70% on paper/ink, or 60% at the absolute
   minimum. Never 50% for body.
2. **Large text at 24px+ needs 3:1.** This is why the serif continuation can sit at 60% on paper or
   70% on forest, provided the size is large enough.
3. **Moss text on paper is never allowed.** Use forest.
4. **Forest text on ink is never allowed.** Use moss.
5. **Moss fill never gets paper text.** Use ink.
6. **Forest fill never gets ink text.** Use paper.
7. **Do not dim text on moss.** Use 100% ink or move the text to a neutral surface.
8. **Placeholders are not labels.** A placeholder at 40% is a hint; the field needs a visible label.
9. **Borders and dividers are decorative.** They do not need 4.5:1, but they must be visible at 8–15%.
10. **Disabled states are exempt**, but the label should still be legible enough to identify the
    control. 40% opacity is the floor.

### Contrast is not the whole test

A pair can pass contrast and still be wrong for the brand (splash colours on ink). Use the rules in
§7 and §9 first, then verify contrast.

---

## 12. Colour prohibitions

These are the fastest ways to break the brand.

### Never use

- **Purple, indigo, violet, blue, cyan, teal, red, amber, yellow, or hot pink** as UI colours.
  This includes gradients, glows, shadows, charts, icons, and illustrations.
- **Pure white `#FFFFFF`** or **pure black `#000000`**. The brand has warm paper and near-black ink.
- **Additional greys.** No `gray-100`, `slate-500`, `zinc-700`, `neutral-400`. Use ink/paper opacity.
- **Tinted near-black.** No navy-black, green-black, or brown-black. Ink is neutral.
- **Gradient text.** No `background-clip: text`. Use solid ink/paper or one accent word.
- **Coloured shadows or glows.** The only shadow is the floating card shadow, and it is ink-based.
- **Glassmorphism.** No frosted cards, no `backdrop-filter` panels, no translucent nav bars.
- **Neumorphism.** No soft inner/outer bevels.
- **Duotone or two-colour icons.** Icons are `currentColor`.
- **Rainbow charts.** Charts use forest, moss, and neutral opacity steps only.
- **Splash colours as UI.** No pink tags, orange alerts, green badges.
- **Green on green.** No forest text on moss, no moss text on forest, no forest icon on a moss fill.
- **White text on moss.** No paper text on moss.
- **Ink text on forest.** No ink text on forest.
- **Moss text on paper.** No moss links on paper.
- **Opacity below 40% for text.** No ghost labels.
- **A second accent family.** If it is not forest, moss, ink, or paper, it is not in the system.

### The "one new colour" trap

The most common failure is adding "just one" colour for a status, a chart, or a category. That one
colour becomes five. The system is designed to work without it. If you truly cannot express a state
without a new hue, the answer is to change the treatment — inverted box, icon, copy, placement — not
to add a token.

### Legacy values to ignore

| Legacy value | Where it came from | Do not use |
|---|---|---|
| `#2C5F2D` | v1 forest | Use `#2D6B44` |
| `#97BC62` | v1 moss | Use `#80B579` |
| `#2D775B` | v2 forest | Use `#2D6B44` |
| `#68AD90` | v2 moss | Use `#80B579` |
| `#A7C790` | v2 accent green | Use `#9DC672` inside the gradient only |
| `#FCDCF4` | v2 accent pink | Use `#F5B3BE` inside the gradient only |
| `#DAF6FD` | v2 accent cyan | Removed. Do not replace it with another cyan. |
| `#F5B3D5` | v3 pink typo | Use `#F5B3BE` |
| `#FFFFFF` | v1 paper | Use `#FAF9F6` |
| `#F2F2F3` | v1 paper box | Use `#F0EFE9` |
| `#BDA9F2`, `#F6A25E`, `#F4A9C4`, `#A5D8F0` | v1 flecks | Removed. Do not use. |

---

## 13. Dark mode

Dark mode is not a separate brand. It is the same six colours with the roles reversed.

### The rules

1. **Background is Ink `#121213`, not black.** Boxes are Ink box `#1F1F21`, not a lighter grey with a
   blue tint.
2. **Primary text is Paper at 100%.** Secondary is Paper at 70%. Labels at 50% pass on dark (5.13:1),
   but functional labels still use 60% for consistency.
3. **Primary action is Moss with Ink text.** Secondary is Forest with Paper text. This is the reverse
   of light mode, and it is required.
4. **Accent text is Moss.** Forest text on ink fails contrast.
5. **Focus ring is Moss**, with a 2px offset in the page background.
6. **The gradient is identical.** It is already dark enough and does not need a dark variant.
7. **Shadows do not read on dark.** Use surface tone and a 1px Paper/10 border instead. The floating
   card shadow is still allowed on the gradient, because the gradient is a mid-tone surface.
8. **Do not auto-invert images, logos, or screenshots.** Put them in a Paper box or on a Paper card if
   they need a light ground. Do not apply `filter: invert()`.
9. **Do not desaturate the greens.** They are already tuned. Use them as specified.
10. **Test both modes at every breakpoint.** Dark mode is not a filter; it is a second design.

### The dark mode box model

| Layer | Colour | Example |
|---|---|---|
| Page | Ink | Canvas |
| Box | Ink box | Card, sidebar section |
| Inverted box | Paper box | Emphasis card, toast, popover |
| Accent | Moss | Primary button, active tab, link |
| Secondary accent | Forest | Secondary button, deep panel |
| Floating card | Ink | Card on the gradient |

On dark, a Paper box is a strong emphasis. Use it for at most one element per group: a toast, a
selected row, a popover, a floating card. Do not fill the page with light boxes.

### The dark mode trap

Do not make dark mode "moody" by lowering the text opacity or dimming the greens. The hierarchy is
the same; only the roles swap. If the light version is readable at 70%, the dark version is readable
at 70%. If it is not, the surface is wrong, not the opacity.

---

# Part III — The signature gradient

## 14. What the gradient is

The gradient is a **grainy organic field**: a green-dominant atmospheric surface with soft warm
splashes, dark anchors, and a fine film of grain. It is the only atmospheric element in the system.

It is not:

- a purple or blue "AI" mesh;
- a blurred photo;
- a glass panel;
- a set of floating orbs;
- a background for the entire site;
- a decorative chip, button, tag, or icon.

It is a **large panel** that behaves like a window: a single, framed view onto something alive. The
content sits on top of it in a solid card. The only exception is the display text allowed in §17.

### What it is made of

These are ingredients and relationships, not a fixed shape:

| Ingredient | What it does |
|---|---|
| Forest ground | The deep base. It holds the panel down and gives the greens somewhere to sit. |
| Green mass | The dominant body of colour, in forest, moss, and accent green, sweeping across the panel. |
| Warm splashes | Small amounts of pink and orange as counterpoint, never as blocks. |
| Dark anchors | Ink-weighted areas that stop the panel from floating. They can be any size or position. |
| Grain | A fine film over everything that stops the field reading as digital or glossy. |
| Blur and contrast | A 2px blur with a 1.2 contrast lift, which fuses the layers and keeps edges soft but not washy. |

The relationships that matter:

- **Green dominates.** Green covers most of the panel. Pink and orange are accents, not co-stars.
- **The splashes are soft and edge-fading.** They bleed in and out; they are never discs.
- **The panel has direction.** It reads as a flow or a sweep, not a symmetrical pattern.
- **Dark and light both appear.** A field that is uniformly mid-green is flat. There must be depth.
- **It is fused.** Blur, overlap, and grain should make the layers feel like one material, not stacked shapes.

The geometry that produces this is open. A composition made of soft bands of light, overlapping washes,
a directional sweep, a warped radial field, or a cluster of diffuse masses is all valid, as long as the
ingredients and relationships above are present. The CSS in §15 is **one well-tested expression**, not
the only permitted shape.

---

## 15. The complete gradient CSS

The CSS below is the **reference implementation** of the v3 field. Use it as-is when you want a known
result, and treat it as the calibration for anything you build differently.

Fixed constraints — do not change these:

| Constraint | Value |
|---|---|
| Palette | Forest base, moss and accent green, pink `#F5B3BE`, orange `#F7B380`, ink darks |
| Splash opacity | Pink and orange at **75%** (`bf`); the greens at full |
| Grain | Two `feTurbulence` tiles, `opacity: 0.35`, `mix-blend-mode: overlay` |
| Blur | `2px` |
| Contrast | `1.2` |
| Spread | The field layer is `inset: -15%`, so colour bleeds past the panel edge |
| Blend | Grain overlays the field; `isolation: isolate` keeps it contained |
| Green dominance | Green must remain the majority of the panel |

Shape, layer count, layer order, and the position of individual masses are **not** fixed. If you keep
the constraints above and the relationships in §14, you may recompose the field.

Do not "simplify" it into a single radial gradient, and do not swap the palette.

```css
/* The panel shell */
.grad {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background: var(--grad-base);
}

/* The field */
.grad::before {
  content: "";
  position: absolute;
  inset: -15%;
  z-index: 0;
  background: var(--grad-blobs);
  filter: blur(2px) contrast(1.2);
}

/* The grain */
.grad::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  opacity: var(--grain, 0.35);
  mix-blend-mode: overlay;
  background-image:
    url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' seed='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/><feComponentTransfer><feFuncR type='linear' slope='2.6' intercept='-0.8'/><feFuncG type='linear' slope='2.6' intercept='-0.8'/><feFuncB type='linear' slope='2.6' intercept='-0.8'/></feComponentTransfer></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>"),
    url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='520' height='520'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.35' numOctaves='3' seed='9' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/><feComponentTransfer><feFuncR type='linear' slope='2' intercept='-0.5'/><feFuncG type='linear' slope='2' intercept='-0.5'/><feFuncB type='linear' slope='2' intercept='-0.5'/></feComponentTransfer></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}

/* Content must sit above the field and the grain */
.grad > * {
  position: relative;
  z-index: 2;
}

/* The one shadow in the system, for a card floating on the gradient */
.grad-card {
  box-shadow:
    0 30px 60px -20px rgba(18, 18, 19, 0.4),
    0 8px 20px -8px rgba(18, 18, 19, 0.15);
}
```

### The reference field

This is the tuned v3 build of the field. It satisfies every fixed constraint above and is the
recommended starting point. Recompose it only if you can meet the same constraints and the principles
in §16.

```css
:root {
  --grad-base: #2d6b44;

  --grad-blobs:
    /* ===== BASE: Forest — deep anchors ===== */
    radial-gradient(ellipse 60% 55% at 15% 25%,
      #2d6b44 0%,
      #2d6b44 35%,
      transparent 75%),
    radial-gradient(ellipse 55% 50% at 85% 75%,
      #2d6b44 0%,
      #2d6b44 30%,
      transparent 72%),

    /* ===== MAIN GREEN: Moss — sweeping diagonal + organic masses ===== */
    linear-gradient(118deg,
      transparent 25%,
      #80b579 42%,
      #80b579 58%,
      transparent 75%),
    radial-gradient(ellipse 40% 46% at 20% 22%,
      #80b579 0%,
      #80b579 42%,
      transparent 72%),
    radial-gradient(ellipse 34% 40% at 55% 45%,
      #80b579 0%,
      #80b579 35%,
      transparent 68%),
    radial-gradient(ellipse 28% 32% at 70% 62%,
      #80b579 0%,
      #80b579 30%,
      transparent 65%),

    /* ===== ACCENT PINK: Top-right zone — organic masses ===== */
    radial-gradient(ellipse 32% 28% at 78% 22%,
      #f5b3bebf 0%,
      #f5b3bebf 40%,
      transparent 68%),
    radial-gradient(ellipse 22% 18% at 62% 36%,
      #f5b3bebf 0%,
      #f5b3bebf 30%,
      transparent 60%),
    radial-gradient(ellipse 16% 20% at 68% 48%,
      #f5b3bebf 0%,
      #f5b3bebf 25%,
      transparent 58%),

    /* ===== ACCENT ORANGE: Bottom-left zone — takes the old cyan slot ===== */
    radial-gradient(ellipse 36% 32% at 22% 76%,
      #f7b380bf 0%,
      #f7b380bf 42%,
      transparent 70%),
    radial-gradient(ellipse 26% 22% at 38% 62%,
      #f7b380bf 0%,
      #f7b380bf 35%,
      transparent 62%),
    radial-gradient(ellipse 20% 18% at 44% 56%,
      #f7b380bf 0%,
      #f7b380bf 28%,
      transparent 58%),

    /* ===== ACCENT GREEN: Center cluster ===== */
    radial-gradient(ellipse 30% 24% at 50% 48%,
      #9dc672 0%,
      #9dc672 45%,
      transparent 68%),
    radial-gradient(ellipse 22% 18% at 44% 34%,
      #9dc672 0%,
      #9dc672 35%,
      transparent 62%),
    radial-gradient(ellipse 18% 20% at 56% 56%,
      #9dc672 0%,
      #9dc672 30%,
      transparent 60%),

    /* ===== EDGE CONVERGENCE ===== */
    conic-gradient(from 88deg at 50% -8%,
      transparent 0deg,
      #80b579 12deg,
      #f5b3bebf 48deg,
      #9dc672 78deg,
      #2d6b44 102deg,
      transparent 125deg),

    /* ===== INK ANCHORS ===== */
    radial-gradient(ellipse 55% 48% at 98% 98%,
      rgba(18, 18, 19, 0.95) 0%,
      rgba(18, 18, 19, 0.65) 30%,
      transparent 68%),
    radial-gradient(ellipse 50% 42% at 2% 98%,
      rgba(18, 18, 19, 0.9) 0%,
      rgba(18, 18, 19, 0.55) 35%,
      transparent 70%),
    radial-gradient(ellipse 40% 32% at 96% 4%,
      rgba(18, 18, 19, 0.5) 0%,
      transparent 60%),
    radial-gradient(ellipse 34% 28% at 4% 4%,
      rgba(18, 18, 19, 0.45) 0%,
      transparent 58%);
}
```

### The two values people get wrong

1. **Pink is `#f5b3be`, not `#f5b3d5`.** The `d5` variant is a legacy typo. The conic gradient also
   uses `#f5b3be` now. Do not reintroduce the `d5`.
2. **Pink and orange use `BF` (75%), green does not.** The splash colours are already soft; at full
   strength they become candy. The `BF` suffix is part of the specification, not an accident.

### Performance notes

- The gradient uses two `feTurbulence` SVG tiles. They are expensive to paint but are static, so the
  cost is paid once. Do not animate the filter, the grain, or the field.
- `isolation: isolate` keeps the blend modes contained. Do not remove it.
- `overflow: hidden` is required for the `inset: -15%` layer.
- The grain is `pointer-events: none` so it never blocks a click.
- If a browser struggles, reduce the number of field layers before touching the grain or the blur.
  Those two are fixed; the layer count is not.

---

## 16. Composition principles

The field should read as one continuous atmospheric surface, not as a set of shapes placed on a
background.

### What makes it read correctly

| Principle | What it means in practice |
|---|---|
| **Layered** | Several soft passes over each other, at different scales. One gradient is not enough; a hundred visible circles is too many. |
| **Organic** | Edges dissolve. No hard stops, no visible circle boundaries, no vector-looking shapes. Blur and low contrast do the work. |
| **Asymmetric** | The weight sits off-centre. A balanced field reads as a template. |
| **Directional** | There is an implied flow — a sweep, a drift, a diagonal lift. It should feel like it is moving even though it is still. |
| **Deep** | Dark areas and bright areas both exist, with soft transitions between them. Uniform midtone green is flat. |
| **Green-dominant** | Green is the field. Pink and orange appear as small warm interruptions, never as half the panel. |
| **Edge-aware** | Colour continues past the visible frame, so the panel reads as a window onto something larger rather than an object with a printed pattern. |
| **Fused** | Grain and blur unify the layers. If you can point at an individual blob, it is not finished. |

### The pass/fail test

Look at the rendered panel from a distance and again up close. From a distance, it should not read as
an ordinary CSS gradient — two stops, one direction, even coverage, no warm interruption, no dark
weight. The field has depth, a sweep, and at least one warm note that the greens are reacting to.

Up close, you should not be able to trace a circle, an ellipse, or a hard edge. Blur, overlap, and
grain should make the boundaries ambiguous at every zoom level.

### What "dynamic" means here

**Dynamic means visually energetic, not animated.** The field has movement and direction inside a
still image: a sweep, a current, a soft collision of warm and cool. It is static by default and must
stay static. Do not animate the field, the grain, the blur, or the splashes.

### Aspect ratio

The field is landscape-biased. At 16:9 or 3:2 it reads as a window. At 1:1 it reads as a tile. On tall
mobile panels, keep the composition's character visible rather than letting it become a vertical slice
of a single colour. The specific crop is yours to choose.

### Tone and content safety

Whatever the composition, it must produce areas calm enough to hold content. Check the actual rendered
panel, not the intent:

- Dark or low-detail regions will hold Paper display text or a Paper card.
- Mid-tone regions will hold an Ink card or a Paper card with a shadow.
- The busiest region will hold nothing directly. Put a solid card there, or move the card.

If no calm region exists, the composition is too busy. Simplify it. Do not solve it by adding a scrim,
a blur, or a translucent panel.

---

## 17. Gradient usage rules

### Size

| Context | Minimum size |
|---|---|
| Desktop hero / feature panel | 480px wide × 320px tall |
| Mobile full-bleed panel | 280px tall, edge to edge |
| Card inside a bento | The card must be at least 4 columns wide and 280px tall |
| Smallest allowed | 320px × 240px, and only as a feature panel |

If the panel is smaller than that, use a solid forest/moss surface instead. The gradient is not a
texture for chips.

### Frequency

- **One gradient panel per view.** Not two. Not one per section.
- A view can have a gradient hero **or** a gradient feature panel, not both.
- Do not use the gradient on every page of a multi-page flow. It is a moment, not a template.
- If a long page needs a second moment, use a solid accent card or a serif statement. Do not add a
  second gradient.

### Content on the gradient

**Preferred:** a solid card floating on the gradient.

- Light mode: Paper card, Ink text, 16px radius, 24–28px padding, `.grad-card` shadow.
- Dark mode: Ink card, Paper text, 16px radius, 24–28px padding, `.grad-card` shadow.
- The card is the interface. The gradient is the atmosphere. Do not put a full dashboard on it.

**Allowed:** a display statement directly on the gradient, at 30px+ serif, in Paper at 100%, placed over
a calm, dark or low-detail region. Verify the actual rendered contrast before shipping.

**Not allowed:** body copy, labels, buttons, forms, tables, nav, or small text directly on the busy
centre. The field has too much local contrast. Use a card.

### Padding

- Gradient panel padding: 24px mobile, 48px at `sm`.
- A floating card inside it: 24px mobile, 32–48px at `sm`, depending on content.
- Keep at least 24px between the floating card and the panel edge. The field needs room to breathe.

### Radius

- Gradient panel: 24px by default; 16px when it is a smaller feature panel.
- Floating card: 16px.
- Inner rows: 12px.
- The panel follows the radius scale in §29. Do not mask it into a pill, a circle, or an organic shape;
  the open interpretation applies to the field inside the panel, not to the panel's outline.

### Interaction

- The gradient itself is not interactive. Do not make it a button or a link.
- An interactive card floating on it follows the card rules: focus ring, hover, cursor.
- Do not animate the field. The panel itself may enter: fade and lift the whole panel by 8px over
  300ms. If the user prefers reduced motion, use opacity only.
- Do not use parallax on the gradient or on the card. The field is static; the composition is the
  point.

---

## 18. The floating card

The floating card is the brand's signature composition: a solid, calm surface on top of the living
field.

### Specification

| Property | Light | Dark |
|---|---|---|
| Fill | Paper | Ink |
| Text | Ink | Paper |
| Radius | 16px | 16px |
| Padding | 24px → 32px at `sm` | Same |
| Shadow | `.grad-card` | `.grad-card` |
| Border | None | None |
| Width | Desktop: 5 columns (~440px). Tablet: 6 columns. Mobile: full width minus 48px | Same |
| Position | Opposite the statement in a split hero; centre-left in a full-width panel; never dead centre | Same |

### What goes inside

A floating card is a small, complete interface moment, not a decorative panel. Good contents:

- A greeting and a short list: "Good morning." + three inbox rows.
- A single metric with a label and a trend.
- A compact form: two fields and a primary action.
- A quote with a name and role.
- A product screenshot in a paper frame.

Bad contents:

- A full dashboard with six widgets.
- A marketing paragraph.
- A logo grid.
- A pricing table.
- Another gradient.

### The inner rhythm

- Label (12px, 50–60%) at the top, optional.
- Serif statement (24–36px) or a stat (48–72px) as the focal point.
- 16–24px gap.
- Rows (12px radius, 12–14px vertical padding).
- One action at the bottom, if needed.

Do not stack more than three content blocks in a floating card. It is a moment, not a page.

---

## 19. Gradient prohibitions

- Never use the gradient on a button, tag, badge, icon, avatar, input, or chip.
- Never use it as a text background or with `background-clip: text`.
- Never use it as the page background behind a whole site.
- Never use two gradients on one screen.
- Never tile or repeat it.
- Never animate the field, the grain, or the blur.
- Never add a second noise texture on top.
- Never put glass or a translucent panel over it.
- Never put a gradient inside a card that is already on a gradient.
- Never use the pink or orange splash as a solid fill anywhere.
- Never use the gradient to signal error, warning, or success.
- Never flatten it into a single flat radial gradient, a visible row of circles, or a hard-edged shape.
- Never use a purple, blue, cyan, or rainbow variant. This is the only gradient.

---

# Part IV — Typography

## 20. The two typefaces

### Display: Newsreader

Newsreader is the editorial voice: a serif with a slightly literary, human feel. It carries the
brand's calm confidence and gives the interface its "paper" quality.

```css
.serif {
  font-family: "Newsreader", Georgia, "Times New Roman", serif;
  font-optical-sizing: auto;
  font-variation-settings: "opsz" 96;
  font-weight: 430;
  letter-spacing: -0.02em;
}
```

- **Optical size:** `opsz 96`.
- **Weight:** `430` (variable). Do not use 600 or 700.
- **Tracking:** `-0.02em`. Do not add tracking to serif.
- **Italic:** the same family, used for accent phrases only.
- **Fallback:** Georgia, then Times New Roman. The layout must still work if the webfont fails.

### Interface: Inter

Inter is the functional voice: body copy, buttons, labels, inputs, navigation, tables, metadata,
toasts, tooltips — everything that is not a display moment.

```css
:root {
  --font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-serif: "Newsreader", Georgia, "Times New Roman", serif;
}

body {
  font-family: var(--font-sans);
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
```

- **Weights:** `400` and `500` only.
- **Never** use Inter 600, 700, 800, or 900. The Google Fonts link may load 600; do not use it.
- **Body line height:** 1.55.
- **Body tracking:** 0. Do not add letter-spacing to body copy.
- **Numbers:** use `font-variant-numeric: tabular-nums` in tables, metrics, timers, and prices.

### The pairing rule

Serif for **what the page is saying**. Sans for **what the page is doing**.

A serif heading over a sans interface is the core rhythm. Do not reverse it. Do not set a button in
serif. Do not set a paragraph in serif. Do not set a data table in serif.

### Font loading

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&display=swap"
  rel="stylesheet"
/>
```

- Use `display=swap`.
- Preconnect both origins.
- Do not load weights you do not use.
- Do not use a second serif or a second sans "for variety." Two families is the system.

---

## 21. Serif or sans: the decision rule

This is the section to reread when unsure.

### Use serif for

| Use | Size | Example |
|---|---|---|
| Page title | 48–60px | "Palette & type" |
| Hero statement | 48–60px | "Green leads. Paper holds." |
| Section heading | 36–48px | "The field" |
| Statement / pull quote | 30px | "A quiet inbox. Nothing lost." |
| Small headline | 24px | "No projects yet." |
| Stat number | 56–72px | "1,284" |
| Card statement | 24–30px | "Guide. Handhold shows what to do." |
| Editorial lead (first sentence only) | 24–30px | "This is how the system works." |

### Use sans for

| Use | Size | Weight |
|---|---|---|
| Body copy | 14px | 400 |
| Lead paragraph | 16px | 400 |
| Buttons | 14px | 500 |
| Links | 14px | 500 (or 400 in body) |
| Labels | 12px | 500, uppercase |
| Tags | 12px | 500 |
| Navigation | 14px | 500 |
| Inputs and placeholders | 14px | 400 |
| Table headers | 12px | 500, uppercase |
| Table cells | 14px | 400 |
| Metadata | 12px | 400 |
| Toasts, tooltips, errors | 12–14px | 400/500 |
| Numbers in tables | 14px | 400, tabular |
| Chart labels | 12px | 400/500 |

### The minimum serif size

**24px.** Below that, serif loses its authority and becomes harder to read on screen. If a heading
needs to be 18px or 20px, it is not a serif heading; use Inter 500 at 16–18px, or restructure the
hierarchy so the heading can be 24px.

### The one-serif-per-block rule

A card or section gets **one** serif element. If the card already has a serif statement, the rows
inside it are sans. If the page title is serif, the section headings can be serif too, but the
sub-headings and labels are sans. Do not alternate serif and sans at the same level.

### Serif italic

Use italic for:

- one short accent phrase inside a serif line: "A quiet inbox. *Nothing lost.*"
- a word that needs a human emphasis: "Actually, it is simpler than that."
- a pull quote attribution, sparingly.

Do not use italic for:

- a full heading;
- a full sentence in body copy;
- buttons, labels, nav, or any UI;
- more than one phrase per view;
- italic plus reduced opacity in the same phrase (choose one accent).

### When to break the rule

There is one exception: a **very large stat** can be set in Newsreader even though it is "data",
because at 72px it is a display moment, not a table cell. Table cells and inline numbers stay sans and
tabular.

---

## 22. The type scale

### The table

| Role | Font | Size | Line height | Weight | Tracking | Use |
|---|---|---|---|---|---|---|
| Display / hero | Newsreader | 60px desktop, 48px mobile | 1.02 | 430 | -0.02em | The one big statement |
| Page title | Newsreader | 48px → 60px at `sm` | 1.05 | 430 | -0.02em | Top of a page |
| Section heading | Newsreader | 36px → 48px at `sm` | 1.08 | 430 | -0.02em | Major sections |
| Statement | Newsreader | 30px | 1.12 | 430 | -0.02em | Pull quotes, card statements |
| Small headline | Newsreader | 24px | 1.15 | 430 | -0.02em | Empty states, sub-sections |
| Stat number | Newsreader | 72px desktop, 56px mobile | 1.00 | 430 | -0.02em | One hero metric |
| Lead | Inter | 16px | 1.50 | 400 | 0 | Intro paragraph |
| Body | Inter | 14px | 1.55 | 400 | 0 | Default text |
| Meta | Inter | 12px | 1.40 | 400 | 0 | Timestamps, helper text |
| Label | Inter | 12px | 1.00 | 500 | 0.14em, uppercase | Group labels, table heads |
| Tag | Inter | 12px | 1.00 | 500 | 0 | Metadata pills |
| Button | Inter | 14px | 1.00 | 500 | 0 | All buttons |
| Input | Inter | 14px | 1.40 | 400 | 0 | Fields |
| Nav | Inter | 14px | 1.00 | 500 | 0 | Primary navigation |
| Code / ID | System mono | 12–13px | 1.40 | 400 | 0 | Code, tokens, IDs only |

Display and page title share the 48–60px range. The difference is role, not size: display is the hero
statement; page title is the top of an interior page. Do not put both on the same screen.

### Responsive sizes

Use `clamp()` so the type scales without breakpoint jumps:

```css
.display {
  font-size: clamp(3rem, 5vw, 3.75rem);   /* 48 → 60 */
  line-height: 1.05;
}
.section-heading {
  font-size: clamp(2.25rem, 4vw, 3rem);  /* 36 → 48 */
  line-height: 1.08;
}
.stat {
  font-size: clamp(3.5rem, 6vw, 4.5rem); /* 56 → 72 */
  line-height: 1;
}
```

The statement (30px) and small headline (24px) are fixed. They are already at the low end of the
display range and do not need to grow.

### Hierarchy without size

Most hierarchy inside a card should come from **weight and opacity**, not more sizes:

- Primary value: 14px / 500 / 100%
- Label: 12px / 500 / 50–60% / uppercase
- Supporting text: 12–14px / 400 / 60–70%

A card can hold three tiers at 14px and 12px. It does not need 22px, 18px, 16px, and 14px at once.

### The scale discipline

Do not invent sizes. If you need a new size, you are probably solving a hierarchy problem with type
instead of layout. Use the scale, and use space to separate groups.

Disallowed sizes and their nearest token:

- 11px is **not** allowed. If 12px is too big, use less text.
- 13px is allowed **only** for monospace code/IDs. Otherwise use 12 or 14.
- 18px is **not** part of the scale. Use 16 or 24.
- 20px is **not** part of the scale. Use 24.
- 28px is **not** part of the scale. Use 30.
- 40px is **not** part of the scale. Use 36 or 48.

This is strict on purpose. A tight scale is what makes the typography feel designed rather than
assembled.

---

## 23. Typesetting details

### Measure

| Text | Maximum line length |
|---|---|
| Display / hero | 15–25 characters per line |
| Page title | 20–30 characters per line |
| Section heading | 25–40 characters per line |
| Body | 60–70 characters per line |
| Lead | 45–60 characters per line |
| Card statement | 20–30 characters per line |

Do not let a 60px heading run the full width of a 1152px container. Break it with a max-width or a
line break. A display line that runs 80 characters is a document, not a headline.

### Leading

Leading is inverse to size:

- 60px display: 1.02–1.05.
- 36–48px section: 1.08–1.12.
- 24–30px statement: 1.12–1.15.
- 16px lead: 1.50.
- 14px body: 1.55.
- 12px meta: 1.40.
- Labels: 1.00.

Do not use 1.5 leading on a 60px heading. Do not use 1.1 leading on body copy. The relationship is
part of the craft.

### Tracking

- Serif: `-0.02em` at every size.
- Inter body: `0`.
- Inter labels: `0.14em` uppercase.
- Inter tags: `0`.
- Inter buttons: `0`.
- Inter large headings: there are none; headings are serif.
- Do not use `tracking-tight` on Inter body. It makes 14px text muddy.
- Do not use `tracking-widest` on anything except the label style.

### Alignment

- **Left-align by default.** The brand is editorial, and editorial text is left-aligned.
- **Center only** for a single short statement (six words or fewer) or an empty-state headline.
- **Never center body copy**, forms, lists, or multi-line headings.
- **Never justify text.** No rivers, no stretched spaces.
- **Do not hyphenate display type.** Use `hyphens: none` and let the line break where it breaks.
- **Balance headings:** `text-wrap: balance` on display and headings.
- **Pretty body:** `text-wrap: pretty` on paragraphs to avoid orphans.

### Case

- **Sentence case** for headings, buttons, labels (the label is uppercase, but the words are chosen as
  sentence case), tags, nav, and body.
- **Uppercase** only for the 12px label role.
- **Never all-caps serif.**
- **Never title case** ("Save Changes" is wrong; "Save changes" is right).
- **Never small caps** as a decorative treatment.

### Emphasis

- Use **weight** (400 → 500) for emphasis in sans.
- Use **opacity** for secondary information (100 → 70 → 60).
- Use **italic** only in serif display phrases.
- Do not use **bold** in body copy; 500 is the maximum.
- Do not use **underline** except for links in body copy and focus states.
- Do not use **highlight** backgrounds. If something needs emphasis, use space or a card.

### Text on the gradient

- Only Paper 100% text.
- Only 30px+ serif.
- Only over a calm, dark or low-detail region of the field.
- No body, labels, or small text.
- If the text needs a scrim to be readable, use a card instead.

### Text on accent fills

- Forest fill: Paper 100% only. No 60% continuation unless it is 30px+.
- Moss fill: Ink 100% only. No dimming.
- Inverted box: Paper/Ink 100% for primary, 70% for secondary. The neutral surface supports it.

---

## 24. Numbers, labels, and metadata

### Numbers

- **Hero stat:** Newsreader, 56–72px, line-height 1, `-0.02em`. One per view.
- **Card stat:** Newsreader, 24–36px, line-height 1.1.
- **Table / inline numbers:** Inter, 14px, `font-variant-numeric: tabular-nums`.
- **Currency:** include the symbol and the grouping: `$1,284`. Do not use `1.284,00` unless the locale
  requires it; pick one locale convention and hold it.
- **Percentages:** one decimal at most: `12.4%`. Do not show `12.4000%`.
- **Large numbers:** use separators: `12,480`, not `12480`.
- **Deltas:** `+12.4%` / `−3.1%`. Use the minus sign `−`, not a hyphen. Do not colour the delta unless
  it is the one accent on the card; forest/moss are the only options, and they do not mean
  good/bad universally. Prefer an arrow + neutral text for ambiguous metrics.
- **Zero:** show `0`, not `—`, unless the value is genuinely unknown. Unknown is `—`.

### Labels

- 12px, Inter 500, uppercase, `0.14em`, 50% (60% for functional labels).
- One line. If it wraps, it is too long or the container is too narrow.
- Use labels to name a **group**, not to decorate a heading. A label above every section is noise.
- Maximum one label per card. If you need two, the card is doing two jobs.
- Do not put a label above a hero headline. The headline is enough.

### Metadata

- 12px, Inter 400, 60%.
- Timestamps, counts, file sizes, owners, status.
- Use a middle dot `·` to separate two pieces: `Edited 2h ago · Sam`.
- Do not use a vertical bar `|` as a separator; it reads as a table.
- Do not use parentheses for metadata if a dot works.

### Tags

- 12px, Inter 500, sentence case, no tracking.
- Pill, 12px horizontal × 6px vertical padding.
- Metadata only: status, category, plan, environment.
- Never a button. Never navigation. Never a count of everything.
- Maximum three visible; then `+2`.

### Links

- In body copy: forest on paper, moss on ink, underlined by default or on hover. Underline is the
  accessible cue; do not rely on colour alone.
- Standalone text link: 14px / 500, accent, no underline at rest, underline on hover and focus.
- Never a green link inside a green fill. Use Paper/Ink text and an underline.
- Never use "click here." Name the destination.

---

## 25. Typography prohibitions

- No third typeface.
- No Inter 600/700/800/900.
- No Newsreader below 24px.
- No serif body copy.
- No serif buttons, labels, nav, inputs, tags, toasts, tooltips, or table cells.
- No all-caps serif.
- No gradient text.
- No outlined text.
- No text shadows.
- No letter-spacing on serif beyond `-0.02em`.
- No positive letter-spacing on body copy.
- No centred paragraphs.
- No justified text.
- No hyphenated display type.
- No more than one italic accent per view.
- No fake small caps.
- No emoji as typography.
- No decorative drop caps.
- No oversized quotation marks behind a quote.
- No "display font for the logo" unless a real logo exists. Do not invent a wordmark in Newsreader
  and call it a logo.

---

# Part V — Space, layout, shape

## 26. The spacing system

The base unit is **4px**. The rhythm is **8px**. Every gap, padding, and margin comes from this
scale unless it is a named brand exception.

| Token | Value | Use |
|---|---|---|
| `space-1` | 4px | Icon-to-text, hairline gaps |
| `space-2` | 8px | Inline gaps, label-to-value |
| `space-3` | 12px | Tag padding, tight rows, grid gap minimum |
| `space-4` | 16px | Default component gap, grid gap |
| `space-5` | 20px | Dense card padding |
| `space-6` | 24px | Card padding, page gutter |
| `space-7` | 28px | Default card padding |
| `space-8` | 32px | Group spacing, feature padding |
| `space-10` | 40px | Desktop gutter, section sub-gap |
| `space-12` | 48px | Section gap, feature padding |
| `space-14` | 56px | Section gap, large |
| `space-16` | 64px | Page top, nav height |
| `space-20` | 80px | Page bottom |
| `space-24` | 96px | Rare large-section separation |
| `space-30` | 120px | Rare editorial separation |

### Brand exceptions

These are the only values outside the scale:

| Value | Where | Why |
|---|---|---|
| 14px | Input vertical padding | Produces the 48px field height |
| 6px | Tag vertical padding | Produces the 27px tag height |
| 430 | Newsreader weight | The brand's display weight |

Everything else is on the 4px grid.

### The vertical rhythm

| Relationship | Gap |
|---|---|
| Label → heading | 12px |
| Heading → body | 16px |
| Body → action | 24px |
| Card blocks | 16–24px |
| Between cards | 12–16px |
| Between sections | 48–56px |
| Page top / bottom | 64px / 80px |

### Padding rules

- **Symmetrical by default.** If a side differs, it must be optical, not arbitrary. Buttons are wider
  than they are tall; that is the one normal asymmetry.
- **Do not use margin to fake padding.** Use padding inside the container and `gap` between children.
- **Do not stack margins.** Use a flex/grid `gap` so spacing does not collapse or double.
- **Card padding is 28px.** Dense product cards use 24px; compact cards use 20px. Feature panels use
  24px → 48px at `sm`. Never below 16px inside a card.
- **Page gutters are 24px**, 40px at `sm`.
- **Section gaps are 48–56px.** Do not use 32px between major sections; it reads as one section.

### What spacing is for

Spacing is the primary grouping tool. Before you add a border, a box, or a divider, add space. Before
you add a label, add space. Before you add an icon, add space.

**The proximity test:** related items sit closer to each other than to anything else. If a label is
equidistant from its field and the next field, the form is ambiguous.

### Satisfaction, not spectacle

A clean interface feels good because it is **fast, predictable, and aligned** — not because it is
decorated. Satisfaction comes from:

- press feedback that lands on pointer-down;
- rows that align to the same grid;
- numbers that do not jump because they are tabular;
- empty states that tell you what to do next;
- a loading state that does not shift the layout;
- a focus ring that is always visible.

None of that is flashy. All of it is felt.

---

## 27. Layout, container, and the bento grid

### The container

| Property | Value |
|---|---|
| Max width | **1152px** |
| Horizontal padding | **24px**, **40px** at `sm` |
| Content width at desktop | 1072px |
| Centering | `margin-inline: auto` |
| Page top | 64px |
| Page bottom | 80px |

Narrow contexts:

| Context | Max width |
|---|---|
| Reading / article | 720px |
| Form | 480px (auth 400px) |
| Settings content | 720px |
| Modal | 480px (640px for complex) |
| Sidebar | 280px (240px in settings) |

### The 12-column grid

- 12 columns, 16px gap, inside the container.
- Cards align to column edges. No free-floating widths.
- Standard spans: `12`, `8/4`, `7/5`, `6/6`, `5/4/3`.
- `4/4/4` is allowed only when the three items are genuinely equal. That is rare. Prefer `5/4/3` or
  `7/5`.
- One card is the **anchor**: 7–8 columns, or the gradient panel, or the accent card. The rest
  support it.

### Bento rules

- **One anchor per grid.** The eye needs somewhere to land.
- **Vary the spans.** A grid of six equal cards is a template, not a composition.
- **Do not fill every cell.** Leave at least one empty area or a card with generous internal space.
- **Card heights align to the 4px grid.** Use `min-height`, not fixed heights.
- **No masonry** unless the content genuinely has different heights. No rotated cards. No overlapping
  cards. No cards inside cards inside cards.
- **Maximum nesting:** page → card → inner row. A third box is too many.
- **Card content order:** label (optional) → focal content → supporting rows → action. Keep the same
  internal order across the grid so the eye can scan.

### The hero

- Height: `min-height: clamp(480px, 70vh, 720px)`. **Do not use 100vh.** The next section
  should be visible, so the page feels like a page, not a slide.
- Left-aligned by default. A centred hero is allowed only for a single short statement and no product
  visual.
- One primary action and, at most, one text link. Not two equal buttons.
- One gradient panel with a floating card is the strongest hero composition in this system.
- No badge above the headline. No "New ✨". No gradient text. No floating orbs.

### Section composition

- Alternate 7/5 and 5/7 for feature sections. Do not repeat the same side three times.
- One idea per section. If a section needs two headings, it is two sections.
- Use a full-width tonal band or a gradient panel to break a long page, not a row of icons.
- End long pages with one clear action, not a newsletter popup.

### Alignment

- Align to the grid, then optically adjust. A play triangle may need 2px right; an icon may need 1px
  down. Optical alignment is part of the craft.
- Text baselines should align across adjacent columns. Do not let two cards' first lines sit 6px apart.
- Icons and text: 8–12px gap, optically centred. Do not rely on the icon's bounding box.

---

## 28. Density and responsive behaviour

### Density modes

| Mode | Section gap | Card padding | Row height | Grid gap | Use |
|---|---|---|---|---|---|
| **Airy** | 56px | 28–48px | 56px | 16px | Marketing, onboarding, empty states |
| **Comfortable** | 32–40px | 24px | 52px | 16px | Default product UI |
| **Compact** | 24–32px | 20px | 40px | 12px | Tables, admin, dense data |

Row height is a baseline. List rows use 56px comfortable / 44px compact; table rows use 48px / 40px.
When a component table gives a value, that value wins.

Pick one per surface and hold it. Do not mix 48px feature padding with 32px table rows in the same
card. Density is a decision, not a per-element accident.

### Breakpoints

| Name | Width | Behaviour |
|---|---|---|
| `sm` | 640px | Gutters 40px; page title reaches 60px |
| `md` | 768px | Two-column bento begins |
| `lg` | 1024px | Full 12-column grid; sidebar appears |
| `xl` | 1280px | Content stays 1152px; more outer margin |

### Mobile rules

- One column. No horizontal scrolling except a genuinely wide table or code block.
- 24px gutters. 48px page top, 64px bottom.
- 40px section gap, 20–24px card padding.
- **44×44px minimum targets.** Extend small controls with a pseudo-element, never with a visual box.
- **16px input text minimum** to prevent iOS zoom.
- Bottom actions stick above the safe area. Use `env(safe-area-inset-bottom)`.
- Do not rely on hover. Every hover state needs a touch equivalent.
- Do not hide critical content. Reorder by priority.
- Do not put two buttons side by side if their labels are longer than 12 characters; stack them.
- The gradient panel goes full-bleed at 280px+ tall. Keep the composition's character visible in
  the crop.
- Test at 320px. If it breaks at 320, it is not done.

### Responsive type and spacing

- Use `clamp()` for display sizes, not breakpoint jumps.
- Use `rem` for spacing so 200% text zoom still works.
- Let cards grow with content; do not clip text to preserve a height.
- Tables: horizontal scroll with a sticky first column, or stack into rows. Do not shrink below 14px.
- Navigation: top bar → bottom bar or a sheet. Do not cram six links into a 320px header.

---

## 29. Radius, surface, and depth

### Radius

| Element | Radius |
|---|---|
| Cards, panels | **24px** |
| Inner cards, swatches, floating card | **16px** |
| Inputs, list rows, sidebar items | **12px** |
| Checkbox | **6px** |
| Buttons, tags, toggles, tabs | **full pill** |
| Gradient panel | **16–24px** |
| Chart bars (data mark only) | **4px top corners** |

Use only these values. No 8px cards, no 10px buttons, no 20px inputs, no 32px panels. `9999px` is
allowed only for a true pill. The 4px chart-bar radius is the single data-mark exception; it is not a
card or control radius.

**Nesting:** 24 outer → 16 inner → 12 control. Step down one level as you nest. Do not use the same
radius at every level; that is what makes nested UI feel flat.

**Never** put a 24px radius on a 24px checkbox, a 16px radius on a button, or a pill on a card.

### Surface model

There are four surfaces:

1. **Page** — Paper (light) / Ink (dark).
2. **Box** — Paper box / Ink box.
3. **Inverted box** — Ink box / Paper box.
4. **Floating card** — Paper / Ink, only on the gradient.

Elevation is expressed by **tone**, not by shadow. A box is a sheet on the desk. An inverted box is a
dark tray. A floating card is a sheet lifted off the window.

### The one shadow

Only a card floating on the gradient gets a shadow:

```css
box-shadow:
  0 30px 60px -20px rgba(18, 18, 19, 0.4),
  0 8px 20px -8px rgba(18, 18, 19, 0.15);
```

No shadows on buttons, cards on paper, dropdowns, modals, toasts, or images. If a surface needs
separation, use a tonal box or a 1px border.

### Borders

- 1px `Ink / 10%` on light, `Paper / 10%` on dark. Table and list dividers may use **8%** for a
  lighter seam; keep it consistent within a view.
- Use only when two same-tone surfaces meet and the seam is ambiguous: a popover on a page, a table
  header, a sticky nav after scroll.
- Do not outline every card. Do not use 2px decorative borders. Do not use dashed borders in product
  UI; dashed is for specification annotations only.
- No inner shadows, no bevels, no glass, no `backdrop-filter`, no neumorphism.

### Scrims

- Modal scrim: Ink 40% on light, Ink 70% on dark.
- Drawer scrim: same.
- A scrim is not a shadow. It is a dimming layer that focuses attention.
- Do not use a blur behind a modal. Dim, do not frost.

---

## 30. Page archetypes

These are starting points, not templates. Adapt the content, keep the rhythm.

### Marketing page

```
Nav (64px)
Hero (480–720px, 70vh): serif headline 48–60, lead 16, one primary + one text link
  → gradient panel with a floating product card (optional but strong)
Proof (one real quote or one real number — or omit)
Feature section 1 (7/5, real UI fragment)
Feature section 2 (5/7, real UI fragment)
Feature section 3 (optional, full-width tonal band)
Final CTA (accent card if the hero used the gradient; otherwise one gradient panel, one action)
Footer (4 columns, 12px labels, 14px links)
```

Rules: one gradient moment, no three equal feature cards, no icon tiles, no fake logos.

### Dashboard

```
Top bar (64px): product, search, account
Sidebar (280px) or top nav
Page header: title 48, one primary action
Hero metric: serif 72 + label + delta
Two supporting stats (not four identical cards)
One chart (8 cols) + one list (4 cols)
```

Rules: one focal metric, not a wall of KPIs. Use 7/5 or 8/4, not 4/4/4/4.

### Settings

```
Sidebar (240px)
Content max 720px
Title 48
Section: label 12, heading 24, rows 56
Row: label + description left, control right
Destructive zone: inverted box at the bottom
```

Rules: one column of rows, 40px between sections, save at the section level or a sticky bar. No modal
for a single setting.

### Detail page

```
Back link (14px, 60%)
Title 48 + meta 12
Actions top right
Two columns: 7 content / 5 rail
Tabs only if there are genuinely multiple views
```

Rules: the title is the focal point. Do not put a gradient behind a detail page.

### Auth

```
Centered card 400px, Paper box, 24 radius, 32 padding
Serif title 36
2–3 fields
Primary button full width
One text link
```

Rules: no split-screen stock photo, no fake testimonial, no social login wall. One gradient panel is
allowed as a side panel on desktop, but the form stays on a solid surface.

### Empty / first run

```
Serif headline 24
One sentence at 60%
One primary action
Optional 1.5px line icon at 32px, accent
```

Rules: no giant illustration, no confetti, no emoji, no "Let's get started!".

---

# Part VI — Components

## 31. Buttons and links

### Base button

| Property | Value |
|---|---|
| Shape | Full pill |
| Height | 42px (default), 48px (large), 34px (small) |
| Padding | 24px horizontal × 12px vertical (default); 28px × 14px (large); 18px × 10px (small) |
| Text | Inter 14px / 500 / line-height 1 |
| Icon | 16px (small), 18px (default), 20px (large) |
| Icon gap | 8px |
| Min width | 88px (default), 64px (small) |
| Transition | `opacity 150ms ease-out`, `transform 100ms ease-out` |

### The six button types

| Type | Light | Dark | Use |
|---|---|---|---|
| **Primary** | Forest fill, Paper text | Moss fill, Ink text | The one main action |
| **Secondary** | Moss fill, Ink text | Forest fill, Paper text | Supporting action |
| **Surface** | Paper fill, Ink text | Ink fill, Paper text | A quiet action inside a box |
| **Inverted** | Ink box fill, Paper text | Paper box fill, Ink text | Strong neutral, destructive |
| **Text link** | Forest text, no fill | Moss text, no fill | Tertiary action |
| **Icon** | Transparent, Ink icon | Transparent, Paper icon | Toolbar, close, overflow |

**One primary button per decision group.** A second primary in the same group is a hierarchy failure.
In a pricing table, each plan may have a CTA, but only the recommended plan uses the accent fill; the
others use surface or inverted. If two actions matter equally, one is secondary.

**Surface buttons only work on a box.** A paper button on a paper page is invisible. Use it inside a
paper box, an inverted box, or on the gradient. On a plain page, use a text link or a primary.

**Destructive actions use the inverted fill**, not red. Label the verb and the object: "Delete
project." Never "Yes" or "OK".

### States

| State | Treatment |
|---|---|
| Hover | `opacity: 0.90` (primary, secondary, inverted); `0.80` (surface); `0.70` (text link) |
| Active | `transform: scale(0.98)` + opacity 0.88, 100ms |
| Focus-visible | `outline: 2px solid var(--accent); outline-offset: 2px` |
| Disabled | `opacity: 0.40`, no hover, `cursor: default` |
| Loading | Keep width, replace label with a 16px spinner in the text colour, `aria-busy="true"` |

Do not shrink below `scale(0.95)`. Do not animate colour on hover with a long transition. Do not
move the button on hover.

### Text links

- In body copy: accent colour, underline on hover and focus. Underline is the accessible cue.
- Standalone: 14px / 500, accent, no underline at rest.
- On an accent fill: use Paper/Ink text, not green.
- Never "click here"; name the destination.

### Icon buttons

- 40×40px visual, 44×44px hit area.
- Circular (pill).
- 20px icon, 1.5px stroke.
- No background at rest; 8% ink/paper background on hover.
- Always an `aria-label`.

---

## 32. Forms and controls

### Form rhythm

| Relationship | Value |
|---|---|
| Label → input | 8px |
| Input → help text | 6px |
| Field → field | 16px |
| Section → section | 32px |
| Form → submit row | 24px |
| Submit row | Primary right, secondary left on desktop; stacked full-width primary on mobile |

Actions sit at the **right** on desktop, with the primary last. In a single-column form, a secondary
action can sit to the left. On mobile, the primary is full width and the secondary is a text link
beneath it. Dialogs follow the same rule.

### Inputs

| Property | Value |
|---|---|
| Height | 48px |
| Radius | 12px |
| Fill | Paper (light) / Ink (dark) |
| Border | None |
| Padding | 16px horizontal × 14px vertical |
| Text | 14px / 400 |
| Placeholder | Same, 40% |
| Focus | 2px accent ring, no border change |
| Error | 2px ink ring (light) / 2px paper ring (dark) + 12px message + 16px icon |
| Disabled | 40% opacity, no focus ring |

The input fill is the **page surface**, so it reads as a lighter well inside a paper box, or a darker
well inside an ink box. Do not add a border. The focus ring is the only boundary.

**Textarea:** min-height 112px, same padding, `resize: vertical`.

**Select:** same shell, 20px chevron, 12px right padding. Options use a paper/ink popover with a 1px
border. Use a real `select` or an accessible combobox, not a styled `div`.

**Search:** 16px icon left, 12px gap, 24px clear button right. Do not put search in a pill unless it
is the only control in the bar.

**Password:** show/hide toggle at 20px. No strength meter unless it is real and specific.

### Labels and help

- Label above the field, always visible. No placeholder-only labels.
- 12px / 500 / uppercase / 0.14em / 60% for functional labels.
- Help text 12px / 400 / 60%, 6px below the field.
- Error text 12px / 400 / 100%, replaces help text, with an alert icon.
- Required fields: write "Required" in the label or help text. Do not use a red asterisk.
- Max one helper sentence. If it needs two, the field is too complex.

### Validation

- Validate on **blur**, not on every keystroke.
- On submit, focus the first invalid field and show a summary if the form is long.
- Keep the user's input on error. Never clear the form.
- Do not disable the submit button without saying why. If it is disabled, show the missing requirement.
- Error copy follows §4: what happened, how to fix it, no blame.

### Checkbox

- 24×24px, 6px radius.
- Unchecked: surface fill + 1px ink/20 (light) or paper/20 (dark).
- Checked: accent fill + Paper/Ink check, 3px stroke.
- Label 14px, 12px gap, whole row clickable.
- Hit area 44px.

### Radio

- 20×20px circle, 1.5px border, 10px dot when selected.
- Use for 3+ mutually exclusive options. For 2 options, use a segmented tab.
- Label 14px, 12px gap.

### Toggle

- 44×24px track, 20px knob, 2px inset.
- Off: Paper box / Ink box track, 1px ink/15 or paper/15 border, Paper/Ink knob.
- On: accent track, Paper/Ink knob.
- Animate the knob 180ms ease-out.
- Label and description to the left; toggle right.
- `aria-pressed` or `role="switch"` with `aria-checked`.
- The whole row is clickable, not just the switch.

### Tabs

- Track: surface fill, pill, 4px padding, 4px gap, 44px height.
- Active: accent pill, fixed text colour.
- Inactive: 60% text, hover 100%.
- 14px / 500.
- Use for views within one page, not navigation between pages.
- Arrow keys move, Home/End jump, `aria-selected`.

### Progress and slider

- Progress: 8px pill track, accent fill, 500ms transition, 12px label at 60%.
- Slider: 4px track, accent fill, 20px knob, Paper/Ink with a 2px accent ring.
- Show the value; do not make the user guess.

### Form prohibitions

- No placeholder-only labels.
- No multi-column forms on mobile.
- No inline validation while typing (it punishes incomplete input).
- No fake success. If the request fails, show the error.
- No `alert()`, `confirm()`, or `prompt()`. Use the system's dialog or a toast.
- No disabled submit button that hides the reason.
- No required-field asterisk without a legend.
- No auto-focus on every page; only the first field of a dedicated form.
- No `autocomplete="off"` unless there is a real reason.

---

## 33. Tags, cards, lists, and tables

### Tags

| Property | Value |
|---|---|
| Height | 27px |
| Padding | 12px horizontal × 6px vertical |
| Radius | Full pill |
| Text | 12px / 500 / sentence case / no tracking |
| Fills | Primary, secondary, surface, inverted |
| Max visible | 3, then `+2` |

Tags are **metadata only**: status, category, plan, environment. Never a button, never navigation,
never a count of everything. Do not use tags to decorate a heading.

### Cards

| Type | Fill | Text | Use |
|---|---|---|---|
| **Surface** | Paper box / Ink box | Ink / Paper | Default content card |
| **Inverted** | Ink box / Paper box | Paper / Ink | One emphasis card per group |
| **Accent** | Forest / Moss | Paper / Ink | The single green card |
| **Gradient** | The field | Depends on card | The signature moment |

**Surface card:** 24px radius; padding 28px airy / 24px comfortable / 20px compact; no shadow, no
border. Content order: label (optional) →
focal content → rows → action.

**Inverted card:** same geometry, reversed tone. Use once per group. Do not fill a page with light
boxes on dark.

**Accent card:** one per group. Forest on light, moss on dark. Fixed text colour. No dimming on moss.
If it needs an action, use a **surface** or **inverted** button; never a primary/secondary button on
the same accent fill.

**Gradient card:** see §18. The only card with a shadow.

**One serif element per card.** Rows and labels are sans. Do not nest more than two card levels.

**Interactive cards:** no lift, no shadow. Hover reveals a trailing arrow and raises the title to
100%. Focus ring around the whole card. The card is a link or button with one action, not a container
with five clickable regions.

### List rows

| Property | Comfortable | Compact |
|---|---|---|
| Height | 56px | 44px |
| Radius | 12px | 12px |
| Padding | 16px | 12px |
| Text | 14px / 400 | 14px / 400 |
| Meta | 12px / 400 / 60% | 12px / 400 / 60% |
| Hover | Paper box / Ink box | Same |

Rows are separated by **space**, not lines. If a divider is needed, use 1px ink/8 and inset it to the
content edge. No zebra stripes. No row shadows.

### Tables

| Property | Value |
|---|---|
| Container | Card, 24px radius, no padding on the table |
| Header | 12px / 500 / uppercase / 0.14em / 50–60% |
| Row | 48px comfortable, 40px compact |
| Cell padding | 16px horizontal, 12px vertical |
| Divider | 1px ink/8, horizontal only |
| Numeric cells | Right-aligned, `tabular-nums` |
| Text cells | Left-aligned |
| Hover | Paper box / Ink box |
| Empty | A row with a 14px message and an action |

No vertical lines. No zebra stripes. No 3D. No rounded rows inside a table. Sticky header after 10
rows. Pagination or virtual scrolling after 25 rows. On mobile, allow horizontal scroll with a sticky
first column, or stack rows into labelled pairs; do not shrink below 14px.

### Key/value lists

- Label 12px / 500 / 60% above or left.
- Value 14px / 400 / 100%.
- 16–24px between pairs.
- Use a two-column grid at `sm`; one column on mobile.
- No borders. Space separates.

---

## 34. Navigation and overlays

### Top navigation

- Height 64px.
- Padding 24px → 40px at `sm`.
- Background: Paper / Ink. No blur. No glass.
- Logo left, links centre or right, primary action right.
- Links: 14px / 500, 60% at rest, 100% on hover, active accent pill.
- No border at rest. After scroll, a 1px ink/8 bottom border appears.
- Max 5 links. If more, group them in a menu.
- Mobile: logo + menu button (44×44); open a full-width sheet, not a cramped dropdown.

### Sidebar

- 280px (240px in settings).
- Same background as the page. A 1px ink/8 right border is enough.
- Section label: 12px / 500 / uppercase / 0.14em / 50%.
- Item: 40px height, 12px radius, 16px padding, 14px / 500.
- Active: Paper box / Ink box fill + accent text. Not a pill; pills are for controls.
- Hover: 60% → 100% text, no fill.
- Do not put a card inside a sidebar.

### Mobile bottom navigation

- 64px + safe area.
- 4–5 items maximum.
- 24px icon, 12px label.
- Active: accent. Inactive: 60%.
- Background Paper / Ink, 1px ink/8 top border.
- Do not use it for secondary actions; use a sheet.

### Breadcrumbs

- 12px / 400 / 60%.
- Separator: `/` or a 12px chevron, 8px gap.
- Current page 100%, not a link.
- Max 3 levels visible; collapse the middle.

### Pagination

- 40×40px controls, 12px radius.
- Active page: accent fill + fixed text.
- Previous/next with labels where space allows.
- Show "Page 2 of 8" at 12px / 60% on mobile.

### Modal / dialog

- Width 480px (640px complex), 24px radius, Paper / Ink.
- Padding 32px.
- Scrim: Ink 40% (light), Ink 70% (dark). No blur.
- Title: Newsreader 30px. Body 14px / 60%. Actions right-aligned.
- Close button 44×44, top right.
- No shadow. The scrim separates it.
- Enter: opacity + scale 0.97 → 1, 200ms ease-out.
- Focus trap, Escape closes, focus returns to the trigger.
- One modal at a time. Do not nest modals.
- Use a modal only for a focused task or an irreversible confirmation. For reversible actions, use an
  undo toast.

### Drawer / sheet

- 400px wide, full height, Paper / Ink.
- 24px radius on the leading corners only.
- 32px padding.
- Scrim same as modal.
- Enter: translateX(100%) → 0, 280ms ease-out.
- Focus trap, Escape, return focus.
- Use for filters, details, or a secondary task. Do not use it for primary navigation on desktop.

### Popover

- Paper / Ink box, 16px radius, 16px padding.
- 1px ink/10 or paper/10 border. No shadow.
- 8px offset from the trigger.
- `transform-origin` at the trigger.
- Enter: opacity + scale 0.97, 150ms.
- Close on outside click, Escape, or selection.
- Use for menus, date pickers, colour pickers, and short forms. Not for long content.

### Tooltip

- Inverted surface (Ink box on light, Paper box on dark).
- 12px radius, 10px × 12px padding, 12px / 400.
- Max width 240px.
- 6px offset, 300ms delay, dismiss on Escape.
- Use for an icon-only control or a truncated label. Never for essential information.

### Menu

- Paper / Ink box, 16px radius, 8px padding.
- Item 40px height, 12px radius, 14px text, 16px horizontal padding.
- Hover: Paper box / Ink box.
- Destructive item: 100% text + alert/trash icon, separated by an 8px gap and a 1px divider. No red.
- Keyboard: arrows, Enter, Escape, type-ahead.

### Command palette

- 640px, 16px radius, Paper / Ink, 1px border.
- Search input 48px, 16px text.
- Result rows 44px, 12px radius, 14px text, 16px icon.
- Group labels 12px / 50%.
- Enter selects, arrows move, Escape closes.

### Overlay prohibitions

- No nested modals.
- No modal on top of a drawer.
- No full-screen takeover for a simple confirmation.
- No `backdrop-filter` blur.
- No scroll behind an open overlay.
- No focus escaping the overlay.
- No overlay that cannot be closed with Escape.

---

## 35. Feedback, loading, and data

### Toast

- Inverted box: Ink box on light, Paper box on dark.
- 16px radius, 16px padding, max width 360px.
- 20px icon + 14px message + optional text action.
- Bottom right on desktop, bottom center on mobile, above the safe area.
- No shadow. The inverted tone separates it.
- Auto-dismiss after 5s for a simple confirmation; errors and toasts with an action persist until
dismissed. Pause the timer on hover/focus.
- `aria-live="polite"`; errors use `assertive`.
- Enter: opacity + translateY(8px), 200ms. Exit: 150ms.
- One toast at a time; stack up to three.

### Inline alert

- 16px radius, 16px padding, Paper box / Ink box (or inverted for strong).
- 20px icon, 14px / 500 title, 14px / 60% body, optional text link.
- Error uses the inverted box + 100% text + alert icon. No red.
- Do not use an alert for a field error; use the field's own error line.

### Empty state

- Newsreader 24px headline.
- 14px body at 60%, one or two sentences.
- One primary action.
- Optional 32px 1.5px line icon in accent.
- Left-aligned in a card, or centred only when it is the whole page.
- No giant illustration, no confetti, no emoji, no "Oops!".

### Error page

- Newsreader 48px headline: "This page is not here."
- 14px body at 60%.
- One primary action: "Go home" or "Try again".
- No illustration. No error code in the headline. Put the code in 12px meta if needed.

### Loading

- **Skeleton rows** for content: Paper box / Ink box, 12px radius, opacity pulse 60% → 100% over
  1.5s. No shimmer sweep.
- **Spinner**: 16px or 20px, 1.5px stroke, accent, 800ms linear.
- **Progress**: 8px track, accent fill, 500ms.
- Never a full-page spinner for a content area. Use skeletons that match the final layout.
- Keep the layout stable while loading. No content jumping in.
- If loading takes longer than 10s, show a message and a way out.

### Charts

| Element | Spec |
|---|---|
| Primary series | Forest (light) / Moss (dark) |
| Secondary series | Moss (light) / Forest (dark) |
| Tertiary series | Forest/Moss at 55% |
| Neutral series | Ink/Paper at 25% |
| Grid lines | Ink/Paper at 8% |
| Axis labels | 12px / 400 / 60%, tabular |
| Line | 2px, round caps |
| Dots | 6px |
| Area fill | 12% opacity, no gradient |
| Bars | 4px top corners, no shadow |
| Donut | 8px stroke, 20% track |
| Tooltip | Inverted surface, 12px radius, 12px text |

No 3D, no rainbow palettes, no gradient fills, no drop shadows, no animated chart entry on every
render. Animate a chart once when it first enters, 400ms, then leave it still.

**Data rules:** distinguish `0` from `—` (unknown). Align decimals. Use tabular numbers. Label units.
Do not truncate a number; abbreviate with a tooltip if space is tight.

---

## 36. Composition patterns

Use these as recipes, not templates. Each one is a way to avoid the generic default.

| Pattern | Composition | Avoid |
|---|---|---|
| **Hero with field** | 7-col serif statement + lead + one action; 5-col gradient panel with a floating card | Centred badge + gradient text + two equal buttons |
| **Feature split** | 5/7 image or UI fragment, 7/5 text; alternate sides | Three equal icon cards |
| **Metric band** | One serif 72 stat + two supporting stats + one line of context | Four identical KPI cards |
| **Settings section** | Label, 24px heading, 56px rows, control right | A card per setting |
| **Pricing** | 3 plans, one accent card, feature rows, one CTA per plan | Gradient "Most popular" badge, fake discounts |
| **FAQ** | 2-col: sticky heading + 6 rows with 1px dividers | Cards inside cards, accordions with shadows |
| **Footer** | 4 columns, label + links, bottom row 12px | Giant logo, newsletter popup |
| **Onboarding** | One decision per screen, 8px progress, one primary | Modal tour, confetti, fake progress |
| **Dashboard** | One hero metric, one chart, one list, one action | A wall of widgets |
| **Empty** | 24px serif, one sentence, one action | Illustration + "Oops!" + two buttons |

---

# Part VII — Motion and interaction

## 37. Motion

### The personality

**Paper, not rubber.** Motion is quiet, weighted, and quick. It confirms a press, explains a state
change, or preserves a spatial relationship. It never performs.

- No bounce on menus, cards, or text.
- No floating, drifting, or breathing decoration.
- No infinite loops.
- No scroll-jacking, no pinned text, no parallax on type.
- No custom cursors, cursor followers, or magnetic buttons.

A little bounce is allowed in exactly one place: a gesture that carried momentum (a drag release, a
sheet flick). That is physics, not decoration.

### Durations

| Interaction | Duration |
|---|---|
| Press / active | 100ms |
| Hover / colour | 150ms |
| Tooltip / popover | 150ms |
| Dropdown / menu | 180ms |
| Modal / dialog | 200ms |
| Page transition | 200–240ms |
| Drawer / sheet | 280ms |
| Toast enter | 200ms |
| Toast exit | 150ms |
| Progress fill | 500ms |
| Skeleton pulse | 1.5s loop |

UI motion stays **under 300ms**, except a drawer or a deliberate page transition. A 400ms dropdown
feels broken even if it looks smooth.

### Easing

```css
:root {
  --ease-enter: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-move: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-exit: cubic-bezier(0.4, 0, 0.2, 1);
}
```

- **Enter:** `--ease-enter`.
- **Move / reposition:** `--ease-move`.
- **Exit:** `--ease-exit`.
- **Spinner / progress:** linear.

Do not use the browser's `ease` or `ease-in-out` defaults. Do not use `ease-in` for an entrance; it
delays the first frame, which is the frame the user is watching.

### Springs

Use a spring only for something the user can touch or drag. Defaults:

| Interaction | Damping | Response |
|---|---|---|
| Move / reposition | 1.0 | 0.4 |
| Drawer / sheet | 1.0 | 0.3 |
| Momentum flick | 0.8 | 0.4 |

- Animate from the **current on-screen value**, never from the logical target.
- Carry the release velocity into the spring.
- Never lock input during a transition.
- Reversing a gesture must reverse the motion, not finish it first.

CSS transitions cannot be grabbed mid-flight. For drag, use a spring library (Motion, Framer Motion,
or a small custom spring). For everything else, CSS is enough. Do not add an animation library for a
fade.

### What moves

- `opacity`
- `transform` (translate, scale, rotate)
- `color` / `background-color`

Do not animate `width`, `height`, `top`, `left`, `margin`, `padding`, `box-shadow`, `filter`, or
`backdrop-filter`. Do not use `transition: all`.

### Hover and press

- Buttons: `opacity 0.90` on hover, `scale(0.98)` on active, 100ms.
- Links: opacity/colour, underline on hover.
- Cards: no lift, no shadow. An interactive card reveals an arrow and raises its title to 100%.
- Rows: background shifts to the box colour, 150ms.
- Do not scale images on hover. Do not tilt cards.

### Scroll

- One reveal per section at most: opacity + 8px translate, 400ms, 60ms stagger between items.
- Content must be visible without JavaScript and without scrolling. Do not hide the page until the
  observer runs.
- No scroll-jacking. No full-page snap. No horizontal scroll hijack.
- No parallax on text. No parallax on the gradient. The field is static.
- Respect `prefers-reduced-motion`.

### Page transitions

- 200ms fade. No slide between unrelated pages.
- A shared element is allowed only when there is a real spatial relationship (a card opening into a
  detail view).
- Do not animate the whole page on every route change. It gets in the way.

### Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Then add targeted overrides so useful feedback remains:

- Replace slides and scales with a 150ms opacity change.
- Remove parallax, autoplay, and looping animation.
- Keep progress bars and loading indicators, but make them static or slow.
- Never remove focus or state feedback.

### Performance

- Animate only compositor-friendly properties.
- Use `will-change` sparingly, and remove it after the animation.
- Avoid animating blur, filters, and large shadows.
- Test on a low-end phone, not just a desktop browser.
- A janky animation is worse than no animation. If it drops frames, cut it.

---

## 38. Interaction states and accessibility

### The state matrix

| Component | Default | Hover | Active | Focus-visible | Disabled | Loading |
|---|---|---|---|---|---|---|
| Button | Fill | 90% opacity | 98% scale | 2px accent ring | 40% | Spinner, same width |
| Text link | Accent | 70% + underline | 100% | 2px ring | 40% | — |
| Input | Surface | No change | — | 2px accent ring | 40% | — |
| Checkbox | Surface + 1px border | Border 30% | 98% scale | 2px ring | 40% | — |
| Toggle | Track | Slight tone | — | 2px ring | 40% | — |
| Tab | 60% text | 100% | 98% scale | 2px ring | 40% | — |
| Row | Transparent | Box fill | 98% | 2px inset ring | 40% | Skeleton |
| Card (interactive) | Box | Arrow appears | 99% | 2px ring | 40% | Skeleton |
| Modal | Scrim | — | — | Trap | — | — |

If a state is missing, the component is unfinished.

### Focus

- **Always visible.** Never `outline: none` without a replacement.
- `outline: 2px solid var(--focus); outline-offset: 2px;`
- On dark, the accent is moss; on light, forest.
- On an accent-filled control, the 2px offset creates a gap, so the ring remains visible.
- Do not rely on the pointer state alone. Use `:focus-visible` for keyboard focus, and keep a
  `:focus` fallback where support is uneven.
- Buttons and cards use a 2px offset; inputs may use offset 0 so the ring hugs the field.
- The focus ring is not a shadow and not a border. It sits outside the element.

### Targets

- 44×44px minimum on touch.
- 40×40px minimum on desktop.
- If the visual control is smaller (a 20px checkbox), extend the hit area with a pseudo-element.
- Never overlap two hit areas.
- Keep 8px between adjacent targets.

### Keyboard

- Every interactive element is reachable by Tab.
- Logical order: top to bottom, left to right.
- Enter/Space activate buttons and links.
- Arrow keys move within tabs, menus, radio groups, and grids.
- Home/End jump to the first/last item in a group.
- Escape closes overlays and cancels a drag.
- Focus is trapped in a modal and returns to the trigger on close.
- A skip link is the first focusable element.
- No keyboard traps.
- No custom key handlers that break browser shortcuts.

### Semantics

- Use `<button>` for actions, `<a>` for navigation, `<input>`/`<form>` for forms, `<dialog>` or an
  accessible primitive for modals.
- Never a `<div onClick>`.
- One `<h1>` per page. Do not skip heading levels.
- Use `<nav>`, `<main>`, `<header>`, `<footer>`, `<section>` with labels where useful.
- Use `<table>` for tabular data, with `<caption>` and `scope`.
- Use `<ul>`/`<ol>` for lists, not a stack of divs.
- Use `<label for>` and connect help/error text with `aria-describedby`.
- Use `aria-invalid` and `aria-errormessage` on invalid fields.
- Use `aria-live="polite"` for toasts and results; `assertive` for errors.
- Use `aria-pressed` / `aria-checked` / `aria-selected` correctly.
- Decorative icons: `aria-hidden="true"`. Standalone icon buttons: `aria-label`.
- Images: meaningful `alt`, or `alt=""` when decorative. Always set width/height to prevent layout shift.
- Set `<html lang="en">` (or the correct language).

### Content and colour

- Never use colour alone to convey meaning. Pair with text, icon, or position.
- Links in body copy are underlined, not just green.
- Errors have an icon and a sentence, not just a ring.
- Charts have labels and a legend, not just colour.
- Placeholders are not labels.
- Disabled controls are identifiable, not invisible.

### Zoom and reflow

- Support 200% text zoom without clipping or overlap.
- Reflow at 320px without horizontal scrolling (except data tables and code).
- Use `rem` for type and spacing.
- Do not use fixed heights that clip text.
- Test at 320px, 375px, 768px, 1024px, 1440px.

### Motion and media

- Respect `prefers-reduced-motion`.
- No autoplay audio. Video autoplay only if muted and essential, with a pause control.
- No flashing above 3Hz.
- Captions for video.
- No `user-scalable=no` and no `maximum-scale=1`.

### Touch

- 16px minimum input text to prevent iOS zoom.
- No hover-only actions. Provide a visible or long-press alternative.
- Respect safe areas with `env(safe-area-inset-*)`.
- Do not hijack pull-to-refresh or horizontal swipe.
- Sticky actions sit above the safe area and do not cover content.

---

# Part VIII — Content and anti-slop

## 39. Microcopy and data integrity

The voice is in §4. This section is about **truth**.

> ### Hard rule: never ship mock data to production.
>
> No fake users, orders, metrics, activity, testimonials, logos, ratings, reviews, or "recent activity"
> feeds. Demo data belongs in Storybook, tests, screenshots, or a seeded development environment
> behind an explicit flag that is **off** in production.
>
> If the real data is not ready, ship an honest **empty**, **loading**, or **error** state. A blank
> state is correct. A fabricated one is a lie.

### What counts as mock data

| Mock | Why it is not allowed |
|---|---|
| `John Doe`, `jane@example.com` in a shipped component | It looks like a real customer and is not |
| `12,480 users` with no query behind it | It invents scale |
| Fake avatars from a placeholder service | It invents people |
| Fake customer logos | It invents trust |
| Fake testimonials or ratings | It invents proof |
| Fake activity: "Sam edited this 2m ago" | It invents behaviour |
| Fake urgency: "Only 2 seats left" | It manipulates |
| Fake live dots or status | It invents real-time data |
| Lorem ipsum in a shipped page | It is unfinished |
| A disabled "Coming soon" button presented as a feature | It hides that the feature does not exist |

### The four data states

Every data view must design all four:

1. **Loading** — skeletons that match the final layout. No layout shift.
2. **Empty** — a 24px serif headline, one sentence, one action.
3. **Error** — what happened, how to fix it, a retry action. No red; use the inverted box and an icon.
4. **Partial** — show what exists, label what is missing, do not block the page.

The fifth state is **zero**: a real `0` is not the same as unknown `—`. Show the difference.

### Real content rules

- **Long names, emails, URLs, and titles must wrap or truncate gracefully.** Use `overflow-wrap:
  anywhere` for emails and URLs; use line clamp + a tooltip for titles. Test a 60-character name and a
  100-character email.
- **Do not invent sample content in components.** Pass real data in. If a prop is missing, render an
  empty state, not a hardcoded example.
- **Escape and sanitise user content.** Never inject raw HTML from a user.
- **Do not log PII.** No emails, tokens, or full request bodies in the console or analytics.
- **Dates:** absolute for anything important ("18 Nov 2026"); relative for recent activity ("2m ago"),
  and switch to absolute after 7 days.
- **Numbers:** locale-consistent separators, tabular figures, units labelled, decimals aligned.
- **Truncation:** never truncate a value that changes a decision (price, total, date, status). Let it
  wrap or give it more room.

### Production basics

These are not style preferences. They are the difference between a demo and a product.

| Rule | Requirement |
|---|---|
| Build | Test the **production build**, not just the dev server |
| Copy | No lorem ipsum, no TODO copy, no "Lorem", no "John Doe" |
| Links | No `href="#"`, no dead links, no dead buttons |
| Buttons | Every button does something or is honestly disabled with a reason |
| Console | No errors, no warnings you ship, no debug `console.log` |
| Dialogs | No `alert()`, `confirm()`, or `prompt()` |
| Images | Real dimensions, `alt`, no broken files, no 404s |
| Layout | No horizontal scroll, no clipped text, no overlap at 320px |
| Zoom | 200% text zoom works; zoom is not disabled |
| Motion | Reduced motion respected; no autoplay audio; no flashing |
| Popups | No popup on load, no exit-intent modal |
| Consent | No pre-checked boxes, no hidden opt-out, no dark patterns |
| Pricing | No hidden fees, no fake discounts, no fake scarcity |
| Cancellation | As easy as sign-up; no confirmshaming |
| External links | `rel="noopener noreferrer"` with `target="_blank"` |
| Security | No secrets in client code; sanitise user content |
| SEO | Unique title, description, canonical, OG image, semantic headings |
| 404 | A real 404 page with a way home |
| Assets | Favicon, touch icon, no missing files |
| Performance | LCP < 2.5s, CLS < 0.1, INP < 200ms on a mid-range phone |
| Progressive enhancement | Core content and navigation work without JavaScript |

### The honesty test

Read the screen as if you were the customer. Would you feel misled if you found out the numbers,
quotes, or activity were invented? If yes, remove them.

---

## 40. The anti-AI-slop catalogue

Slop is not a colour, a font, or a card. **Slop is a choice made by reflex rather than for the
product.** It is the default that appears when no one decided.

The bar: **if another AI, given the same prompt, would produce substantially the same screen, the
screen is generic.** Not different for its own sake — different because it came from this product,
this content, and this task.

### The tells, and what to do instead

| Tell | Why it reads generated | Replace with |
|---|---|---|
| Purple / indigo / blue mesh, glows | The default "AI" palette | The one green field, or a solid surface |
| Gradient text | Decoration pretending to be hierarchy | Solid ink/paper + opacity |
| Glassmorphism cards | Trend applied without a layering model | Tonal boxes and one shadow |
| Emoji as icons | Cheap, inconsistent, inaccessible | 1.5px line icons |
| Three equal feature cards with icon tiles | The default feature section | 7/5 or 5/7 editorial sections with real UI |
| Centred hero: badge, huge headline, two buttons, orbs | The default landing page | Left-aligned hero, one action, one field |
| An uppercase eyebrow above every section | Decoration, not hierarchy | Labels only for real groups |
| Pills on everything | Shape used as a substitute for hierarchy | Radius scale; pills for controls and tags |
| Six identical bento cards | Filling a grid instead of composing | One anchor, varied spans, one empty area |
| Fake logos, metrics, testimonials | Invented proof | Real proof, or omit it |
| Everything fades up on scroll | Motion as proof of life | One reveal per section, or none |
| Vague copy ("Elevate your workflow") | Interchangeable language | Specific verbs, objects, and outcomes |
| Icon + heading + paragraph, repeated | A template, not a composition | Vary the composition; use real content |
| Giant radii on small elements | Trend without a scale | 24/16/12/6/pill |
| Shadows on every card | Depth without a model | One shadow, only on the gradient |
| Neon accent in dark mode | "Dark mode" as a filter | The same palette, roles swapped |
| Stock photo of people at laptops | Generic trust signal | Real product, real team, or nothing |
| "New ✨" badge, fake urgency | Manufactured excitement | A plain tag, a real date |
| Rainbow charts | Colour without meaning | Forest/moss/opacity series |
| Lorem ipsum / John Doe | Placeholder shipped as product | Real content or an honest empty state |
| Six different fonts / weights | No system | Two families, 400/500 |

### The five tests

Run these before you call a screen done.

#### 1. The swap test

Replace the product name and the logo with another company's. Does the page still work unchanged? If
yes, it is generic. The content, composition, and details should belong to this product.

#### 2. The squint test

Blur your eyes or step back. Can you still see the hierarchy? Is there one focal point? Is anything
harsh, jumping, or competing? If yes, fix the hierarchy before adding anything.

#### 3. The signature test

Point to **five specific elements** where this brand appears: the paper tone, the serif line, the
forest fill, the grain field, the label style, the 24px card. "The overall feel" does not count.

#### 4. The removal test

Remove the element. Does meaning, state, action, hierarchy, or brand character survive? If yes, leave
it removed. If something is genuinely lost, make the smallest correction. Do not replace it with a
new effect.

#### 5. The token test

Read the CSS variables and class names aloud. Do they sound like this product, or like any template?
`--paper`, `--ink`, `--forest`, `--moss`, `--field` belong here. `--gray-700`, `--surface-2`,
`--brand-primary` do not.

### Two before / after examples

**Hero**

- *Generic:* centred badge "Now in beta ✨", 72px gradient headline "Elevate your workflow", two
  equal buttons, three floating orbs.
- *Brand:* left-aligned Newsreader statement at 60px, one 16px lead, one primary action + one text
  link, a 5-column gradient panel with a floating paper card showing a real product moment.

**Features**

- *Generic:* "Everything you need" + three equal cards, each with a rounded icon tile, a 20px
  heading, and two lines of copy.
- *Brand:* a 7/5 split. Left: a real UI fragment (an inbox row, a chart, a settings row). Right: a
  short serif heading, one specific paragraph, one text link. Alternate the side for the next feature.

### The one-sentence rule

If you cannot explain why an element is there — what it communicates, what it changes, or what it
makes possible — remove it. The brand is built on what remains.

---

# Part IX — Implementation

## 41. Design tokens

Use these tokens. Do not hardcode a hex, a radius, or a duration in a component.

```css
:root {
  /* Core palette */
  --color-ink: #121213;
  --color-ink-box: #1f1f21;
  --color-paper: #faf9f6;
  --color-paper-box: #f0efe9;
  --color-forest: #2d6b44;
  --color-moss: #80b579;

  /* RGB helpers for opacity */
  --ink-rgb: 18 18 19;
  --paper-rgb: 250 249 246;

  /* Gradient */
  --grad-base: #2d6b44;
  --grad-accent-green: #9dc672;
  --grad-accent-pink: #f5b3be;
  --grad-accent-orange: #f7b380;

  /* Radii */
  --radius-card: 24px;
  --radius-inner: 16px;
  --radius-control: 12px;
  --radius-checkbox: 6px;
  --radius-pill: 9999px;

  /* Layout */
  --container: 1152px;
  --gutter: 24px;
  --gutter-sm: 40px;
  --card-padding: 28px;
  --grid-gap: 16px;
  --section-gap: 48px;
  --section-gap-lg: 56px;
  --page-top: 64px;
  --page-bottom: 80px;

  /* Type */
  --font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-serif: "Newsreader", Georgia, "Times New Roman", serif;

  /* Motion */
  --ease-enter: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-move: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-exit: cubic-bezier(0.4, 0, 0.2, 1);

  /* The one shadow */
  --shadow-float:
    0 30px 60px -20px rgba(18, 18, 19, 0.4),
    0 8px 20px -8px rgba(18, 18, 19, 0.15);
}

/* Semantic roles, light */
[data-theme="light"] {
  --bg: var(--color-paper);
  --surface: var(--color-paper-box);
  --surface-inverted: var(--color-ink-box);
  --on-surface-inverted: var(--color-paper);
  --text: rgb(var(--ink-rgb));
  --text-secondary: rgb(var(--ink-rgb) / 0.7);
  --text-tertiary: rgb(var(--ink-rgb) / 0.6);
  --text-label: rgb(var(--ink-rgb) / 0.5);
  --text-placeholder: rgb(var(--ink-rgb) / 0.4);
  --accent: var(--color-forest);
  --on-accent: var(--color-paper);
  --accent-alt: var(--color-moss);
  --on-accent-alt: var(--color-ink);
  --border: rgb(var(--ink-rgb) / 0.1);
  --focus: var(--color-forest);
}

/* Semantic roles, dark */
[data-theme="dark"] {
  --bg: var(--color-ink);
  --surface: var(--color-ink-box);
  --surface-inverted: var(--color-paper-box);
  --on-surface-inverted: var(--color-ink);
  --text: rgb(var(--paper-rgb));
  --text-secondary: rgb(var(--paper-rgb) / 0.7);
  --text-tertiary: rgb(var(--paper-rgb) / 0.6);
  --text-label: rgb(var(--paper-rgb) / 0.5);
  --text-placeholder: rgb(var(--paper-rgb) / 0.4);
  --accent: var(--color-moss);
  --on-accent: var(--color-ink);
  --accent-alt: var(--color-forest);
  --on-accent-alt: var(--color-paper);
  --border: rgb(var(--paper-rgb) / 0.1);
  --focus: var(--color-moss);
}
```

### Tailwind 4 theme

The project uses Tailwind 4. Map the tokens once; then use semantic classes.

```css
@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Newsreader", Georgia, serif;

  --color-ink: #121213;
  --color-ink-box: #1f1f21;
  --color-paper: #faf9f6;
  --color-paper-box: #f0efe9;
  --color-forest: #2d6b44;
  --color-moss: #80b579;

  --radius-card: 1.5rem;
  --radius-inner: 1rem;
  --radius-control: 0.75rem;
  --radius-checkbox: 0.375rem;

  --shadow-float:
    0 30px 60px -20px rgba(18, 18, 19, 0.4),
    0 8px 20px -8px rgba(18, 18, 19, 0.15);

  --ease-enter: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-move: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-exit: cubic-bezier(0.4, 0, 0.2, 1);
}
```

Use `text-ink/70` rather than a new grey. Use `bg-paper-box` rather than `bg-[#F0EFE9]`. Use
`rounded-card` rather than `rounded-[24px]`.

### Component recipes

```css
/* Display */
.serif {
  font-family: var(--font-serif);
  font-optical-sizing: auto;
  font-variation-settings: "opsz" 96;
  font-weight: 430;
  letter-spacing: -0.02em;
}

/* Button base */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 42px;
  padding: 12px 24px;
  border-radius: var(--radius-pill);
  font: 500 14px/1 var(--font-sans);
  transition: opacity 150ms var(--ease-enter), transform 100ms var(--ease-enter);
}
.btn:hover { opacity: 0.9; }
.btn:active { transform: scale(0.98); }
.btn:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}
.btn:disabled { opacity: 0.4; pointer-events: none; }
.btn-lg { height: 48px; padding: 14px 28px; }
.btn-sm { height: 34px; padding: 10px 18px; }
.btn-icon { position: relative; width: 40px; height: 40px; padding: 0; }
.btn-icon::after { content: ""; position: absolute; inset: -2px; }

.btn-primary { background: var(--accent); color: var(--on-accent); }
.btn-secondary { background: var(--accent-alt); color: var(--on-accent-alt); }
/* Surface works only on a box or inverted surface, not on the same-colour page. */
.btn-surface { background: var(--bg); color: var(--text); }
.btn-inverted { background: var(--surface-inverted); color: var(--on-surface-inverted); }
.btn-link {
  height: auto;
  padding: 0;
  background: transparent;
  color: var(--accent);
}
.btn-link:hover { opacity: 0.7; }

/* Label. Use --text-tertiary (60%) when the label is functional. */
.label {
  font: 500 12px/1 var(--font-sans);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-label);
}

/* Tag */
.tag {
  display: inline-flex;
  align-items: center;
  height: 27px;
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  font: 500 12px/1 var(--font-sans);
  background: var(--surface);
  color: var(--text);
}

/* Card */
.card {
  border-radius: var(--radius-card);
  background: var(--surface);
  color: var(--text);
  padding: var(--card-padding);
}
.card-inner {
  border-radius: var(--radius-inner);
  background: var(--bg);
  padding: 16px;
}

/* Input */
.input {
  width: 100%;
  height: 48px;
  padding: 14px 16px;
  border: 0;
  border-radius: var(--radius-control);
  background: var(--bg);
  color: var(--text);
  font: 400 14px/1.4 var(--font-sans);
}
.input::placeholder { color: var(--text-placeholder); }
.input:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 0;
}
.input[aria-invalid="true"] {
  outline: 2px solid var(--text);
  outline-offset: 0;
}

/* The one shadow */
.grad-card { box-shadow: var(--shadow-float); }
```

The gradient recipes are in §15. Do not duplicate them. If you recompose the field, keep the fixed
constraints in §15 and the principles in §16.

---

## 42. Implementation rules

### Use the system

- **Tokens over literals.** No raw hex, no random radius, no arbitrary duration.
- **Existing components over new ones.** If a button exists, use it; do not hand-roll a second one.
- **Native HTML first.** `<button>`, `<a>`, `<input>`, `<dialog>`, `<details>`.
- **Accessible primitives for complex widgets.** Use a trusted headless library for dialog, menu,
  combobox, tabs, and tooltip. Do not hand-roll keyboard behaviour.
- **One styling system.** If the project uses Tailwind, do not add CSS-in-JS for one component.

### Data

- **No mock data in production.** Demo data behind an explicit flag, off by default.
- **All four states.** Loading, empty, error, partial.
- **Real content in components.** No hardcoded sample users or metrics.
- **Escape and sanitise** user content.
- **No PII in logs or analytics.**
- **Error boundaries.** A render error shows a recoverable state, not a blank page.

### Content resilience

- Test long names, emails, URLs, titles, and non-Latin text.
- Test zero, one, and 10,000 items.
- Test missing fields and broken image URLs.
- Test a slow network and an offline state.
- Use `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs.
- Use `font-variant-numeric: tabular-nums` on dynamic numbers.
- Never use fixed heights that clip text. Use `min-height`.

### Images and icons

- Real product images, real team images, or nothing. No generic stock people at laptops.
- Responsive `srcset`/`sizes`; width and height set; lazy load below the fold.
- Alt text for meaning; `alt=""` for decoration.
- One line-icon family, 1.5px stroke, 16/20/24px, `currentColor`.
- No icon fonts, no emoji, no two-tone icons.

### Fonts

- Preconnect; `display=swap`; only Inter 400/500 and Newsreader 430.
- Do not load unused weights.
- Do not let a font swap cause layout shift; match the fallback metrics where possible.

### Performance

- LCP < 2.5s, CLS < 0.1, INP < 200ms on a mid-range phone.
- Keep the initial JS small. No GSAP or a physics library for a fade.
- Use CSS transitions for simple state changes. Use a spring only for gesture-driven motion.
- Optimise images; do not ship a 4MB hero.
- Avoid animating filters, blur, and large shadows.
- Test on a real phone, not only a desktop browser.

### Quality gates

- Production build passes; no console errors.
- No 404 assets, no broken links, no dead buttons.
- Keyboard-only pass; screen-reader spot check.
- 200% zoom; 320px width; dark mode.
- `prefers-reduced-motion` pass.
- Real data or honest empty state.

### Security and privacy

- No secrets in client code.
- Do not log tokens, emails, or request bodies.
- External links: `rel="noopener noreferrer"`.
- No `javascript:` URLs.
- Sanitise user HTML; never `dangerouslySetInnerHTML` with untrusted input.
- Analytics only with consent where required; no pre-checked consent.

### SEO and metadata

- Unique `<title>` (50–60 characters) and description (140–160).
- Canonical URL.
- One `<h1>`.
- Open Graph image 1200×630.
- Semantic landmarks.
- A real 404 page.
- Sitemap and robots if the site is public.

### Do not

- Do not use `alert`, `confirm`, or `prompt`.
- Do not use `transition: all`.
- Do not remove focus outlines without a replacement.
- Do not hide critical content on mobile.
- Do not use `position: absolute` to dodge layout flow.
- Do not use negative margins to undo parent padding.
- Do not use `!important` except in the reduced-motion reset.
- Do not add a second UI kit, icon set, or typeface.
- Do not ship a page that only works with JavaScript if the content could be static.

---

# Part X — Quality

## 43. Definition of done

A screen is done when every item below is true. If any item fails, fix it before shipping.

### Brand

- [ ] There is one obvious focal point.
- [ ] There is one signature moment (field, serif statement, stat, or accent card).
- [ ] The screen is roughly 60% neutral ground, 30% tonal structure, 10% green.
- [ ] No colour outside the six core and three gradient-only splashes.
- [ ] The gradient appears at most once, at panel scale.
- [ ] Serif is used only at 24px+ for display; sans carries every control.
- [ ] No legacy v1/v2 hex values.

### Layout

- [ ] Spacing is on the 4px grid (except the named exceptions).
- [ ] Container is 1152px with 24/40px gutters.
- [ ] Cards use 24/16/12/6/pill radii only.
- [ ] The grid has an anchor and varied spans; it is not six equal cards.
- [ ] No horizontal scroll at 320px.
- [ ] Text and images do not overlap or clip at 320, 768, 1024, or 1440px.
- [ ] Nothing critical is hidden on mobile.

### Type

- [ ] Only the type scale is used; no 13/18/20/28/40px one-offs.
- [ ] Serif uses `opsz 96`, weight 430, `-0.02em`.
- [ ] Inter uses only 400/500.
- [ ] Body lines are 60–70 characters; display lines are 15–30.
- [ ] Numbers in tables and metrics are tabular.
- [ ] Headings are balanced; no orphans in short headings.
- [ ] No centred paragraphs, justified text, or gradient text.

### Colour and contrast

- [ ] Forest fills use Paper text; moss fills use Ink text.
- [ ] Moss is never text on paper; forest is never text on ink.
- [ ] Text on moss is never dimmed.
- [ ] Functional labels are 60% or stronger.
- [ ] Placeholders are never the only label.
- [ ] The screen has been checked in light and dark mode.
- [ ] No red, blue, purple, cyan, or added grey.

### Components

- [ ] Every control has default, hover, active, focus-visible, disabled, and loading states.
- [ ] Focus is visible on every interactive element.
- [ ] Touch targets are 44×44px (40px minimum on desktop).
- [ ] No dead buttons, no `href="#"`, no fake success.
- [ ] Modals trap focus, close on Escape, and return focus.
- [ ] Tables, lists, and forms have empty, loading, and error states.
- [ ] Cards are not nested more than two levels.

### Content and data

- [ ] **No mock data in the production build.**
- [ ] No lorem ipsum, `John Doe`, placeholder logos, or invented metrics.
- [ ] Every number comes from real data or is clearly labelled as an example.
- [ ] Empty, loading, error, and partial states are designed.
- [ ] Long names, emails, and titles wrap or truncate gracefully.
- [ ] Copy follows §4: plain, specific, sentence case, no hype, no emoji.
- [ ] No fake testimonials, ratings, urgency, or discounts.

### Motion

- [ ] UI motion is under 300ms (except drawers/page transitions).
- [ ] Only transform, opacity, and colour are animated.
- [ ] No scroll-jacking, no parallax on text, no infinite loops.
- [ ] Content is visible without JavaScript and without scrolling.
- [ ] `prefers-reduced-motion` is respected.
- [ ] The animation has been viewed at 0.25× speed and does not stutter.

### Accessibility

- [ ] Keyboard-only pass works, with a visible focus ring.
- [ ] Every icon-only button has an `aria-label`.
- [ ] Images have appropriate alt text.
- [ ] Form fields have visible labels and connected error text.
- [ ] Colour is never the only signal.
- [ ] 200% text zoom works.
- [ ] No flashing, no autoplay audio, no disabled zoom.
- [ ] Toasts and errors are announced with `aria-live`.

### Production

- [ ] Production build passes; no console errors.
- [ ] No 404 assets, broken links, or missing favicon.
- [ ] Meta title, description, canonical, and OG image are set.
- [ ] The 404 page exists and has a way home.
- [ ] External links use `rel="noopener noreferrer"`.
- [ ] No secrets or PII in client code or logs.
- [ ] LCP < 2.5s, CLS < 0.1, INP < 200ms.
- [ ] Core content and navigation work without JavaScript.
- [ ] No dark patterns, pre-checked consent, or hidden fees.

### Anti-slop

- [ ] The swap test passes: the page does not work for a different brand.
- [ ] The squint test passes: hierarchy is visible and nothing is harsh.
- [ ] You can point to five specific brand elements.
- [ ] The removal test has been applied to every decorative layer.
- [ ] The token test passes: the names belong to this product.

---

## 44. Quick reference

### Colour

| Token | Hex | Light | Dark |
|---|---|---|---|
| Ink | `#121213` | Text, inverted box | Background |
| Ink box | `#1F1F21` | Inverted box | Box |
| Paper | `#FAF9F6` | Background | Text, inverted box |
| Paper box | `#F0EFE9` | Box | Inverted box |
| Forest | `#2D6B44` | Primary fill, accent text | Secondary fill |
| Moss | `#80B579` | Secondary fill | Primary fill, accent text |
| Accent green | `#9DC672` | Gradient only | Gradient only |
| Accent pink | `#F5B3BE` | Gradient only, 75% | Gradient only, 75% |
| Accent orange | `#F7B380` | Gradient only, 75% | Gradient only, 75% |

**Fixed pairs:** Forest + Paper text. Moss + Ink text. Never reverse them.

**The field:** one per view, green-dominant, large panel only, static. Grain 0.35 overlay, 2px blur at
contrast 1.2, pink and orange at 75%. Geometry is open within those constraints. Reference CSS in §15,
principles in §16.

### Type

| Role | Font | Size | Weight |
|---|---|---|---|
| Page title | Newsreader | 48 → 60 | 430 |
| Section | Newsreader | 36 → 48 | 430 |
| Statement | Newsreader | 30 | 430 |
| Small headline | Newsreader | 24 | 430 |
| Stat | Newsreader | 56 → 72 | 430 |
| Lead | Inter | 16 | 400 |
| Body | Inter | 14 | 400 |
| Meta | Inter | 12 | 400 |
| Label | Inter | 12 uppercase, .14em | 500 |
| Tag | Inter | 12 | 500 |
| Button | Inter | 14 | 500 |

Serif = display only, 24px+. Sans = everything functional.

### Space and shape

| Value | Use |
|---|---|
| 4px | Base unit |
| 8px | Rhythm |
| 12–16px | Component gaps, grid |
| 24–32px | Group spacing |
| 48–56px | Section gap |
| 64 / 80px | Page top / bottom |
| 1152px | Container |
| 24 / 40px | Gutters |
| 24px | Card radius |
| 16px | Inner card, floating card |
| 12px | Input, row |
| 6px | Checkbox |
| Pill | Button, tag, toggle, tab |

### Motion

| Action | Value |
|---|---|
| Press | 100ms |
| Hover | 150ms |
| Popover | 150ms |
| Dropdown | 180ms |
| Modal | 200ms |
| Drawer | 280ms |
| Enter easing | `cubic-bezier(0.23, 1, 0.32, 1)` |
| Move easing | `cubic-bezier(0.77, 0, 0.175, 1)` |
| Exit easing | `cubic-bezier(0.4, 0, 0.2, 1)` |

### Ten things to remember

1. **Paper and ink carry the information. Green carries the meaning. The field carries the feeling.**
2. **One focal point, one signature moment, one primary action.**
3. **Forest + Paper. Moss + Ink. Never reverse the pair.**
4. **Serif for display, 24px and up. Inter for everything you touch.**
5. **Use space before borders, borders before shadows, and only one shadow.**
6. **One gradient, large, grainy, green. Never a chip, never animated.**
7. **Labels are 12px uppercase at 50–60%, not decoration above every section.**
8. **No mock data in production. Empty is honest. Fake is not.**
9. **Every state is designed; every focus ring is visible.**
10. **If another AI would make the same screen, make a more specific decision.**

### The last check

Open the page at 320px and 1440px. Toggle dark mode. Tab through it. Turn on reduced motion. Read
the copy aloud. If it still feels calm, clear, and specific, it is ready.

---

*End of DESIGN-V2.md — Edition 2, brand v3.*
