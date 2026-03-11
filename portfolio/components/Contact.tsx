"use client";

import Image from "next/image";
import { useParallax } from "@/hooks/useParallax";

function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
    </svg>
  );
}

export function Contact() {
  const { ref, offset } = useParallax(0.3);

  return (
    <section id="contact" className="relative min-h-screen overflow-hidden flex items-center">
      {/* Parallax background */}
      <div
        ref={ref}
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translateY(${offset}px) scale(1.2)` }}
      >
        <Image
          src="/contact-bg.jpg"
          alt="Eiffel Tower, Paris — home of HEC Paris"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark gradient overlay: light at top, very dark at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background/95" />
      </div>

      {/* Content */}
      <div className="relative max-w-[1100px] mx-auto px-6 py-32 w-full">
        <p className="font-body text-[11px] tracking-[0.35em] uppercase text-primary mb-8">
          Contact
        </p>

        <h2 className="font-heading font-bold text-5xl sm:text-6xl lg:text-7xl tracking-tight text-foreground mb-6 max-w-xl leading-tight">
          Let&apos;s build something great.
        </h2>

        <p className="font-body text-muted mb-12 max-w-xs leading-relaxed">
          Currently available for internships and full-time opportunities in marketing strategy.
        </p>

        <div className="flex flex-col gap-5">
          <a
            href="mailto:Ishita.kedia@hec.edu"
            className="group flex items-center gap-3 w-fit"
          >
            <span className="font-heading font-medium text-xl text-foreground group-hover:text-primary transition-colors duration-300">
              Ishita.kedia@hec.edu
            </span>
            <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-primary transition-colors duration-300" />
          </a>

          <a
            href="https://linkedin.com/in/ishita-kedia/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 w-fit"
          >
            <span className="font-heading font-medium text-xl text-foreground group-hover:text-primary transition-colors duration-300">
              LinkedIn
            </span>
            <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-primary transition-colors duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}
