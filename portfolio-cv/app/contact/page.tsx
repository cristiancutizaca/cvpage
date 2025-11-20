"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { profile } from "@/lib/data";
import { scaleIn } from "@/lib/utils";

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: profile.links.email,
    href: `mailto:${profile.links.email}`,
    color: "text-[var(--accent)]"
  },
  {
    icon: Github,
    label: "GitHub",
    value: "@alexdev",
    href: profile.links.github,
    color: "text-foreground"
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Cutizaca Developer",
    href: profile.links.linkedin,
    color: "text-blue-400"
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: profile.location,
    href: null,
    color: "text-green-400"
  }
];

export default function Contact() {
  return (
    <Section
      title="Contacto"
      subtitle="¿Tienes un proyecto en mente? ¡Hablemos!"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={scaleIn}
        >
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Conecta conmigo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {contactMethods.map((method) => (
                  <div
                    key={method.label}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-[var(--surface-2)] hover:bg-[var(--surface)] transition-colors"
                  >
                    <div className={`p-3 rounded-xl bg-[var(--background)] ${method.color}`}>
                      <method.icon size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">{method.label}</p>
                      {method.href ? (
                        <a
                          href={method.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-foreground hover:text-[var(--accent)] transition-colors font-medium"
                        >
                          {method.value}
                        </a>
                      ) : (
                        <p className="text-foreground font-medium">{method.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <p className="text-muted-foreground mb-6">
              Estoy disponible para proyectos freelance, colaboraciones y oportunidades laborales.
            </p>
            <Button
              variant="primary"
              size="lg"
              onClick={() => window.location.href = `mailto:${profile.links.email}`}
            >
              <Mail className="mr-2" size={20} />
              Enviar Email
            </Button>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

