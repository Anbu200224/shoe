import { useEffect, useRef } from 'react';

export const TOTAL_FRAMES = 150;

function frameSrc(index: number) {
  const padded = String(Math.min(Math.max(index, 1), TOTAL_FRAMES)).padStart(4, '0');
  return `/frames/frame_${padded}.webp`;
}

interface FrameCanvasProps {
  frameIndexRef: React.MutableRefObject<number>;
  onProgress: (ratio: number) => void;
  onReady: () => void;
}

export function FrameCanvas({ frameIndexRef, onProgress, onReady }: FrameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const lastDrawnRef = useRef<number>(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawnRef.current = -1;
    };

    const drawCover = (img: HTMLImageElement) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const iw = img.naturalWidth || 1280;
      const ih = img.naturalHeight || 720;

      const scale = Math.max(vw / iw, vh / ih);
      const drawW = iw * scale;
      const drawH = ih * scale;
      const offsetX = (vw - drawW) / 2;
      const offsetY = (vh - drawH) / 2;

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    const findNearestLoaded = (targetIdx: number): HTMLImageElement | null => {
      const imgs = imagesRef.current;
      if (imgs[targetIdx]?.complete && imgs[targetIdx]?.naturalWidth) {
        return imgs[targetIdx];
      }
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (targetIdx - d >= 0 && imgs[targetIdx - d]?.naturalWidth) {
          return imgs[targetIdx - d];
        }
        if (targetIdx + d < TOTAL_FRAMES && imgs[targetIdx + d]?.naturalWidth) {
          return imgs[targetIdx + d];
        }
      }
      return null;
    };

    const renderLoop = () => {
      if (cancelled) return;
      const clamped = Math.min(Math.max(Math.round(frameIndexRef.current), 0), TOTAL_FRAMES - 1);
      if (clamped !== lastDrawnRef.current) {
        const img = findNearestLoaded(clamped);
        if (img) {
          drawCover(img);
          lastDrawnRef.current = clamped;
        }
      }
      rafId = requestAnimationFrame(renderLoop);
    };

    resize();
    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(renderLoop);

    // Preload frame 1 immediately, then load the remaining 149 frames in fast concurrent batches.
    let loadedCount = 0;

    const loadSingle = (idx: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (cancelled) return resolve();
          imagesRef.current[idx] = img;
          loadedCount += 1;
          onProgress(loadedCount / TOTAL_FRAMES);
          if (idx === 0) {
            lastDrawnRef.current = -1;
          }
          resolve();
        };
        img.onerror = () => {
          loadedCount += 1;
          onProgress(loadedCount / TOTAL_FRAMES);
          resolve();
        };
        img.src = frameSrc(idx + 1);
      });

    (async () => {
      await loadSingle(0);
      const BATCH_SIZE = 10;
      for (let start = 1; start < TOTAL_FRAMES; start += BATCH_SIZE) {
        if (cancelled) break;
        const batch: Promise<void>[] = [];
        for (let i = start; i < Math.min(start + BATCH_SIZE, TOTAL_FRAMES); i++) {
          batch.push(loadSingle(i));
        }
        await Promise.all(batch);
      }
      if (!cancelled) {
        onReady();
      }
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [frameIndexRef, onProgress, onReady]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 h-screen w-screen block pointer-events-none select-none z-0 bg-[#0B46C8]"
      aria-label="3D shoe scroll sequence"
    />
  );
}
