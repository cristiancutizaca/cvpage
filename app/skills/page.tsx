"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skillsData = [
  {
    name: "Frontend",
    emoji: "🎨",
    color: "rgba(192,112,240,1)",
    bg: "rgba(192,112,240,0.08)",
    border: "rgba(192,112,240,0.25)",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "HTML/CSS", "JavaScript", "Responsive Design"],
  },
  {
    name: "Backend",
    emoji: "⚙️",
    color: "rgba(112,144,232,1)",
    bg: "rgba(112,144,232,0.08)",
    border: "rgba(112,144,232,0.25)",
    skills: ["NestJS", "Node.js", "PostgreSQL", "TypeORM", "Express", "REST APIs", "GraphQL", "JWT Auth"],
  },
  {
    name: "DevOps & Infra",
    emoji: "🚀",
    color: "rgba(34,197,94,1)",
    bg: "rgba(34,197,94,0.07)",
    border: "rgba(34,197,94,0.2)",
    skills: ["Docker", "DigitalOcean", "Linux", "GitHub Actions", "Git", "Nginx", "CI/CD", "Server Mgmt"],
  },
  {
    name: "Herramientas & Otros",
    emoji: "🛠️",
    color: "rgba(234,179,8,1)",
    bg: "rgba(234,179,8,0.07)",
    border: "rgba(234,179,8,0.2)",
    skills: ["Figma", "MongoDB", "Redis", "Jest", "Prisma", "WebSockets", "Testing", "Agile"],
  },
];

const timeline = [
  { year: "2021", skill: "HTML · CSS · JavaScript", desc: "Los cimientos del desarrollo web. Primeros proyectos personales y descubrimiento de la programación autodidacta.", color: "rgba(192,112,240,0.9)" },
  { year: "2022", skill: "React · TypeScript", desc: "Salto al mundo de los componentes reactivos, tipado estático y patrones modernos de UI.", color: "rgba(112,144,232,0.9)" },
  { year: "2023", skill: "NestJS · PostgreSQL · Docker", desc: "Arquitectura backend escalable, diseño de APIs robustas y primeros pasos con containerización.", color: "rgba(34,197,94,0.9)" },
  { year: "2024", skill: "Next.js 14 · Full Stack", desc: "Dominio del stack completo: SSR, RSC, optimización avanzada y delivery de proyectos en producción.", color: "rgba(234,179,8,0.9)" },
  { year: "2025+", skill: "IA · Sistemas empresariales", desc: "Integración de modelos de lenguaje, automatización inteligente y soluciones de gestión empresarial.", color: "rgba(192,112,240,0.9)" },
];

export default function SkillsPage() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <main ref={ref} className="min-h-screen pt-20 pb-24">
      <div className="container">

        {/* ── Hero ── */}
        <motion.div className="text-center mb-16 pt-8 space-y-5"
          initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <p className="text-space-glow/70 text-sm font-semibold tracking-widest uppercase">Mi arsenal técnico</p>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-none tracking-tighter">
            <span className="bg-gradient-to-r from-space-glow via-space-blue-glow to-space-accent bg-clip-text text-transparent">
              Skills
            </span>
          </h1>
          <p className="text-space-muted text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Herramientas y tecnologías que uso para construir productos modernos, escalables y con buena experiencia de usuario.
          </p>
        </motion.div>

        {/* ── Skills grid ── */}
        <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto mb-24">
          {skillsData.map((cat, catIdx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: catIdx * 0.1, type: "spring", stiffness: 70 }}
              className="group"
            >
              <motion.div
                className="relative p-6 rounded-2xl h-full overflow-hidden"
                style={{ background: "rgba(10,4,30,0.6)", border: `1px solid ${cat.border}`, backdropFilter: "blur(12px)" }}
                whileHover={{ borderColor: cat.color + "60", y: -3, boxShadow: `0 16px 48px ${cat.color}12` }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                {/* Corner glow */}
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle, ${cat.color}18 0%, transparent 70%)`, transform: "translate(30%, -30%)" }} />

                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: cat.bg, border: `1px solid ${cat.border}` }}>
                    {cat.emoji}
                  </div>
                  <h2 className="font-display font-bold text-lg text-space-foreground">{cat.name}</h2>
                  <span className="ml-auto text-xs px-2 py-0.5 rounded-full"
                    style={{ background: cat.bg, border: `1px solid ${cat.border}`, color: cat.color }}>
                    {cat.skills.length}
                  </span>
                </div>

                {/* Skill chips */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, si) => (
                    <motion.span
                      key={skill}
                      className="px-3 py-1.5 rounded-xl text-sm font-medium cursor-default select-none"
                      style={{ background: "rgba(3,0,16,0.6)", border: "1px solid rgba(61,26,122,0.35)", color: "rgba(149,133,184,0.9)" }}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: catIdx * 0.1 + si * 0.04 + 0.2, type: "spring", stiffness: 200 }}
                      whileHover={{ scale: 1.08, borderColor: cat.color + "70", color: cat.color, backgroundColor: cat.bg }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* ── Learning timeline ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-12 space-y-3">
            <p className="text-space-glow/60 text-xs font-semibold tracking-widest uppercase">Evolución</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
                Línea de Aprendizaje
              </span>
            </h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <motion.div
              className="absolute left-6 top-0 w-px origin-top"
              style={{ background: "linear-gradient(to bottom, rgba(192,112,240,0.6), rgba(123,53,200,0.3), transparent)", height: "100%" }}
              initial={{ scaleY: 0 }} animate={isInView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
            />

            <div className="space-y-3 pl-16">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  className="relative group"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.7 + i * 0.12, type: "spring", stiffness: 70 }}
                >
                  {/* Node */}
                  <div className="absolute -left-[2.65rem] top-4 flex items-center justify-center">
                    <motion.div className="relative"
                      animate={{ boxShadow: [`0 0 0 0 ${item.color}40`, `0 0 0 8px ${item.color}00`] }}
                      transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}>
                      <div className="w-4 h-4 rounded-full" style={{ background: item.color, border: "2px solid rgba(3,0,16,0.8)" }} />
                    </motion.div>
                  </div>

                  <motion.div
                    className="p-5 rounded-2xl overflow-hidden"
                    style={{ background: "rgba(10,4,30,0.55)", border: "1px solid rgba(61,26,122,0.3)", backdropFilter: "blur(12px)" }}
                    whileHover={{ borderColor: item.color + "50", y: -2, boxShadow: `0 12px 40px ${item.color}10` }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <motion.div className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100"
                      style={{ background: `linear-gradient(90deg, transparent, ${item.color}60, transparent)` }}
                      transition={{ duration: 0.3 }} />

                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="font-display font-bold text-lg" style={{ color: item.color }}>{item.year}</span>
                      <span className="font-semibold text-space-foreground text-sm">{item.skill}</span>
                    </div>
                    <p className="text-space-muted text-sm leading-relaxed">{item.desc}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
