"use client";

import { projects } from "@/lib/data";
import { ExternalLink, Github, ArrowUpRight, Layers, Monitor, Server, Grid } from "lucide-react";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

type FilterType = "all" | "fullstack" | "frontend" | "backend";

const filters: { id: FilterType; label: string; icon: React.ElementType }[] = [
  { id: "all",       label: "Todos",     icon: Grid },
  { id: "fullstack", label: "Fullstack", icon: Layers },
  { id: "frontend",  label: "Frontend",  icon: Monitor },
  { id: "backend",   label: "Backend",   icon: Server },
];

const statusMeta: Record<string, { label: string; color: string; dot: string }> = {
  production: { label: "Producción", color: "rgba(34,197,94,0.15)", dot: "#22c55e" },
  wip:        { label: "En desarrollo", color: "rgba(234,179,8,0.15)", dot: "#eab308" },
  archived:   { label: "Archivado", color: "rgba(100,100,120,0.15)", dot: "#6b7280" },
};

// Gradient per project
const cardGradients = [
  "from-[#3d1a7a] to-[#c070f0]",
  "from-[#1a0845] to-[#7090e8]",
  "from-[#0d2845] to-[#3090b8]",
  "from-[#200840] to-[#9060d8]",
];

export default function ProjectsPage() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [filter, setFilter] = useState<FilterType>("all");

  const filtered = projects.filter((p) => filter === "all" || p.type === filter);

  return (
    <main ref={ref} className="min-h-screen pt-20 pb-24">
      <div className="container">

        {/* ── Hero ── */}
        <motion.div
          className="text-center mb-16 pt-8 space-y-5"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <motion.p
            className="text-space-glow/70 text-sm font-semibold tracking-widest uppercase"
            initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.1 }}
          >
            Lo que he construido
          </motion.p>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-none tracking-tighter">
            <span className="bg-gradient-to-r from-space-glow via-space-blue-glow to-space-accent bg-clip-text text-transparent">
              Proyectos
            </span>
          </h1>
          <p className="text-space-muted text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Selección de proyectos que demuestran mis habilidades en arquitecturas modernas,
            diseño de sistemas y desarrollo de producto.
          </p>

          {/* Stats row */}
          <motion.div
            className="flex items-center justify-center gap-8 pt-2"
            initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}
          >
            {[
              { n: projects.filter(p=>p.status==="production").length, label: "En producción" },
              { n: projects.length, label: "Total" },
              { n: [...new Set(projects.flatMap(p=>p.tags))].length, label: "Tecnologías" },
            ].map(({ n, label }) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-display font-bold text-space-glow">{n}</p>
                <p className="text-xs text-space-muted">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Filter bar ── */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
        >
          <div className="flex gap-1 p-1 rounded-2xl" style={{ background: "rgba(10,4,30,0.7)", border: "1px solid rgba(61,26,122,0.4)" }}>
            {filters.map((f) => {
              const Icon = f.icon;
              const active = filter === f.id;
              return (
                <motion.button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200"
                  style={{ color: active ? "#030010" : "rgba(149,133,184,0.8)", zIndex: 1 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {active && (
                    <motion.div layoutId="proj-filter" className="absolute inset-0 rounded-xl"
                      style={{ background: "linear-gradient(135deg, rgba(192,112,240,0.9), rgba(123,53,200,0.9))" }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }} />
                  )}
                  <Icon size={15} className="relative z-10" />
                  <span className="relative z-10">{f.label}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* ── Grid ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {filtered.map((project, idx) => {
              const sm = statusMeta[project.status ?? ""] ?? null;
              const grad = cardGradients[idx % cardGradients.length];

              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: idx * 0.08, type: "spring", stiffness: 70, damping: 18 }}
                  className="group"
                >
                  <motion.div
                    className="relative flex flex-col h-full rounded-2xl overflow-hidden"
                    style={{ background: "rgba(10,4,30,0.6)", border: "1px solid rgba(61,26,122,0.3)", backdropFilter: "blur(12px)" }}
                    whileHover={{ borderColor: "rgba(192,112,240,0.45)", y: -4, boxShadow: "0 20px 60px rgba(192,112,240,0.12)" }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  >
                    {/* Color bar top */}
                    <div className={`h-1 w-full bg-gradient-to-r ${grad} opacity-60`} />

                    {/* Top glow */}
                    <motion.div className="absolute top-1 left-8 right-8 h-px opacity-0 group-hover:opacity-100"
                      style={{ background: "linear-gradient(90deg,transparent,rgba(192,112,240,0.6),transparent)" }}
                      transition={{ duration: 0.3 }} />

                    <div className="p-6 flex flex-col flex-1">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <h2 className="text-lg font-bold text-space-foreground group-hover:text-space-glow transition-colors leading-snug">
                          {project.title}
                        </h2>
                        <motion.div className="text-space-detail/40 flex-shrink-0 mt-0.5" whileHover={{ x: 3, y: -3 }}>
                          <ArrowUpRight size={18} className="group-hover:text-space-glow transition-colors" />
                        </motion.div>
                      </div>

                      {/* Badges */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.role && (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium"
                            style={{ background: "rgba(123,53,200,0.15)", border: "1px solid rgba(123,53,200,0.35)", color: "rgba(192,112,240,0.9)" }}>
                            {project.role}
                          </span>
                        )}
                        {sm && (
                          <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium"
                            style={{ background: sm.color, border: `1px solid ${sm.dot}40`, color: sm.dot }}>
                            <span className="w-1.5 h-1.5 rounded-full bg-current" />
                            {sm.label}
                          </span>
                        )}
                      </div>

                      {/* Description */}
                      <p className="text-space-muted text-sm leading-relaxed mb-4 flex-1">
                        {project.desc}
                      </p>

                      {/* Features */}
                      {project.features && project.features.length > 0 && (
                        <div className="mb-4 space-y-1.5">
                          {project.features.slice(0, 3).map((f, i) => (
                            <motion.div
                              key={i}
                              className="flex items-start gap-2 text-xs text-space-muted/80"
                              initial={{ opacity: 0, x: -8 }}
                              animate={isInView ? { opacity: 1, x: 0 } : {}}
                              transition={{ delay: 0.3 + idx * 0.08 + i * 0.04 }}
                            >
                              <span className="mt-0.5 text-space-glow/50">▸</span>
                              {f}
                            </motion.div>
                          ))}
                        </div>
                      )}

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.tags.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 rounded text-xs font-mono"
                            style={{ background: "rgba(3,0,16,0.7)", border: "1px solid rgba(61,26,122,0.4)", color: "rgba(149,133,184,0.85)" }}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex gap-2 pt-4" style={{ borderTop: "1px solid rgba(61,26,122,0.2)" }}>
                        {project.repo && (
                          <motion.a href={project.repo} target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium"
                            style={{ background: "rgba(3,0,16,0.6)", border: "1px solid rgba(61,26,122,0.4)", color: "rgba(149,133,184,0.9)" }}
                            whileHover={{ scale: 1.05, borderColor: "rgba(192,112,240,0.4)", color: "rgba(192,112,240,1)" }}
                            whileTap={{ scale: 0.96 }}>
                            <Github size={13} /> Código
                          </motion.a>
                        )}
                        {project.demo && (
                          <motion.a href={project.demo} target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium"
                            style={{ background: "rgba(192,112,240,0.1)", border: "1px solid rgba(192,112,240,0.3)", color: "rgba(192,112,240,0.9)" }}
                            whileHover={{ scale: 1.05, backgroundColor: "rgba(192,112,240,0.2)" }}
                            whileTap={{ scale: 0.96 }}>
                            <ExternalLink size={13} /> Demo en vivo
                          </motion.a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.div className="text-center py-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="text-space-muted text-lg">No hay proyectos en esta categoría.</p>
          </motion.div>
        )}
      </div>
    </main>
  );
}
