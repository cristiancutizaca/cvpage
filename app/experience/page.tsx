"use client";

import { experience } from "@/lib/data";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Code, Server, BookOpen, ChevronDown } from "lucide-react";
import { useState } from "react";

const icons = [Briefcase, Code, Server, BookOpen];
const nodeColors = [
  "rgba(192,112,240,1)",
  "rgba(112,144,232,1)",
  "rgba(34,197,94,1)",
  "rgba(234,179,8,1)",
];

const stats = [
  { value: "4+", label: "Años de experiencia" },
  { value: "10+", label: "Proyectos entregados" },
  { value: "12+", label: "Tecnologías" },
  { value: "∞",  label: "Pasión por aprender" },
];

export default function ExperiencePage() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <main ref={ref} className="min-h-screen pt-20 pb-24">
      <div className="container">

        {/* ── Hero ── */}
        <motion.div className="text-center mb-16 pt-8 space-y-5"
          initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <p className="text-space-glow/70 text-sm font-semibold tracking-widest uppercase">Mi trayectoria</p>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-none tracking-tighter">
            <span className="bg-gradient-to-r from-space-glow via-space-blue-glow to-space-accent bg-clip-text text-transparent">
              Experiencia
            </span>
          </h1>
          <p className="text-space-muted text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Mi carrera como desarrollador, desde los primeros pasos autodidactas hasta proyectos en producción.
          </p>
        </motion.div>

        {/* ── Stats ── */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.25 }}
        >
          {stats.map((s, i) => (
            <motion.div key={s.label}
              className="relative p-4 rounded-2xl text-center overflow-hidden group"
              style={{ background: "rgba(10,4,30,0.6)", border: "1px solid rgba(61,26,122,0.3)", backdropFilter: "blur(12px)" }}
              initial={{ opacity: 0, y: 15 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.07 }}
              whileHover={{ borderColor: "rgba(192,112,240,0.4)", y: -3, boxShadow: "0 12px 40px rgba(192,112,240,0.1)" }}>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(circle at 50% 0%, rgba(192,112,240,0.08) 0%, transparent 70%)" }} />
              <p className="text-3xl font-display font-bold text-space-glow">{s.value}</p>
              <p className="text-xs text-space-muted mt-1">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Timeline ── */}
        <div className="max-w-3xl mx-auto relative">
          {/* Vertical line */}
          <motion.div
            className="absolute left-6 top-0 w-px origin-top"
            style={{ background: "linear-gradient(to bottom, rgba(192,112,240,0.7), rgba(123,53,200,0.4), transparent)", height: "100%" }}
            initial={{ scaleY: 0 }} animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.4, delay: 0.4, ease: "easeOut" }}
          />

          <div className="space-y-4 pl-16">
            {experience.map((exp, idx) => {
              const Icon = icons[idx % icons.length];
              const color = nodeColors[idx % nodeColors.length];
              const isOpen = expanded === idx;

              return (
                <motion.div
                  key={idx}
                  className="relative group"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + idx * 0.13, type: "spring", stiffness: 70 }}
                >
                  {/* Node */}
                  <div className="absolute -left-[2.65rem] top-5">
                    <motion.div
                      className="relative w-9 h-9 rounded-full flex items-center justify-center"
                      style={{ background: `${color}20`, border: `2px solid ${color}60` }}
                      animate={{ boxShadow: [`0 0 0 0 ${color}30`, `0 0 0 10px ${color}00`] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: idx * 0.5 }}
                      whileHover={{ scale: 1.15, boxShadow: `0 0 20px ${color}50` }}
                    >
                      <Icon size={14} style={{ color }} />
                    </motion.div>
                  </div>

                  {/* Card */}
                  <motion.div
                    className="relative rounded-2xl overflow-hidden cursor-pointer"
                    style={{ background: "rgba(10,4,30,0.6)", border: `1px solid ${isOpen ? color + "40" : "rgba(61,26,122,0.3)"}`, backdropFilter: "blur(12px)" }}
                    onClick={() => setExpanded(isOpen ? null : idx)}
                    whileHover={{ borderColor: color + "40", boxShadow: `0 12px 40px ${color}10` }}
                    transition={{ type: "spring", stiffness: 200 }}
                    layout
                  >
                    {/* Glow line */}
                    <motion.div className="absolute top-0 left-6 right-6 h-px"
                      style={{ background: `linear-gradient(90deg, transparent, ${color}50, transparent)`, opacity: isOpen ? 1 : 0 }}
                      animate={{ opacity: isOpen ? 1 : 0 }} transition={{ duration: 0.3 }} />

                    {/* Header (always visible) */}
                    <div className="p-5 flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        {/* Year badge */}
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-bold mb-2"
                          style={{ background: `${color}12`, border: `1px solid ${color}35`, color }}>
                          {exp.year}
                        </span>
                        <h3 className="font-bold text-base text-space-foreground group-hover:text-space-glow transition-colors leading-snug mb-1">
                          {exp.title}
                        </h3>
                        <p className="text-sm text-space-muted leading-relaxed line-clamp-2">{exp.description}</p>

                        {/* Stack always shown */}
                        {exp.stack && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {exp.stack.map(t => (
                              <span key={t} className="px-2 py-0.5 rounded text-xs font-mono"
                                style={{ background: "rgba(3,0,16,0.7)", border: "1px solid rgba(61,26,122,0.4)", color: "rgba(149,133,184,0.85)" }}>
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <motion.div
                        className="flex-shrink-0 mt-1 text-space-muted/40"
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <ChevronDown size={18} />
                      </motion.div>
                    </div>

                    {/* Expanded content */}
                    <motion.div
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 25 }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className="px-5 pb-5 space-y-4" style={{ borderTop: "1px solid rgba(61,26,122,0.2)" }}>
                        <div className="pt-4 grid sm:grid-cols-2 gap-4">
                          {/* Responsibilities */}
                          {exp.responsibilities && exp.responsibilities.length > 0 && (
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-widest mb-2.5" style={{ color }}>
                                Responsabilidades
                              </p>
                              <ul className="space-y-1.5">
                                {exp.responsibilities.map((r, i) => (
                                  <motion.li
                                    key={i}
                                    className="flex items-start gap-2 text-sm text-space-muted"
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={isOpen ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: i * 0.05 }}
                                  >
                                    <span className="mt-1 text-xs flex-shrink-0" style={{ color }}>▸</span>
                                    {r}
                                  </motion.li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Learnings */}
                          {exp.learnings && exp.learnings.length > 0 && (
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-widest mb-2.5" style={{ color: "rgba(112,144,232,0.9)" }}>
                                Aprendizajes clave
                              </p>
                              <ul className="space-y-1.5">
                                {exp.learnings.map((l, i) => (
                                  <motion.li
                                    key={i}
                                    className="flex items-start gap-2 text-sm text-space-muted"
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={isOpen ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: 0.1 + i * 0.05 }}
                                  >
                                    <span className="mt-0.5 text-xs flex-shrink-0" style={{ color: "rgba(112,144,232,0.9)" }}>★</span>
                                    {l}
                                  </motion.li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── CTA ── */}
        <motion.div
          className="max-w-2xl mx-auto mt-16 p-8 rounded-2xl text-center relative overflow-hidden"
          style={{ background: "rgba(10,4,30,0.6)", border: "1px solid rgba(61,26,122,0.3)", backdropFilter: "blur(12px)" }}
          initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.8 }}
        >
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(192,112,240,0.07) 0%, transparent 70%)" }} />
          <div className="absolute top-0 left-8 right-8 h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(192,112,240,0.4), transparent)" }} />
          <p className="text-space-muted text-sm mb-2">¿Quieres saber más?</p>
          <h2 className="text-2xl font-display font-bold text-space-foreground mb-4">
            Siempre abierto a nuevos desafíos
          </h2>
          <motion.a
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm"
            style={{ background: "linear-gradient(135deg, rgba(192,112,240,0.9), rgba(123,53,200,0.9))", color: "#030010" }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(192,112,240,0.35)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Hablemos
          </motion.a>
        </motion.div>
      </div>
    </main>
  );
}
