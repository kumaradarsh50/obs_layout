import { Button } from '../../../components/ui/Button';
import styles from '../../../screens/ControlScreen/ControlPanel.module.scss';

type ControlHeaderProps = {
  isDirty: boolean;
  isSaving: boolean;
  onPreview: () => void;
  onPublish: () => void;
};

export function ControlHeader({
  isDirty,
  isSaving,
  onPreview,
  onPublish,
}: ControlHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.mobileHeader}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>ME</div>
          <div className={styles.brandTitle}>
            <strong>
              Miss<span>EVIL</span>
            </strong>
            <small>Overlay Studio</small>
          </div>
        </div>
        <span className={styles.chip}>{isDirty ? 'Draft' : 'Synced'}</span>
      </div>

      <div className={styles.headerTitle}>
        <div className={styles.headerIcon}>CP</div>
        <div className={styles.headerCopy}>
          <h1>Overlay Control Panel</h1>
          <p>Manage and customize your stream overlay screens.</p>
        </div>
      </div>

      <div className={styles.headerActions}>
        <Button variant="ghost" onClick={onPreview}>
          <span aria-hidden="true">VIEW</span>
          Preview Overlay
        </Button>
        <Button disabled={isSaving} variant="primary" onClick={onPublish}>
          <span aria-hidden="true">UP</span>
          Publish Changes
        </Button>
      </div>
    </header>
  );
}
