export type ScreenId = 'starting' | 'live' | 'brb' | 'ending';

export type AssetType = 'background' | 'qr';

export type OverlayRoute = '/starting' | '/live' | '/brb' | '/ending';

export type TextAlign = 'left' | 'center' | 'right';

export type TextDynamicField = {
  value: string;
  left: number;
  top: number;
  width: number;
  height: number;
  fontSize: number;
  color: string;
  fontWeight: number;
  textAlign: TextAlign;
};

export type TimerDynamicField = {
  left: number;
  top: number;
  width: number;
  height: number;
  durationSeconds: number;
  digitWidth: number;
  digitHeight: number;
  colonWidth: number;
  colonHeight: number;
  groupGap: number;
  digitGap: number;
  labelSize: number;
  labelGap: number;
};

export type ImageSlot = {
  imagePath: string;
  left: number;
  top: number;
  visible?: boolean;
  width: number;
  height: number;
};

export type BaseScreenConfig<TId extends ScreenId, TDynamicFields, TImageSlots> = {
  id: TId;
  name: string;
  route: OverlayRoute;
  backgroundImagePath: string;
  previewImagePath: string;
  enabled: boolean;
  dynamicFields: TDynamicFields;
  imageSlots: TImageSlots;
  notes: string;
};

export type StartingScreenConfig = BaseScreenConfig<
  'starting',
  {
    timer: TimerDynamicField;
  },
  Record<string, never>
>;

export type LiveScreenConfig = BaseScreenConfig<
  'live',
  {
    recentMember: TextDynamicField;
    latestSubscriber: TextDynamicField;
    targetGoal: TextDynamicField;
  },
  {
    qr: ImageSlot;
  }
>;

export type BrbScreenConfig = BaseScreenConfig<
  'brb',
  {
    message: TextDynamicField;
    resumeTimer: TimerDynamicField;
  },
  Record<string, never>
>;

export type EndingScreenConfig = BaseScreenConfig<
  'ending',
  {
    message: TextDynamicField;
  },
  Record<string, never>
>;

export type OverlayScreenConfig =
  | StartingScreenConfig
  | LiveScreenConfig
  | BrbScreenConfig
  | EndingScreenConfig;

export type OverlayScreenConfigMap = {
  starting: StartingScreenConfig;
  live: LiveScreenConfig;
  brb: BrbScreenConfig;
  ending: EndingScreenConfig;
};

export type OverlayConfig = {
  selectedScreenId: ScreenId;
  autoSave: boolean;
  screens: OverlayScreenConfigMap;
};

export type DummyOverlayData = {
  starting: {
    timerDurationSeconds: number;
  };
  live: {
    recentMember: string;
    latestSubscriber: string;
    targetGoal: string;
    qrImagePath: string;
  };
  brb: {
    message: string;
    resumeText: string;
    timerDurationSeconds: number;
  };
  ending: {
    message: string;
  };
};
