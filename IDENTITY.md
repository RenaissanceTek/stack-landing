# IDENTITY.md — stack-landing

## What This Is

**Name:** stack-landing
**Type:** Marketing + SEO content site for Stack (peptide protocol platform)
**Stack:** Next.js 14 (app router) + Tailwind CSS + TypeScript
**Deploy target:** Replit (via GitHub import) → eventually Vercel/custom domain
**Status:** v1 build in progress — 2026-04-18

---

## Purpose

Drive Google traffic to Stack via SEO-optimized content on peptide protocols, then convert visitors to app users (waitlist signup → app install).

## Core sections (v1)

1. **Hero** — headline, subhead, primary CTA (Get the app / Join waitlist).
2. **Why Stack** — 3 differentiators vs existing trackers (protocol library, community outcomes, best reconstitution math).
3. **Popular stacks preview** — cards for 4 stacks (BPC-157 + TB-500 recovery, Semaglutide weight loss, GHK-Cu skin, CJC-1295/Ipamorelin).
4. **How it works** — 3 steps (pick stack, log shots, see results vs community).
5. **Waitlist form** — email capture (POST to `/api/waitlist` — for v1 just log/store to file).
6. **Footer** — compliance disclaimer, not medical advice, contact.

## SEO targets (v1 metadata)

- Home: "Stack — Peptide Protocol Tracker & Community Outcomes"
- Protocol pages: `/protocols/bpc-157`, `/protocols/semaglutide`, etc. (seed 2-3 in v1)

---

## Non-negotiables

- **No medical advice.** All dosing content cites sources and is labeled "reference / educational."
- **No GLP-1 prescription claims.** Never suggest we provide Rx. "Talk to a licensed provider."
- **No "research use only" vendor links** on the landing page (saves that for a later affiliate section once we're clear on compliance).
- **Mobile-first.** Majority of traffic will be mobile.
- **Fast.** Lighthouse score >90 on mobile performance.

---

## File conventions

- `app/` — Next.js app router pages
- `components/` — reusable UI
- `content/stacks.ts` — seeded protocol data (shared shape with stack-app if possible)
- `public/` — static assets
- `.replit` + `replit.nix` — Replit config
