"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const EXPERIENCES = [
  {
    period:  "2022 – 2025",
    company: "Unilever",
    role:    "Performance Marketing Executive",
    metric:  "100% paid sales growth",
  },
  {
    period:  "2022 – 2025",
    company: "Unilever",
    role:    "Capability Executive",
    metric:  "85% content score uplift",
  },
  {
    period:  "2020 – 2022",
    company: "Fractal Analytics",
    role:    "Marketing Analyst",
    metric:  "€1M+ incremental sales",
  },
  {
    period:  "2025",
    company: "Kloth Circularity",
    role:    "Marketing & Design Intern",
    metric:  "End-to-end web presence",
  },
] as const;

export function Experience() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="experience" className="py-32 section-band">
      <div className="max-w-[1100px] mx-auto px-6">
        <p className="font-body text-[11px] tracking-[0.35em] uppercase text-primary mb-12">
          Experience
        </p>

        <div
          ref={ref}
          className={`grid grid-cols-1 sm:grid-cols-2 gap-5 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {EXPERIENCES.map((exp, i) => (
            <div
              key={i}
              className="group relative bg-card rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-500 overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

              <p className="font-body text-[11px] tracking-widest text-primary mb-4">
                {exp.period}
              </p>
              <h3 className="font-heading font-bold text-xl text-foreground mb-1">
                {exp.company}
              </h3>
              <p className="font-body text-sm text-muted mb-6">{exp.role}</p>
              <p className="font-body text-sm text-foreground/50">{exp.metric}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
