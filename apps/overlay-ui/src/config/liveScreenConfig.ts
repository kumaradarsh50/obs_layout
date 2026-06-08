export type LiveTextFieldConfig = {
  left: number;
  top: number;
  width: number;
  height: number;
  fontSize: number;
  color: string;
  fontWeight: number;
  textAlign: 'left' | 'center' | 'right';
};

export type LiveQrConfig = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export const liveScreenConfig = {
  backgroundImage: '/assets/live/live_bg_with_bg.png',

  canvas: {
    width: 1920,
    height: 1080,
    gameplayWidth: 1560,
    panelWidth: 360,
  },

  fields: {
    recentMember: {
      left: 1615,
      top: 556,
      width: 260,
      height: 34,
      fontSize: 22,
      color: '#111111',
      fontWeight: 800,
      textAlign: 'left',
    },

    latestSubscriber: {
      left: 1615,
      top: 635,
      width: 260,
      height: 34,
      fontSize: 22,
      color: '#111111',
      fontWeight: 800,
      textAlign: 'left',
    },

    targetGoal: {
      left: 1615,
      top: 715,
      width: 260,
      height: 34,
      fontSize: 22,
      color: '#111111',
      fontWeight: 800,
      textAlign: 'left',
    },

    qr: {
      left: 1625,
      top: 705,
      width: 190,
      height: 190,
    },
  },

  effects: {
    enableGlowPulse: true,
    enableQrPulse: false,
  },
} as const;
