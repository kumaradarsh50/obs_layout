import { OverlaySceneRenderer } from '../../features/overlay-render/components/OverlaySceneRenderer';
import { useOverlayConfig } from '../../hooks/useOverlayConfig';
import './LiveScreen.css';

export function LiveScreen() {
  const { config, dummyData } = useOverlayConfig();
  const screen = config.screens.live;

  return (
    <main className="obs-screen live-screen">
      <OverlaySceneRenderer
        dummyData={dummyData}
        mode="obs"
        screen={screen}
      />
    </main>
  );
}
