import { PropertySection } from '../../../../components/control/PropertySection';
import styles from '../../../../screens/ControlScreen/ControlPanel.module.scss';

type HotkeySectionProps = {
  index: number;
};

export function HotkeySection({ index }: HotkeySectionProps) {
  return (
    <PropertySection index={index} title="Hotkey">
      <div className={styles.hotkeyRow}>
        <span>Switch Screen</span>
        <span className={styles.keyGroup}>
          <b className={styles.keyPill}>CTRL</b>
          <span>+</span>
          <b className={styles.keyPill}>SHIFT</b>
          <span>+</span>
          <b className={styles.keyPill}>1</b>
        </span>
      </div>
    </PropertySection>
  );
}
