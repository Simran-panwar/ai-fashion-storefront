# Vela — AI-Native Fashion Discovery

A portfolio storefront built with Next.js 15, React, TypeScript, Tailwind CSS, TanStack Query, nuqs, and Zustand.

## Architecture

- `src/app/page.tsx` is a server entry; discovery interactions run in client components under `src/components`.
- Product metadata and AI-derived signals are separated in `src/types/product.ts` and catalog data.
- `/api/products` provides cursor-paged catalog data. `/api/vibe-search` parses natural-language queries and uses the local semantic matcher in `src/lib/ai-matcher.ts`.
- nuqs owns shareable URL filter/search state. Zustand persists the Closet locally.
- TanStack Query owns server-state caching and infinite pagination.
- Wishlist toggles update optimistically, persist through `/api/wishlist`, and roll back on mutation failure.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run lint
npm run build
```

## Performance and deployment proof

Production deployment and Lighthouse proof should be run against the deployed URL. Target scores are not claimed until a report is captured:

1. Deploy to Vercel.
2. Run Lighthouse for desktop and mobile.
3. Record Performance, Accessibility, Best Practices, and SEO; target Performance 95+, Accessibility 95+, and CLS 0.00.
4. Add the report screenshot and deployed URL to this README.
5. Record a 60-second walkthrough covering vibe search, instant filtering, and one architecture trade-off.
