# Fast Solution PC

Website and online shop of Fast Solution PC: computer hardware sales, PC, server and network repair. The interface is in French.

**Live:** https://fspc.dhiae.space

## What it does

- Home page with the services and a quote form
- Shop with categories, product variants, cart and checkout
- Delivery price by wilaya

Products, categories, delivery prices and orders come from a separate API, used in `src/lib/fspcApi.js` (store `fs-pc`).

## Run it locally

```bash
npm install
npm run dev
```

The local site uses the live API: an order placed in it is a real order.

## Put it online

Vercel builds and publishes the site after each push to `main`.

Built with React, Vite, Tailwind CSS and Framer Motion.
