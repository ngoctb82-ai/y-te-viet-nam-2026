import { useEffect, useRef, useState } from 'react';
import { easeOutCubic, interpolateCountValue } from '../utils/motion';

export function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface UseInViewOnceOptions {
  threshold?: number;
  rootMargin?: string;
}

/**
 * Fires once when the element enters the viewport, then disconnects so
 * animations never replay on scroll up/down. Immediately returns true when
 * prefers-reduced-motion is enabled.
 */
export function useInViewOnce<T extends HTMLElement = HTMLDivElement>(
  options: UseInViewOnceOptions = {}
) {
  const { threshold = 0.06, rootMargin = '0px 0px -16px 0px' } = options;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState<boolean>(() => {
    if (getPrefersReducedMotion()) return true;
    if (typeof window !== 'undefined' && typeof IntersectionObserver === 'undefined') {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (inView) return;
    if (getPrefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    // Reveal immediately if already scrolled past or into view (e.g., anchor jump or fast scroll)
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight - 16) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, threshold, rootMargin]);

  return { ref, inView };
}

interface UseCountUpOptions {
  durationMs?: number;
  delayMs?: number;
}

/**
 * Smoothly counts from 0 to `target` once `active` becomes true.
 * Guarantees exact final value matching source data and never re-runs.
 */
export function useCountUp(
  target: number,
  active: boolean,
  options: UseCountUpOptions = {}
): number {
  const { durationMs = 900, delayMs = 0 } = options;
  const [displayValue, setDisplayValue] = useState<number>(() =>
    getPrefersReducedMotion() ? target : 0
  );
  const completedRef = useRef<boolean>(getPrefersReducedMotion());
  const startedRef = useRef<boolean>(false);

  useEffect(() => {
    if (getPrefersReducedMotion()) {
      completedRef.current = true;
      setDisplayValue(target);
      return;
    }

    if (completedRef.current) {
      setDisplayValue(target);
      return;
    }

    if (!active || startedRef.current) return;
    startedRef.current = true;

    let rafId = 0;
    let timeoutId = 0;

    const run = () => {
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = durationMs > 0 ? Math.min(1, elapsed / durationMs) : 1;

        if (progress >= 1) {
          completedRef.current = true;
          setDisplayValue(target);
          return;
        }

        setDisplayValue(interpolateCountValue(target, progress, easeOutCubic));
        rafId = window.requestAnimationFrame(step);
      };

      rafId = window.requestAnimationFrame(step);
    };

    if (delayMs > 0) {
      timeoutId = window.setTimeout(run, delayMs);
    } else {
      run();
    }

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active, target, durationMs, delayMs]);

  return displayValue;
}
