import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';

export interface ScrollController {
  stop: () => void;
  start: () => void;
  scrollTo: (target: string | HTMLElement, options?: { offset?: number }) => void;
}

export function useLenisScroll(): ScrollController {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      document.documentElement.dataset.lenisState = 'reduced-motion';
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    lenisRef.current = lenis;
    document.documentElement.dataset.lenisState = 'running';

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      delete document.documentElement.dataset.lenisState;
    };
  }, []);

  const stop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.stop();
    }
    document.documentElement.dataset.lenisState = 'stopped';
  }, []);

  const start = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.start();
      document.documentElement.dataset.lenisState = 'running';
    } else {
      document.documentElement.dataset.lenisState = 'reduced-motion';
    }
  }, []);

  const scrollTo = useCallback(
    (target: string | HTMLElement, options?: { offset?: number }) => {
      const offset = options?.offset ?? -84;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset });
        return;
      }

      const element =
        typeof target === 'string'
          ? (document.querySelector(target) as HTMLElement | null)
          : target;
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [],
  );

  return { stop, start, scrollTo };
}
