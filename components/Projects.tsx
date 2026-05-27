"use client";

import { projects } from "@/lib/data";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 70, damping: 18 },
  },
};

const statusColors: Record<string, string> = {
  production: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  wip: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  archived: "bg-space-detail/20 text-space-detail border-space-detail/30",
};

const statusLabels: Record<string, string> = {
  production: "En producción",
  wip: "En desarrollo",
  archived: "Archivado",
};

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="projects" className="relative z-10 py-24 md:py-36">
      <div className="container">
        {/* Section header */}
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-space-glow/70 text-sm font-semibold tracking-widest uppercase">
            Lo que he construido
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
              Proyectos
            </span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-space-glow to-space-accent mx-auto rounded-full" />
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
        >
          {projects.map((project, idx) => (
            <motion.div key={idx} variants={cardVariant} className="group">
              <motion.div
                className="relative h-full flex flex-col p-6 rounded-2xl border border-space-detail/30 bg-space-panel/20 overflow-hidden cursor-default"
                whileHover={{
                  borderColor: "rgba(210,123,255,0.4)",
                  backgroundColor: "rgba(70,30,79,0.35)",
                  y: -4,
                  boxShadow: "0 20px 60px rgba(210,123,255,0.12), 0 0 0 1px rgba(210,123,255,0.1)",
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                {/* Top glow line */}
                <motion.div
                  className="absolute top-0 left-8 right-8 h-px"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(210,123,255,0.5), transparent)" }}
                  initial={{ opacity: 0, scaleX: 0.5 }}
                  whileHover={{ opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Background glow */}
                <motion.div
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(210,123,255,0.12) 0%, transparent 70%)" }}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                />

                {/* Header row */}
                <div className="relative z-10 flex items-start justify-between mb-3">
                  <div className="flex-1 pr-2">
                    <h3 className="text-base font-bold text-space-foreground group-hover:text-space-glow transition-colors duration-300 leading-snug">
                      {project.title}
                    </h3>
                  </div>
                  {/* Arrow icon */}
                  <motion.div
                    className="text-space-detail/40 mt-0.5 flex-shrink-0"
                    whileHover={{ x: 3, y: -3 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <ArrowUpRight size={18} className="group-hover:text-space-glow transition-colors" />
                  </motion.div>
                </div>

                {/* Badges */}
                <div className="relative z-10 flex gap-2 mb-4 flex-wrap">
                  {project.role && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border border-space-accent/40 bg-space-accent/10 text-space-accent">
                      {project.role}
                    </span>
                  )}
                  {project.status && (
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                        statusColors[project.status] ?? ""
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5" />
                      {statusLabels[project.status]}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="relative z-10 text-space-muted text-sm leading-relaxed mb-5 flex-1 line-clamp-3">
                  {project.desc}
                </p>

                {/* Tags */}
                <div className="relative z-10 flex flex-wrap gap-1.5 mb-5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-xs border border-space-detail/25 bg-space-bg/50 text-space-detail/80 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="px-2 py-0.5 rounded-md text-xs border border-space-detail/25 bg-space-bg/50 text-space-detail/80">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="relative z-10 flex gap-2 pt-4 border-t border-space-detail/20">
                  {project.repo && (
                    <motion.a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-space-bg/50 border border-space-detail/30 text-space-detail hover:text-space-glow hover:border-space-glow/40 transition-colors"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <Github size={14} />
                      Código
                    </motion.a>
                  )}
                  {project.demo && (
                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-space-glow/10 border border-space-glow/30 text-space-glow hover:bg-space-glow/20 transition-colors"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      <ExternalLink size={14} />
                      Demo
                    </motion.a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
