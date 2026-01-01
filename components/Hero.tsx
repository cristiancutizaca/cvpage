"use client";

import { Download, ExternalLink, Github, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { useEffect, useState } from "react";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section 
      id="hero"
      className="relative z-10 min-h-screen flex items-center justify-center py-20 overflow-hidden"
    >
      {/* Planeta decorativo de fondo (semi-transparente) */}
      <div className="absolute top-1/4 right-[-100px] w-96 h-96 rounded-full opacity-5 pointer-events-none">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-space-glow to-space-accent blur-3xl"></div>
      </div>

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Nombre Principal */}
          <div
            className={`transform transition-all duration-1000 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-4">
              <span className="bg-gradient-to-r from-space-glow via-space-accent to-space-glow bg-clip-text text-transparent animate-pulse">
                {profile.name}
              </span>
            </h1>
          </div>

          {/* Rol Principal */}
          <div
            className={`transform transition-all duration-1000 delay-100 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <p className="text-xl md:text-2xl font-semibold text-space-glow mb-2">
              {profile.role}
            </p>
            <p className="text-sm md:text-base text-space-detail">
              {profile.location} · {profile.availability}
            </p>
          </div>

          {/* Descripción */}
          <div
            className={`transform transition-all duration-1000 delay-200 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <p className="text-lg md:text-xl text-space-detail/90 max-w-3xl mx-auto leading-relaxed">
              {profile.summary}
            </p>
          </div>

          {/* Intereses */}
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex flex-wrap gap-2 justify-center">
              {profile.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-4 py-2 rounded-full border border-space-detail/50 bg-space-panel/30 text-space-glow text-sm font-medium hover:bg-space-panel/60 hover:border-space-glow transition-all duration-300"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* Botones de Acción */}
          <div
            className={`transform transition-all duration-1000 delay-400 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* Botón: Ver Proyectos */}
              <a
                href="#projects"
                onClick={(e) => handleSmoothScroll(e, "#projects")}
                className="px-8 py-3 rounded-lg bg-gradient-to-r from-space-accent to-space-glow text-space-bg font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-space-glow/50 transition-all duration-300 hover:scale-105"
              >
                <ExternalLink size={20} />
                Ver Proyectos
              </a>

              {/* Botón: Descargar CV */}
              <a
                href="/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 rounded-lg border-2 border-space-glow text-space-glow font-semibold flex items-center gap-2 hover:bg-space-glow/10 transition-all duration-300 hover:scale-105"
              >
                <Download size={20} />
                Descargar CV
              </a>
            </div>
          </div>

          {/* Links de Contacto */}
          <div
            className={`transform transition-all duration-1000 delay-500 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex items-center justify-center gap-6 pt-8">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-space-panel/30 border border-space-detail/50 text-space-glow hover:text-space-accent hover:border-space-glow hover:bg-space-panel/60 transition-all duration-300 hover:scale-110"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a
                href={`mailto:${profile.links.email}`}
                className="p-3 rounded-lg bg-space-panel/30 border border-space-detail/50 text-space-glow hover:text-space-accent hover:border-space-glow hover:bg-space-panel/60 transition-all duration-300 hover:scale-110"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
              {profile.links.linkedin && (
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-space-panel/30 border border-space-detail/50 text-space-glow hover:text-space-accent hover:border-space-glow hover:bg-space-panel/60 transition-all duration-300 hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Scroll Indicator */}
          <div
            className={`transform transition-all duration-1000 delay-700 pt-12 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex justify-center">
              <div className="animate-bounce">
                <svg
                  className="w-6 h-6 text-space-glow"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
