import type {
  AssetType,
  BrbScreenConfig,
  EndingScreenConfig,
  LiveScreenConfig,
  OverlayConfigFieldValue,
  OverlayScreenConfig,
  ScreenId,
  StartingScreenConfig,
} from '../../../../types/overlay.types';
import { Button } from '../../../../components/common/Button';
import { AssetDropzone } from '../../../../components/control/AssetDropzone';
import { PropertySection } from '../../../../components/control/PropertySection';
import { PropertyToggle } from '../../../../components/control/PropertyToggle';
import styles from '../../../../screens/ControlScreen/ControlPanel.module.scss';
import type { ScreenUpdater } from '../../types/overlayControl.types';
import { BackgroundImageSection } from '../BackgroundImageSection/BackgroundImageSection';
import { CountdownTimerSection } from '../CountdownTimerSection/CountdownTimerSection';
import { HotkeySection } from '../HotkeySection/HotkeySection';
import { OverlayFieldsSection } from '../OverlayFieldsSection/OverlayFieldsSection';

type ScreenSettingsPanelProps = {
  disabled?: boolean;
  isDirty?: boolean;
  screen: OverlayScreenConfig;
  onFieldChange: (
    screenId: ScreenId,
    fieldPath: string,
    value: OverlayConfigFieldValue,
  ) => void;
  onSave: () => void;
  onScreenChange: ScreenUpdater;
  onUpload: (screenId: ScreenId, assetType: AssetType, file: File) => Promise<void>;
};

function getHotkeyIndex(screenId: ScreenId) {
  if (screenId === 'live') {
    return 5;
  }

  if (screenId === 'starting' || screenId === 'brb') {
    return 4;
  }

  return 3;
}

function screenHasTimer(
  screen: OverlayScreenConfig,
): screen is StartingScreenConfig | BrbScreenConfig {
  return screen.id === 'starting' || screen.id === 'brb';
}

function LiveQrSection({
  disabled,
  onFieldChange,
  onUpload,
  screen,
}: Pick<
  ScreenSettingsPanelProps,
  'disabled' | 'onFieldChange' | 'onUpload'
> & {
  screen: LiveScreenConfig;
}) {
  const qr = screen.imageSlots.qr;

  return (
    <PropertySection index={4} title="QR Image">
      <PropertyToggle
        checked={qr.visible !== false}
        label="Show QR"
        onChange={(checked) =>
          onFieldChange(screen.id, 'imageSlots.qr.visible', checked)
        }
      />
      <AssetDropzone
        assetType="qr"
        currentPath={qr.imagePath}
        disabled={disabled}
        screenId={screen.id}
        onClear={() => onFieldChange(screen.id, 'imageSlots.qr.imagePath', '')}
        onUpload={onUpload}
      />
    </PropertySection>
  );
}

export function ScreenSettingsPanel({
  disabled,
  isDirty,
  onFieldChange,
  onSave,
  onScreenChange,
  onUpload,
  screen,
}: ScreenSettingsPanelProps) {
  const typedScreen = screen as
    | StartingScreenConfig
    | LiveScreenConfig
    | BrbScreenConfig
    | EndingScreenConfig;

  return (
    <aside className={styles.settingsPanel}>
      <header className={styles.settingsHeader}>
        <h2>
          <span aria-hidden="true">SET</span>
          Screen Settings
        </h2>
        <span aria-hidden="true">...</span>
      </header>

      <div className={styles.settingsBody}>
        <BackgroundImageSection
          disabled={disabled}
          screen={typedScreen}
          onFieldChange={onFieldChange}
          onUpload={onUpload}
        />

        {screenHasTimer(typedScreen) ? (
          <CountdownTimerSection
            screen={typedScreen}
            onFieldChange={onFieldChange}
          />
        ) : null}

        <OverlayFieldsSection
          screen={typedScreen}
          onFieldChange={onFieldChange}
          onScreenChange={onScreenChange}
        />

        {typedScreen.id === 'live' ? (
          <LiveQrSection
            disabled={disabled}
            screen={typedScreen}
            onFieldChange={onFieldChange}
            onUpload={onUpload}
          />
        ) : null}

        <HotkeySection index={getHotkeyIndex(typedScreen.id)} />
      </div>

      <footer className={styles.settingsFooter}>
        <Button disabled={disabled || !isDirty} variant="primary" onClick={onSave}>
          <span aria-hidden="true">SAVE</span>
          Save Changes
        </Button>
      </footer>
    </aside>
  );
}
