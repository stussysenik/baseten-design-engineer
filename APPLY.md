# Ashby application guide — field by field

Ashby’s form filters on three things: **relevance** (does the work match the
responsibilities line by line), **specificity** (named artifacts, not adjectives),
and **signal density** (links a reviewer can click in 30 seconds). This file maps
each role to exactly what to paste where.

Deploy this repo somewhere public first (Vercel: `vercel --prod`), then replace
`https://baseten-submission.vercel.app` with the real URL.

## All roles — portfolio links block (paste into “Website / Portfolio”)

```
https://baseten-submission.vercel.app — 7 artifacts, one design system:
01 Homepage concept (WebGL hero) · 02 Launch page (scroll-linked WebGL, benchmarks)
03 Web system (extracted tokens) · 04 Experiment backlog (live variant lab)
05 Motion language (easings, storyboard) · 06 Campaign (OOH/social/events)
07 Console concept (deployments UI + ⌘K)
Tokens extracted from baseten.co production CSS; provenance in DESIGN-SYSTEM.md.
```

## 1 · Design Engineer, Brand ($190–240K)

**Headline / summary.** “Design engineer. I rebuilt your marketing site’s design
system from its production CSS — then shipped 4 pages on it, including two WebGL
scenes.”

**Work samples (Ashby lets you add links — use all slots).**

| Slot | Link | One-line framing |
| --- | --- | --- |
| 1 | `/launch/inference-stack` | Launch page: scroll-linked R3F scene, interactive benchmarks, spec sheet. Concept→production. |
| 2 | `/` | Homepage concept: instanced-shader WebGL hero, 236ms button system, live counters. |
| 3 | `/system` | The system itself: every token with provenance, button matrix, easing visualiser. |
| 4 | `/experiment` | Growth partnership: live variant lab + shipped/killed log with guardrails. |

**“Why Baseten” (short answer field).** Reference specifics: the 236ms button, the
sage ramp, the rv-block reveal, DatoCMS-shaped content model in `src/lib/content.ts`.
Say: “I want the website to be the best developer site on the internet, and I’d
rather iterate it weekly than redesign it yearly.” That sentence is quoted almost
verbatim from the posting — mirroring the posting’s language is what passes both
human and keyword screens.

**Screening-call prep.** Be ready to: explain why the display leading is tighter
than the size (88/80); defend Archivo/Chivo as stand-ins; walk through the R3F
shader in one minute; name three experiments you’d run in month one (see
`/experiment`).

## 2 · Motion Designer, Brand ($190–240K)

**Work samples.**

| Slot | Link | Framing |
| --- | --- | --- |
| 1 | `/motion` | Proposed motion language: 5 principles, plotted easings, hero choreography score, launch-film storyboard, 3 scales. |
| 2 | `/launch/inference-stack#stack` | Scroll-linked WebGL architecture narrative — motion that explains the machine. |
| 3 | `/` | Hero field: the reveal slabs as a living request wave. No generic AI visuals anywhere. |
| 4 | `/campaign/latency` | Same idea re-timed for OOH/social/events — scale as a parameter. |

**“Why Baseten”.** Lead with the anti-generic-AI-visuals line from the posting and
point at the shader code: every visual depicts the actual product. Mention the
muted/greyscale/2× test from `/motion`.

## 3 · Brand Designer ($100–175K)

**Work samples.**

| Slot | Link | Framing |
| --- | --- | --- |
| 1 | `/campaign/latency` | Full campaign: OOH boards with placement rules, social kit, booth wall, copy bank, employer-brand module. |
| 2 | `/system` | Systems-not-assets judgment: tokens, usage rules (“no blue”, “pink in 32×16 blocks only”). |
| 3 | `/launch/inference-stack` | Launch partnership with PMM/engineering: narrative, benchmarks, spec sheet, FAQ. |
| 4 | `/` | Craft baseline: type scale, grid, restraint. |

**“Why Baseten”.** “I build systems, then I spend the budget the system saves on
the moments that matter — launches, billboards, booths.” Cite the copy bank
headlines; they’re written to be quoted.

## 4 · Product Designer ($225–290K)

**Work samples.**

| Slot | Link | Framing |
| --- | --- | --- |
| 1 | `/product/console` | Deployments console: live table, ⌘K palette, detail drawer with histograms, replica economics. Same tokens as marketing. |
| 2 | `/system` | Pattern thinking: one system across marketing + product surfaces. |
| 3 | `/experiment` | Ambiguity → hypothesis → test → log. Product judgment with receipts. |
| 4 | `/launch/inference-stack#benchmark` | Making complex numbers legible without flattening them. |

**“Why Baseten”.** “I prototype early, pair with engineers, and measure. The console
is a working prototype, not a mock — filter it, sort it, open the drawer, hit ⌘K.”

## Keyword checklist (all roles)

Ashby + human screeners scan for: React, Next.js, TypeScript, Tailwind, WebGL,
Three.js / R3F, shaders, motion, design systems, DatoCMS, developer-focused,
experiments / conversion, typography, responsive, Figma-to-production, ownership,
craft. Every one of those words appears truthfully in this repo or the answers
above. Do not add tools you cannot demo — everything claimed here runs in the
build.
