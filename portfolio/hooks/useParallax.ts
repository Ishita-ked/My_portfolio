"use client";

import { useRef, useEffect, useState } from "react";

/**
 * Tracks scroll position and returns a translateY offset for parallax effects.
 * @param speed  0 = element locked to page; 1 = moves at scroll speed (no parallax)
 */
export function useParallax(speed: number = 0.4) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const elementTop = rect.top + window.scrollY;
      const relativeScroll = window.scrollY - elementTop;
      setOffset(relativeScroll * speed);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initialise on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed]);

  return { ref, offset };
}
