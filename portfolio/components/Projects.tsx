"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const PROJECTS = [
  {
    category:    "Performance Marketing",
    title:       "E-Commerce Growth at Scale",
    description: "Doubled ROAS and scaled paid sales by 100% across 30+ Unilever brands on a €6M annual budget.",
    gradient:    "from-blue-600/20 to-primary/10",
  },
  {
    category:    "Brand Launch",
    title:       "Quick Commerce Playbook",
    description: "Created the blueprint for high-impact campaign participation during female and gift-centric festivals, achieving 15% CTR and 5% order uplift.",
    gradient:    "from-violet-600/20 to-purple-600/10",
  },
  {
    category:    "Analytics",
    title:       "Real-Time Sales Intelligence",
    description: "Built event-specific dashboards with 30-minute data refresh during Black Friday, generating €1M+ incremental sales.",
    gradient:    "from-cyan-600/20 to-blue-600/10",
  },
  {
    category:    "Sustainability",
    title:       "Circular Fashion Marketing",
    description: "End-to-end website strategy for Kloth Circularity — 5 new pages, SEO optimisation, and catalog QA driving improved brand visibility.",
    gradient:    "from-emerald-600/20 to-teal-600/10",
  },
] as const;

export function Projects() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="projects" className="py-32">
      <div className="max-w-[1100px] mx-auto px-6">
        <p className="font-body text-[11px] tracking-[0.35em] uppercase text-primary mb-12">
          Projects
        </p>

        <div
          ref={ref}
          className={`flex flex-col gap-4 transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {PROJECTS.map((project, i) => (
            <div
              key={i}
              className="group relative bg-card rounded-2xl p-8 sm:p-10 border border-border hover:border-primary/30 overflow-hidden transition-all duration-500"
            >
              {/* Hover gradient overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
                {/* Left: category + title */}
                <div className="sm:w-1/2">
                  <p className="font-body text-[11px] tracking-widest uppercase text-primary mb-3">
                    {project.category}
                  </p>
                  <h3 className="font-heading font-bold text-xl sm:text-2xl text-foreground leading-tight">
                    {project.title}
                  </h3>
                </div>

                {/* Right: description */}
                <div className="sm:w-1/2 sm:text-right">
                  <p className="font-body text-sm text-muted leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
