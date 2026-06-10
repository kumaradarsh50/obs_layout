# Overlay Assets

Runtime overlay images live here because Vite serves `public/` files directly.

Use these paths in config files:

- Starting background: `/assets/starting/starting-screen-bg.png`
- Starting timer set: `/assets/starting/timer_assets/gold`
- Live background: `/assets/live/live_bg_with_bg.png`
- Live QR image: `/assets/live/upi-qr-placeholder.svg`

Do not put active overlay images in `src/assets`. The current screens are config-driven and read from `public/assets`.
