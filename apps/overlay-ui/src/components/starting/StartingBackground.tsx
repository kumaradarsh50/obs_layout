import { useState } from 'react';

type StartingBackgroundProps = {
  src: string;
};

export function StartingBackground({ src }: StartingBackgroundProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <>
      {!isLoaded && !hasError && <div className="starting-screen__fallback-bg" />}

      {!hasError && (
        <img
          className="starting-screen__background"
          src={src}
          alt=""
          aria-hidden="true"
          draggable={false}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
        />
      )}
    </>
  );
}
