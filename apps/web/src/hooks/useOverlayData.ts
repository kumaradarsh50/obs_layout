import { useOverlayConfigStore } from '../stores/overlay-config';

export function useOverlayData() {
  const { dummyData, loadDummyData } = useOverlayConfigStore();

  return {
    dummyData,
    loadDummyData,
  };
}
