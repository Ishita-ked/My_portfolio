"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const EDUCATION = [
  {
    institution: "HEC Paris & Yale School of Management",
    degree:      "MBA & Master of Advanced Management",
    period:      "2025 – 2027",
    note:        "HEC Diversity & Excellence Scholarship · Yale Merit Scholarship",
  },
  {
    institution: "Delhi Technological University",
    degree:      "B.Tech, Electronics & Communication Engineering",
    period:      "2016 – 2020",
    note:        "Academic Intern, National University of Singapore · IEEE Director of Marketing",
  },
] as const;

export function Education() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="education" className="py-32">
      <div className="max-w-[1100px] mx-auto px-6">
        <p className="font-body text-[11px] tracking-[0.35em] uppercase text-primary mb-12">
          Education
        </p>

        <div
          ref={ref}
          className={`flex flex-col gap-4 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {EDUCATION.map((edu, i) => (
            <div
              key={i}
              className="bg-card rounded-2xl p-8 border border-border border-l-2 border-l-primary/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            >
              <div>
                <h3 className="font-heading font-bold text-lg text-foreground">
                  {edu.institution}
                </h3>
                <p className="font-body text-sm text-muted mt-1">{edu.degree}</p>
                {edu.note && (
                  <p className="font-body text-xs text-foreground/35 mt-2">{edu.note}</p>
                )}
              </div>
              <p className="font-body text-[11px] tracking-widest text-primary shrink-0">
                {edu.period}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
