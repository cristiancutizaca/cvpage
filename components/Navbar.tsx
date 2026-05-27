"use client";

import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Skills", href: "/skills" },
  { label: "Proyectos", href: "/projects" },
  { label: "Experiencia", href: "/experience" },
  { label: "Mis Favs", href: "/favorites" },
  { label: "Contacto", href: "/#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.replace("/#", "/"));
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#")) {
      e.preventDefault();
      const id = href.replace("/#", "#");
      document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    } else {
      setIsOpen(false);
    }
  };

  return (
    <motion.nav
      className="sticky top-0 z-50 w-full"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
    >
      <motion.div
        className="w-full border-b transition-all duration-500"
        animate={{
          backgroundColor: scrolled ? "rgba(8,2,9,0.85)" : "rgba(8,2,9,0.4)",
          borderColor: scrolled ? "rgba(94,54,105,0.4)" : "rgba(94,54,105,0.2)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div className="container">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-2">
              <motion.div
                className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-sm text-space-bg"
                style={{ background: "linear-gradient(135deg, #D27BFF, #9853BE)" }}
                whileHover={{ scale: 1.1, rotate: 5, boxShadow: "0 0 20px rgba(210,123,255,0.5)" }}
                whileTap={{ scale: 0.95 }}
              >
                CC
              </motion.div>
              <motion.span
                className="text-sm font-semibold text-space-foreground/70 hidden sm:block"
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                Cristian Cutizaca
              </motion.span>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={cn(
                      "relative px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200",
                      isActive(item.href)
                        ? "text-space-glow"
                        : "text-space-detail hover:text-space-foreground"
                    )}
                  >
                    {isActive(item.href) && (
                      <motion.span
                        className="absolute inset-0 rounded-lg bg-space-glow/10 border border-space-glow/20"
                        layoutId="nav-active"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Mobile button */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg border border-space-detail/30 text-space-glow"
              whileHover={{ backgroundColor: "rgba(70,30,79,0.3)" }}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <X size={20} />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <Menu size={20} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Mobile nav */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="md:hidden border-t border-space-detail/20"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              style={{ overflow: "hidden" }}
            >
              <div className="container py-4 flex flex-col gap-1">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={cn(
                        "block px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                        isActive(item.href)
                          ? "bg-space-glow/10 border border-space-glow/20 text-space-glow"
                          : "text-space-detail hover:text-space-foreground hover:bg-space-panel/30"
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.nav>
  );
}
