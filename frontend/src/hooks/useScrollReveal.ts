import { useEffect, useRef } from 'react';

export function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add visible class to all reveal elements within this container
            const revealElements = entry.target.querySelectorAll(
              '.reveal, .reveal-left, .reveal-right, .reveal-scale'
            );
            revealElements.forEach((el) => {
              el.classList.add('visible');
            });
            // Also add visible to the element itself if it has reveal class
            if (
              entry.target.classList.contains('reveal') ||
              entry.target.classList.contains('reveal-left') ||
              entry.target.classList.contains('reveal-right') ||
              entry.target.classList.contains('reveal-scale')
            ) {
              entry.target.classList.add('visible');
            }
          }
        });
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
