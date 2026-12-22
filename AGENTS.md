# AGENTS.md

React + Vite storefront of Fast Solution PC. Read `README.md` first.

- `src/pages/Home.jsx` and `src/components/fs-pc/`: home page.
- `src/pages/boutique/` and `src/components/fs-pc/store/`: shop.
- `src/lib/fspcApi.js`: the only place that calls the API.
- The local site uses the live API: never submit a test order.
- A push to `main` goes live (Vercel). Run `npm run lint` and `npm run build` first.
