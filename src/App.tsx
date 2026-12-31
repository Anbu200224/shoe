import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ProductProvider } from './context/ProductContext';
import { FrameCanvas, TOTAL_FRAMES } from './components/FrameCanvas';
import { Navbar } from './components/Navbar';
import { ScrollOverlays } from './components/ScrollOverlays';
import { CartDrawer } from './components/CartDrawer';
import { LoadingOverlay } from './components/LoadingOverlay';

gsap.registerPlugin(ScrollTrigger);

function ShoeExperience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const frameIndexRef = useRef<number>(0);
  const lenisRef = useRef<Lenis | null>(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleProgress = useCallback((ratio: number) => {
    setLoadProgress(ratio);
  }, []);

  const handleReady = useCallback(() => {
    setIsReady(true);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const container = containerRef.current;
      if (!container) return;

      const anim = { frame: 0 };
      gsap.to(anim, {
        frame: TOTAL_FRAMES - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
          onUpdate: (self) => {
            frameIndexRef.current = self.progress * (TOTAL_FRAMES - 1);
            setScrollProgress(self.progress);
          },
        },
      });
    }, containerRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((progress: number) => {
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      0
    );
    const targetY = maxScroll * progress;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.1 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }, []);

  const activeSection =
    scrollProgress < 0.24 ? 0 : scrollProgress < 0.5 ? 1 : scrollProgress < 0.76 ? 2 : 3;

  return (
    <div className="relative w-full">
      <LoadingOverlay progress={loadProgress} ready={isReady} />

      <FrameCanvas
        frameIndexRef={frameIndexRef}
        onProgress={handleProgress}
        onReady={handleReady}
      />

      <Navbar onNavigate={handleNavigate} activeSection={activeSection} />

      <ScrollOverlays progress={scrollProgress} />

      <CartDrawer />

      {/* 500vh scroll track driving the frame sequence & 4-beat UI */}
      <main
        ref={containerRef}
        className="relative z-10 h-[500vh] w-full pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}

export default function App() {
  return (
    <ProductProvider>
      <ShoeExperience />
    </ProductProvider>
  );
}
