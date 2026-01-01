"use client";

import { favorites } from "@/lib/data";
import { ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

type TabType = "music" | "manhwas" | "movies";

export default function FavoritesPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("music");
  const [visibleItems, setVisibleItems] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("favorites-page");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const currentTab = favorites[activeTab];
    if (isVisible && currentTab) {
      currentTab.forEach((_, idx) => {
        setTimeout(() => {
          setVisibleItems((prev) => ({
            ...prev,
            [`${activeTab}-${idx}`]: true,
          }));
        }, idx * 100);
      });
    }
  }, [isVisible, activeTab]);

  const currentTab = favorites[activeTab];

  return (
    <main id="favorites-page" className="min-h-screen pt-24 pb-20">
      <div className="container">
        {/* Mini Hero */}
        <div className="mb-16 text-center animate-fade-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 font-display">
            <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
              Mis Favoritos
            </span>
          </h1>
          <p className="text-space-muted text-lg max-w-2xl mx-auto">
            Mis películas, manhwas y canciones favoritas que me inspiran y entretienen.
          </p>
        </div>

        {/* Energy Divider */}
        <div className="energy-divider"></div>

        {/* Tab Navigation */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {[
            { id: "music" as TabType, label: "🎵 Música" },
            { id: "manhwas" as TabType, label: "📖 Manhwas" },
            { id: "movies" as TabType, label: "🎬 Películas" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setVisibleItems({});
              }}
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

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {currentTab.map((item, idx) => (
            <div
              key={idx}
              className={`transform transition-all duration-700 ${
                visibleItems[`${activeTab}-${idx}`]
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="glass-panel-accent overflow-hidden h-full hover:bg-space-panel/60 transition-all duration-300 group card-tilt">
                {/* Cover Image Section */}
                <div className="relative h-64 bg-gradient-to-br from-space-accent/20 to-space-glow/20 overflow-hidden">
                  {item.cover ? (
                    <img
                      src={item.cover}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-4xl mb-2">
                          {activeTab === "music"
                            ? "🎵"
                            : activeTab === "manhwas"
                            ? "📖"
                            : "🎬"}
                        </div>
                        <p className="text-space-muted text-sm">Portada no disponible</p>
                      </div>
                    </div>
                  )}

                  {/* Status Badge */}
                  {item.status && (
                    <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-space-accent/80 text-space-bg text-xs font-bold">
                      {item.status}
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-6">
                  {/* Title */}
                  <h3 className="text-lg font-bold text-space-glow group-hover:text-space-accent transition-colors duration-300 mb-2 font-display line-clamp-2">
                    {item.title}
                  </h3>

                  {/* Meta Information */}
                  {item.meta && (
                    <p className="text-sm text-space-muted mb-3">{item.meta}</p>
                  )}

                  {/* Description */}
                  {item.description && (
                    <p className="text-sm text-space-muted mb-4 line-clamp-3">
                      {item.description}
                    </p>
                  )}

                  {/* Genres/Tags */}
                  {item.genres && item.genres.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.genres.map((genre) => (
                        <span
                          key={genre}
                          className="px-2 py-1 rounded-full bg-space-bg/50 border border-space-detail/30 text-space-detail/70 text-xs font-medium chip-hover"
                        >
                          {genre}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Link Button */}
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-space-accent/20 to-space-glow/20 text-space-glow hover:from-space-accent/40 hover:to-space-glow/40 transition-all duration-300 text-sm font-semibold group/link"
                    >
                      {activeTab === "music"
                        ? "Escuchar"
                        : activeTab === "manhwas"
                        ? "Leer"
                        : "Ver más"}
                      <ExternalLink size={14} className="group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {currentTab.length === 0 && (
          <div className="text-center py-12">
            <p className="text-space-muted text-lg">No hay elementos en esta categoría.</p>
          </div>
        )}
      </div>
    </main>
  );
}
