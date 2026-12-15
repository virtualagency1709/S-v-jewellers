# S. V. Jewellers — Luxury Bespoke Jewellery E-Commerce

> *"Customise Premium Jewellery As Per Your Choice"*

A full-stack, production-ready Next.js App Router e-commerce platform crafted for **S. V. Jewellers** (India), featuring Deep Navy Slate (`#1B2430`) & Champagne Gold (`#D4B483`) luxury theming, optional Ivory Light mode, English + हिन्दी (Hindi) toggle, live bullion rate auto-pricing, 40+ seeded products across all 8 categories, custom quotation & tracking, GST invoice generation, AI Concierge, and an Admin Command Center.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
npm start
```

## Database (PostgreSQL + Prisma)
1. Copy `.env.example` to `.env` and set `DATABASE_URL`.
2. Push schema: `npx prisma db push`
3. Deploy to Vercel — `vercel.json` automatically runs `/api/cron/rates` every 20 minutes.
