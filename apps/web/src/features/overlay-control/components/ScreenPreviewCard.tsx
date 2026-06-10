import type { DummyOverlayData, OverlayScreenConfig } from '../../../types/overlay.types';
import styles from '../../../screens/ControlScreen/ControlPanel.module.scss';
import { Badge } from '../../../components/ui/Badge';
import { OverlayPreview } from './OverlayPreview';

type ScreenPreviewCardProps = {
  dummyData: DummyOverlayData;
  screen: OverlayScreenConfig;
};

export function ScreenPreviewCard({ dummyData, screen }: ScreenPreviewCardProps) {
  return (
    <section className={styles.previewCard}>
      <div className={styles.previewHeader}>
        <div className={styles.previewTitle}>
          <span className={styles.pinkPlus} aria-hidden="true">
            +
          </span>
          <h2>{screen.name} Screen Preview</h2>
        </div>
        <div className={styles.previewMeta}>
          <Badge className={`${styles.chip} ${styles.activeChip}`} variant="success">
            ACTIVE
          </Badge>
          <Badge className={`${styles.chip} ${styles.timeChip}`} variant="accent">
            05:41
          </Badge>
          <Badge className={styles.chip}>16:9</Badge>
        </div>
      </div>
      <OverlayPreview dummyData={dummyData} screen={screen} />
      <p className={styles.previewHint}>
        ⓘ This is a preview. Actual output may vary slightly in your streaming software.
      </p>
    </section>
  );
}
