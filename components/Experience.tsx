"use client";

import { experience } from "@/lib/data";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Code, Server, BookOpen } from "lucide-react";

const icons = [Briefcase, Code, Server, BookOpen];

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} id="experience" className="relative z-10 py-24 md:py-36">
      <div className="container">
        {/* Header */}
        <motion.div
          className="text-center mb-20 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-space-glow/70 text-sm font-semibold tracking-widest uppercase">
            Mi trayectoria
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
              Experiencia
            </span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-space-glow to-space-accent mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="relative">
            {/* Animated vertical line */}
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 top-0 w-px origin-top"
              style={{
                background: "linear-gradient(to bottom, rgba(192,112,240,0.8), rgba(123,53,200,0.5), rgba(192,112,240,0.3))",
              }}
              initial={{ scaleY: 0, height: "100%" }}
              animate={isInView ? { scaleY: 1, height: "100%" } : {}}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
            />

            <div className="space-y-0">
              {experience.map((item, idx) => {
                const Icon = icons[idx % icons.length];
                const isLeft = idx % 2 === 0;

                return (
                  <motion.div
                    key={idx}
                    className="relative flex items-center gap-0"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.2 + idx * 0.15 }}
                  >
                    {/* Left side */}
                    <div className="w-1/2 pr-12 py-6">
                      {isLeft ? (
                        <motion.div
                          className="text-right"
                          initial={{ opacity: 0, x: -40 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.3 + idx * 0.15, type: "spring", stiffness: 60 }}
                        >
                          <TimelineCard item={item} align="right" Icon={Icon} />
                        </motion.div>
                      ) : (
                        <div className="flex justify-end">
                          <span className="text-space-glow/30 text-sm font-mono">{item.year}</span>
                        </div>
                      )}
                    </div>

                    {/* Center dot */}
                    <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center z-10">
                      <motion.div
                        className="relative"
                        initial={{ scale: 0 }}
                        animate={isInView ? { scale: 1 } : {}}
                        transition={{ delay: 0.4 + idx * 0.15, type: "spring", stiffness: 200 }}
                      >
                        {/* Pulse ring */}
                        <motion.div
                          className="absolute inset-0 rounded-full"
                          style={{ width: 20, height: 20, margin: -2, border: "1px solid rgba(192,112,240,0.4)" }}
                          animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                          transition={{ duration: 3, repeat: Infinity, delay: idx * 0.5 }}
                        />
                        {/* Icon dot */}
                        <div
                          className="w-9 h-9 rounded-full flex items-center justify-center"
                          style={{
                            background: "linear-gradient(135deg, rgba(192,112,240,0.9), rgba(123,53,200,0.9))",
                            boxShadow: "0 0 20px rgba(192,112,240,0.5), 0 0 40px rgba(192,112,240,0.2)",
                            border: "2px solid rgba(3,0,16,0.8)",
                          }}
                        >
                          <Icon size={14} className="text-white" />
                        </div>
                      </motion.div>
                    </div>

                    {/* Right side */}
                    <div className="w-1/2 pl-12 py-6">
                      {!isLeft ? (
                        <motion.div
                          initial={{ opacity: 0, x: 40 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.3 + idx * 0.15, type: "spring", stiffness: 60 }}
                        >
                          <TimelineCard item={item} align="left" Icon={Icon} />
                        </motion.div>
                      ) : (
                        <span className="text-space-glow/30 text-sm font-mono">{item.year}</span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({
  item,
  align,
  Icon,
}: {
  item: (typeof experience)[0];
  align: "left" | "right";
  Icon: React.ElementType;
}) {
  return (
    <motion.div
      className="relative p-5 rounded-2xl border border-space-detail/30 bg-space-panel/15 overflow-hidden group cursor-default"
      whileHover={{
        borderColor: "rgba(192,112,240,0.45)",
        backgroundColor: "rgba(26,8,69,0.35)",
        y: -3,
        boxShadow: "0 16px 48px rgba(192,112,240,0.12)",
      }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      {/* Top glow line */}
      <motion.div
        className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100"
        style={{ background: "linear-gradient(90deg, transparent, rgba(192,112,240,0.6), transparent)" }}
        transition={{ duration: 0.3 }}
      />

      {/* Year badge */}
      <div className={`flex items-center gap-2 mb-3 ${align === "right" ? "justify-end" : "justify-start"}`}>
        <span
          className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold"
          style={{
            background: "rgba(192,112,240,0.12)",
            border: "1px solid rgba(192,112,240,0.3)",
            color: "rgba(192,112,240,0.9)",
          }}
        >
          {item.year}
        </span>
      </div>

      <h3 className={`text-base font-bold text-space-foreground mb-2 group-hover:text-space-glow transition-colors ${align === "right" ? "text-right" : "text-left"}`}>
        {item.title}
      </h3>

      <p className={`text-space-muted text-sm leading-relaxed mb-4 ${align === "right" ? "text-right" : "text-left"}`}>
        {item.description}
      </p>

      {/* Stack */}
      {item.stack && (
        <div className={`flex flex-wrap gap-1.5 ${align === "right" ? "justify-end" : "justify-start"}`}>
          {item.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-xs font-mono"
              style={{
                background: "rgba(3,0,16,0.6)",
                border: "1px solid rgba(61,26,122,0.5)",
                color: "rgba(149,133,184,0.9)",
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
