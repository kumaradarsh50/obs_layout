import type { DummyOverlayData, OverlayConfig } from './overlay.types.js';

const textFieldDefaults = {
  width: 260,
  height: 34,
  fontSize: 22,
  color: '#111111',
  fontWeight: 800,
  textAlign: 'left',
} as const;

export const defaultOverlayConfig: OverlayConfig = {
  selectedScreenId: 'starting',
  autoSave: true,
  screens: {
    starting: {
      id: 'starting',
      name: 'Starting',
      route: '/starting',
      backgroundImagePath: '/assets/starting/bg-cinematic.png',
      previewImagePath: '/assets/starting/bg-cinematic.png',
      enabled: true,
      dynamicFields: {
        timer: {
          left: 560,
          top: 645,
          width: 760,
          height: 210,
          durationSeconds: 600,
          digitWidth: 56,
          digitHeight: 110,
          colonWidth: 20,
          colonHeight: 110,
          groupGap: 34,
          digitGap: 8,
          labelSize: 18,
          labelGap: 8,
        },
      },
      imageSlots: {},
      notes: 'Starting screen uses a static background and image-based countdown timer.',
    },
    live: {
      id: 'live',
      name: 'Live',
      route: '/live',
      backgroundImagePath: '/assets/live/live-bg.png',
      previewImagePath: '/assets/live/live-bg.png',
      enabled: true,
      dynamicFields: {
        recentMember: {
          ...textFieldDefaults,
          value: 'DarkCrownX',
          left: 1615,
          top: 556,
        },
        latestSubscriber: {
          ...textFieldDefaults,
          value: 'ShadowSlayer77',
          left: 1615,
          top: 635,
        },
        targetGoal: {
          ...textFieldDefaults,
          value: '128 / 200',
          left: 1615,
          top: 715,
        },
      },
      imageSlots: {
        qr: {
          imagePath: '/assets/live/qr-placeholder.png',
          left: 1625,
          top: 770,
          visible: true,
          width: 190,
          height: 190,
        },
      },
      notes: 'Live screen uses member, subscriber, target goal, and QR overlays.',
    },
    brb: {
      id: 'brb',
      name: 'BRB',
      route: '/brb',
      backgroundImagePath: '/assets/brb/brb-bg.png',
      previewImagePath: '/assets/brb/brb-bg.png',
      enabled: true,
      dynamicFields: {
        message: {
          ...textFieldDefaults,
          value: 'BE RIGHT BACK',
          left: 700,
          top: 500,
          width: 520,
          height: 70,
          fontSize: 44,
          color: '#ffffff',
          textAlign: 'center',
        },
        resumeTimer: {
          left: 820,
          top: 600,
          width: 280,
          height: 90,
          durationSeconds: 300,
          digitWidth: 42,
          digitHeight: 72,
          colonWidth: 16,
          colonHeight: 72,
          groupGap: 18,
          digitGap: 6,
          labelSize: 14,
          labelGap: 6,
        },
      },
      imageSlots: {},
      notes: 'BRB template is ready for a future background and resume timer.',
    },
    ending: {
      id: 'ending',
      name: 'Ending',
      route: '/ending',
      backgroundImagePath: '/assets/ending/ending-bg.png',
      previewImagePath: '/assets/ending/ending-bg.png',
      enabled: true,
      dynamicFields: {
        message: {
          ...textFieldDefaults,
          value: 'THANKS FOR WATCHING',
          left: 640,
          top: 520,
          width: 640,
          height: 80,
          fontSize: 48,
          color: '#ffffff',
          textAlign: 'center',
        },
      },
      imageSlots: {},
      notes: 'Ending template is ready for a future message overlay.',
    },
  },
};

export const defaultDummyOverlayData: DummyOverlayData = {
  starting: {
    timerDurationSeconds: 600,
  },
  live: {
    recentMember: 'DarkCrownX',
    latestSubscriber: 'ShadowSlayer77',
    targetGoal: '128 / 200',
    qrImagePath: '/assets/live/qr-placeholder.png',
  },
  brb: {
    message: 'BE RIGHT BACK',
    resumeText: 'STREAM RESUMES SOON',
    timerDurationSeconds: 300,
  },
  ending: {
    message: 'THANKS FOR WATCHING',
  },
};
