"use client";

import { projects } from "@/lib/data";
import { ExternalLink, Github } from "lucide-react";
import { useEffect, useState } from "react";

type FilterType = "all" | "fullstack" | "frontend" | "backend";

export default function ProjectsPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [filter, setFilter] = useState<FilterType>("all");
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

    const element = document.getElementById("projects-page");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const filteredProjects = projects.filter((project) => {
    if (filter === "all") return true;
    return project.type === filter;
  });

  return (
    <main id="projects-page" className="min-h-screen pt-24 pb-20">
      <div className="container">
        {/* Mini Hero */}
        <div className="mb-16 text-center animate-fade-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 font-display">
            <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
              Proyectos Destacados
            </span>
          </h1>
          <p className="text-space-muted text-lg max-w-2xl mx-auto">
            Selección de proyectos en los que he trabajado, demostrando mis habilidades en desarrollo fullstack, frontend y backend.
          </p>
        </div>

        {/* Energy Divider */}
        <div className="energy-divider"></div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {[
            { id: "all" as FilterType, label: "Todos" },
            { id: "fullstack" as FilterType, label: "Fullstack" },
            { id: "frontend" as FilterType, label: "Frontend" },
            { id: "backend" as FilterType, label: "Backend" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                filter === tab.id
                  ? "bg-gradient-to-r from-space-accent to-space-glow text-space-bg shadow-lg shadow-space-glow/50"
                  : "border border-space-detail/50 bg-space-panel/30 text-space-detail hover:border-space-glow hover:text-space-glow"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredProjects.map((project, idx) => (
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
              <div className="relative h-full p-6 rounded-lg glass-panel-accent hover:bg-space-panel/60 transition-all duration-300 group overflow-hidden card-tilt">
                {/* Glow Effect on Hover */}
                {hoveredProject === idx && (
                  <div className="absolute inset-0 bg-gradient-to-br from-space-glow/10 to-space-accent/10 pointer-events-none"></div>
                )}

                <div className="relative z-10">
                  {/* Header */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-space-glow group-hover:text-space-accent transition-colors duration-300 mb-2 font-display">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      {project.role && (
                        <span className="inline-block px-3 py-1 rounded-full bg-space-accent/20 text-space-accent text-xs font-semibold">
                          {project.role}
                        </span>
                      )}
                      {project.status && (
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          project.status === 'production'
                            ? 'bg-green-500/20 text-green-400'
                            : project.status === 'wip'
                            ? 'bg-yellow-500/20 text-yellow-400'
                            : 'bg-gray-500/20 text-gray-400'
                        }`}>
                          {project.status === 'production' ? 'En Producción' : project.status === 'wip' ? 'En Desarrollo' : 'Archivado'}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-space-muted text-sm mb-4 line-clamp-3">
                    {project.desc}
                  </p>

                  {/* Features */}
                  {project.features && project.features.length > 0 && (
                    <div className="mb-4">
                      <p className="text-xs text-space-glow font-semibold mb-2">Características:</p>
                      <ul className="text-xs text-space-muted space-y-1">
                        {project.features.slice(0, 2).map((feature, i) => (
                          <li key={i}>• {feature}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded text-xs bg-space-bg/50 border border-space-detail/30 text-space-detail/70 font-medium chip-hover"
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

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-space-muted text-lg">No hay proyectos en esta categoría.</p>
          </div>
        )}
      </div>
    </main>
  );
}
