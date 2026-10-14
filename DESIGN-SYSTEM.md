# Baseten Web Design System — extracted reference

Every value below was pulled directly from the production CSS bundles at
`https://www.baseten.co/_next/static/css/*.css` (Tailwind v3, namespaced palette).
Nothing here is invented. The portfolio rebuilds this system token-for-token.

---

## 1. Typefaces

| Role | Family | Weights | Source |
| --- | --- | --- | --- |
| Display / UI | **Neue Alte Grotesk** | 400, 600 | `_next/static/media/55f24f58….woff2`, `a829acde….woff2` |
| Label / eyebrow / button | **Chivo Mono** | 300, 400 (+ italics) | `68d67927….ttf`, `7deb3b18….ttf`, `dce9a563….ttf`, `9be533b8….ttf` |

Utilities: `.font-neue { font-family: var(--font-neue-alte-grotesk) }`,
`.font-mono { font-family: var(--font-chivo-mono) }`.

Metric overrides (the fallback is Arial, rescaled so layout doesn't shift):

```
NeueAlteGrotesk Fallback → ascent 83.74%  descent 22.04%  size-adjust 107.23%
chivoMono Fallback       → ascent 71.49%  descent 19.01%  size-adjust 131.49%
```

Every eyebrow, button, badge and metric label on the site is **Chivo Mono,
uppercase**. That's the single most recognisable typographic move.

---

## 2. Colour — the `b-` namespace

Five families. `-200` is the page surface, `-700`/`-800` are ink, `bgreen-500` is
the only saturated colour on the site and it is rationed.

### b-bgreen — brand green
| Token | Hex |
| --- | --- |
| `100` | `#F4FEF9` |
| `200` | `#D1FAE2` |
| `300` | `#75F1A8` |
| `500` | `#19E76E` ← primary accent |
| `700` | `#0F8B42` |
| `800` | `#0A5C2C` |

### b-dgreen — dark green (dark surfaces)
| Token | Hex |
| --- | --- |
| `500` | `#00B86B` |

### b-pink
| Token | Hex |
| --- | --- |
| `100` | `#FFF6FF` |
| `500` | `#FFA9FD` ← secondary accent, used in ~32×16 blocks only |
| `600` | `#CC87CA` |

### b-fills — surfaces & ink
| Token | Hex | Use |
| --- | --- | --- |
| `100` | `#FFFFFF` | page background |
| `200` | `#F5F8F4` | card / section surface |
| `700` | `#0E0E0E` | dark surface |
| `800` | `#000000` | primary button fill |

### b-grey — pure neutral ramp
| Token | Hex |
| --- | --- |
| `100` | `#E6E6E6` |
| `200` | `#CCCCCC` |
| `300` | `#B3B3B3` |
| `500` | `#666666` |
| `600` | `#4D4D4D` |
| `700` | `#333333` |

### b-neutral — the sage ramp (this is the brand's quiet signature)
| Token | Hex |
| --- | --- |
| `100` | `#F0F5EE` |
| `200` | `#E1EADD` |
| `300` | `#CDDCC7` |
| `400` | `#B9C6B3` |
| `500` | `#A4B09F` |
| `600` | `#909A8B` |
| `700` | `#676E64` |
| `800` | `#525850` |

> Sage + one green accent is why the site reads *infrastructural* rather than
> *SaaS-blue*. Do not introduce a blue. The only blue on the site (`#2176FF`)
> appears in error states and nothing else.

---

## 3. Type scale

Custom `text-r-*` utilities. Note display line-heights are **tighter than the font
size** — 88px type on an 80px leading. That compression is the whole personality
of the headlines and must be preserved.

### ≥768px
| Token | Size | Leading | Tracking | Weights |
| --- | --- | --- | --- | --- |
| `text-r-h0` | 88px | 80px | -0.02em | 600 |
| `text-r-h1` | 64px | 70px | -0.03em | 400, 600 |
| `text-r-h2` | 48px | 60px | -0.03em | 400, 600 |
| `text-r-h3` | 32px | 44px | -0.04em | 400, 600 |
| `text-r-h4` | 24px | 32px | -0.02em | 400, 600 |
| `text-r-h5` | 18px | 24px | 0 | 400, 600 |
| `text-r-hero-subheading` | 28px | 32px | -0.02em | 400 |
| `text-r-pl` | 22px | 30px | 0 | 400, 600 |
| `text-r-pm` | 18px | 26px | 0 | 400, 600 |
| `text-r-detail` | 16px | 20px | -0.02em | 400, 600 |
| `text-r-label-l` | 16px | 24px | -0.02em | 400 |
| `text-r-label-m` | 14px | 18px | -0.02em | 400 |
| `text-r-ps` | 16px | 24px | 0 | 400 |

### <768px
| Token | Size | Leading | Tracking |
| --- | --- | --- | --- |
| `text-r-h0-mobile` | 60px | 64px | -0.03em |
| `text-r-h1-mobile` | 44px | 48px | -0.03em |
| `text-r-h2-mobile` | 34px | 40px | -0.02em |
| `text-r-h3-mobile` | 22px | 26px | -0.02em |
| `text-r-h4-mobile` | 20px | 22px | -0.02em |
| `text-r-h5-mobile` | 16px | 18px | 0 |
| `text-r-pl-mobile` | 16px | 24px | 0 |
| `text-r-pm-mobile` | 14px | 24px | 0 |
| `text-r-label-mobile-l` | 14px | 24px | -0.02em |
| `text-r-label-mobile-m` | 12px | — | -0.02em |
| `text-r-detail-mobile` | 14px | 24px | -0.02em |

Homepage h1 is special-cased: `text-r-h0-mobile` until `1150px`, then `text-r-h0`.

---

## 4. Layout

```css
.grid-layout {
  grid-template-columns: repeat(12, 1fr);
  column-gap: 24px;
  max-width: 1296px;
}
```

Gutter is `px-4` (16px) at every breakpoint. Hero copy sits in
`col-span-full lg:col-span-6`. Section headings cap at `max-w-[856px]`, body copy
at `max-w-[400px]`.

---

## 5. Radius

`0 · 2px · 4px · 6px · 8px · 9999px` — that's it. The site is essentially
square-cornered. `rounded-md` (6px) is the largest radius used on anything
structural. Corners are a signal: sharp = system, round = decoration.

---

## 6. Motion

| Token | Value | Where |
| --- | --- | --- |
| Button | `236ms cubic-bezier(0.5, 0.2, 0.4, 1)` | every CTA |
| Hero reveal | `618ms cubic-bezier(0, 0.6, 0.5, 1)` | nav fade, hero |
| Highlight | `800ms ease-in-out 300ms both` | green marker `background-size: 0→100%` |
| Line reveal | 1.2s | grid rules drawing in |
| Marquee | continuous linear | customer logo rail |
| Micro | `150ms ease-linear` | arrow nudge |

**The signature interaction** — every button on the site:

```html
<a class="… bg-b-fills-800 text-b-fills-100 outline outline-1 outline-b-fills-800
          hover:outline-b-bgreen-500 hover:text-b-fills-800 …">
  <span class="relative overflow-hidden flex gap-3 px-4 py-3 …">
    <span class="absolute inset-0 bg-b-bgreen-500"
          style="transform:translateY(100%)"></span>
    <span class="relative z-10">Get started</span>
  </span>
</a>
```

An outline (not a border), a green slab parked 100% below, and a `translateY`
on hover so the slab slides up *over* the black fill while the label inverts.
The whole thing lives on one transition.

**The hero reveal** — 128×32 `#19E76E` and 32×16 `#FFA9FD` blocks scale in from
`left`/`right` at three breakpoints (`rv-block-1/2/3`) as the H1 lands. Small,
fast, flat-coloured rectangles. It reads like a terminal drawing itself.

**The green highlight** — `::after` slab behind inline text, `h-[100%]`,
`w-[calc(100%+1.5rem)]`, `left-0`, `-translate-x-[1.5rem]` so it bleeds past the
gutter of the text. Animated with `background-size: 0 100% → 100% 100%`.

---

## 7. Component patterns

**Eyebrow chip**
```
inline-flex px-2 pt-1 pb-1 font-mono uppercase
border border-b-neutral-600 bg-b-fills-200 text-b-neutral-700 rounded-none
```

**Product card**
```
grid-cols-1 md:grid-cols-2 p-6 md:p-10 bg-b-fills-200   ← square, no border
```

**Grid rules** — absolutely positioned, `pointer-events-none`, `!px-4`, sitting
*above* the content (`z-40`) at very low opacity: vertical lines pinned to the
12 column tracks. They make the whole page read as a technical drawing.

**Arrow** — 24×24, `stroke-width 1.5`, path `M9 6L15 12L9 18`,
`group-hover:translate-x-[5px]` over `150ms ease-linear`.

**Footer** — `lg:flex-row lg:justify-between lg:items-end`. Testimonial avatars
are 32px circles; the card itself is not.

---

## 8. Content model

Content is DatoCMS. Blocks are discrete typed models rendered by a switch, not a
free-form richtext field. `src/lib/content.ts` in this repo mirrors that shape.