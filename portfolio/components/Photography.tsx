"use client";

import Image from "next/image";
import { useParallax } from "@/hooks/useParallax";

const PHOTOS = [
  { src: "/photo1.jpg", alt: "Eiffel Tower at night, Paris",             span: "col-span-2 row-span-2" },
  { src: "/photo2.jpg", alt: "Petronas Twin Towers, Kuala Lumpur",       span: "col-span-1 row-span-1" },
  { src: "/photo3.jpg", alt: "Victorian architecture, Mumbai",           span: "col-span-1 row-span-1" },
] as const;

export function Photography() {
  const { ref, offset } = useParallax(0.3);

  return (
    <section id="photography" className="py-32 section-band overflow-hidden">
      {/* Section heading — inside container */}
      <div className="max-w-[1100px] mx-auto px-6 mb-12">
        <p className="font-body text-[11px] tracking-[0.35em] uppercase text-primary mb-4">
          Photography
        </p>
        <h2 className="font-heading font-bold text-4xl sm:text-5xl tracking-tight text-foreground">
          Through the Lens
        </h2>
      </div>

      {/* Full-width parallax grid */}
      <div
        ref={ref}
        className="px-6"
        style={{ transform: `translateY(${offset * 0.3}px)` }}
      >
        <div className="grid grid-cols-3 grid-rows-2 gap-3 h-[420px] sm:h-[540px] lg:h-[600px] max-w-[1100px] mx-auto">
          {PHOTOS.map((photo, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-2xl ${photo.span}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-700 hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              {/* Subtle dark overlay */}
              <div className="absolute inset-0 bg-background/10 hover:bg-transparent transition-colors duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
