# Blog Cover Animation Standard

> Use this guide whenever making a future blog “GIF.” In this project, that means an **animated blog cover**, delivered as an animated **WebP** rather than a `.gif` file.
>
> The title, date, excerpt, and “New” label are rendered by the site. The artwork supplies one quiet visual idea; it does not need to carry the article’s typography.

## 1. The non-negotiable technical contract

Current covers establish the production baseline:

| Requirement | Standard |
| --- | --- |
| Delivery format | Animated WebP (`.webp`) |
| Canvas | **1200 × 675 px** (16:9) |
| Animation | **45 frames** at **7/100 second** per frame, about **3.15 seconds** total |
| Loop | Seamless, infinite loop |
| Transparency | Allowed; existing assets use RGBA WebP |
| Location | `public/images/blog/<post-slug>.webp` |
| Frontmatter path | `coverImage: "/images/blog/<post-slug>.webp"` |
| Runtime behaviour | `next/image` is deliberately `unoptimized`, so animation is preserved |

All current animated covers are 1200 × 675 WebPs with this frame cadence. Keep new covers on that baseline unless the rendering code is intentionally changed and this document is updated in the same change.

### Why WebP, not GIF?

Animated WebP gives the site the existing visual quality and substantially better file efficiency than a GIF. You may create in a GIF-capable design tool, but export the website asset as animated WebP. Do not silently swap a working animated WebP for a flattened PNG or a heavyweight GIF.

### File-size target

- Aim for **under 1.25 MB**.
- Treat **1.5 MB** as a review threshold, not a goal.
- Simplify the motion, palette, or texture before allowing a larger asset.
- A static PNG may be kept as an optional review/poster asset, but the `coverImage` frontmatter should continue to reference the animated WebP.

## 2. How the site crops the artwork

The listing and article renderers use an approximately **16:8.2** display frame (`aspect-[16/8.2]`) with centered `object-cover` and a resting scale of **1.12**. Cards expand slightly to 1.16 on hover.

That means the 16:9 source is intentionally cropped and gently zoomed in the UI.

### Safe composition area

- Keep the essential subject within the **central 80% of the canvas**.
- Leave roughly **10% clear at the left and right** and **15% clear at the top and bottom** for the crop/zoom buffer.
- Never place a face, hand, key line, or visual reveal at the outer edge.
- Check both the full-width featured card and a standard two-column card; the same cover is used in both.
- The first frame must still make sense as a still image.

The browser provides the rounded card framing. Do **not** bake rounded corners, a page border, a browser window, a button, or site navigation into the asset.

## 3. Visual language

Each cover should look like a small moving editorial illustration: tactile, sparse, and concept-led.

### Core recipe

1. Start with a warm paper-like field: `#F7F5EF` (alabaster), `#FCFBF8` (paper), or a quiet clay tint.
2. Draw with fine charcoal/deep-forest linework: `#243029` or a softened near-charcoal.
3. Choose **one visual metaphor** for the post: a thread, window, column, scribble, chair, scale, page, wave, or other simple object.
4. Add one restrained terracotta event: `#BC6449` / `#9F5238` as a thread, underline, glow, wave, spark, or small filled shape.
5. Keep generous negative space and a lightly textured, human-made feeling.

### Supporting colours

| Role | Preferred colours |
| --- | --- |
| Background | `#F7F5EF`, `#FCFBF8`, `#F0EDE6` |
| Ink / outline | `#243029`, `#4A564E` |
| Muted detail | `#6E7B72`, `#8C9A84`, `#DDD4C6` |
| Single accent | `#BC6449`, `#9F5238`, `#F4E6DC` |

### Do

- Use low-saturation, warm colours.
- Prefer hand-drawn linework, quiet collage, pencil-like marks, paper grain, or restrained cut-paper shapes.
- Make the motion feel like a thought arriving: a line drawing itself, a thread moving, a light shifting, a form opening, or a small element drifting.
- Let one subject or relationship carry the idea.
- Keep visual density low enough that the cover reads at thumbnail size.

### Do not

- Put the article title, date, “New” badge, CTA, logo, or navigation into the animation.
- Use neon, cool blue gradients, glossy 3D renders, stock-photo collage, or app/dashboard UI.
- Use multiple competing accent colours.
- Use a hard black frame unless the concept specifically requires a very restrained editorial crop.
- Add jump cuts, strobe effects, rapid camera moves, or motion that feels promotional.
- Depend on motion to explain the subject; animated cover media is not paused by the site’s CSS reduced-motion rule.

## 4. Motion standard

The movement should be noticeable only after a moment—calm enough to sit behind reading, but alive enough to reward attention.

| Property | Standard |
| --- | --- |
| Duration | About 3.15 seconds |
| Frame count | 45 frames |
| Cadence | 7/100 sec per frame (about 14 fps) |
| Loop | Infinite and visually seamless |
| Complexity | One main movement, optionally one smaller supporting movement |
| Easing feel | Gentle, organic, no abrupt start or stop |

Good motions include a terracotta thread slowly travelling, a scribble resolving, a curtain shifting, a page line appearing, or a soft fill changing position.

Before export, scrub the final-to-first transition. If the reset is visible, alter the ending, add a hold, or use a reversible motion rather than accepting a jump.

## 5. Publish workflow

1. Choose a kebab-case slug, for example `making-space-for-better-questions`.
2. Create the animation at **1200 × 675 px** using the palette and safe area above.
3. Export an animated WebP as:

   ```text
   public/images/blog/making-space-for-better-questions.webp
   ```

4. Add the matching frontmatter to the MDX post:

   ```mdx
   ---
   title: "Making Space for Better Questions"
   date: "2026-11-23"
   modified: "2026-11-23"
   readingTime: "4 min read"
   excerpt: "A short card summary."
   description: "A search-friendly summary of the article."
   coverImage: "/images/blog/making-space-for-better-questions.webp"
   published: true
   ---
   ```

5. Confirm the artwork is clear in the newest featured card, ordinary index card, article cover, and a narrow phone viewport.
6. Run the checks below before committing.

## 6. Review checklist

### Artwork

- [ ] 1200 × 675 px animated WebP
- [ ] 45 frames, 7/100 sec per frame, seamless loop
- [ ] Under 1.25 MB where practical; reviewed if above 1.5 MB
- [ ] Key art lives inside the safe area
- [ ] One clear concept, quiet first frame, no embedded UI/text
- [ ] Warm paper base, deep-forest/charcoal linework, one terracotta emphasis
- [ ] No visual information exists only in the animation

### Site integration

- [ ] Filename exactly matches the kebab-case post slug
- [ ] `coverImage` points to `/images/blog/<slug>.webp`
- [ ] Existing cover assets were not cropped, re-encoded, or replaced unnecessarily
- [ ] Image alt text comes from the post title and remains meaningful
- [ ] `npm run build` passes
- [ ] `git diff --check` passes
- [ ] The cover is checked at mobile and desktop widths without unintended crop or overflow

## 7. Useful source files

- Blog metadata and file conventions: [`src/lib/posts.ts`](../src/lib/posts.ts)
- Blog listing rendering and crop treatment: [`src/app/blog/BlogContent.tsx`](../src/app/blog/BlogContent.tsx)
- Article cover rendering and social metadata: [`src/app/blog/[slug]/page.tsx`](../src/app/blog/[slug]/page.tsx)
- Global colour and typography tokens: [`tailwind.config.ts`](../tailwind.config.ts)
- Wider visual rules: [`docs/site-design-system.md`](./site-design-system.md)

If a future layout changes the cover ratio, scale, render format, or motion treatment, revise this document before adding new artwork so the visual standard remains deliberate.
