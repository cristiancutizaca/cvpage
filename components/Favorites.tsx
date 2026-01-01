"use client";

import { favorites } from "@/lib/data";
import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";

type TabType = "music" | "manhwas";

export default function Favorites() {
  const [activeTab, setActiveTab] = useState<TabType>("music");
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

    const element = document.getElementById("favorites");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const tabs: { id: TabType; label: string }[] = [
    { id: "music", label: "Música" },
    { id: "manhwas", label: "Manhwa" },
  ];

  const currentItems = favorites[activeTab];

  return (
    <section id="favorites" className="relative z-10 py-20 md:py-32">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
            Mis Favoritos
          </span>
        </h2>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-space-accent to-space-glow text-space-bg shadow-lg shadow-space-glow/50"
                  : "border border-space-detail/50 bg-space-panel/30 text-space-detail hover:border-space-glow hover:text-space-glow"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        <div className="grid gap-8 max-w-4xl mx-auto">
          {currentItems.map((item, idx) => (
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
            >
              {/* Card - Horizontal en Desktop, Vertical en Mobile */}
              <div className="group rounded-lg border border-space-detail/50 bg-space-panel/30 hover:bg-space-panel/60 overflow-hidden transition-all duration-300 hover:border-space-glow">
                <div className="flex flex-col md:flex-row gap-6 p-6">
                  {/* Imagen / Cover */}
                  <div className="md:w-40 md:h-56 flex-shrink-0">
                    <div className="w-full h-40 md:h-56 rounded-lg bg-gradient-to-br from-space-accent/20 to-space-glow/20 border border-space-detail/50 flex items-center justify-center overflow-hidden">
                      <div className="w-full h-full bg-space-bg/50 flex items-center justify-center">
                        <span className="text-space-detail/50 text-center px-4">
                          {item.cover}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Contenido */}
                  <div className="flex-1 flex flex-col justify-between">
                    {/* Título y Meta */}
                    <div>
                      <h3 className="text-2xl font-bold text-space-glow mb-2 group-hover:text-space-accent transition-colors duration-300">
                        {item.title}
                      </h3>
                      {item.meta && (
                        <p className="text-sm text-space-detail/70 mb-4">
                          {item.meta}
                        </p>
                      )}

                      {/* Descripción */}
                      {item.description && (
                        <p className="text-space-detail/80 mb-4 line-clamp-3">
                          {item.description}
                        </p>
                      )}
                    </div>

                    {/* Géneros / Tags */}
                    {item.genres && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.genres.map((genre) => (
                          <span
                            key={genre}
                            className="px-3 py-1 rounded-full border border-space-detail/50 bg-space-bg/50 text-space-detail/70 text-xs font-medium hover:border-space-glow hover:text-space-glow hover:bg-space-panel/50 transition-all duration-300"
                          >
                            {genre}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Link */}
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 w-fit px-4 py-2 rounded-lg bg-space-accent/20 text-space-accent hover:bg-space-accent/40 transition-all duration-300 text-sm font-medium"
                      >
                        <span>Ver más</span>
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Glow Effect on Hover */}
                <div className="absolute inset-0 rounded-lg border border-space-glow/0 group-hover:border-space-glow/50 pointer-events-none transition-all duration-300"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
