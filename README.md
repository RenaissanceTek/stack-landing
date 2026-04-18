# stack-landing

Marketing and SEO landing page for Stack, a peptide protocol tracker.

## Getting started

```
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy on Replit

Click the green Run button. Replit picks up `.replit` and `replit.nix`.

## Tech stack

- Next.js 14 (app router)
- TypeScript (strict)
- Tailwind CSS
- No UI library

## Structure

- `app/` - pages and API routes (app router)
- `components/` - UI built from scratch with Tailwind
- `content/stacks.ts` - seeded peptide protocol data
- `data/waitlist.jsonl` - written by `/api/waitlist` (gitignored)
