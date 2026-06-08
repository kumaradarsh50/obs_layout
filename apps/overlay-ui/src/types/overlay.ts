export type OverlayState = {
  streamTitle: string;
  startingText: string;
  brbText: string;
  endingText: string;
  latestSubscriber: string;
  latestDonation: string;
  topDonor: string;
  currentViewers: string;
  socialHandle: string;
  countdownMinutes: number;
  reducedMotion: boolean;
};

export type OverlayStore = {
  state: OverlayState;
  socketStatus: 'connecting' | 'connected' | 'disconnected';
  updateOverlay: (updates: Partial<OverlayState>) => void;
  resetOverlay: () => void;
};
