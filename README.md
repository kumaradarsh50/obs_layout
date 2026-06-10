# MissEVIL Live Overlay

React + Node.js OBS overlay control system for MissEVIL Live. The current app runs locally with mock auth, mock billing, file-backed config fallback, safe asset replacement, publishing, and realtime overlay update events. It is structured so Postgres/Prisma, real auth, Stripe, and provider APIs can be added without rewriting the overlay renderer.

## Current Architecture

```text
apps/web/          React + Vite + TypeScript dashboard and OBS render routes
apps/server/       Express + TypeScript API, asset storage, publish, realtime
packages/shared/   Shared API and overlay contracts
docker-compose.yml Local PostgreSQL for Prisma testing
```

Active OBS routes:

```text
http://localhost:5173/starting
http://localhost:5173/live
http://localhost:5173/brb
http://localhost:5173/ending
http://localhost:5173/control
```

Published OBS route after clicking Publish:

```text
http://localhost:5173/overlay/miss-evil-live/starting
http://localhost:5173/overlay/miss-evil-live/live
http://localhost:5173/overlay/miss-evil-live/brb
http://localhost:5173/overlay/miss-evil-live/ending
```

## Setup

Install dependencies:

```bash
npm install
```

Copy env examples:

```bash
cp .env.example .env
cp apps/web/.env.example apps/web/.env
cp apps/server/.env.example apps/server/.env
```

Run web and API together:

```bash
npm run dev
```

Or run them separately:

```bash
npm run dev:web
npm run dev:server
```

Default local services:

```text
Web:    http://localhost:5173
API:    http://localhost:3001/api
Socket: http://localhost:3001
```

For LAN/OBS testing, Vite runs on `0.0.0.0`. Open the same route using your machine IP, for example:

```text
http://192.168.0.95:5173/live
```

## Local Database

Start PostgreSQL:

```bash
npm run db:up
```

Generate Prisma client:

```bash
npm --workspace @miss-evil/server run db:generate
```

Run migrations and seed mock SaaS data:

```bash
npm run db:migrate
npm run db:seed
```

The server still works without Docker/Postgres for core overlay editing because it keeps a file-backed fallback in:

```text
apps/server/src/data/users/admin/overlay-config.json
apps/server/src/data/published/miss-evil-live.json
```

## Control Panel Flow

Open:

```text
http://localhost:5173/control
```

What works locally:

- Mock admin session: `admin@missevil.local`
- Screen selection: Starting, Live, BRB, Ending
- Immediate preview edits using 1920x1080 coordinates
- Save Config writes the current draft to the backend config file
- Save Timer writes config and resets the local countdown timer
- Asset uploads replace known files under `apps/web/public/assets`
- Publish Changes creates/updates `PublishedOverlay`
- Public overlay routes listen for realtime publish events
- Billing panel shows mock Free/Pro/Creator plan boundaries

## Asset Replacement

The frontend never writes files directly. Uploads go to:

```text
POST /api/assets/replace
```

The backend validates file type and replaces fixed target files:

```text
starting background -> apps/web/public/assets/starting/bg-cinematic.png
live background     -> apps/web/public/assets/live/live-bg.png
live qr             -> apps/web/public/assets/live/qr-placeholder.png
brb background      -> apps/web/public/assets/brb/brb-bg.png
ending background   -> apps/web/public/assets/ending/ending-bg.png
```

Old assets are backed up under:

```text
apps/web/public/assets/backups/
```

## API Surface

```text
GET  /api/health
GET  /api/session
GET  /api/billing/plans
GET  /api/overlay-config?userId=admin
PUT  /api/overlay-config?userId=admin
GET  /api/overlay-data/dummy
POST /api/assets/replace
POST /api/overlays/publish
GET  /api/overlays/public/:slug
```

Realtime events are emitted over Socket.IO on the API server:

```text
overlay-config:saved
asset:replaced
overlay:published
overlay:update
```

## Production Checks

```bash
npm run typecheck
npm --workspace @miss-evil/server test
npm --workspace @miss-evil/web test
npm run build
```

## Local Test Checklist

- Open `/control` and confirm mock admin session loads.
- Select Starting and move timer coordinates; preview should update instantly.
- Press Save Timer; refresh `/starting` and confirm saved timer config loads.
- Select Live and edit text/QR visibility; preview should update instantly.
- Press Save Config; refresh `/live` and confirm backend-saved config loads.
- Upload a background or QR image; confirm backend replaces the fixed asset file.
- Press Publish Changes; copy the published URL from the success alert.
- Open `/overlay/miss-evil-live/live` as the OBS Browser Source route.
- Keep the public overlay open, publish again, and confirm it reloads through realtime.
- Open Billing and confirm mock plan restrictions are visible.

## Hosting Roadmap

1. Replace mock auth with Clerk/Auth0/NextAuth-style JWT validation in `auth.middleware.ts`.
2. Move overlay config persistence fully from JSON fallback to Prisma repositories.
3. Add Stripe checkout, customer portal, and webhook handling behind `billing/`.
4. Store uploaded assets in S3/R2 instead of local `public/assets`.
5. Add workspace/project CRUD screens and invite-based team access.
6. Add audit logs for publish, asset replacement, and billing events.
7. Add real provider integrations for YouTube, Streamlabs, StreamElements, and OBS WebSocket.
8. Deploy API behind HTTPS with strict CORS, rate limits, and secret-managed env vars.
