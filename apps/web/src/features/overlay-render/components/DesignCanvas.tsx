import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1080;

type DesignCanvasProps = {
  children: ReactNode;
};

export function DesignCanvas({ children }: DesignCanvasProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const canvasStyle = {
    '--scene-unit-x': '1px',
    '--scene-unit-y': '1px',
    transform: `translate(-50%, -50%) scale(${scale})`,
  } as CSSProperties;

  useLayoutEffect(() => {
    const frame = frameRef.current;

    if (!frame) {
      return undefined;
    }

    let animationFrame = 0;

    const updateScale = () => {
      const rect = frame.getBoundingClientRect();
      const nextScale = Math.min(
        rect.width / DESIGN_WIDTH,
        rect.height / DESIGN_HEIGHT,
      );

      setScale((currentScale) =>
        Math.abs(currentScale - nextScale) > 0.001 ? nextScale : currentScale,
      );
    };

    const queueUpdate = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(updateScale);
    };

    const observer = new ResizeObserver(queueUpdate);
    observer.observe(frame);
    queueUpdate();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="design-canvas-frame" ref={frameRef}>
      <div className="design-canvas" style={canvasStyle}>
        {children}
      </div>
    </div>
  );
}
