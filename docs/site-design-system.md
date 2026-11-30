# Site Design System

> A practical reference for keeping new pages, components, and artwork recognisably part of Sadab Munshi’s site.
>
> **Source of truth:** [`tailwind.config.ts`](../tailwind.config.ts) holds the tokens and [`src/app/globals.css`](../src/app/globals.css) holds the shared component behaviour. When implementation and this guide differ, follow the code and update this document in the same change.

## 1. Design character

The site is **Botanical Editorial**: calm, warm, personal, and learning-led rather than glossy or corporate.

Use these qualities as the decision filter:

- **Quietly curious** — one clear idea, room to think, no visual noise.
- **Editorial, not ornamental** — generous type and paper-like space do most of the work.
- **Human and tactile** — soft paper tones, fine linework, small imperfect details.
- **Grounded, not boastful** — avoid dashboard aesthetics, loud gradients, or portfolio-showcase bravado.
- **One intentional accent** — terracotta signals action or attention; it is never background decoration everywhere.

## 2. Colour palette

| Token | Hex | Use it for | Do not use it for |
| --- | --- | --- | --- |
| `alabaster` | `#F7F5EF` | Main warm-bone page canvas | High-contrast text |
| `paper` | `#FCFBF8` | Raised panels and card interiors | A second page background system |
| `forest` | `#243029` | Primary ink, headings, solid buttons | Large decorative colour fields |
| `forest-soft` | `#4A564E` | Body copy and secondary content | Tiny, low-contrast metadata |
| `forest-mute` | `#6E7B72` | Dates, captions, eyebrow labels | Long-form body copy |
| `clay` | `#DDD4C6` | Quiet secondary surfaces | Primary calls to action |
| `clay-soft` | `#F0EDE6` | Soft fills and media fallbacks | Main text |
| `stone` | `#E5E1D6` | Hairline borders and dividers | Strong outlines |
| `sage` | `#8C9A84` | Restrained decorative tint | A competing interactive accent |
| `terracotta` | `#BC6449` | Hover, focus, active and link emphasis | Multiple simultaneous decorative elements |
| `terracotta-deep` | `#9F5238` | Accent text on light surfaces | Large text blocks |
| `terracotta-soft` | `#F4E6DC` | Subtle accent-tint surfaces | Main canvas |

### Colour rules

1. Start on `alabaster`; place elevated content on `paper`.
2. Use `forest` for the strongest text and controls, then step down through `forest-soft` and `forest-mute`.
3. Terracotta is the **only locked interactive accent**. Reuse it for links, focus rings, active states, and one small visual gesture in an illustration.
4. Sage and clay are supporting neutrals. They must not compete with terracotta.
5. Avoid pure black, cool white, neon colour, high-saturation gradients, or heavy black shadows.

## 3. Typography

| Role | Font | Current scale / treatment |
| --- | --- | --- |
| Display headings | Newsreader | `display-xl` 60/1.06, `display-lg` 44/1.08, `display-md` 32/1.15, `display-sm` 24/1.25; slightly negative tracking |
| Body and UI | Manrope | `body-lg` 18/1.7, `body-md` 16/1.65, `body-sm` 14/1.55 |
| Metadata and code | Geist Mono | `caption` 11/1.4 with uppercase and letter spacing; `code` 14/1.6 |

### Type rules

- Use **Newsreader** for page titles, card titles, quotes, and editorial moments; it should feel considered, never decorative for decoration’s sake.
- Use **Manrope** for all practical UI, summaries, labels that need ordinary sentence case, and readable body text.
- Use **Geist Mono** sparingly for dates, categories, eyebrow labels, metadata, and small technical details.
- Headlines use `text-wrap: balance`; do not force awkward manual line breaks for a screenshot.
- Italic Newsreader may receive terracotta emphasis through `.italic-accent` or an `em` inside `.headline-serif`.
- Keep body copy at `body-md` or larger. Do not reduce essential copy to caption size.

## 4. Layout and spacing

| Token / rule | Value | Use |
| --- | --- | --- |
| Page container | `max-w-page` = 80rem / 1280px | Main page width |
| Page gutters | 24px mobile, 32px `md`, 48px `lg` | `.container-page` |
| Reading column | `max-w-content` = 768px; prose ≈ 68ch | Articles and long-form content |
| Base rhythm | 4, 8, 12, 16, 24, 32, 40, 48, 64, 96, 128px | Compose gaps and padding from this scale |
| Page breathing room | 192px section token when needed | Major section separation only |

### Layout rules

- Let empty space communicate calm. A new visual element needs a reason, not just a place to fill.
- Use one obvious visual hierarchy per section: eyebrow (optional), heading, supporting copy, action.
- Keep measures readable. Long-form prose stays in the centered content column.
- Confirm a composition at narrow mobile, tablet, and desktop widths before treating it as final.
- Avoid horizontally scrolling content. `body` deliberately clips accidental sideways overflow as a safety net, not as permission to create it.

## 5. Surfaces, borders, and shape

The recurring surface is a **double bezel**:

```tsx
<div className="shell">
  <div className="panel">…</div>
</div>
```

- `.shell`: 28px outer rounding, a faint forest tray and ring.
- `.panel`: 20px inner rounding, warm `paper`, and a fine inset highlight.
- Inputs use 16px radii; chips and buttons are pills.
- The arch shape belongs to the portrait motif only. Do not reuse it as a generic card shape.
- Borders are `stone` and quiet. Let nesting and spacing create depth before adding a shadow.
- Shadows are forest-hued and heavily diffused; never use a harsh black drop shadow.

## 6. Actions and states

| Level | Pattern | Notes |
| --- | --- | --- |
| Primary | `.btn-primary` / `.btn-primary-sm` | Forest pill with a small nested arrow circle |
| Secondary | `.btn-ghost` | Quiet outlined pill |
| Tertiary | `.link-quiet` | Text link with a small animated arrow |
| Inline | `.link-inline` | Underlined text with terracotta hover state |

- Pill shapes mean **interactive controls only**. Do not use them to decorate headings or static content.
- Use sentence case for buttons and links.
- Active, hover, and focus states move toward terracotta rather than inventing another accent.
- Preserve the visible focus language: `ring-2 ring-terracotta ring-offset-2 ring-offset-alabaster`.

## 7. Motion and interaction

- Motion should be slow, low-amplitude, and purposeful: a gentle lift, reveal, arrow drift, or line movement.
- Shared timing: spring `cubic-bezier(0.32, 0.72, 0, 1)`; organic `cubic-bezier(0.22, 1, 0.36, 1)`.
- Cards may use `.card-lift` (subtle upward lift) rather than a new hover language.
- Scroll-in content uses `.reveal`; stagger only modestly.
- Every custom animation must remain understandable with `prefers-reduced-motion: reduce`; the site already collapses CSS motion for that preference.
- Do not use bouncing, spinning UI, fast flashes, parallax overload, or animation that conveys essential information only through motion.

## 8. Accessibility and quality bar

Before merging UI work, check:

- [ ] Primary text, controls, focus states, and semantic headings are present and readable.
- [ ] Terracotta is not the only way a state is communicated.
- [ ] The page works at 320px wide without horizontal overflow.
- [ ] Hover-only information remains available on touch devices.
- [ ] New visible interface text is added to English, Bengali, and Hindi translations.
- [ ] Images have useful alt text; decorative imagery is intentionally treated as decorative.
- [ ] `npm run build` and `git diff --check` pass.

## 9. Fast decision guide

**Add it** when it makes the content clearer, warmer, or easier to use.

**Leave it out** when it is merely more polished, more colourful, more animated, or more “portfolio-like.”

When in doubt, use a warm paper surface, deep forest type, one terracotta emphasis, a serif heading, and more space—not more decoration.
