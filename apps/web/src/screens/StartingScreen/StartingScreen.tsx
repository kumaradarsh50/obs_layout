import { OverlaySceneRenderer } from '../../features/overlay-render/components/OverlaySceneRenderer';
import { useOverlayConfig } from '../../hooks/useOverlayConfig';
import './StartingScreen.css';

export function StartingScreen() {
  const { config, dummyData } = useOverlayConfig();
  const screen = config.screens.starting;

  return (
    <main className="obs-screen starting-screen">
      <OverlaySceneRenderer
        dummyData={dummyData}
        mode="obs"
        screen={screen}
      />
    </main>
  );
}
