import { useRef, useEffect, useCallback } from "react";

export const useFadeIn = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const pendingRefs = useRef<HTMLElement[]>([]);

  const registerRef = useCallback((el: HTMLElement | null) => {
    if (!el) return;
    el.classList.add("fade-in-target");
    if (observerRef.current) {
      observerRef.current.observe(el);
    } else {
      pendingRefs.current.push(el);
    }
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in-visible");
            observerRef.current?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    pendingRefs.current.forEach((el) => {
      observerRef.current?.observe(el);
    });
    pendingRefs.current = [];

    return () => observerRef.current?.disconnect();
  }, []);

  return { registerRef };
};
