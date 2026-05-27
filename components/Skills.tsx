"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
  {
    category: "Frontend",
    icon: "🎨",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    icon: "⚙️",
    skills: ["NestJS", "Node.js", "REST APIs", "GraphQL", "JWT Auth"],
  },
  {
    category: "Base de Datos",
    icon: "🗄️",
    skills: ["PostgreSQL", "TypeORM", "SQL", "Redis"],
  },
  {
    category: "DevOps & Tools",
    icon: "🚀",
    skills: ["Docker", "Git", "Linux", "CI/CD", "Swagger"],
  },
];

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} id="skills" className="relative z-10 py-24 md:py-36">
      <div className="container">
        {/* Header */}
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-space-glow/70 text-sm font-semibold tracking-widest uppercase">
            Mi stack técnico
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
              Habilidades
            </span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-space-glow to-space-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillGroups.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              className="relative p-5 rounded-2xl border border-space-detail/30 bg-space-panel/20 overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: groupIdx * 0.1, type: "spring", stiffness: 70 }}
              whileHover={{
                borderColor: "rgba(210,123,255,0.4)",
                backgroundColor: "rgba(70,30,79,0.3)",
                y: -4,
                boxShadow: "0 16px 48px rgba(210,123,255,0.1)",
              }}
            >
              <motion.div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100"
                style={{ background: "linear-gradient(90deg, transparent, rgba(210,123,255,0.5), transparent)" }}
                transition={{ duration: 0.3 }}
              />

              {/* Icon + title */}
              <div className="mb-4">
                <span className="text-2xl mb-2 block">{group.icon}</span>
                <h3 className="text-sm font-bold text-space-foreground/80 uppercase tracking-wider">
                  {group.category}
                </h3>
              </div>

              {/* Skills list */}
              <div className="space-y-2">
                {group.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skill}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: groupIdx * 0.1 + skillIdx * 0.05 + 0.2 }}
                  >
                    <div className="w-1 h-1 rounded-full bg-space-glow/60 flex-shrink-0" />
                    <span className="text-sm text-space-muted group-hover:text-space-detail transition-colors">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
