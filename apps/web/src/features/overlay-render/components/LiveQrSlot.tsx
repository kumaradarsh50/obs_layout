import type { CSSProperties } from 'react';
import { useState } from 'react';
import type { ImageSlot } from '../../../types/overlay.types';

type LiveQrSlotProps = {
  slot: ImageSlot;
  imagePath?: string;
};

export function LiveQrSlot({ imagePath, slot }: LiveQrSlotProps) {
  const [hasError, setHasError] = useState(false);

  if (slot.visible === false) {
    return null;
  }

  const style = {
    '--qr-left': slot.left,
    '--qr-top': slot.top,
    '--qr-width': slot.width,
    '--qr-height': slot.height,
  } as CSSProperties;

  return (
    <div className="live-qr-slot" style={style}>
      {!hasError && (imagePath || slot.imagePath) ? (
        <img
          alt=""
          draggable={false}
          src={imagePath ?? slot.imagePath}
          onError={() => setHasError(true)}
        />
      ) : (
        <span>QR</span>
      )}
    </div>
  );
}
