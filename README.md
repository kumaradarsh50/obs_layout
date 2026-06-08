# MissEVIL Live Overlay

Professional React + Vite + TypeScript OBS Browser Source overlay for MissEVIL Live BGMI streams.

Theme: dark navy/black, metallic gold, electric blue, cyan glow, glass panels, particles, lightning, and Golden Dynasty inspired battle energy.

## Tech Stack

- React + Vite + TypeScript
- GSAP for scene animation
- Socket.IO for real-time overlay updates
- localStorage backup cache
- CSS design tokens in `apps/overlay-ui/src/styles/tokens.css`

## Setup

Install dependencies:

```bash
npm install
```

Run the React overlay:

```bash
npm run dev:ui
```

Run the required Node/Socket.IO backend in a second terminal:

```bash
npm run dev:server
```

Or run both together:

```bash
npm run dev
```

Default local services:

```text
React/Vite: http://localhost:5173
API/Socket.IO: http://localhost:5174
```

For production-style UI preview, build and preview the UI separately:

```bash
npm run build
npm run preview
```

Keep the backend running separately for data:

```bash
npm run start
```

## Environment Variables

Copy the example file:

```bash
cp .env.example .env
```

Client-side variables must use `VITE_` and must not contain secrets:

```text
VITE_OVERLAY_API_URL=http://localhost:5174
VITE_OVERLAY_SOCKET_URL=http://localhost:5174
VITE_ENABLE_OPTIONAL_ASSETS=false
```

Server-only variables are loaded by the backend from `.env`:

```text
OVERLAY_SOCKET_HOST=127.0.0.1
OVERLAY_SOCKET_PORT=5174
OVERLAY_CLIENT_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
OVERLAY_UPDATE_TOKEN=
```

For future provider integrations, keep API credentials server-side only:

```text
YOUTUBE_API_KEY=
YOUTUBE_CHANNEL_ID=
YOUTUBE_LIVE_CHAT_ID=
STREAMLABS_SOCKET_TOKEN=
STREAMELEMENTS_JWT=
```

Do not put YouTube, Streamlabs, or StreamElements secrets in `VITE_` variables because those are bundled into browser code.

## OBS Browser Sources

Recommended OBS Browser Source size:

```text
Width:  1920
Height: 1080
FPS:    60
```

Use these URLs:

```text
Starting Soon: http://localhost:5173/starting
Live Overlay:  http://localhost:5173/live
Be Right Back: http://localhost:5173/brb
Ending:        http://localhost:5173/ending
Control Panel: http://localhost:5173/control
```

Use `/control` in a normal browser tab, not as an OBS source. `/live` is designed with a transparent gameplay-safe area and a premium right-side information panel.

## Real-Time Control

Open:

```text
http://localhost:5173/control
```

You can update:

- Latest subscriber
- Latest donation
- Top donor
- Current viewers
- Social handle
- Starting countdown time
- Reduced motion mode

Socket.IO pushes updates instantly to OBS scenes. localStorage is also written as a backup cache.

External tools can push values later using:

```bash
curl -X POST http://localhost:5174/update \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $OVERLAY_UPDATE_TOKEN" \
  -d '{"latestSubscriber":"new_sub","currentViewers":"1450"}'
```

If `OVERLAY_UPDATE_TOKEN` is blank, the token header is not required. Use a token before exposing the socket server outside your own machine.

## Assets

Replace or add production assets in:

```text
apps/overlay-ui/public/assets/
```

Expected filenames:

```text
miss-evil-logo.png
starting-bg.png
live-right-character.png
lightning-overlay.webm
particles.webm
frame-gold-blue.png
```

Missing assets will not break the overlay. CSS gradients, particles, and fallback effects continue to render.

Optional image/video asset requests are disabled by default for clean Lighthouse and OBS performance. After placing optimized production files in `apps/overlay-ui/public/assets/`, enable them with:

```env
VITE_ENABLE_OPTIONAL_ASSETS=true
```

## Customize Theme

Edit design tokens:

```text
apps/overlay-ui/src/styles/tokens.css
```

Important variables:

```css
--color-gold
--color-blue
--color-cyan
--color-navy-950
--gradient-stage
--gradient-panel
--shadow-panel
--right-panel-width
```

Scene and component styling lives in:

```text
apps/overlay-ui/src/styles/overlay.css
apps/overlay-ui/src/styles/global.css
```

## Customize Text

Default mock/control values live in one shared file:

```text
packages/overlay-config/overlay-defaults.json
```

Live scene widgets are in:

```text
apps/overlay-ui/src/components/RightInfoPanel.tsx
apps/overlay-ui/src/components/StatCard.tsx
apps/overlay-ui/src/components/SocialBar.tsx
```

Scene routes are in:

```text
apps/overlay-ui/src/scenes/
```

## Project Structure

```text
apps/overlay-ui/         React + Vite OBS overlay UI
apps/overlay-server/     Node API + Socket.IO backend
packages/overlay-config/ Shared overlay defaults
apps/overlay-ui/public/  OBS-ready images and videos
apps/overlay-ui/src/     React components, scenes, store, styles, utils
```

## Build

Create a production build:

```bash
npm run build
```

Run lint, TypeScript, and production build together:

```bash
npm run check
```

Preview the production build:

```bash
npm run preview
```

Run the production data backend:

```bash
npm run start
```

## Notes For OBS

- Keep OBS Browser Source dimensions at `1920x1080`.
- Enable transparency for scenes like `/live`.
- Use reduced motion from `/control` if streaming at high load, 1080p60, or 1440p60.
- Keep `npm run dev:server` running for instant data updates in development.
