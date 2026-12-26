import { useEffect, useRef } from 'react';

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;

      element.dataset.revealed = 'true';
      observer.disconnect();
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return ref;
}
