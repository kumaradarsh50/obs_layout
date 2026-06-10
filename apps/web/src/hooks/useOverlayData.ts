import { useOverlayConfigStore } from '../stores/overlayConfigStore';

export function useOverlayData() {
  const { dummyData, loadDummyData } = useOverlayConfigStore();

  return {
    dummyData,
    loadDummyData,
  };
}
