import type {
  AssetType,
  OverlayConfigFieldValue,
  OverlayScreenConfig,
  ScreenId,
} from '../../../../types/overlay.types';
import { AssetDropzone } from '../../../../components/control/AssetDropzone';
import { PropertySection } from '../../../../components/control/PropertySection';

type BackgroundImageSectionProps = {
  disabled?: boolean;
  screen: OverlayScreenConfig;
  onFieldChange: (
    screenId: ScreenId,
    fieldPath: string,
    value: OverlayConfigFieldValue,
  ) => void;
  onUpload: (screenId: ScreenId, assetType: AssetType, file: File) => Promise<void>;
};

export function BackgroundImageSection({
  disabled,
  onFieldChange,
  onUpload,
  screen,
}: BackgroundImageSectionProps) {
  return (
    <PropertySection index={1} title="Background Image">
      <AssetDropzone
        assetType="background"
        currentPath={screen.backgroundImagePath}
        disabled={disabled}
        screenId={screen.id}
        onClear={() => {
          onFieldChange(screen.id, 'backgroundImagePath', '');
          onFieldChange(screen.id, 'previewImagePath', '');
        }}
        onUpload={onUpload}
      />
    </PropertySection>
  );
}
