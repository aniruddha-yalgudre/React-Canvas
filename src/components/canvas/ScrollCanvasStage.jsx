/* eslint-disable react/prop-types */
import { useEffect, useRef } from 'react';
import { useCanvasSequence } from '../../hooks/useCanvasSequence';

/**
 * Sticky 400vh canvas backdrop stage that scrubs through all 469 PNG frames
 * stored in `public/canvas/` across Pages 1-4 (Hero, Key Word, Have Fun, Playground).
 */
export default function ScrollCanvasStage({ children, onReady }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);

  const { firstFrameReady, isFullyLoaded } = useCanvasSequence({
    stageRef,
    canvasRef,
  });

  useEffect(() => {
    if (isFullyLoaded) {
      onReady?.();
    }
  }, [isFullyLoaded, onReady]);

  return (
    <div ref={stageRef} className="relative w-full bg-surface-primary">
      {/* Sticky full-viewport canvas layer promoted to its own GPU layer */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden pointer-events-none z-20 will-change-transform">
        <canvas
          ref={canvasRef}
          aria-label="CyberFiction 3D cyborg scroll sequence"
          className={`h-full w-full block transition-opacity duration-500 ${
            firstFrameReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* Pages 1-4 overlay the 400vh canvas track */}
      <div className="-mt-[100dvh] relative">{children}</div>
    </div>
  );
}
