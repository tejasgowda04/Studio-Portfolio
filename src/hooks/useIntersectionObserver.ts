import { useEffect, useState, type RefObject } from 'react';

interface Options {
  threshold?: number | number[];
  rootMargin?: string;
  once?: boolean;
}

export function useIntersectionObserver(
  ref: RefObject<Element | null>,
  { threshold = 0.15, rootMargin = '0px', once = false }: Options = {}
): { isIntersecting: boolean; entry: IntersectionObserverEntry | null } {
  const [state, setState] = useState<{
    isIntersecting: boolean;
    entry: IntersectionObserverEntry | null;
  }>({ isIntersecting: false, entry: null });

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setState({ isIntersecting: entry.isIntersecting, entry });
        if (once && entry.isIntersecting) {
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold, rootMargin, once]);

  return state;
}
