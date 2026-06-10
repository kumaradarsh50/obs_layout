import { useEffect, useMemo, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { getPublicOverlay } from '../../api/publishApi';
import { OverlaySceneRenderer } from '../../features/overlay-render/components/OverlaySceneRenderer';
import { DEFAULT_DUMMY_OVERLAY_DATA } from '../../constants/defaultOverlayConfig';
import { connectOverlayRealtime } from '../../services/realtimeClient';
import type {
  OverlayConfig,
  OverlayScreenConfig,
  ScreenId,
} from '../../types/overlay.types';
import './PublicOverlayScreen.css';

function isScreenId(value: string | undefined): value is ScreenId {
  return (
    value === 'starting' ||
    value === 'live' ||
    value === 'brb' ||
    value === 'ending'
  );
}

export function PublicOverlayScreen() {
  const { screenId, slug } = useParams();
  const [config, setConfig] = useState<OverlayConfig | null>(null);
  const [error, setError] = useState<string | null>(null);
  const selectedScreen = useMemo<OverlayScreenConfig | null>(() => {
    if (!config || !isScreenId(screenId)) {
      return null;
    }

    return config.screens[screenId];
  }, [config, screenId]);

  useEffect(() => {
    if (!slug) {
      return;
    }

    let isMounted = true;
    const publishSlug = slug;

    async function loadPublishedOverlay() {
      try {
        const publishedOverlay = await getPublicOverlay(publishSlug);

        if (isMounted) {
          setConfig(publishedOverlay.config);
          setError(null);
        }
      } catch (requestError) {
        if (isMounted) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : 'Published overlay could not be loaded.',
          );
        }
      }
    }

    void loadPublishedOverlay();
    const disconnect = connectOverlayRealtime(publishSlug, (payload) => {
      if (payload.publishedOverlay.slug !== publishSlug) {
        return;
      }

      setConfig(payload.publishedOverlay.config);
      setError(null);
    });

    return () => {
      isMounted = false;
      disconnect();
    };
  }, [slug]);

  if (!slug) {
    return <Navigate replace to="/starting" />;
  }

  if (!isScreenId(screenId)) {
    return <Navigate replace to={`/overlay/${slug}/starting`} />;
  }

  if (error) {
    return (
      <main className="public-overlay-screen__state">
        Published overlay unavailable.
      </main>
    );
  }

  if (!selectedScreen) {
    return <main className="public-overlay-screen__state">Loading overlay...</main>;
  }

  return (
    <main className="public-overlay-screen">
      <OverlaySceneRenderer
        dummyData={DEFAULT_DUMMY_OVERLAY_DATA}
        mode="obs"
        screen={selectedScreen}
      />
    </main>
  );
}
