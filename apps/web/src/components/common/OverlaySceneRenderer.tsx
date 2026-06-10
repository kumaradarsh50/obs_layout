import { useState } from 'react';
import { LiveDynamicText } from '../live/LiveDynamicText';
import { LiveQrSlot } from '../live/LiveQrSlot';
import { ImageCountdownTimer } from '../starting/ImageCountdownTimer';
import type {
  DummyOverlayData,
  OverlayScreenConfig,
  TextDynamicField,
} from '../../types/overlay.types';
import { cn } from '../../utils/cn';
import { DesignCanvas } from './DesignCanvas';

type OverlaySceneRendererProps = {
  dummyData: DummyOverlayData;
  mode: 'obs' | 'preview';
  screen: OverlayScreenConfig;
};

function SceneBackground({
  showFallback,
  src,
}: {
  showFallback: boolean;
  src: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return showFallback ? (
      <div className="overlay-scene__missing-bg">Missing background</div>
    ) : null;
  }

  return (
    <img
      alt=""
      className="overlay-scene__background"
      draggable={false}
      src={src}
      onError={() => {
        console.warn(`Overlay background failed: ${src}`);
        setFailed(true);
      }}
    />
  );
}

function fieldWithValue(field: TextDynamicField, value: string): TextDynamicField {
  return {
    ...field,
    value,
  };
}

function isTextDynamicField(value: unknown): value is TextDynamicField {
  return (
    Boolean(value) &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    typeof (value as TextDynamicField).value === 'string' &&
    typeof (value as TextDynamicField).left === 'number' &&
    typeof (value as TextDynamicField).top === 'number' &&
    typeof (value as TextDynamicField).width === 'number' &&
    typeof (value as TextDynamicField).height === 'number' &&
    typeof (value as TextDynamicField).fontSize === 'number'
  );
}

function renderExtraTextFields(
  screen: OverlayScreenConfig,
  builtInKeys: string[],
) {
  return Object.entries(screen.dynamicFields as unknown as Record<string, unknown>)
    .filter(([key, value]) => !builtInKeys.includes(key) && isTextDynamicField(value))
    .map(([key, field]) => (
      <LiveDynamicText field={field as TextDynamicField} key={key} />
    ));
}

function renderSceneContent(
  screen: OverlayScreenConfig,
  dummyData: DummyOverlayData,
) {
  switch (screen.id) {
    case 'starting':
      return (
        <>
          <ImageCountdownTimer
            storageKey="starting"
            timer={screen.dynamicFields.timer}
          />
          {renderExtraTextFields(screen, ['timer'])}
        </>
      );

    case 'live':
      return (
        <>
          <LiveDynamicText
            field={fieldWithValue(
              screen.dynamicFields.recentMember,
              screen.dynamicFields.recentMember.value || dummyData.live.recentMember,
            )}
          />
          <LiveDynamicText
            field={fieldWithValue(
              screen.dynamicFields.latestSubscriber,
              screen.dynamicFields.latestSubscriber.value ||
                dummyData.live.latestSubscriber,
            )}
          />
          <LiveDynamicText
            field={fieldWithValue(
              screen.dynamicFields.targetGoal,
              screen.dynamicFields.targetGoal.value || dummyData.live.targetGoal,
            )}
          />
          <LiveQrSlot
            imagePath={screen.imageSlots.qr.imagePath || dummyData.live.qrImagePath}
            slot={screen.imageSlots.qr}
          />
          {renderExtraTextFields(screen, [
            'recentMember',
            'latestSubscriber',
            'targetGoal',
          ])}
        </>
      );

    case 'brb':
      return (
        <>
          <LiveDynamicText
            field={fieldWithValue(
              screen.dynamicFields.message,
              screen.dynamicFields.message.value || dummyData.brb.message,
            )}
          />
          <ImageCountdownTimer
            storageKey="brb"
            timer={screen.dynamicFields.resumeTimer}
          />
          {renderExtraTextFields(screen, ['message', 'resumeTimer'])}
        </>
      );

    case 'ending':
      return (
        <>
          <LiveDynamicText
            field={fieldWithValue(
              screen.dynamicFields.message,
              screen.dynamicFields.message.value || dummyData.ending.message,
            )}
          />
          {renderExtraTextFields(screen, ['message'])}
        </>
      );
  }
}

export function OverlaySceneRenderer({
  dummyData,
  mode,
  screen,
}: OverlaySceneRendererProps) {
  const backgroundPath =
    mode === 'preview'
      ? screen.previewImagePath || screen.backgroundImagePath
      : screen.backgroundImagePath;

  return (
    <div
      className={cn(
        'overlay-scene',
        mode === 'obs' ? 'overlay-scene--obs' : 'overlay-scene--preview',
      )}
    >
      <DesignCanvas>
        <SceneBackground
          showFallback={mode === 'preview'}
          src={backgroundPath}
        />
        {renderSceneContent(screen, dummyData)}
      </DesignCanvas>
    </div>
  );
}
