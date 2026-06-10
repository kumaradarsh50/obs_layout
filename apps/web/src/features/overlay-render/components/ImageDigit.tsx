import { useState } from 'react';

type ImageDigitProps = {
  alt: string;
  className?: string;
  src: string;
  value: string;
  onImageError: () => void;
};

export function ImageDigit({
  alt,
  className,
  onImageError,
  src,
  value,
}: ImageDigitProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <span className={className}>{value}</span>;
  }

  return (
    <img
      alt={alt}
      className={className}
      draggable={false}
      src={src}
      onError={() => {
        setFailed(true);
        onImageError();
      }}
    />
  );
}
