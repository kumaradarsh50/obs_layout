import { LiveDynamicText } from '../../components/live/LiveDynamicText';
import { LiveQrSlot } from '../../components/live/LiveQrSlot';
import { useOverlayControlState } from '../../hooks/useOverlayControlState';
import './LiveScreen.css';

export function LiveScreen() {
  const { state } = useOverlayControlState();
  const liveState = state.live;

  return (
    <main className="live-screen" aria-label="Live overlay">
      <img
        className="live-screen__background"
        src={liveState.backgroundImage}
        alt=""
        aria-hidden="true"
        draggable={false}
      />

      <LiveDynamicText
        value={liveState.recentMember.value}
        field={liveState.recentMember}
      />
      <LiveDynamicText
        value={liveState.latestSubscriber.value}
        field={liveState.latestSubscriber}
      />
      <LiveDynamicText
        value={liveState.targetGoal.value}
        field={liveState.targetGoal}
      />

      <LiveQrSlot src={liveState.qr.image} slot={liveState.qr} />
    </main>
  );
}
