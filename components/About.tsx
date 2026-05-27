"use client";

import { profile } from "@/lib/data";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { label: "Años de experiencia", value: "4+" },
  { label: "Proyectos entregados", value: "10+" },
  { label: "Tecnologías dominadas", value: "12+" },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const textVariants = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 60, damping: 18 } },
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 30 },
    show: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 60, damping: 18, delay: 0.15 } },
  };

  return (
    <section ref={ref} id="about" className="relative z-10 py-24 md:py-36">
      <div className="container">
        {/* Section header */}
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-space-glow/70 text-sm font-semibold tracking-widest uppercase">
            Quién soy
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
              Sobre Mí
            </span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-space-glow to-space-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: text */}
          <motion.div
            className="space-y-6"
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            variants={textVariants}
          >
            <div className="space-y-5">
              <p className="text-space-muted text-base md:text-lg leading-relaxed">
                Comencé mi viaje en programación de forma autodidacta, fascinado por la capacidad
                de crear soluciones digitales que resuelven problemas reales. Desde esos primeros
                pasos con HTML y JavaScript, he evolucionado hacia una especialización en desarrollo
                fullstack moderno.
              </p>
              <p className="text-space-muted text-base md:text-lg leading-relaxed">
                Me enfoco en construir sistemas robustos y escalables, especialmente en el área de
                gestión empresarial. He trabajado en proyectos como{" "}
                <span className="text-space-glow font-medium">Grifosis</span>, un sistema integral
                para estaciones de servicio, y diversas plataformas administrativas que requieren
                precisión y rendimiento.
              </p>
              <p className="text-space-muted text-base md:text-lg leading-relaxed">
                Fuera del código, soy apasionado por la astronomía, la inteligencia artificial,
                Linux, los JRPGs y el manhwa. Creo que la curiosidad es fundamental para crecer
                como desarrollador y como persona.
              </p>
            </div>

            {/* Interests */}
            <div className="pt-2">
              <p className="text-space-foreground/60 text-xs font-semibold uppercase tracking-widest mb-3">
                Intereses
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest, i) => (
                  <motion.span
                    key={interest}
                    className="px-3 py-1.5 rounded-lg border border-space-detail/30 bg-space-panel/20 text-space-glow text-sm font-medium"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.06, type: "spring", stiffness: 200 }}
                    whileHover={{ scale: 1.07, borderColor: "rgba(210,123,255,0.5)" }}
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: stats + solar system */}
          <motion.div
            className="space-y-8"
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            variants={rightVariants}
          >
            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="relative p-4 rounded-2xl border border-space-detail/30 bg-space-panel/20 text-center overflow-hidden group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 80 }}
                  whileHover={{
                    borderColor: "rgba(210,123,255,0.4)",
                    backgroundColor: "rgba(70,30,79,0.3)",
                    y: -3,
                  }}
                >
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none"
                    style={{ background: "radial-gradient(circle at 50% 0%, rgba(210,123,255,0.1) 0%, transparent 70%)" }}
                    transition={{ duration: 0.3 }}
                  />
                  <p className="text-2xl md:text-3xl font-display font-bold text-space-glow">{stat.value}</p>
                  <p className="text-space-muted text-xs mt-1 leading-tight">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Animated solar system */}
            <div className="flex justify-center">
              <div className="relative w-72 h-72">
                {/* Orbit rings */}
                {[140, 190, 240].map((size, i) => (
                  <div
                    key={size}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-space-detail/20"
                    style={{ width: size, height: size }}
                  />
                ))}

                {/* Central star */}
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full"
                  style={{
                    background: "radial-gradient(circle, #D27BFF, #9853BE)",
                    boxShadow: "0 0 30px rgba(210,123,255,0.6), 0 0 60px rgba(152,83,190,0.3)",
                  }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* Orbiting planets */}
                {[
                  { radius: 70, duration: 12, size: 10, color: "#9853BE", delay: 0 },
                  { radius: 95, duration: 20, size: 7, color: "#5E3669", delay: 2, reverse: true },
                  { radius: 120, duration: 30, size: 6, color: "#D27BFF", delay: 1 },
                ].map((planet, i) => (
                  <motion.div
                    key={i}
                    className="absolute top-1/2 left-1/2"
                    style={{ width: planet.radius * 2, height: planet.radius * 2, marginLeft: -planet.radius, marginTop: -planet.radius }}
                    animate={{ rotate: planet.reverse ? -360 : 360 }}
                    transition={{ duration: planet.duration, repeat: Infinity, ease: "linear", delay: planet.delay }}
                  >
                    <div
                      className="absolute top-0 left-1/2 -translate-x-1/2 rounded-full"
                      style={{
                        width: planet.size,
                        height: planet.size,
                        background: planet.color,
                        boxShadow: `0 0 10px ${planet.color}80`,
                        marginTop: -planet.size / 2,
                      }}
                    />
                  </motion.div>
                ))}

                {/* Floating label */}
                <motion.div
                  className="absolute -bottom-14 left-0 right-0 text-center"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <p className="text-xs text-space-detail/60 font-medium">
                    Explorando el universo del código
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
