"use client";

import { projects } from "@/lib/data";
import { ExternalLink, Github } from "lucide-react";
import { useEffect, useState } from "react";

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("projects");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="relative z-10 py-20 md:py-32">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
            Proyectos
          </span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className={`transform transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: isVisible ? `${idx * 100}ms` : "0ms",
              }}
              onMouseEnter={() => setHoveredProject(idx)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="relative h-full p-6 rounded-lg border border-space-detail/50 bg-space-panel/30 hover:bg-space-panel/60 transition-all duration-300 group overflow-hidden">
                {/* Glow Effect on Hover */}
                {hoveredProject === idx && (
                  <div className="absolute inset-0 bg-gradient-to-br from-space-glow/10 to-space-accent/10 pointer-events-none"></div>
                )}

                <div className="relative z-10">
                  {/* Header */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-space-glow group-hover:text-space-accent transition-colors duration-300 mb-2">
                      {project.title}
                    </h3>
                    {project.role && (
                      <span className="inline-block px-3 py-1 rounded-full bg-space-accent/20 text-space-accent text-xs font-semibold">
                        {project.role}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-space-detail/80 text-sm mb-4 line-clamp-3">
                    {project.desc}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded text-xs bg-space-bg/50 border border-space-detail/30 text-space-detail/70 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-2 py-1 rounded text-xs bg-space-bg/50 border border-space-detail/30 text-space-detail/70 font-medium">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-space-accent/20 text-space-accent hover:bg-space-accent/40 transition-all duration-300 text-sm font-medium"
                      >
                        <Github size={16} />
                        Repo
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-space-glow/20 text-space-glow hover:bg-space-glow/40 transition-all duration-300 text-sm font-medium"
                      >
                        <ExternalLink size={16} />
                        Demo
                      </a>
                    )}
                  </div>
                </div>

                {/* Border Glow on Hover */}
                {hoveredProject === idx && (
                  <div className="absolute inset-0 rounded-lg border border-space-glow/50 pointer-events-none animate-pulse"></div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
