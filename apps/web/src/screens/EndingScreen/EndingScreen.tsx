import { OverlaySceneRenderer } from '../../features/overlay-render/components/OverlaySceneRenderer';
import { useOverlayConfig } from '../../hooks/useOverlayConfig';
import './EndingScreen.css';

export function EndingScreen() {
  const { config, dummyData } = useOverlayConfig();
  const screen = config.screens.ending;

  return (
    <main className="obs-screen ending-screen">
      <OverlaySceneRenderer
        dummyData={dummyData}
        mode="obs"
        screen={screen}
      />
    </main>
  );
}
