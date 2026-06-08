import { useCallback, useEffect, useMemo, useState } from 'react';
import { liveScreenConfig } from '../config/liveScreenConfig';
import {
  startingScreenConfig,
  type StartingTimerConfig,
} from '../config/startingScreenConfig';
import type {
  LiveQrConfig,
  LiveTextFieldConfig,
} from '../config/liveScreenConfig';

const CONTROL_STORAGE_KEY = 'miss-evil-overlay-control-v1';
const CONTROL_EVENT = 'miss-evil-overlay-control-change';

type StartingTimerControl = StartingTimerConfig & {
  resetKey: number;
};

export type OverlayControlState = {
  starting: {
    backgroundImage: string;
    timer: StartingTimerControl;
  };
  live: {
    backgroundImage: string;
    recentMember: LiveTextFieldConfig & { value: string };
    latestSubscriber: LiveTextFieldConfig & { value: string };
    targetGoal: LiveTextFieldConfig & { value: string };
    qr: LiveQrConfig & { image: string };
  };
};

type DeepPartial<T> = {
  [Key in keyof T]?: T[Key] extends object ? DeepPartial<T[Key]> : T[Key];
};

export const DEFAULT_OVERLAY_CONTROL_STATE: OverlayControlState = {
  starting: {
    backgroundImage: startingScreenConfig.backgroundImage,
    timer: {
      ...startingScreenConfig.timer,
      resetKey: 0,
    },
  },
  live: {
    backgroundImage: liveScreenConfig.backgroundImage,
    recentMember: {
      ...liveScreenConfig.fields.recentMember,
      value: 'DarkCrownX',
    },
    latestSubscriber: {
      ...liveScreenConfig.fields.latestSubscriber,
      value: 'ShadowSlayer77',
    },
    targetGoal: {
      ...liveScreenConfig.fields.targetGoal,
      value: '128 / 200',
    },
    qr: {
      ...liveScreenConfig.fields.qr,
      image: '/assets/live/qr-placeholder.png',
    },
  },
};

function mergeControlState(
  savedState?: DeepPartial<OverlayControlState> | null,
): OverlayControlState {
  return {
    starting: {
      ...DEFAULT_OVERLAY_CONTROL_STATE.starting,
      ...savedState?.starting,
      timer: {
        ...DEFAULT_OVERLAY_CONTROL_STATE.starting.timer,
        ...savedState?.starting?.timer,
      },
    },
    live: {
      ...DEFAULT_OVERLAY_CONTROL_STATE.live,
      ...savedState?.live,
      recentMember: {
        ...DEFAULT_OVERLAY_CONTROL_STATE.live.recentMember,
        ...savedState?.live?.recentMember,
      },
      latestSubscriber: {
        ...DEFAULT_OVERLAY_CONTROL_STATE.live.latestSubscriber,
        ...savedState?.live?.latestSubscriber,
      },
      targetGoal: {
        ...DEFAULT_OVERLAY_CONTROL_STATE.live.targetGoal,
        ...savedState?.live?.targetGoal,
      },
      qr: {
        ...DEFAULT_OVERLAY_CONTROL_STATE.live.qr,
        ...savedState?.live?.qr,
      },
    },
  };
}

function readControlState() {
  try {
    const rawValue = window.localStorage.getItem(CONTROL_STORAGE_KEY);
    return mergeControlState(
      rawValue
        ? (JSON.parse(rawValue) as DeepPartial<OverlayControlState>)
        : null,
    );
  } catch {
    return DEFAULT_OVERLAY_CONTROL_STATE;
  }
}

function writeControlState(state: OverlayControlState) {
  try {
    window.localStorage.setItem(CONTROL_STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new Event(CONTROL_EVENT));
  } catch {
    // OBS/browser-source localStorage can be restricted.
  }
}

export function useOverlayControlState() {
  const [state, setState] = useState(readControlState);

  useEffect(() => {
    const syncState = () => setState(readControlState());

    window.addEventListener('storage', syncState);
    window.addEventListener(CONTROL_EVENT, syncState);

    return () => {
      window.removeEventListener('storage', syncState);
      window.removeEventListener(CONTROL_EVENT, syncState);
    };
  }, []);

  const saveState = useCallback((nextState: OverlayControlState) => {
    setState(nextState);
    writeControlState(nextState);
  }, []);

  const updateState = useCallback(
    (updater: (currentState: OverlayControlState) => OverlayControlState) => {
      saveState(updater(readControlState()));
    },
    [saveState],
  );

  const resetStartingTimer = useCallback(() => {
    updateState((currentState) => ({
      ...currentState,
      starting: {
        ...currentState.starting,
        timer: {
          ...currentState.starting.timer,
          resetKey: currentState.starting.timer.resetKey + 1,
        },
      },
    }));
  }, [updateState]);

  const resetAll = useCallback(() => {
    saveState(DEFAULT_OVERLAY_CONTROL_STATE);
  }, [saveState]);

  return useMemo(
    () => ({
      state,
      updateState,
      resetStartingTimer,
      resetAll,
    }),
    [resetAll, resetStartingTimer, state, updateState],
  );
}
