import { useOverlayConfigStore } from '../stores/overlayConfigStore';

export function useOverlayConfig() {
  return useOverlayConfigStore();
}
