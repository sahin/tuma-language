# Tuma Language Website — Design Brainstorm

<response>
<text>
## Idea A: Monastic Manuscript

**Design Movement:** Medieval scriptorium meets Swiss modernism — the tension between ancient handwritten knowledge and cold precision.

**Core Principles:**
- Extreme contrast between a heavy serif display face and a hairline mono body
- Parchment-warm off-white background with deep ink-black text
- Horizontal rules and vertical margin lines as structural ornament
- Every section feels like a page from an illuminated codex

**Color Philosophy:**
- Dominant: warm vellum `#F5EFE0`
- Ink: near-black `#1A1208`
- Accent: oxidized vermilion `#C0392B` for suffix highlights
- Subtle: aged gold `#B8860B` for decorative rules

**Layout Paradigm:**
- Single wide column with a fixed left margin rule (like a notebook)
- Section numbers in the margin, content offset to the right
- Pull-quotes floated hard left, breaking the column edge

**Signature Elements:**
- Large drop-caps at the start of every major section
- Thin horizontal rules with a centered diamond glyph as dividers
- Suffix pills rendered in vermilion on parchment

**Interaction Philosophy:**
- Hover on a suffix pill reveals its harmonized meaning in a floating tooltip
- Scroll-triggered ink-draw line animation for section dividers

**Animation:**
- Page load: text fades in line by line, like ink drying
- Scroll reveal: sections slide up with a 200ms stagger

**Typography System:**
- Display: Playfair Display (heavy, high contrast serif)
- Body: IBM Plex Mono (hairline, technical, cold contrast)
- Labels: Playfair Display SC (small caps)
</text>
<probability>0.07</probability>
</response>

<response>
<text>
## Idea B: Brutalist Language Lab

**Design Movement:** Digital brutalism — raw, unapologetic, built like a scientific instrument.

**Core Principles:**
- Zero decoration; every element earns its place by function
- Stark black on white with a single neon accent
- Oversized type as the primary visual element
- Grid lines are visible, not hidden

**Color Philosophy:**
- Background: pure white `#FFFFFF`
- Text: pure black `#000000`
- Accent: electric lime `#BFFF00` — the one color, used sparingly for the most important interactive elements
- Borders: black, 2px, no radius

**Layout Paradigm:**
- Asymmetric two-column grid: left column is 30% wide with large section numbers, right column holds content
- Tables are full-bleed, bordered, with alternating row tints
- Hero is typographic only — a massive word stack, no images

**Signature Elements:**
- Section numbers in 120px black numerals bleeding into the margin
- Suffix cards with hard black borders and lime hover fill
- A fixed top bar showing the current section number

**Interaction Philosophy:**
- Click a suffix card to copy it — lime flash confirms the copy
- Hover states are instant, no easing — brutalism has no patience for softness

**Animation:**
- Page load: single wipe from left to right, 300ms
- No scroll animations — content is simply there

**Typography System:**
- Display: Space Grotesk (bold, geometric, slightly quirky)
- Body: Space Mono (monospaced, technical)
- Numbers: Space Grotesk 900 weight
</text>
<probability>0.06</probability>
</response>

<response>
<text>
## Idea C: Stone & Light — Minimal Lapidary

**Design Movement:** Lapidary minimalism — the aesthetic of text carved into stone, then illuminated by a single beam of light. Inspired by the way ancient inscriptions communicate permanence and clarity.

**Core Principles:**
- Vast negative space; text is the monument
- Warm stone-grey background with near-black text
- Suffix blocks are the only colored elements — each one a different facet of meaning
- Asymmetric layout with a strong left anchor

**Color Philosophy:**
- Background: warm stone `oklch(0.96 0.008 80)` — not white, not grey, but the color of limestone
- Text: deep charcoal `oklch(0.18 0.01 60)`
- Suffix accent: terracotta `oklch(0.62 0.12 40)` — warm, earthy, ancient
- Muted: `oklch(0.75 0.01 80)` for secondary text

**Layout Paradigm:**
- Left-anchored: a tall vertical rule on the left edge of the content area acts as a spine
- Section headers are left-aligned, large, and set in a wide-tracking display font
- Content is indented from the left rule, creating depth
- Tables are borderless except for a single bottom rule per row

**Signature Elements:**
- Suffix pills: terracotta background, white text, zero border-radius (rectangular, like a stamp)
- Large section letters (S, G, P for Sounds, Grammar, Philosophy) as background watermarks
- A sticky left-side progress indicator showing how far down the page you are

**Interaction Philosophy:**
- Hover on any suffix pill: it expands slightly and shows the full harmonized meaning inline
- Smooth scroll to sections via a fixed left-side nav

**Animation:**
- Page load: the left vertical rule draws downward over 600ms, then content fades in
- Scroll: sections slide in from the left with a 40px offset, 400ms ease-out

**Typography System:**
- Display: Cormorant Garamond (elegant, high-contrast, classical — feels carved)
- Body: Lato (clean, neutral, readable — feels modern)
- Mono: JetBrains Mono for code/suffix examples
</text>
<probability>0.09</probability>
</response>

---

## Chosen Direction: **Idea C — Stone & Light (Lapidary Minimalism)**

This direction best serves the Tuma language's identity: ancient in spirit (like all language), precise in structure (like Turkish grammar), and minimal in form (like the language itself). The stone aesthetic communicates permanence and universality — qualities a constructed language aspires to.
