"use client";

import Image from "next/image";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const STATS = [
  { value: "5+",   label: "Years"   },
  { value: "30+",  label: "Brands"  },
  { value: "€6M+", label: "Budgets" },
] as const;

export function About() {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section id="about" className="py-32">
      <div className="max-w-[1100px] mx-auto px-6">
        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Portrait */}
          <div className="relative mx-auto md:mx-0 w-full max-w-sm md:max-w-none">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
              <Image
                src="/profile.jpg"
                alt="Ishita Kedia"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 80vw, 50vw"
              />
            </div>
            {/* Decorative offset frame */}
            <div className="absolute -bottom-4 -right-4 w-28 h-28 rounded-2xl border border-primary/20 pointer-events-none" />
          </div>

          {/* Copy */}
          <div>
            <p className="font-body text-[11px] tracking-[0.35em] uppercase text-primary mb-8">
              About
            </p>

            <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight tracking-tight text-foreground mb-6">
              I blend{" "}
              <span className="text-primary">consumer intuition</span>{" "}
              with performance analytics to build brands people remember.
            </h2>

            <p className="font-body text-muted leading-relaxed">
              5 years across Unilever, analytics consulting, and circular
              fashion — scaling 30+ brands on €6M+ budgets across global
              markets.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-10 border-t border-border">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="font-heading font-bold text-3xl text-primary">{s.value}</p>
                  <p className="font-body text-[10px] tracking-widest uppercase text-muted mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
