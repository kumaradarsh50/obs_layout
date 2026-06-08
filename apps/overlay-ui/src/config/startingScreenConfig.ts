export type StartingTimerConfig = {
  left: number;
  top: number;
  width: number;
  height: number;
  durationSeconds: number;
  assetPath: string;
  digitWidth: number;
  digitHeight: number;
  colonWidth: number;
  colonHeight: number;
  groupGap: number;
  digitGap: number;
  showColons: boolean;
  showLabels: boolean;
  labelFontSize: number;
  labelGap: number;
  labelColor: string;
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

  // Change this file name when you create a new full-screen background.
  backgroundImage: '/assets/starting/starting-screen-bg.png',

  timer: {
    // Change these four numbers to move/resize the timer on the background.
    left: 560,
    top: 645,
    width: 760,
    height: 210,

    // 10 minutes.
    durationSeconds: 600,

    // Folder must contain: 0.png ... 9.png and colon.png
    assetPath: '/assets/starting/timer_assets/gold',

    // Change these if your next timer image set uses different image dimensions.
    digitWidth: 56,
    digitHeight: 110,
    colonWidth: 20,
    colonHeight: 110,

    // Spacing between HH, MM, SS groups and individual digit images.
    groupGap: 34,
    digitGap: 8,

    showColons: true,

    // Keep false if labels are already baked into your background image.
    showLabels: false,
    labelFontSize: 18,
    labelGap: 8,
    labelColor: '#f5e8c3',
  },
};
