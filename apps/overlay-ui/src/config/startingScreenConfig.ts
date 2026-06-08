export type StartingTimerRenderer = 'image' | 'text';

export type StartingTimerConfig = {
  left: number;
  top: number;
  width: number;
  height: number;
  durationSeconds: number;
  renderer: StartingTimerRenderer;
  timerAssetPath: string;
  digitWidth: number;
  digitHeight: number;
  colonWidth: number;
  colonHeight: number;
  groupGap: number;
  digitGap: number;
  labelGap: number;
  valueFontSize: number;
  labelFontSize: number;
  colonFontSize: number;
  valueColor: string;
  labelColor: string;
  colonColor: string;
  glowColor: string;
  textShadow: string;
  showColons: boolean;
  showLabels: boolean;
};

export type StartingScreenConfig = {
  canvasWidth: number;
  canvasHeight: number;
  backgroundImage: string;
  timer: StartingTimerConfig;
};

export const startingScreenConfig: StartingScreenConfig = {
  canvasWidth: 1920,
  canvasHeight: 1080,

  // Change this when you replace the baked starting-screen artwork.
  // Put the new image inside apps/overlay-ui/public/assets/starting/.
  backgroundImage: '/assets/starting/starting-screen-bg.png',

  timer: {
    // Change these four values to align the timer with a new background.
    left: 590,
    top: 610,
    width: 760,
    height: 210,

    // Default countdown duration. 600 seconds = 10 minutes.
    durationSeconds: 600,

    // Use "image" for PNG digits from timer_assets, or "text" for CSS text.
    renderer: 'image',

    // Change this folder when you create another timer visual set.
    // Expected files: 0.png ... 9.png and colon.png
    timerAssetPath: '/assets/starting/timer_assets/gold',

    // Image timer sizing. Change these when your timer PNG set has new dimensions.
    digitWidth: 56,
    digitHeight: 110,
    colonWidth: 20,
    colonHeight: 110,

    // Timer spacing.
    groupGap: 34,
    digitGap: 8,
    labelGap: 8,

    // Text fallback sizing. Also controls labels for image mode.
    valueFontSize: 92,
    labelFontSize: 18,
    colonFontSize: 64,

    // Timer colors/glow. Useful for CSS text mode and image-label matching.
    valueColor: '#d6a33a',
    labelColor: '#f5e8c3',
    colonColor: '#7be9ff',
    glowColor: 'rgba(255, 208, 92, 0.35)',
    textShadow:
      '0 2px 12px rgba(0,0,0,0.72), 0 0 18px rgba(255,210,100,0.22)',

    showColons: true,
    showLabels: true,
  },
};
