import { AppShell } from '../../components/common/AppShell';
import { ControlHeader } from '../../features/overlay-control/components/ControlHeader';
import { ControlLayout } from '../../features/overlay-control/components/ControlLayout';
import { ControlSidebar } from '../../features/overlay-control/components/ControlSidebar';
import { MobileBottomNav } from '../../features/overlay-control/components/MobileBottomNav';
import { ScreenList } from '../../features/overlay-control/components/ScreenList';
import { ScreenPreviewCard } from '../../features/overlay-control/components/ScreenPreviewCard';
import { ScreenSettingsPanel } from '../../features/overlay-control/components/ScreenSettingsPanel/ScreenSettingsPanel';
import { StreamStatsGrid } from '../../features/overlay-control/components/StreamStatsGrid';
import { useOverlayControl } from '../../features/overlay-control/hooks/useOverlayControl';
import styles from './ControlPanel.module.scss';

export function ControlScreen() {
  const {
    clearError,
    dummyData,
    error,
    isDirty,
    publishedOverlay,
    previewScreen,
    previewSelectedScreen,
    publishChanges,
    saveChanges,
    screens,
    selectOverlayScreen,
    selectedScreen,
    selectedScreenId,
    status,
    uploadAsset,
    updateField,
    updateScreenConfig,
  } = useOverlayControl();

  return (
    <AppShell>
      <ControlLayout
        header={
          <ControlHeader
            isDirty={isDirty}
            isSaving={status === 'saving'}
            onPreview={previewSelectedScreen}
            onPublish={() => void publishChanges()}
          />
        }
        mobileNav={
          <MobileBottomNav
            activeId={selectedScreenId}
            onPreview={previewSelectedScreen}
            onSelect={selectOverlayScreen}
          />
        }
        main={
          <div className={styles.stack}>
            {error ? (
              <div className={styles.alert}>
                <span>{error}</span>
                <button type="button" onClick={clearError}>
                  Dismiss
                </button>
              </div>
            ) : null}
            {publishedOverlay ? (
              <div className={`${styles.alert} ${styles.successAlert}`}>
                <span>
                  Published OBS URL: <strong>{publishedOverlay.publicUrl}</strong>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    window.open(
                      publishedOverlay.publicUrl,
                      '_blank',
                      'noopener,noreferrer',
                    )
                  }
                >
                  Open
                </button>
              </div>
            ) : null}
            <ScreenPreviewCard dummyData={dummyData} screen={previewScreen} />
            <ScreenList
              activeId={previewScreen.id}
              screens={screens}
              onSelect={selectOverlayScreen}
            />
          </div>
        }
        properties={
          <ScreenSettingsPanel
            disabled={status !== 'idle'}
            isDirty={isDirty}
            screen={selectedScreen}
            onFieldChange={updateField}
            onSave={() => void saveChanges()}
            onScreenChange={updateScreenConfig}
            onUpload={uploadAsset}
          />
        }
        sidebar={
          <ControlSidebar
            activeId={selectedScreenId}
            onSelect={selectOverlayScreen}
          />
        }
        stats={<StreamStatsGrid />}
      />
    </AppShell>
  );
}
