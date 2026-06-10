import type {
  OverlayUser,
  Project,
  PublishedOverlay,
  Subscription,
  SubscriptionPlan,
  Workspace,
} from '../../types/api.types';
import type {
  AssetType,
  DummyOverlayData,
  OverlayConfig,
  OverlayConfigFieldValue,
  OverlayScreenConfig,
  ScreenId,
  TimerDynamicField,
} from '../../types/overlay.types';

export type StoreStatus = 'idle' | 'loading' | 'saving';

export type OverlayConfigStoreValue = {
  config: OverlayConfig;
  currentUser: OverlayUser | null;
  dummyData: DummyOverlayData;
  error: string | null;
  isDirty: boolean;
  plan: SubscriptionPlan | null;
  project: Project | null;
  publishedOverlay: PublishedOverlay | null;
  subscription: Subscription | null;
  selectedScreen: OverlayScreenConfig;
  selectedScreenId: ScreenId;
  status: StoreStatus;
  workspace: Workspace | null;
  clearError: () => void;
  loadConfig: () => Promise<void>;
  loadDummyData: () => Promise<void>;
  loadSession: () => Promise<void>;
  replaceAsset: (
    screenId: ScreenId,
    assetType: AssetType,
    file: File,
  ) => Promise<void>;
  publishOverlay: () => Promise<PublishedOverlay | null>;
  saveConfig: (config: OverlayConfig) => Promise<void>;
  saveCurrentConfig: () => Promise<void>;
  selectScreen: (screenId: ScreenId) => void;
  updateField: (
    screenId: ScreenId,
    fieldPath: string,
    value: OverlayConfigFieldValue,
  ) => void;
  updateScreenConfig: (
    screenId: ScreenId,
    updater: (screen: OverlayScreenConfig) => OverlayScreenConfig,
  ) => void;
  updateTimerConfig: (
    screenId: 'starting' | 'brb',
    patch: Partial<TimerDynamicField>,
  ) => void;
};
