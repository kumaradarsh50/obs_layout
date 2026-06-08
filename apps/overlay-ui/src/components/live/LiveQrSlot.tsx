import { useState, type CSSProperties } from 'react';
import type { LiveQrConfig } from '../../config/liveScreenConfig';

type LiveQrSlotProps = {
  src: string;
  slot: LiveQrConfig;
};

export function LiveQrSlot({ src, slot }: LiveQrSlotProps) {
  const [hasError, setHasError] = useState(false);
  const style = {
    '--qr-left': slot.left,
    '--qr-top': slot.top,
    '--qr-width': slot.width,
    '--qr-height': slot.height,
  } as CSSProperties;

  if (!src || hasError) {
    return <div className="live-qr-slot" style={style} aria-hidden="true" />;
  }

  return (
    <div className="live-qr-slot" style={style}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        draggable={false}
        decoding="async"
        onError={() => setHasError(true)}
      />
    </div>
  );
}
