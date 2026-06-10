import type {
  BrbScreenConfig,
  OverlayConfigFieldValue,
  ScreenId,
  StartingScreenConfig,
} from '../../../../types/overlay.types';
import { PropertyInput } from '../../../../components/control/PropertyInput';
import { PropertySection } from '../../../../components/control/PropertySection';
import styles from '../../../../screens/ControlScreen/ControlPanel.module.scss';
import { TIMER_ANCHORS } from '../../constants/overlayControl.constants';
import {
  anchorPosition,
  getTimerSectionModel,
  numberValue,
  updateDurationValue,
} from '../../utils/overlayControl.utils';

type CountdownTimerSectionProps = {
  screen: StartingScreenConfig | BrbScreenConfig;
  onFieldChange: (
    screenId: ScreenId,
    fieldPath: string,
    value: OverlayConfigFieldValue,
  ) => void;
};

export function CountdownTimerSection({
  onFieldChange,
  screen,
}: CountdownTimerSectionProps) {
  const { activeAnchor, duration, timer, timerPath } = getTimerSectionModel(screen);

  return (
    <PropertySection index={2} title="Countdown Timer">
      <p className={styles.smallLabel}>Duration</p>
      <div className={styles.twoColumnGrid}>
        <PropertyInput
          label="Hours"
          min={0}
          type="number"
          value={duration.hours}
          onChange={(value) =>
            onFieldChange(
              screen.id,
              `${timerPath}.durationSeconds`,
              updateDurationValue(timer.durationSeconds, 'hours', value),
            )
          }
        />
        <PropertyInput
          label="Minutes"
          min={0}
          type="number"
          value={duration.minutes}
          onChange={(value) =>
            onFieldChange(
              screen.id,
              `${timerPath}.durationSeconds`,
              updateDurationValue(timer.durationSeconds, 'minutes', value),
            )
          }
        />
      </div>

      <p className={styles.smallLabel}>Position</p>
      <div className={styles.anchorRow}>
        <div>
          <p className={styles.smallLabel}>Anchor</p>
          <div className={styles.anchorGrid} aria-label="Timer anchor">
            {TIMER_ANCHORS.map((anchor) => (
              <button
                aria-label={`Anchor ${anchor.id}`}
                className={
                  anchor.id === activeAnchor
                    ? `${styles.anchorButton} ${styles.anchorButtonActive}`
                    : styles.anchorButton
                }
                key={anchor.id}
                type="button"
                onClick={() => {
                  const position = anchorPosition(anchor, timer);
                  onFieldChange(screen.id, `${timerPath}.left`, position.left);
                  onFieldChange(screen.id, `${timerPath}.top`, position.top);
                }}
              />
            ))}
          </div>
        </div>
        <div className={styles.twoColumnGrid}>
          <PropertyInput
            label="Pos X"
            type="number"
            value={timer.left}
            onChange={(value) =>
              onFieldChange(
                screen.id,
                `${timerPath}.left`,
                numberValue(value, timer.left),
              )
            }
          />
          <PropertyInput
            label="Pos Y"
            type="number"
            value={timer.top}
            onChange={(value) =>
              onFieldChange(
                screen.id,
                `${timerPath}.top`,
                numberValue(value, timer.top),
              )
            }
          />
        </div>
      </div>

      <p className={styles.smallLabel}>Size</p>
      <div className={styles.sizeRow}>
        <PropertyInput
          label="Width"
          type="number"
          value={timer.width}
          onChange={(value) =>
            onFieldChange(
              screen.id,
              `${timerPath}.width`,
              numberValue(value, timer.width),
            )
          }
        />
        <button
          className={styles.lockButton}
          title="Aspect ratio lock placeholder"
          type="button"
        >
          LOCK
        </button>
        <PropertyInput
          label="Height"
          type="number"
          value={timer.height}
          onChange={(value) =>
            onFieldChange(
              screen.id,
              `${timerPath}.height`,
              numberValue(value, timer.height),
            )
          }
        />
      </div>
    </PropertySection>
  );
}
