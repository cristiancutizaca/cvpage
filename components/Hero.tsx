"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Download, ExternalLink, Github, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { useRef } from "react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 80, damping: 20 },
  },
};

// Floating orb that reacts to scroll
function FloatingOrb({
  x,
  y,
  size,
  delay,
  color,
}: {
  x: string;
  y: string;
  size: number;
  delay: number;
  color: string;
}) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left: x, top: y, width: size, height: size, background: color }}
      animate={{
        y: [0, -30, 0],
        scale: [1, 1.08, 1],
        opacity: [0.12, 0.2, 0.12],
      }}
      transition={{
        duration: 6 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const springY = useSpring(y, { stiffness: 60, damping: 20 });

  return (
    <section
      ref={ref}
      id="hero"
      className="relative z-10 min-h-screen flex items-center justify-center py-20 overflow-hidden"
    >
      {/* Ambient orbs */}
      <FloatingOrb x="10%" y="15%" size={400} delay={0} color="radial-gradient(circle, rgba(210,123,255,0.18) 0%, transparent 70%)" />
      <FloatingOrb x="65%" y="60%" size={300} delay={2} color="radial-gradient(circle, rgba(152,83,190,0.15) 0%, transparent 70%)" />
      <FloatingOrb x="80%" y="10%" size={250} delay={1} color="radial-gradient(circle, rgba(210,123,255,0.1) 0%, transparent 70%)" />

      {/* Grid lines subtle */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(210,123,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(210,123,255,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <motion.div
        style={{ y: springY, opacity }}
        className="container relative z-10"
      >
        <motion.div
          className="max-w-5xl mx-auto text-center space-y-8"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {/* Availability pill */}
          <motion.div variants={item} className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-space-glow/30 bg-space-glow/5 text-space-glow text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-space-glow opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-space-glow"></span>
              </span>
              {profile.availability}
            </div>
          </motion.div>

          {/* Name */}
          <motion.div variants={item}>
            <h1 className="font-display font-bold leading-none tracking-tighter">
              <span
                className="block text-6xl md:text-8xl lg:text-9xl bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #D27BFF 0%, #9853BE 40%, #D27BFF 80%)",
                  backgroundSize: "200% 200%",
                  animation: "shimmer-gradient 4s ease infinite",
                }}
              >
                {profile.name.split(" ")[0]}
              </span>
              <span className="block text-6xl md:text-8xl lg:text-9xl text-space-foreground/90">
                {profile.name.split(" ")[1]}
              </span>
            </h1>
          </motion.div>

          {/* Role */}
          <motion.div variants={item} className="space-y-2">
            <div className="flex items-center justify-center gap-3 flex-wrap">
              {profile.role.split(" · ").map((part, i) => (
                <span key={part} className="flex items-center gap-3">
                  {i > 0 && (
                    <span className="w-1 h-1 rounded-full bg-space-glow/50" />
                  )}
                  <span
                    className={
                      i === 0
                        ? "text-xl md:text-2xl font-semibold text-space-foreground"
                        : "text-lg md:text-xl text-space-glow/80 font-medium"
                    }
                  >
                    {part}
                  </span>
                </span>
              ))}
            </div>
            <p className="text-space-muted text-sm md:text-base">
              {profile.location}
            </p>
          </motion.div>

          {/* Summary */}
          <motion.div variants={item} className="max-w-2xl mx-auto">
            <p className="text-space-muted/90 text-base md:text-lg leading-relaxed">
              {profile.summary}
            </p>
          </motion.div>

          {/* Interest chips */}
          <motion.div variants={item} className="flex flex-wrap gap-2 justify-center">
            {profile.interests.map((interest, i) => (
              <motion.span
                key={interest}
                className="px-3 py-1.5 rounded-full border border-space-detail/40 bg-space-panel/20 text-space-glow text-xs font-medium cursor-default"
                whileHover={{ scale: 1.08, borderColor: "rgba(210,123,255,0.6)", backgroundColor: "rgba(70,30,79,0.4)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                style={{ transitionDelay: `${0.6 + i * 0.05}s` } as any}
              >
                {interest}
              </motion.span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            <motion.a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="relative px-8 py-3.5 rounded-xl font-semibold text-space-bg flex items-center gap-2 overflow-hidden group"
              style={{ background: "linear-gradient(135deg, #D27BFF, #9853BE)" }}
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(210,123,255,0.4)" }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.5 }}
              />
              <ExternalLink size={18} className="relative z-10" />
              <span className="relative z-10">Ver Proyectos</span>
            </motion.a>

            <motion.a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-xl border border-space-glow/40 text-space-glow font-semibold flex items-center gap-2 bg-space-glow/5"
              whileHover={{
                scale: 1.05,
                borderColor: "rgba(210,123,255,0.7)",
                backgroundColor: "rgba(210,123,255,0.1)",
                boxShadow: "0 0 20px rgba(210,123,255,0.2)",
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Download size={18} />
              Descargar CV
            </motion.a>
          </motion.div>

          {/* Social links */}
          <motion.div
            variants={item}
            className="flex items-center justify-center gap-4 pt-4"
          >
            {[
              { href: profile.links.github, icon: <Github size={20} />, label: "GitHub" },
              {
                href: `mailto:${profile.links.email}`,
                icon: <Mail size={20} />,
                label: "Email",
              },
              ...(profile.links.linkedin
                ? [
                    {
                      href: profile.links.linkedin,
                      icon: (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                      ),
                      label: "LinkedIn",
                    },
                  ]
                : []),
            ].map(({ href, icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                className="p-3 rounded-xl bg-space-panel/20 border border-space-detail/40 text-space-detail hover:text-space-glow"
                whileHover={{
                  scale: 1.15,
                  borderColor: "rgba(210,123,255,0.5)",
                  backgroundColor: "rgba(70,30,79,0.4)",
                  boxShadow: "0 0 15px rgba(210,123,255,0.2)",
                }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                {icon}
              </motion.a>
            ))}
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            variants={item}
            className="flex justify-center pt-8"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="flex flex-col items-center gap-2 text-space-detail/50">
              <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
              <div className="w-px h-10 bg-gradient-to-b from-space-glow/50 to-transparent" />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <style jsx global>{`
        @keyframes shimmer-gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </section>
  );
}
