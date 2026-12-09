import { useState, useEffect, useRef } from 'react';

/**
 * Observes when a referenced container enters or leaves the visible reading zone.
 * Wide horizontal rootMargin ensures adjacent peeking slides stay rendered while vertical scroll reveals still work.
 */
export function useInView(
  threshold = 0.02,
  once = false,
  rootMargin = '80px 900px 80px 900px'
) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (once) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(element);
          }
        } else {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, once, rootMargin]);

  return { ref, isVisible };
}
