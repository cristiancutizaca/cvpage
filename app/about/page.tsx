"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { fadeInUp, staggerChildren } from "@/lib/utils";
import { profile } from "@/lib/data";

const experience = [
  {
    company: "Tech Innovators Inc.",
    role: "Senior Full-Stack Developer",
    period: "2022 - Presente",
    description: "Liderazgo técnico en proyectos de gran escala, arquitectura de microservicios y mentoría de equipo."
  },
  {
    company: "Digital Solutions Co.",
    role: "Full-Stack Developer",
    period: "2020 - 2022",
    description: "Desarrollo de aplicaciones web y móviles, implementación de CI/CD y optimización de performance."
  },
  {
    company: "Startup Ventures",
    role: "Frontend Developer",
    period: "2018 - 2020",
    description: "Creación de interfaces modernas y responsivas, integración con APIs RESTful y GraphQL."
  }
];

const skills = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "TailwindCSS", "Vue.js"] },
  { category: "Backend", items: ["Node.js", "Express", "NestJS", "Python", "Django"] },
  { category: "Database", items: ["PostgreSQL", "MongoDB", "Redis", "MySQL"] },
  { category: "Cloud & DevOps", items: ["AWS", "Docker", "Kubernetes", "CI/CD", "GitHub Actions"] }
];

export default function About() {
  return (
    <>
      <Section title="Sobre Mí" subtitle={profile.summary}>
        <motion.div
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={fadeInUp} className="prose prose-invert max-w-none mb-12">
  <p className="text-lg text-muted-foreground leading-relaxed">
    Soy un desarrollador web full-stack en formación, enfocado en JavaScript y TypeScript. 
    He trabajado en proyectos reales como sistemas de gestión para grifos y negocios locales, 
    construyendo tanto el backend (NestJS, PostgreSQL) como el frontend (Next.js, Tailwind CSS).
  </p>
  <p className="text-lg text-muted-foreground leading-relaxed">
    Me gusta diseñar bases de datos bien pensadas, crear APIs claras y llevar las aplicaciones 
    hasta producción en entornos Linux y servidores en la nube. Disfruto aprender tecnologías nuevas, 
    optimizar lo que ya tengo y convertir ideas en herramientas que realmente usan las personas.
  </p>
</motion.div>

        </motion.div>
      </Section>

      <Section title="Experiencia" className="bg-[var(--surface)]/30">
        <div className="max-w-4xl mx-auto space-y-6">
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              variants={fadeInUp}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-[var(--accent)]/20">
                        <Briefcase className="text-[var(--accent)]" size={20} />
                      </div>
                      <div>
                        <CardTitle>{exp.role}</CardTitle>
                        <p className="text-sm text-[var(--accent)] mt-1">{exp.company}</p>
                      </div>
                    </div>
                    <Badge variant="default">{exp.period}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{exp.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section title="Skills Ampliadas">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skillGroup, idx) => (
            <motion.div
              key={skillGroup.category}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              variants={fadeInUp}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-[var(--primary)]/20">
                      <GraduationCap className="text-[var(--primary)]" size={20} />
                    </div>
                    <CardTitle>{skillGroup.category}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill) => (
                      <Badge key={skill} variant="accent">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>
    </>
  );
}

