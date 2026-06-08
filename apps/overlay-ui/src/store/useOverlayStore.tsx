/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useRef,
} from 'react';
import {
  areOverlayStatesEqual,
  DEFAULT_OVERLAY_STATE,
  normalizeOverlayState,
} from '../config/overlayState';
import type { OverlaySocket } from '../realtime/socketClient';
import {
  isOverlayStorageEvent,
  readOverlayStateFromStorage,
  writeOverlayStateToStorage,
} from './overlayStorage';
import type { OverlayState, OverlayStore } from '../types/overlay';

function createSourceId() {
  return window.crypto?.randomUUID?.() ?? `overlay-${Date.now()}`;
}

const OverlayContext = createContext<OverlayStore | null>(null);

async function postStateFallback(state: OverlayState) {
  const { postOverlayState } = await import('../api/overlayApi');
  return postOverlayState(state);
}

export function OverlayProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<OverlayState>(readOverlayStateFromStorage);
  const [socketStatus, setSocketStatus] =
    useState<OverlayStore['socketStatus']>('connecting');
  const socketRef = useRef<OverlaySocket | null>(null);
  const sourceIdRef = useRef(createSourceId());
  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
    document.documentElement.dataset.reducedMotion = String(state.reducedMotion);
  }, [state]);

  useEffect(() => {
    writeOverlayStateToStorage(state);
  }, [state]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (isOverlayStorageEvent(event)) {
        setState(readOverlayStateFromStorage());
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    let cancelled = false;

    void import('../api/overlayApi')
      .then(({ fetchOverlayState }) => fetchOverlayState())
      .then((incomingState) => {
        if (cancelled) {
          return;
        }

        const nextState = normalizeOverlayState(incomingState);
        setState((current) =>
          areOverlayStatesEqual(current, nextState) ? current : nextState,
        );
      })
      .catch(() => {
        setSocketStatus((current) =>
          current === 'connected' ? current : 'disconnected',
        );
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let activeSocket: OverlaySocket | null = null;
    let cancelled = false;

    const handleConnect = () => {
      if (!activeSocket) {
        return;
      }

      setSocketStatus('connected');
      activeSocket.emit('overlay:hello', {
        role:
          window.location.pathname === '/control'
            ? 'control'
            : 'scene',
        sourceId: sourceIdRef.current,
        state: stateRef.current,
      });
    };

    const handleRemoteState = (incomingState: OverlayState) => {
      const nextState = normalizeOverlayState(incomingState);

      setState((current) =>
        areOverlayStatesEqual(current, nextState) ? current : nextState,
      );
    };

    const handleDisconnect = () => {
      setSocketStatus('disconnected');
    };

    const handleConnectError = () => {
      setSocketStatus('disconnected');
    };

    void import('../realtime/socketClient').then(({ createOverlaySocket }) => {
      if (cancelled) {
        return;
      }

      const socket = createOverlaySocket();
      activeSocket = socket;
      socketRef.current = socket;
      socket.on('connect', handleConnect);
      socket.on('overlay:state', handleRemoteState);
      socket.on('disconnect', handleDisconnect);
      socket.on('connect_error', handleConnectError);

      if (socket.connected) {
        handleConnect();
      }
    });

    return () => {
      cancelled = true;

      if (activeSocket) {
        activeSocket.off('connect', handleConnect);
        activeSocket.off('overlay:state', handleRemoteState);
        activeSocket.off('disconnect', handleDisconnect);
        activeSocket.off('connect_error', handleConnectError);
        activeSocket.disconnect();
      }

      socketRef.current = null;
    };
  }, []);

  const updateOverlay = useCallback((updates: Partial<OverlayState>) => {
    setState((current) => {
      const nextState = normalizeOverlayState({ ...current, ...updates });

      if (socketRef.current?.connected) {
        socketRef.current.emit('overlay:update', {
          sourceId: sourceIdRef.current,
          state: nextState,
        });
      } else {
        void postStateFallback(nextState).catch(() => {
          setSocketStatus('disconnected');
        });
      }

      return nextState;
    });
  }, []);

  const resetOverlay = useCallback(() => {
    setState(() => {
      if (socketRef.current?.connected) {
        socketRef.current.emit('overlay:update', {
          sourceId: sourceIdRef.current,
          state: DEFAULT_OVERLAY_STATE,
        });
      } else {
        void postStateFallback(DEFAULT_OVERLAY_STATE).catch(() => {
          setSocketStatus('disconnected');
        });
      }

      return DEFAULT_OVERLAY_STATE;
    });
  }, []);

  const value = useMemo(
    () => ({ state, socketStatus, updateOverlay, resetOverlay }),
    [resetOverlay, socketStatus, state, updateOverlay],
  );

  return (
    <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>
  );
}

export function useOverlayStore() {
  const context = useContext(OverlayContext);

  if (!context) {
    throw new Error('useOverlayStore must be used inside OverlayProvider');
  }

  return context;
}
