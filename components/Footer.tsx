"use client";

import { Github, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { motion } from "framer-motion";

const socialLinks = [
  {
    href: (p: typeof profile) => p.links.github,
    label: "GitHub",
    icon: <Github size={18} />,
    external: true,
  },
  {
    href: (p: typeof profile) => p.links.linkedin,
    label: "LinkedIn",
    icon: (
      <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
    external: true,
  },
  {
    href: (p: typeof profile) => `mailto:${p.links.email}`,
    label: "Email",
    icon: <Mail size={18} />,
    external: false,
  },
];

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Skills", href: "/skills" },
  { label: "Proyectos", href: "/projects" },
  { label: "Experiencia", href: "/experience" },
  { label: "Contacto", href: "/#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10" style={{ borderTop: "1px solid rgba(61,26,122,0.25)" }}>
      {/* Top glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(192,112,240,0.3), rgba(112,144,232,0.2), transparent)" }}
      />

      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "rgba(3,0,16,0.75)", backdropFilter: "blur(20px)" }}
      />

      <div className="container relative py-10">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <motion.div
              className="inline-flex items-center gap-2 mb-3"
              whileHover={{ x: 2 }}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-display font-bold"
                style={{ background: "linear-gradient(135deg, #c070f0, #7b35c8)", color: "#030010" }}
              >
                CC
              </div>
              <span className="font-display font-bold text-space-foreground/80">Cristian Cutizaca</span>
            </motion.div>
            <p className="text-space-muted text-xs leading-relaxed max-w-xs">
              Desarrollador Fullstack especializado en Next.js, NestJS y PostgreSQL. Construyendo soluciones digitales desde Perú.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="text-xs font-semibold text-space-muted uppercase tracking-widest mb-4">Navegación</p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    className="text-sm text-space-muted/70 hover:text-space-glow transition-colors duration-200 flex items-center gap-1.5 w-fit"
                    whileHover={{ x: 3 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <span className="w-1 h-1 rounded-full bg-space-detail/50" />
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs font-semibold text-space-muted uppercase tracking-widest mb-4">Contacto</p>
            <div className="flex flex-col gap-2">
              {socialLinks.map(({ href, label, icon, external }) => {
                const url = href(profile);
                if (!url) return null;
                return (
                  <motion.a
                    key={label}
                    href={url}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-2.5 text-sm text-space-muted/70 hover:text-space-glow transition-colors duration-200 w-fit"
                    whileHover={{ x: 3 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <span className="text-space-detail/60">{icon}</span>
                    {label}
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid rgba(61,26,122,0.2)" }}
        >
          <p className="text-xs text-space-muted/50">
            © {year} {profile.name}. Todos los derechos reservados.
          </p>
          <p className="text-xs text-space-muted/40">
            Construido con Next.js · Tailwind · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
