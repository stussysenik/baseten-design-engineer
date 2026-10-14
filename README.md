# Baseten design submission — 7 artifacts, 1 system

An unsolicited application for Baseten’s brand-team roles, built the way the
postings ask the team to work: own it end to end, treat the site as a product,
ship systems not assets, and never use a generic AI visual.

**Status: all routes build clean (`tsc`, `eslint`, `next build`). Screenshots in
`screenshots/`.**

## The thesis

Baseten’s marketing site already has a distinctive system — sage neutrals, one
rationed green, mono uppercase labels, square corners, a 236ms button, reveal slabs,
and display type set tighter than its leading. So instead of inventing a new look,
this repo **extracts the real one from the production CSS** (`DESIGN-SYSTEM.md`
carries the provenance for every token) and then does the job on top of it: four
brand-role artifacts plus the shared system, experiment harness and console.

## Artifact map

| # | Route | Role it serves | What it proves |
| --- | --- | --- | --- |
| 01 | `/` Homepage concept | Design Engineer | WebGL hero (instanced shader), signature button, proof band, full narrative |
| 02 | `/launch/inference-stack` | Design Engineer | Scroll-linked R3F stack, interactive benchmarks, code sample, spec sheet, FAQ |
| 03 | `/system` | All — systems thinking | Rebuilt tokens: colour, type, buttons, easings, layout — each with provenance |
| 04 | `/experiment` | Design Engineer × Growth | Live variant lab, shipped/killed log, guardrails |
| 05 | `/motion` | Motion Designer | Motion language: principles, plotted easings, hero score, storyboard, 3 scales |
| 06 | `/campaign/latency` | Brand Designer | OOH boards, social kit, booth wall, copy bank, employer brand |
| 07 | `/product/console` | Product Designer | Deployments UI: live table, ⌘K palette, drawer, same tokens as marketing |

Supporting docs: `COMPANY.md` (values, day-to-day, language), `APPLY.md`
(Ashby field-by-field guide per role), `DESIGN-SYSTEM.md` (token provenance).

## Stack (matches the postings)

Next.js 15 · React 19 · TypeScript strict (`noUncheckedIndexedAccess`,
React-Compiler-safe) · Tailwind v4 (`@theme` tokens) · R3F + raw GLSL ·
Motion · DatoCMS-shaped typed content (`src/lib/content.ts`).

## Run it

```bash
npm install
npm run typecheck && npm run lint && npm run build
npm start
node scripts/shoot.mjs   # screenshots + console-error check, all routes
```

## Decisions worth defending (interview cheat sheet)

1. **Extraction over invention.** The fastest way to show taste inside a brand is to
   reproduce its constraints exactly — then spend novelty where it compounds
   (WebGL, experiments, motion language).
2. **The hero is the product diagram.** The reveal slabs become a request wave;
   the launch page’s stack lights in scroll order. Nothing decorative.
3. **One transition per element.** 236ms `cubic-bezier(0.5, 0.2, 0.4, 1)` everywhere
   interactive. Constraint reads as confidence.
4. **Licensed fonts get stand-ins, not piracy.** Archivo/Chivo, metric-documented,
   swappable in one file.
5. **Illustrative data is labelled.** Every invented number says so (`/experiment`).
   Engineers inspect elements; trust is the conversion lever.
