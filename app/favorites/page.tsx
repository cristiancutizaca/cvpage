"use client";

import { favorites } from "@/lib/data";
import { ExternalLink, Music, BookOpen, Film, Play } from "lucide-react";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

type TabType = "music" | "manhwas" | "movies";

const tabs = [
  { id: "music" as TabType,   label: "Música",    emoji: "🎵", icon: Music,    cta: "Escuchar" },
  { id: "manhwas" as TabType, label: "Manhwa",    emoji: "📖", icon: BookOpen, cta: "Leer" },
  { id: "movies" as TabType,  label: "Películas", emoji: "🎬", icon: Film,     cta: "Ver más" },
];

// Distinct cover colors per item
const palettes = [
  ["#3d1a7a","#c070f0"], ["#0d2845","#3090b8"], ["#1a0845","#7b35c8"],
  ["#200840","#9060d8"], ["#051835","#5070c8"], ["#280d42","#7090e8"],
  ["#0a0230","#c070f0"], ["#1a1040","#3070c8"],
];

function Cover({ idx, title, tab }: { idx: number; title: string; tab: TabType }) {
  const [a, b] = palettes[idx % palettes.length];
  const initials = title.split(" ").slice(0, 2).map(w => w[0] ?? "").join("").toUpperCase();
  const emojis: Record<TabType, string> = { music: "♪", manhwas: "📖", movies: "▶" };

  return (
    <div className="w-full h-full relative overflow-hidden flex items-center justify-center"
      style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
      {/* Orb */}
      <div className="absolute w-3/4 h-3/4 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.5) 0%, transparent 70%)", top: "-15%", right: "-15%" }} />
      {/* Bottom strip */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3"
        style={{ background: "linear-gradient(to top, rgba(3,0,16,0.5), transparent)" }} />
      <div className="relative z-10 text-center select-none">
        <div className="text-3xl mb-1 opacity-40">{emojis[tab]}</div>
        <span className="text-white/70 text-xl font-display font-bold">{initials}</span>
      </div>
    </div>
  );
}

// Music card — wide horizontal
function MusicCard({ item, idx }: { item: (typeof favorites.music)[0]; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: idx * 0.1, type: "spring", stiffness: 80 }}
      className="group"
    >
      <motion.div
        className="relative flex items-center gap-5 p-4 rounded-2xl overflow-hidden"
        style={{ background: "rgba(10,4,30,0.6)", border: "1px solid rgba(61,26,122,0.3)", backdropFilter: "blur(12px)" }}
        whileHover={{ borderColor: "rgba(192,112,240,0.45)", y: -2, boxShadow: "0 12px 40px rgba(192,112,240,0.1)" }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <motion.div className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100"
          style={{ background: "linear-gradient(90deg,transparent,rgba(192,112,240,0.5),transparent)" }} transition={{ duration: 0.3 }} />

        {/* Album art */}
        <div className="flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden" style={{ border: "1px solid rgba(61,26,122,0.4)" }}>
          <Cover idx={idx} title={item.title} tab="music" />
        </div>

        {/* Track number */}
        <div className="flex-shrink-0 w-6 text-center">
          <span className="text-xs font-mono text-space-muted/50 group-hover:hidden">{String(idx + 1).padStart(2, "0")}</span>
          <motion.div className="hidden group-hover:flex items-center justify-center text-space-glow" whileHover={{ scale: 1.2 }}>
            <Play size={14} fill="currentColor" />
          </motion.div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="font-bold text-space-foreground group-hover:text-space-glow transition-colors text-sm truncate">{item.title}</p>
          {item.meta && <p className="text-xs text-space-muted mt-0.5">{item.meta}</p>}
          {item.genres && (
            <div className="flex gap-1.5 mt-2 flex-wrap">
              {item.genres.slice(0, 3).map(g => (
                <span key={g} className="px-1.5 py-0.5 rounded text-xs"
                  style={{ background: "rgba(3,0,16,0.7)", border: "1px solid rgba(61,26,122,0.35)", color: "rgba(149,133,184,0.8)" }}>
                  {g}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Link */}
        {item.link && (
          <motion.a href={item.link} target="_blank" rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
            style={{ background: "rgba(192,112,240,0.1)", border: "1px solid rgba(192,112,240,0.25)", color: "rgba(192,112,240,0.9)" }}
            whileHover={{ scale: 1.05, backgroundColor: "rgba(192,112,240,0.2)" }} whileTap={{ scale: 0.96 }}>
            <ExternalLink size={12} /> Escuchar
          </motion.a>
        )}
      </motion.div>
    </motion.div>
  );
}

// Manhwa card — vertical with cover
function ManhwaCard({ item, idx }: { item: (typeof favorites.manhwas)[0]; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: idx * 0.07, type: "spring", stiffness: 80 }}
      className="group"
    >
      <motion.div
        className="relative rounded-2xl overflow-hidden flex flex-col h-full"
        style={{ background: "rgba(10,4,30,0.6)", border: "1px solid rgba(61,26,122,0.3)", backdropFilter: "blur(12px)" }}
        whileHover={{ borderColor: "rgba(192,112,240,0.45)", y: -4, boxShadow: "0 20px 60px rgba(192,112,240,0.12)" }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        {/* Cover */}
        <div className="h-44 w-full overflow-hidden relative">
          <Cover idx={idx} title={item.title} tab="manhwas" />
          {(item as { status?: string }).status && (
            <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-xs font-bold"
              style={{ background: "rgba(192,112,240,0.85)", color: "#030010" }}>
              {(item as { status?: string }).status}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <h3 className="font-bold text-space-foreground group-hover:text-space-glow transition-colors text-sm leading-snug mb-1 line-clamp-2">
            {item.title}
          </h3>
          {item.meta && <p className="text-xs text-space-muted mb-2">{item.meta}</p>}
          {item.description && (
            <p className="text-xs text-space-muted/80 leading-relaxed line-clamp-3 mb-3 flex-1">{item.description}</p>
          )}
          <div className="flex items-center justify-between mt-auto pt-3" style={{ borderTop: "1px solid rgba(61,26,122,0.2)" }}>
            {item.genres && (
              <div className="flex flex-wrap gap-1">
                {item.genres.slice(0, 2).map(g => (
                  <span key={g} className="px-1.5 py-0.5 rounded text-xs"
                    style={{ background: "rgba(3,0,16,0.7)", border: "1px solid rgba(61,26,122,0.35)", color: "rgba(149,133,184,0.75)" }}>
                    {g}
                  </span>
                ))}
              </div>
            )}
            {item.link && (
              <motion.a href={item.link} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium flex-shrink-0"
                style={{ background: "rgba(192,112,240,0.1)", border: "1px solid rgba(192,112,240,0.25)", color: "rgba(192,112,240,0.9)" }}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
                <ExternalLink size={11} /> Leer
              </motion.a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Movie card — wide with side cover
function MovieCard({ item, idx }: { item: (typeof favorites.movies)[0]; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: idx * 0.1, type: "spring", stiffness: 80 }}
      className="group"
    >
      <motion.div
        className="relative flex gap-4 p-4 rounded-2xl overflow-hidden"
        style={{ background: "rgba(10,4,30,0.6)", border: "1px solid rgba(61,26,122,0.3)", backdropFilter: "blur(12px)" }}
        whileHover={{ borderColor: "rgba(192,112,240,0.45)", y: -3, boxShadow: "0 16px 48px rgba(192,112,240,0.1)" }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <motion.div className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100"
          style={{ background: "linear-gradient(90deg,transparent,rgba(192,112,240,0.5),transparent)" }} transition={{ duration: 0.3 }} />

        {/* Poster */}
        <div className="flex-shrink-0 w-20 h-28 rounded-xl overflow-hidden" style={{ border: "1px solid rgba(61,26,122,0.4)" }}>
          <Cover idx={idx} title={item.title} tab="movies" />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0 flex flex-col">
          <h3 className="font-bold text-space-foreground group-hover:text-space-glow transition-colors text-base mb-1">{item.title}</h3>
          {item.meta && <p className="text-xs text-space-muted mb-2">{item.meta}</p>}
          {item.description && (
            <p className="text-xs text-space-muted/80 leading-relaxed line-clamp-3 mb-3 flex-1">{item.description}</p>
          )}
          <div className="flex items-center justify-between mt-auto">
            {item.genres && (
              <div className="flex flex-wrap gap-1">
                {item.genres.slice(0, 3).map(g => (
                  <span key={g} className="px-2 py-0.5 rounded text-xs"
                    style={{ background: "rgba(3,0,16,0.7)", border: "1px solid rgba(61,26,122,0.35)", color: "rgba(149,133,184,0.8)" }}>
                    {g}
                  </span>
                ))}
              </div>
            )}
            {item.link && (
              <motion.a href={item.link} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium flex-shrink-0"
                style={{ background: "rgba(192,112,240,0.1)", border: "1px solid rgba(192,112,240,0.25)", color: "rgba(192,112,240,0.9)" }}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
                <ExternalLink size={12} /> Ver más
              </motion.a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function FavoritesPage() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [activeTab, setActiveTab] = useState<TabType>("manhwas");
  const items = favorites[activeTab] ?? [];

  return (
    <main ref={ref} className="min-h-screen pt-20 pb-24">
      <div className="container">

        {/* ── Hero ── */}
        <motion.div className="text-center mb-14 pt-8 space-y-5"
          initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <p className="text-space-glow/70 text-sm font-semibold tracking-widest uppercase">Un poco sobre mí</p>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-none tracking-tighter">
            <span className="bg-gradient-to-r from-space-glow via-space-blue-glow to-space-accent bg-clip-text text-transparent">
              Favoritos
            </span>
          </h1>
          <p className="text-space-muted text-base md:text-lg max-w-xl mx-auto">
            Las cosas que me inspiran, entretienen y definen quién soy más allá del código.
          </p>
        </motion.div>

        {/* ── Tabs ── */}
        <motion.div className="flex justify-center mb-10"
          initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}>
          <div className="flex gap-1 p-1 rounded-2xl" style={{ background: "rgba(10,4,30,0.7)", border: "1px solid rgba(61,26,122,0.4)" }}>
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <motion.button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className="relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium"
                  style={{ color: active ? "#030010" : "rgba(149,133,184,0.8)", zIndex: 1 }}
                  whileTap={{ scale: 0.97 }}>
                  {active && (
                    <motion.div layoutId="fav-tab" className="absolute inset-0 rounded-xl"
                      style={{ background: "linear-gradient(135deg, rgba(192,112,240,0.9), rgba(123,53,200,0.9))" }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }} />
                  )}
                  <span className="relative z-10 text-base">{tab.emoji}</span>
                  <span className="relative z-10">{tab.label}</span>
                  <span className="relative z-10 px-1.5 py-0.5 rounded-full text-xs"
                    style={{ background: active ? "rgba(3,0,16,0.25)" : "rgba(61,26,122,0.4)", color: active ? "rgba(3,0,16,0.8)" : "rgba(149,133,184,0.7)" }}>
                    {favorites[tab.id]?.length ?? 0}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* ── Content ── */}
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}>
            {activeTab === "music" && (
              <div className="max-w-2xl mx-auto space-y-3">
                {(items as typeof favorites.music).map((item, idx) => (
                  <MusicCard key={item.title} item={item} idx={idx} />
                ))}
              </div>
            )}
            {activeTab === "manhwas" && (
              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
                {(items as typeof favorites.manhwas).map((item, idx) => (
                  <ManhwaCard key={item.title} item={item} idx={idx} />
                ))}
              </div>
            )}
            {activeTab === "movies" && (
              <div className="max-w-3xl mx-auto space-y-3">
                {(items as typeof favorites.movies).map((item, idx) => (
                  <MovieCard key={item.title} item={item} idx={idx} />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
