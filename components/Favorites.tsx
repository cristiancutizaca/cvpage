"use client";

import { favorites } from "@/lib/data";
import { useRef, useState } from "react";
import { ExternalLink, Music, BookOpen, Film } from "lucide-react";
import { motion, useInView, AnimatePresence } from "framer-motion";

type TabType = "music" | "manhwas" | "movies";

const tabs: { id: TabType; label: string; icon: React.ElementType; emoji: string }[] = [
  { id: "music",   label: "Música",  icon: Music,    emoji: "🎵" },
  { id: "manhwas", label: "Manhwa",  icon: BookOpen, emoji: "📖" },
  { id: "movies",  label: "Películas", icon: Film,   emoji: "🎬" },
];

// Placeholder covers — space-themed gradient per tab
const coverGradients: Record<TabType, string[]> = {
  music:   ["135deg,#3d1a7a,#c070f0", "135deg,#1a0845,#7b35c8", "135deg,#0d0428,#c070f0"],
  manhwas: ["135deg,#0d2845,#3090b8", "135deg,#1a0845,#7090e8", "135deg,#0d0428,#3050b8",
            "135deg,#280d42,#7b35c8", "135deg,#051835,#5070c8", "135deg,#1a0845,#c070f0",
            "135deg,#0a0230,#7b35c8", "135deg,#200840,#9060d8"],
  movies:  ["135deg,#1a0845,#c070f0", "135deg,#0a1840,#3090b8", "135deg,#200840,#7090e8"],
};

function CoverPlaceholder({ tab, idx, title }: { tab: TabType; idx: number; title: string }) {
  const grad = coverGradients[tab][idx % coverGradients[tab].length];
  const initials = title.split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase();
  return (
    <div
      className="w-full h-full flex items-center justify-center relative overflow-hidden"
      style={{ background: `linear-gradient(${grad})` }}
    >
      {/* Abstract shape */}
      <div
        className="absolute w-24 h-24 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)", top: "-20%", right: "-20%" }}
      />
      <span className="text-2xl font-display font-bold text-white/60 select-none">{initials}</span>
    </div>
  );
}

function FavoriteCard({ item, idx, tab }: { item: (typeof favorites.manhwas)[0]; idx: number; tab: TabType }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.97 }}
      transition={{ delay: idx * 0.07, type: "spring", stiffness: 80, damping: 18 }}
      className="group"
    >
      <motion.div
        className="relative flex gap-5 p-5 rounded-2xl overflow-hidden"
        style={{
          background: "rgba(10,4,30,0.55)",
          border: "1px solid rgba(61,26,122,0.3)",
          backdropFilter: "blur(12px)",
        }}
        whileHover={{
          borderColor: "rgba(192,112,240,0.4)",
          backgroundColor: "rgba(26,8,69,0.4)",
          y: -3,
          boxShadow: "0 16px 48px rgba(192,112,240,0.1)",
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        {/* Top glow line */}
        <motion.div
          className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100"
          style={{ background: "linear-gradient(90deg, transparent, rgba(192,112,240,0.5), transparent)" }}
          transition={{ duration: 0.3 }}
        />

        {/* Cover */}
        <div className="flex-shrink-0 w-16 h-20 rounded-xl overflow-hidden" style={{ border: "1px solid rgba(61,26,122,0.4)" }}>
          <CoverPlaceholder tab={tab} idx={idx} title={item.title} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="text-sm font-bold text-space-foreground group-hover:text-space-glow transition-colors leading-tight line-clamp-2">
              {item.title}
            </h3>
            {(item as { status?: string }).status && (
              <span
                className="flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-medium"
                style={{ background: "rgba(192,112,240,0.12)", border: "1px solid rgba(192,112,240,0.3)", color: "rgba(192,112,240,0.9)" }}
              >
                {(item as { status?: string }).status}
              </span>
            )}
          </div>

          {item.meta && (
            <p className="text-xs text-space-muted mb-2">{item.meta}</p>
          )}

          {item.description && (
            <p className="text-xs text-space-muted/80 leading-relaxed line-clamp-2 mb-3">
              {item.description}
            </p>
          )}

          <div className="flex items-center justify-between">
            {item.genres && (
              <div className="flex flex-wrap gap-1">
                {item.genres.slice(0, 3).map((g) => (
                  <span
                    key={g}
                    className="px-1.5 py-0.5 rounded text-xs"
                    style={{ background: "rgba(3,0,16,0.7)", border: "1px solid rgba(61,26,122,0.4)", color: "rgba(149,133,184,0.8)" }}
                  >
                    {g}
                  </span>
                ))}
              </div>
            )}

            {item.link && (
              <motion.a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium"
                style={{ background: "rgba(192,112,240,0.1)", border: "1px solid rgba(192,112,240,0.25)", color: "rgba(192,112,240,0.9)" }}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(192,112,240,0.2)" }}
                whileTap={{ scale: 0.96 }}
              >
                <ExternalLink size={11} />
                Ver
              </motion.a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Favorites() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [activeTab, setActiveTab] = useState<TabType>("manhwas");

  const items = favorites[activeTab] ?? [];

  return (
    <section ref={ref} id="favorites" className="relative z-10 py-24 md:py-36">
      <div className="container">
        {/* Header */}
        <motion.div
          className="text-center mb-12 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-space-glow/70 text-sm font-semibold tracking-widest uppercase">
            Un poco sobre mí
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
              Mis Favoritos
            </span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-space-glow to-space-accent mx-auto rounded-full" />
        </motion.div>

        {/* Tabs */}
        <motion.div
          className="flex justify-center mb-10"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          <div
            className="flex gap-1 p-1 rounded-2xl"
            style={{ background: "rgba(10,4,30,0.7)", border: "1px solid rgba(61,26,122,0.4)" }}
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="relative px-5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 flex items-center gap-2"
                  style={{ color: isActive ? "#030010" : "rgba(149,133,184,0.8)", zIndex: 1 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="tab-active"
                      className="absolute inset-0 rounded-xl"
                      style={{ background: "linear-gradient(135deg, rgba(192,112,240,0.9), rgba(123,53,200,0.9))" }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab.emoji}</span>
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className="relative z-10 px-1.5 py-0.5 rounded-full text-xs"
                    style={{
                      background: isActive ? "rgba(3,0,16,0.2)" : "rgba(61,26,122,0.4)",
                      color: isActive ? "rgba(3,0,16,0.8)" : "rgba(149,133,184,0.7)",
                    }}
                  >
                    {favorites[tab.id]?.length ?? 0}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Cards */}
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className="space-y-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {items.map((item, idx) => (
                <FavoriteCard key={item.title} item={item} idx={idx} tab={activeTab} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
