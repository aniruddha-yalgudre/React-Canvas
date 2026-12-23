import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CANVAS_CONFIG } from '../data/cyberfictionData';

gsap.registerPlugin(ScrollTrigger);

const PRELOAD_CONCURRENCY = 20;

/**
 * Progressively preloads `/canvas/0001.png`..`/canvas/0469.png` with bounded
 * concurrency, caches canvas geometry/draw indices to skip redundant redraws,
 * and scrubs frames via GSAP ScrollTrigger.
 */
export function useCanvasSequence({ stageRef, canvasRef }) {
  const imagesRef = useRef([]);
  const frameStateRef = useRef({ currentIndex: 0 });
  const lastDrawnIndexRef = useRef(-1);
  const viewportRef = useRef({ width: 0, height: 0, dpr: 1 });
  const ctxRef = useRef(null);

  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [isFullyLoaded, setIsFullyLoaded] = useState(false);

  const totalFrames = CANVAS_CONFIG.totalFrames;

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return false;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;

    const prev = viewportRef.current;
    if (prev.width === width && prev.height === height && prev.dpr === dpr) {
      return false;
    }

    viewportRef.current = { width, height, dpr };
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);

    if (!ctxRef.current) {
      ctxRef.current = canvas.getContext('2d', { alpha: true });
    }
    if (ctxRef.current) {
      ctxRef.current.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctxRef.current.imageSmoothingEnabled = true;
      ctxRef.current.imageSmoothingQuality = 'high';
    }
    return true;
  }, [canvasRef]);

  const drawFrame = useCallback(
    (index, forceRedraw = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const safeIndex = Math.max(0, Math.min(totalFrames - 1, index));
      if (!forceRedraw && lastDrawnIndexRef.current === safeIndex) {
        return;
      }

      if (!ctxRef.current) {
        syncCanvasSize();
      }
      const ctx = ctxRef.current;
      if (!ctx) return;

      let img = imagesRef.current[safeIndex];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let i = safeIndex - 1; i >= 0; i--) {
          const candidate = imagesRef.current[i];
          if (candidate && candidate.complete && candidate.naturalWidth > 0) {
            img = candidate;
            break;
          }
        }
      }

      if (!img || !img.complete || img.naturalWidth === 0) return;

      const { width, height } = viewportRef.current;
      if (width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      // Responsive cover fit: full-bleed center on desktop, bottom-anchored on mobile portrait
      const hRatio = width / img.naturalWidth;
      const vRatio = height / img.naturalHeight;
      const ratio =
        width < 640 ? Math.max(hRatio * 1.15, vRatio * 0.82) : Math.max(hRatio, vRatio);

      const drawWidth = img.naturalWidth * ratio;
      const drawHeight = img.naturalHeight * ratio;
      const offsetX = (width - drawWidth) / 2;
      const offsetY = drawHeight >= height ? (height - drawHeight) / 2 : height - drawHeight;

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

      lastDrawnIndexRef.current = safeIndex;
      frameStateRef.current.currentIndex = safeIndex;
    },
    [canvasRef, syncCanvasSize, totalFrames]
  );

  useEffect(() => {
    let isMounted = true;
    const loadedImages = new Array(totalFrames);
    imagesRef.current = loadedImages;

    let completed = 0;
    let nextQueueIndex = 1; // Frame 0 (0001.png) starts immediately first

    const loadSingleFrame = (idx, onSettled) => {
      if (!isMounted) return;
      const img = new Image();
      img.decoding = 'async';

      const finish = (didLoad) => {
        if (!isMounted) return;
        if (didLoad) {
          loadedImages[idx] = img;
          if (idx === 0) {
            syncCanvasSize();
            setFirstFrameReady(true);
            drawFrame(0, true);
          }
        }
        completed += 1;
        if (completed >= totalFrames) {
          setIsFullyLoaded(true);
        }
        onSettled?.();
      };

      img.onload = () => finish(true);
      img.onerror = () => finish(false);
      img.src = CANVAS_CONFIG.getFramePath(idx + 1);
    };

    const pumpQueue = () => {
      if (!isMounted || nextQueueIndex >= totalFrames) return;
      const currentIdx = nextQueueIndex;
      nextQueueIndex += 1;
      loadSingleFrame(currentIdx, pumpQueue);
    };

    // Prioritize frame 0 first, then start bounded concurrent workers in ascending order
    loadSingleFrame(0, () => {
      const workers = Math.min(PRELOAD_CONCURRENCY, totalFrames - 1);
      for (let w = 0; w < workers; w++) {
        pumpQueue();
      }
    });

    return () => {
      isMounted = false;
      for (let i = 0; i < loadedImages.length; i++) {
        const img = loadedImages[i];
        if (img && !img.complete) {
          img.onload = null;
          img.onerror = null;
          img.src = '';
        }
      }
    };
  }, [drawFrame, syncCanvasSize, totalFrames]);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return undefined;

    syncCanvasSize();

    const ctx = gsap.context(() => {
      gsap.to(frameStateRef.current, {
        currentIndex: totalFrames - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: stageEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          drawFrame(Math.round(frameStateRef.current.currentIndex));
        },
      });
    }, stageRef);

    let rafId = 0;
    let refreshTimer = 0;

    const handleResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const changed = syncCanvasSize();
        if (changed) {
          drawFrame(Math.round(frameStateRef.current.currentIndex), true);
        }
      });

      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(rafId);
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [drawFrame, stageRef, syncCanvasSize, totalFrames]);

  return {
    firstFrameReady,
    isFullyLoaded,
  };
}
