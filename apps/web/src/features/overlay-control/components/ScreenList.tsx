import type { OverlayScreenConfig, ScreenId } from '../../../types/overlay.types';
import styles from '../../../screens/ControlScreen/ControlPanel.module.scss';

type ScreenListProps = {
  activeId: ScreenId;
  screens: OverlayScreenConfig[];
  onSelect: (screenId: ScreenId) => void;
};

const screenIconMap: Record<ScreenId, string> = {
  brb: 'B',
  ending: 'E',
  live: 'L',
  starting: 'S',
};

export function ScreenList({ activeId, onSelect, screens }: ScreenListProps) {
  return (
    <section className={styles.screenList}>
      <h2>Other Screens</h2>
      <div className={styles.screenGrid}>
        {screens
          .filter((screen) => screen.id !== activeId)
          .map((screen) => (
            <button
              className={styles.screenCard}
              key={screen.id}
              type="button"
              onClick={() => onSelect(screen.id)}
            >
              <div className={styles.screenThumb}>
                <img alt="" src={screen.previewImagePath || screen.backgroundImagePath} />
              </div>
              <div className={styles.screenInfo}>
                <strong className={styles.screenName}>
                  <i aria-hidden="true" />
                  <span aria-hidden="true">{screenIconMap[screen.id]}</span>
                  {screen.name}
                </strong>
                <span>1920x1080</span>
              </div>
            </button>
          ))}
      </div>
    </section>
  );
}
