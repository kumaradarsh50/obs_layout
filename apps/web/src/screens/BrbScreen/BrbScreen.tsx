import { OverlaySceneRenderer } from '../../features/overlay-render/components/OverlaySceneRenderer';
import { useOverlayConfig } from '../../hooks/useOverlayConfig';
import './BrbScreen.css';

export function BrbScreen() {
  const { config, dummyData } = useOverlayConfig();
  const screen = config.screens.brb;

  return (
    <main className="obs-screen brb-screen">
      <OverlaySceneRenderer
        dummyData={dummyData}
        mode="obs"
        screen={screen}
      />
    </main>
  );
}
