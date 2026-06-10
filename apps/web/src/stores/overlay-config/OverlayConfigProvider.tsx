/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { replaceAsset as replaceAssetRequest } from '../../api/assetsApi';
import { getApiErrorMessage } from '../../api/httpClient';
import { getOverlayConfig, saveOverlayConfig } from '../../api/overlayConfigApi';
import { getDummyOverlayData } from '../../api/overlayDataApi';
import { publishOverlay as publishOverlayRequest } from '../../api/publishApi';
import { getSession } from '../../api/sessionApi';
import { connectConfigRealtime } from '../../services/realtimeClient';
import type {
  OverlayUser,
  Project,
  PublishedOverlay,
  Subscription,
  SubscriptionPlan,
  Workspace,
} from '../../types/api.types';
import {
  DEFAULT_DUMMY_OVERLAY_DATA,
  DEFAULT_OVERLAY_CONFIG,
} from '../../constants/defaultOverlayConfig';
import type {
  AssetType,
  DummyOverlayData,
  OverlayConfig,
  OverlayConfigFieldValue,
  OverlayScreenConfig,
  ScreenId,
  TimerDynamicField,
} from '../../types/overlay.types';

type StoreStatus = 'idle' | 'loading' | 'saving';

type OverlayConfigStoreValue = {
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

type JsonObject = Record<string, unknown>;

const OverlayConfigStoreContext = createContext<OverlayConfigStoreValue | null>(
  null,
);

const DEFAULT_ADMIN_USER: OverlayUser = {
  email: 'admin@missevil.local',
  id: 'admin',
  name: 'MissEVIL Admin',
  role: 'admin',
};

function cloneConfig<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function isRecord(value: unknown): value is JsonObject {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function setDeepValue(
  target: JsonObject,
  fieldPath: string,
  value: OverlayConfigFieldValue,
) {
  const parts = fieldPath.split('.').filter(Boolean);
  let cursor = target;

  for (const part of parts.slice(0, -1)) {
    const nextValue = cursor[part];

    if (!isRecord(nextValue)) {
      cursor[part] = {};
    }

    cursor = cursor[part] as JsonObject;
  }

  const finalPart = parts[parts.length - 1];

  if (finalPart) {
    cursor[finalPart] = value;
  }
}

export function OverlayConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<OverlayConfig>(() =>
    cloneConfig(DEFAULT_OVERLAY_CONFIG),
  );
  const [currentUser, setCurrentUser] = useState<OverlayUser>(DEFAULT_ADMIN_USER);
  const [dummyData, setDummyData] = useState<DummyOverlayData>(
    DEFAULT_DUMMY_OVERLAY_DATA,
  );
  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [project, setProject] = useState<Project | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [plan, setPlan] = useState<SubscriptionPlan | null>(null);
  const [publishedOverlay, setPublishedOverlay] =
    useState<PublishedOverlay | null>(null);
  const [status, setStatus] = useState<StoreStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [isDirty, setIsDirty] = useState(false);
  const configRef = useRef(config);
  const isDirtyRef = useRef(isDirty);

  useEffect(() => {
    configRef.current = config;
  }, [config]);

  useEffect(() => {
    isDirtyRef.current = isDirty;
  }, [isDirty]);

  const getCurrentUserId = useCallback(() => 'admin', []);

  const setDraftConfig = useCallback((nextConfig: OverlayConfig) => {
    configRef.current = nextConfig;
    setConfig(nextConfig);
    isDirtyRef.current = true;
    setIsDirty(true);
  }, []);

  const publishConfig = useCallback(async (nextConfig: OverlayConfig) => {
    setStatus('saving');

    try {
      const savedConfig = await saveOverlayConfig(nextConfig, {
        userId: getCurrentUserId(),
      });
      configRef.current = savedConfig;
      setConfig(savedConfig);
      setError(null);
      isDirtyRef.current = false;
      setIsDirty(false);
    } catch (requestError) {
      setError(
        `Backend offline or save failed. Using local draft. ${getApiErrorMessage(
          requestError,
        )}`,
      );
    } finally {
      setStatus('idle');
    }
  }, [getCurrentUserId]);

  const loadConfig = useCallback(async () => {
    setStatus('loading');

    try {
      const nextConfig = await getOverlayConfig({
        userId: getCurrentUserId(),
      });
      configRef.current = nextConfig;
      setConfig(nextConfig);
      setError(null);
      isDirtyRef.current = false;
      setIsDirty(false);
    } catch (requestError) {
      setConfig((currentConfig) => currentConfig ?? cloneConfig(DEFAULT_OVERLAY_CONFIG));
      setError(
        `Backend offline. Loaded local draft/default config. ${getApiErrorMessage(
          requestError,
        )}`,
      );
    } finally {
      setStatus('idle');
    }
  }, [getCurrentUserId]);

  const loadDummyData = useCallback(async () => {
    try {
      const data = await getDummyOverlayData();
      setDummyData(data);
    } catch (requestError) {
      setDummyData(DEFAULT_DUMMY_OVERLAY_DATA);
      setError(
        `Dummy data API unavailable. Using built-in dummy data. ${getApiErrorMessage(
          requestError,
        )}`,
      );
    }
  }, []);

  const saveConfig = useCallback(
    async (nextConfig: OverlayConfig) => {
      await publishConfig(nextConfig);
    },
    [publishConfig],
  );

  const saveCurrentConfig = useCallback(async () => {
    await publishConfig(configRef.current);
  }, [publishConfig]);

  const publishOverlay = useCallback(async () => {
    setStatus('saving');

    try {
      const published = await publishOverlayRequest(configRef.current);
      setPublishedOverlay(published);
      setError(null);
      return published;
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
      return null;
    } finally {
      setStatus('idle');
    }
  }, []);

  const selectScreen = useCallback(
    (screenId: ScreenId) => {
      const nextConfig = {
        ...configRef.current,
        selectedScreenId: screenId,
      };

      configRef.current = nextConfig;
      setConfig(nextConfig);
    },
    [],
  );

  const updateScreenConfig = useCallback(
    (
      screenId: ScreenId,
      updater: (screen: OverlayScreenConfig) => OverlayScreenConfig,
    ) => {
      const currentConfig = configRef.current;
      const nextConfig = cloneConfig(currentConfig);
      const updatedScreen = updater(nextConfig.screens[screenId]);

      nextConfig.screens = {
        ...nextConfig.screens,
        [screenId]: updatedScreen,
      };

      setDraftConfig(nextConfig);
    },
    [setDraftConfig],
  );

  const updateField = useCallback(
    (screenId: ScreenId, fieldPath: string, value: OverlayConfigFieldValue) => {
      const currentConfig = configRef.current;
      const nextConfig = cloneConfig(currentConfig);
      const screen = nextConfig.screens[screenId] as unknown as JsonObject;

      setDeepValue(screen, fieldPath, value);
      setDraftConfig(nextConfig);
    },
    [setDraftConfig],
  );

  const updateTimerConfig = useCallback(
    (screenId: 'starting' | 'brb', patch: Partial<TimerDynamicField>) => {
      const currentConfig = configRef.current;
      const nextConfig = cloneConfig(currentConfig);
      const timer =
        screenId === 'starting'
          ? nextConfig.screens.starting.dynamicFields.timer
          : nextConfig.screens.brb.dynamicFields.resumeTimer;

      Object.assign(timer, patch);
      setDraftConfig(nextConfig);
    },
    [setDraftConfig],
  );

  const replaceAsset = useCallback(
    async (screenId: ScreenId, assetType: AssetType, file: File) => {
      setStatus('saving');

      try {
        const result = await replaceAssetRequest(screenId, assetType, file);
        const currentConfig = cloneConfig(configRef.current);
        const nextPath = result.cacheBustedPath;

        if (assetType === 'background') {
          currentConfig.screens[screenId].backgroundImagePath = nextPath;
          currentConfig.screens[screenId].previewImagePath = nextPath;
        }

        if (screenId === 'live' && assetType === 'qr') {
          currentConfig.screens.live.imageSlots.qr.imagePath = nextPath;
        }

        setDraftConfig(currentConfig);
        await publishConfig(currentConfig);
      } catch (requestError) {
        setError(getApiErrorMessage(requestError));
      } finally {
        setStatus('idle');
      }
    },
    [setDraftConfig, publishConfig],
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const loadSession = useCallback(async () => {
    try {
      const session = await getSession();
      setCurrentUser(session.user);
      setWorkspace(session.workspace);
      setProject(session.project);
      setSubscription(session.subscription);
      setPlan(session.plan);
    } catch (requestError) {
      setError(
        `Session API unavailable. Using local mock admin. ${getApiErrorMessage(
          requestError,
        )}`,
      );
    }
  }, []);

  useEffect(() => {
    void loadSession();
    void loadConfig();
    void loadDummyData();
  }, [loadConfig, loadDummyData, loadSession]);

  useEffect(() => {
    return connectConfigRealtime({
      onConfigSaved: (payload) => {
        if (isDirtyRef.current) {
          return;
        }

        configRef.current = payload.config;
        setConfig(payload.config);
      },
      onOverlayPublished: (payload) => {
        setPublishedOverlay(payload.publishedOverlay);

        if (isDirtyRef.current) {
          return;
        }

        configRef.current = payload.publishedOverlay.config;
        setConfig(payload.publishedOverlay.config);
      },
    });
  }, []);

  const value = useMemo<OverlayConfigStoreValue>(
    () => ({
      config,
      currentUser,
      dummyData,
      error,
      isDirty,
      plan,
      project,
      publishedOverlay,
      subscription,
      selectedScreen: config.screens[config.selectedScreenId],
      selectedScreenId: config.selectedScreenId,
      status,
      workspace,
      clearError,
      loadConfig,
      loadDummyData,
      loadSession,
      publishOverlay,
      replaceAsset,
      saveConfig,
      saveCurrentConfig,
      selectScreen,
      updateField,
      updateScreenConfig,
      updateTimerConfig,
    }),
    [
      clearError,
      config,
      currentUser,
      dummyData,
      error,
      isDirty,
      plan,
      project,
      publishedOverlay,
      publishOverlay,
      loadConfig,
      loadDummyData,
      loadSession,
      replaceAsset,
      saveConfig,
      saveCurrentConfig,
      selectScreen,
      status,
      subscription,
      updateField,
      updateScreenConfig,
      updateTimerConfig,
      workspace,
    ],
  );

  return (
    <OverlayConfigStoreContext.Provider value={value}>
      {children}
    </OverlayConfigStoreContext.Provider>
  );
}

export function useOverlayConfigStore() {
  const value = useContext(OverlayConfigStoreContext);

  if (!value) {
    throw new Error('useOverlayConfigStore must be used inside OverlayConfigProvider.');
  }

  return value;
}
