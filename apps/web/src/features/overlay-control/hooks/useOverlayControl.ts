import { resetCountdown } from '../../../hooks/useCountdown';
import { useOverlayConfig } from '../../../hooks/useOverlayConfig';
import type { AssetType, ScreenId } from '../../../types/overlay.types';

export function useOverlayControl() {
  const overlayConfig = useOverlayConfig();
  const {
    config,
    publishOverlay,
    replaceAsset,
    saveCurrentConfig,
    selectScreen,
    selectedScreen,
    selectedScreenId,
  } = overlayConfig;

  function selectOverlayScreen(screenId: ScreenId) {
    selectScreen(screenId);
  }

  function previewSelectedScreen() {
    window.open(selectedScreen.route, '_blank', 'noopener,noreferrer');
  }

  async function saveChanges() {
    await saveCurrentConfig();

    if (selectedScreenId === 'starting') {
      resetCountdown(
        'starting',
        config.screens.starting.dynamicFields.timer.durationSeconds,
      );
    }

    if (selectedScreenId === 'brb') {
      resetCountdown(
        'brb',
        config.screens.brb.dynamicFields.resumeTimer.durationSeconds,
      );
    }
  }

  async function publishChanges() {
    await saveChanges();
    await publishOverlay();
  }

  async function uploadAsset(
    screenId: ScreenId,
    assetType: AssetType,
    file: File,
  ) {
    await replaceAsset(screenId, assetType, file);
  }

  return {
    ...overlayConfig,
    previewScreen: selectedScreen,
    previewSelectedScreen,
    publishChanges,
    saveChanges,
    screens: Object.values(config.screens),
    selectOverlayScreen,
    uploadAsset,
  };
}
