export interface OverlayData {
  title: string;
  status: 'starting' | 'live' | 'brb' | 'ending' | 'control';
  viewers: number;
}
