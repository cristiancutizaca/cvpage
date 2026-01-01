"use client";

import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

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
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#")) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
      }
    } else {
      setIsOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-space-detail/30 bg-space-bg/80 backdrop-blur-xl glass-panel">
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          {/* Logo / Branding */}
          <Link 
            href="/" 
            className="text-xl font-bold bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent hover:from-space-accent hover:to-space-glow transition-all duration-300 font-display"
          >
            CC
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={cn(
                  "text-sm font-medium transition-all duration-300 relative group nav-underline",
                  isActive(item.href)
                    ? "text-space-glow active"
                    : "text-space-detail hover:text-space-glow"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-space-glow hover:text-space-accent transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-space-detail/30 bg-space-deep-purple/50 backdrop-blur-sm">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    "text-sm font-medium px-4 py-2 rounded-lg transition-all duration-300",
                    isActive(item.href)
                      ? "bg-space-panel/60 text-space-glow"
                      : "text-space-detail hover:text-space-glow hover:bg-space-panel/30"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
