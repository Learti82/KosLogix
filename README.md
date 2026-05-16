# KosLogix

KosLogix is a multi-tenant Supply Chain & Logistics Optimization Platform for Kosovo and Balkan retail chains, distributors, wholesalers, and import-heavy operators.

Tagline: **Cut logistics costs 15-30%, reduce stockouts, and optimize routes for Kosovo & regional importers/distributors.**

## Stack

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS
- Prisma ORM with PostgreSQL
- Clerk-ready authentication and organization tenancy
- Stripe-ready subscription checkout
- TanStack Query, Zustand-ready state layer, Recharts dashboards
- PWA driver experience with offline service worker cache
- Greedy capacity assignment + 2-opt route optimizer, replaceable with OR-Tools/OSRM

## Implemented Surface

- Multi-tenant Prisma schema with users, roles, invitations, inventory, warehouses, suppliers, purchase orders, shipments, vehicles, route plans, stops, proof of delivery, notifications, audit logs, subscriptions, price signals, and forecasts
- Dashboard with KPI cards, inventory turnover, route efficiency, demand forecast vs actual, Kosovo route panel, alerts, and shipment visibility
- Inventory page with SKU table, stock levels, batch/expiry status, reorder suggestions, and CSV/Excel import entry points
- Route optimization page with multi-vehicle capacity and 2-opt sequencing
- Dispatch board with stop progression
- Driver PWA page with navigation, proof of delivery, photo, signature, and offline sync controls
- Supplier/procurement, analytics/reporting, and settings/billing pages
- API route handlers for inventory, optimization, report export, notifications, Stripe checkout, and Stripe webhook receipt

## Local Setup

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run dev
```

For a real database:

```bash
npm run prisma:migrate
npm run db:seed
```

Set these environment variables before production deployment:

- `DATABASE_URL`
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `NEXT_PUBLIC_APP_URL`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_PRICE_PRO`
- `STRIPE_PRICE_ENTERPRISE`

## Deployment

1. Create a Supabase or Neon PostgreSQL database and set `DATABASE_URL`.
2. Create a Clerk application, enable email, Google, and phone authentication, and map Clerk organizations to `Tenant.clerkOrganizationId`.
3. Create Stripe products for Free, Pro, and Enterprise. Use Stripe Checkout for Pro and a sales-assisted Enterprise flow.
4. Deploy to Vercel and add the environment variables above.
5. Run `npm run prisma:migrate` against production during the release process.

## Route Optimization Upgrade Path

The current optimizer lives in `src/lib/route-optimizer.ts` and is called by `POST /api/routes/optimize`.

To upgrade to OR-Tools:

1. Keep the same JSON request/response contract from `src/lib/validations.ts`.
2. Add a Python FastAPI service with OR-Tools, OSRM/Mapbox matrix calls, vehicle capacity, time windows, max stops, and driver-hours constraints.
3. Replace the route handler internals with a call to that service.
4. Store returned plans in `RoutePlan` and `RouteStop`, preserving `optimizationMeta` for solver statistics.

## Notes for Kosovo/Balkan Operators

Seed and mock data includes Pristina, Prizren, Ferizaj, Peja, Gjilan, Durrës port imports, Morinë customs risk, petrol/fuel distribution, and retail grocery examples.

