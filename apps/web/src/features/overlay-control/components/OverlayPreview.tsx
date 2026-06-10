import { OverlaySceneRenderer } from '../../overlay-render/components/OverlaySceneRenderer';
import type { DummyOverlayData, OverlayScreenConfig } from '../../../types/overlay.types';
import styles from '../../../screens/ControlScreen/ControlPanel.module.scss';

type OverlayPreviewProps = {
  dummyData: DummyOverlayData;
  screen: OverlayScreenConfig;
};

export function OverlayPreview({ dummyData, screen }: OverlayPreviewProps) {
  return (
    <div className={styles.overlayPreview}>
      <div className={styles.overlayPreviewFrame}>
        <OverlaySceneRenderer
          dummyData={dummyData}
          mode="preview"
          screen={screen}
        />
      </div>
    </div>
  );
}
