# Starting Screen Assets

The `/starting` route uses one baked background image plus one dynamic timer overlay.

## Background

Default file:

- `starting-screen-bg.png`

To use another background, place it in this folder and update
`backgroundImage` in `src/config/startingScreenConfig.ts`.

## Timer Asset Sets

Default timer set:

- `timer_assets/gold/0.png`
- `timer_assets/gold/1.png`
- `timer_assets/gold/2.png`
- `timer_assets/gold/3.png`
- `timer_assets/gold/4.png`
- `timer_assets/gold/5.png`
- `timer_assets/gold/6.png`
- `timer_assets/gold/7.png`
- `timer_assets/gold/8.png`
- `timer_assets/gold/9.png`
- `timer_assets/gold/colon.png`

For a new timer design, create another folder such as
`timer_assets/dynasty-blue/` with the same filenames, then update
`timerAssetPath` in `src/config/startingScreenConfig.ts`.

Timer position, width, height, spacing, and font sizes are also configured in
`src/config/startingScreenConfig.ts`.
