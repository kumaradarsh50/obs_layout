import { Navigate, useParams } from 'react-router-dom';
import { OverlaySceneRenderer } from '../../features/overlay-render/components/OverlaySceneRenderer';
import { useOverlayConfig } from '../../hooks/useOverlayConfig';
import type { ScreenId } from '../../types/overlay.types';
import './PreviewScreen.css';

function isScreenId(value: string | undefined): value is ScreenId {
  return (
    value === 'starting' ||
    value === 'live' ||
    value === 'brb' ||
    value === 'ending'
  );
}

export function PreviewScreen() {
  const { screenId } = useParams();
  const { config, dummyData } = useOverlayConfig();

  if (!isScreenId(screenId)) {
    return <Navigate replace to="/preview/starting" />;
  }

  return (
    <main className="preview-overlay-screen">
      <OverlaySceneRenderer
        dummyData={dummyData}
        mode="obs"
        screen={config.screens[screenId]}
      />
    </main>
  );
}
