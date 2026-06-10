import type {
  OverlayConfigFieldValue,
  OverlayScreenConfig,
  ScreenId,
} from '../../../../types/overlay.types';
import { PropertyInput } from '../../../../components/control/PropertyInput';
import { PropertySection } from '../../../../components/control/PropertySection';
import styles from '../../../../screens/ControlScreen/ControlPanel.module.scss';
import { REQUIRED_FIELD_KEYS } from '../../constants/overlayControl.constants';
import type { ScreenUpdater } from '../../types/overlayControl.types';
import {
  createDefaultTextField,
  getFieldLabel,
  getTextFieldEntries,
} from '../../utils/overlayControl.utils';

type OverlayFieldsSectionProps = {
  screen: OverlayScreenConfig;
  onFieldChange: (
    screenId: ScreenId,
    fieldPath: string,
    value: OverlayConfigFieldValue,
  ) => void;
  onScreenChange: ScreenUpdater;
};

export function OverlayFieldsSection({
  onFieldChange,
  onScreenChange,
  screen,
}: OverlayFieldsSectionProps) {
  const entries = getTextFieldEntries(screen);

  return (
    <PropertySection index={3} title="Overlay Fields">
      <div className={styles.fieldRows}>
        {entries.map(([fieldKey, field]) => {
          const isRequired = REQUIRED_FIELD_KEYS[screen.id].includes(fieldKey);

          return (
            <div className={styles.fieldRow} key={fieldKey}>
              <span className={styles.dragHandle} aria-hidden="true">
                :
              </span>
              <PropertyInput
                label="Name"
                value={getFieldLabel(fieldKey, field)}
                onChange={(value) =>
                  onFieldChange(screen.id, `dynamicFields.${fieldKey}.label`, value)
                }
              />
              <PropertyInput
                label="Value"
                value={field.value}
                onChange={(value) =>
                  onFieldChange(screen.id, `dynamicFields.${fieldKey}.value`, value)
                }
              />
              <button
                className={styles.iconButton}
                title="Edit field position from config"
                type="button"
              >
                E
              </button>
              <button
                className={styles.iconButton}
                disabled={isRequired}
                title={isRequired ? 'Core fields are required by this template' : 'Delete field'}
                type="button"
                onClick={() =>
                  onScreenChange(screen.id, (currentScreen) => {
                    const dynamicFields = {
                      ...(currentScreen.dynamicFields as unknown as Record<string, unknown>),
                    };
                    delete dynamicFields[fieldKey];

                    return {
                      ...currentScreen,
                      dynamicFields,
                    } as OverlayScreenConfig;
                  })
                }
              >
                D
              </button>
            </div>
          );
        })}
      </div>
      <button
        className={styles.addFieldButton}
        type="button"
        onClick={() =>
          onScreenChange(screen.id, (currentScreen) => {
            const key = `customField${Date.now()}`;
            const dynamicFields = {
              ...(currentScreen.dynamicFields as unknown as Record<string, unknown>),
              [key]: createDefaultTextField(),
            };

            return {
              ...currentScreen,
              dynamicFields,
            } as OverlayScreenConfig;
          })
        }
      >
        <span aria-hidden="true">+</span>
        Add Field
      </button>
    </PropertySection>
  );
}
