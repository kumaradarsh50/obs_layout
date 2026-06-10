import { useContext } from 'react';
import { OverlayConfigStoreContext } from './OverlayConfigContext';

export function useOverlayConfigStore() {
  const value = useContext(OverlayConfigStoreContext);

  if (!value) {
    throw new Error('useOverlayConfigStore must be used inside OverlayConfigProvider.');
  }

  return value;
}
