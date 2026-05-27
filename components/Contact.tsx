"use client";

import { profile } from "@/lib/data";
import { Mail, Github, Linkedin, Send, CheckCircle, AlertCircle } from "lucide-react";
import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const contactLinks = [
  {
    href: (p: typeof profile) => `mailto:${p.links.email}`,
    icon: Mail,
    label: "Email",
    value: (p: typeof profile) => p.links.email,
    color: "rgba(192,112,240,1)",
  },
  {
    href: (p: typeof profile) => p.links.github,
    icon: Github,
    label: "GitHub",
    value: () => "@cristiancutizaca",
    color: "rgba(149,133,184,1)",
    external: true,
  },
  {
    href: (p: typeof profile) => p.links.linkedin,
    icon: Linkedin,
    label: "LinkedIn",
    value: () => "Cristian Cutizaca",
    color: "rgba(112,144,232,1)",
    external: true,
  },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3500);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3500);
      return;
    }
    console.log("Form:", form);
    setStatus("success");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 5000);
  };

  const inputBase = "w-full px-4 py-3 rounded-xl text-sm text-space-foreground placeholder-space-muted/50 outline-none transition-all duration-300";
  const inputStyle = (field: string) => ({
    background: "rgba(3,0,16,0.6)",
    border: `1px solid ${focused === field ? "rgba(192,112,240,0.6)" : "rgba(61,26,122,0.4)"}`,
    boxShadow: focused === field ? "0 0 0 3px rgba(192,112,240,0.08), inset 0 0 20px rgba(192,112,240,0.03)" : "none",
  });

  return (
    <section ref={ref} id="contact" className="relative z-10 py-24 md:py-36">
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(123,53,200,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="container relative">
        {/* Header */}
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-space-glow/70 text-sm font-semibold tracking-widest uppercase">
            Hablemos
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
              Contacto
            </span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-space-glow to-space-accent mx-auto rounded-full" />
          <p className="text-space-muted max-w-md mx-auto text-sm">
            ¿Tienes un proyecto en mente? Me encantaría escucharte.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-5 gap-8">
          {/* ── Form ── */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, type: "spring", stiffness: 60 }}
          >
            <div
              className="relative p-6 md:p-8 rounded-2xl overflow-hidden"
              style={{
                background: "rgba(10,4,30,0.6)",
                border: "1px solid rgba(61,26,122,0.35)",
                backdropFilter: "blur(16px)",
              }}
            >
              {/* Top decorative line */}
              <div
                className="absolute top-0 left-8 right-8 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(192,112,240,0.4), transparent)" }}
              />

              <h3 className="text-lg font-bold text-space-foreground mb-6">
                Envíame un mensaje
              </h3>

              {/* Status messages */}
              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    className="mb-5 p-4 rounded-xl flex items-center gap-3"
                    style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.25)" }}
                  >
                    <CheckCircle size={18} className="text-emerald-400 flex-shrink-0" />
                    <span className="text-emerald-300 text-sm">¡Mensaje enviado! Te responderé pronto.</span>
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    className="mb-5 p-4 rounded-xl flex items-center gap-3"
                    style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)" }}
                  >
                    <AlertCircle size={18} className="text-red-400 flex-shrink-0" />
                    <span className="text-red-300 text-sm">Completa todos los campos correctamente.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-space-muted mb-2 uppercase tracking-wider">Nombre</label>
                    <input
                      type="text" name="name" value={form.name}
                      onChange={handleChange}
                      onFocus={() => setFocused("name")}
                      onBlur={() => setFocused(null)}
                      className={inputBase} style={inputStyle("name")}
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-space-muted mb-2 uppercase tracking-wider">Email</label>
                    <input
                      type="email" name="email" value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocused("email")}
                      onBlur={() => setFocused(null)}
                      className={inputBase} style={inputStyle("email")}
                      placeholder="tu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-space-muted mb-2 uppercase tracking-wider">Mensaje</label>
                  <textarea
                    name="message" value={form.message}
                    onChange={handleChange}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    rows={5}
                    className={`${inputBase} resize-none`}
                    style={inputStyle("message")}
                    placeholder="Cuéntame sobre tu proyecto..."
                  />
                </div>

                <motion.button
                  onClick={handleSubmit as never}
                  className="w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 relative overflow-hidden"
                  style={{ background: "linear-gradient(135deg, rgba(192,112,240,0.9), rgba(123,53,200,0.9))", color: "#030010" }}
                  whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(192,112,240,0.35)" }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-white/15"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.5 }}
                  />
                  <Send size={16} className="relative z-10" />
                  <span className="relative z-10">Enviar Mensaje</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* ── Right column ── */}
          <motion.div
            className="lg:col-span-2 flex flex-col gap-4"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, type: "spring", stiffness: 60 }}
          >
            {/* Availability badge */}
            <motion.div
              className="p-5 rounded-2xl relative overflow-hidden"
              style={{
                background: "rgba(10,4,30,0.6)",
                border: "1px solid rgba(192,112,240,0.25)",
                backdropFilter: "blur(16px)",
              }}
              whileHover={{ borderColor: "rgba(192,112,240,0.5)", y: -2 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(circle at 80% 20%, rgba(192,112,240,0.08) 0%, transparent 60%)" }}
              />
              <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                <span className="text-xs text-space-muted uppercase tracking-widest font-medium">Disponible</span>
              </div>
              <p className="text-space-foreground font-semibold text-sm">Para proyectos remotos</p>
              <p className="text-space-muted text-xs mt-1">Respondo en 24–48 horas</p>
            </motion.div>

            {/* Contact links */}
            {contactLinks.map((link, i) => {
              const Icon = link.icon;
              const href = link.href(profile);
              if (!href) return null;

              return (
                <motion.a
                  key={link.label}
                  href={href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 p-4 rounded-2xl relative overflow-hidden group"
                  style={{
                    background: "rgba(10,4,30,0.5)",
                    border: "1px solid rgba(61,26,122,0.35)",
                    backdropFilter: "blur(12px)",
                  }}
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.08, type: "spring", stiffness: 80 }}
                  whileHover={{
                    borderColor: `${link.color}50`,
                    backgroundColor: "rgba(26,8,69,0.4)",
                    y: -2,
                    boxShadow: `0 8px 30px ${link.color}12`,
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${link.color}15`, border: `1px solid ${link.color}30` }}
                  >
                    <Icon size={18} style={{ color: link.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-space-muted uppercase tracking-wider">{link.label}</p>
                    <p className="text-sm font-medium text-space-foreground truncate group-hover:text-space-glow transition-colors">
                      {link.value(profile)}
                    </p>
                  </div>
                  <motion.div
                    className="text-space-detail/30"
                    animate={{ x: 0 }}
                    whileHover={{ x: 3 }}
                  >
                    →
                  </motion.div>
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
