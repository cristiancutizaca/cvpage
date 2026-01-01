"use client";

import { experience } from "@/lib/data";
import { useEffect, useState } from "react";

export default function ExperiencePage() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleItems, setVisibleItems] = useState<{ [key: number]: boolean }>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("experience-page");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      experience.forEach((_, idx) => {
        setTimeout(() => {
          setVisibleItems((prev) => ({
            ...prev,
            [idx]: true,
          }));
        }, idx * 150);
      });
    }
  }, [isVisible]);

  return (
    <main id="experience-page" className="min-h-screen pt-24 pb-20">
      <div className="container">
        {/* Mini Hero */}
        <div className="mb-16 text-center animate-fade-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 font-display">
            <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
              Mi Experiencia
            </span>
          </h1>
          <p className="text-space-muted text-lg max-w-2xl mx-auto">
            Línea de tiempo de mi carrera profesional, proyectos destacados y aprendizajes clave en cada etapa.
          </p>
        </div>

        {/* Energy Divider */}
        <div className="energy-divider"></div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          {experience.map((exp, idx) => (
            <div
              key={idx}
              className={`relative mb-12 transform transition-all duration-700 ${
                visibleItems[idx]
                  ? "opacity-100 translate-x-0"
                  : idx % 2 === 0
                  ? "opacity-0 -translate-x-10"
                  : "opacity-0 translate-x-10"
              }`}
            >
              {/* Timeline Line and Dot */}
              <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-space-glow to-space-accent md:translate-x-[-50%] md:w-0.5">
                <div className="absolute top-8 left-1/2 w-6 h-6 bg-space-glow rounded-full transform -translate-x-1/2 shadow-lg shadow-space-glow/50 animate-pulse"></div>
              </div>

              {/* Content */}
              <div className={`md:w-1/2 ${idx % 2 === 0 ? "md:ml-auto md:pl-8" : "md:pr-8"} pl-12 md:pl-0`}>
                <div className="glass-panel-accent p-8 hover:bg-space-panel/60 transition-all duration-300">
                  {/* Year */}
                  <div className="text-space-glow font-bold text-lg mb-2 font-display">
                    {exp.year}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-space-accent mb-3 font-display">
                    {exp.title}
                  </h3>

                  {/* Description */}
                  <p className="text-space-muted mb-4">
                    {exp.description}
                  </p>

                  {/* Stack */}
                  {exp.stack && exp.stack.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-space-glow mb-2">Stack Tecnológico:</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full bg-space-bg/50 border border-space-detail/30 text-space-detail text-xs font-medium chip-hover"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Responsibilities */}
                  {exp.responsibilities && exp.responsibilities.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-space-glow mb-2">Responsabilidades:</p>
                      <ul className="text-sm text-space-muted space-y-1">
                        {exp.responsibilities.map((resp, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-space-accent mt-1">▸</span>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Learnings */}
                  {exp.learnings && exp.learnings.length > 0 && (
                    <div>
                      <p className="text-sm font-semibold text-space-glow mb-2">Aprendizajes Clave:</p>
                      <ul className="text-sm text-space-muted space-y-1">
                        {exp.learnings.map((learning, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-space-accent mt-1">★</span>
                            <span>{learning}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Section */}
        <div className="mt-20 max-w-3xl mx-auto">
          <div className="glass-panel p-8 text-center">
            <h2 className="text-3xl font-bold text-space-glow mb-4 font-display">
              Trayectoria Profesional
            </h2>
            <p className="text-space-muted mb-6">
              Con más de 3 años de experiencia en desarrollo web, he trabajado en proyectos de diversa complejidad, desde startups hasta empresas consolidadas. Mi enfoque se centra en crear soluciones escalables, mantenibles y centradas en el usuario.
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-3xl font-bold text-space-accent font-display">10+</div>
                <p className="text-sm text-space-muted">Proyectos Completados</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-space-glow font-display">3+</div>
                <p className="text-sm text-space-muted">Años de Experiencia</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-space-accent font-display">∞</div>
                <p className="text-sm text-space-muted">Pasión por Aprender</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
