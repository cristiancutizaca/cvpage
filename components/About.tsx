"use client";

import { profile } from "@/lib/data";
import { useEffect, useState } from "react";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("about");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="relative z-10 py-20 md:py-32"
    >
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
            Sobre Mí
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Columna Izquierda: Texto */}
          <div
            className={`transform transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="space-y-6 text-space-detail/90">
              <p className="text-lg leading-relaxed">
                Comencé mi viaje en programación de forma autodidacta, fascinado por la capacidad de crear soluciones digitales que resuelven problemas reales. Desde esos primeros pasos con HTML y JavaScript, he evolucionado hacia una especialización en desarrollo fullstack moderno.
              </p>

              <p className="text-lg leading-relaxed">
                Actualmente me enfoco en construir sistemas robustos y escalables, especialmente en el área de gestión empresarial. He trabajado en proyectos como Grifosis, un sistema integral de gestión para estaciones de servicio, y diversas plataformas administrativas que requieren precisión y rendimiento.
              </p>

              <p className="text-lg leading-relaxed">
                Fuera del código, soy un apasionado por la astronomía, la inteligencia artificial, Linux, los JRPGs, y el manhwa. Creo que la curiosidad y la pasión por aprender son fundamentales para crecer como desarrollador y como persona.
              </p>

              <p className="text-lg leading-relaxed">
                Mi objetivo es seguir creando soluciones innovadoras que combinen diseño elegante, código limpio y experiencia de usuario excepcional. Siempre estoy abierto a nuevos desafíos y colaboraciones que me permitan expandir mis habilidades.
              </p>
            </div>
          </div>

          {/* Columna Derecha: Mini Sistema Solar CSS */}
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="flex justify-center">
              <div className="relative w-80 h-80">
                {/* Órbita 1 */}
                <div className="absolute inset-0 border border-space-detail/30 rounded-full"></div>

                {/* Órbita 2 */}
                <div className="absolute inset-8 border border-space-detail/20 rounded-full"></div>

                {/* Órbita 3 */}
                <div className="absolute inset-16 border border-space-detail/10 rounded-full"></div>

                {/* Sol Central */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-space-glow to-space-accent shadow-lg shadow-space-glow/50"></div>

                {/* Planeta 1 - Órbita 1 */}
                <div className="absolute top-1/2 left-1/2 w-40 h-40 transform -translate-x-1/2 -translate-y-1/2 animate-spin" style={{ animationDuration: "20s" }}>
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-space-accent shadow-md shadow-space-accent/50"></div>
                </div>

                {/* Planeta 2 - Órbita 2 */}
                <div className="absolute top-1/2 left-1/2 w-56 h-56 transform -translate-x-1/2 -translate-y-1/2 animate-spin" style={{ animationDuration: "30s", animationDirection: "reverse" }}>
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-space-detail shadow-md shadow-space-detail/50"></div>
                </div>

                {/* Planeta 3 - Órbita 3 */}
                <div className="absolute top-1/2 left-1/2 w-72 h-72 transform -translate-x-1/2 -translate-y-1/2 animate-spin" style={{ animationDuration: "40s" }}>
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-space-glow shadow-md shadow-space-glow/50"></div>
                </div>

                {/* Intereses como chips */}
                <div className="absolute -bottom-20 left-0 right-0 flex flex-wrap gap-2 justify-center">
                  {profile.interests.slice(0, 3).map((interest) => (
                    <span
                      key={interest}
                      className="px-3 py-1 rounded-full border border-space-detail/50 bg-space-panel/20 text-space-glow text-xs font-medium"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
