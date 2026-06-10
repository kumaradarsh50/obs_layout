import { createContext } from 'react';
import type { OverlayConfigStoreValue } from './overlayConfigStore.types';

export const OverlayConfigStoreContext =
  createContext<OverlayConfigStoreValue | null>(null);
