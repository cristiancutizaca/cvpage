"use client";

import { experience } from "@/lib/data";
import { useEffect, useState } from "react";

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleItems, setVisibleItems] = useState<boolean[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("experience");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      experience.forEach((_, idx) => {
        setTimeout(() => {
          setVisibleItems((prev) => {
            const newItems = [...prev];
            newItems[idx] = true;
            return newItems;
          });
        }, idx * 150);
      });
    }
  }, [isVisible]);

  return (
    <section id="experience" className="relative z-10 py-20 md:py-32">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
            Experiencia
          </span>
        </h2>

        <div className="max-w-3xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Línea vertical central */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-space-glow via-space-accent to-space-glow transform -translate-x-1/2"></div>

            {/* Items */}
            <div className="space-y-12">
              {experience.map((item, idx) => (
                <div
                  key={idx}
                  className={`transform transition-all duration-700 ${
                    visibleItems[idx]
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-10"
                  }`}
                >
                  <div className={`flex ${idx % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                    {/* Contenido */}
                    <div className="w-1/2 px-6">
                      <div className={`${idx % 2 === 0 ? "text-right" : "text-left"}`}>
                        <p className="text-space-glow font-bold text-lg mb-2">
                          {item.year}
                        </p>
                        <h3 className="text-xl font-bold text-space-accent mb-2">
                          {item.title}
                        </h3>
                        <p className="text-space-detail/80">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Punto central */}
                    <div className="w-0 flex justify-center">
                      <div className="relative">
                        <div className="w-4 h-4 rounded-full bg-space-glow border-4 border-space-bg shadow-lg shadow-space-glow/50 animate-pulse"></div>
                        {/* Halo */}
                        <div className="absolute inset-0 w-4 h-4 rounded-full border-2 border-space-glow/30 animate-ping"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
