"use client";

import { useRef, useEffect, useState } from "react";

/**
 * IntersectionObserver wrapper that fires once when the element enters the viewport.
 * @param threshold  Fraction of the element that must be visible to trigger (0–1)
 */
export function useScrollAnimation(threshold: number = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // fire once
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}
