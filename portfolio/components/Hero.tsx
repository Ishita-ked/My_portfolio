"use client";

import Image from "next/image";
import { useParallax } from "@/hooks/useParallax";

export function Hero() {
  const { ref, offset } = useParallax(0.4);

  return (
    <section id="hero" className="relative h-screen overflow-hidden">
      {/* Parallax background */}
      <div
        ref={ref}
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translateY(${offset}px) scale(1.15)` }}
      >
        <Image
          src="/hero.jpg"
          alt="Petronas Towers, Kuala Lumpur"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark gradient — heavier at bottom so text is legible */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/50 to-background/90" />
      </div>

      {/* Bottom-aligned hero content */}
      <div className="relative h-full flex flex-col justify-end max-w-[1100px] mx-auto px-6 pb-24">
        {/* Tagline */}
        <p
          className="font-body text-[11px] tracking-[0.35em] uppercase text-primary mb-5 opacity-0 animate-fade-in"
          style={{ animationDelay: "0s" }}
        >
          Marketing &amp; Consumer Strategy
        </p>

        {/* Name */}
        <h1
          className="font-heading font-bold text-6xl sm:text-8xl lg:text-9xl leading-[0.9] tracking-tight text-foreground opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.15s" }}
        >
          Ishita
          <br />
          Kedia
        </h1>

        {/* Bio */}
        <p
          className="font-body text-base sm:text-lg text-foreground/75 mt-7 max-w-sm leading-relaxed opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          Turning behavioral insights into scalable growth.
        </p>

        {/* CTAs */}
        <div
          className="flex items-center gap-4 mt-8 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.45s" }}
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-primary text-background font-body font-medium text-sm px-7 py-3 rounded-full hover:scale-105 transition-transform duration-300"
          >
            View Work
          </a>
          <a
            href="https://linkedin.com/in/ishita-kedia/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-foreground/70 font-body text-sm hover:text-foreground transition-colors duration-300"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in"
        style={{ animationDelay: "0.8s" }}
      >
        <div className="w-px h-10 bg-foreground/25" />
      </div>
    </section>
  );
}
