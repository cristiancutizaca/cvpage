"use client";

import { motion } from "framer-motion";
import { Code2, Database, Server, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";
import { scaleIn } from "@/lib/utils";

const techStack = {
  frontend: ["React", "Next.js", "TypeScript", "TailwindCSS", "Framer Motion"],
  backend: ["Node.js", "Express", "NestJS", "GraphQL"],
  database: ["PostgreSQL", "MongoDB", "Redis", "Prisma"],
  devops: ["Docker", "AWS", "CI/CD", "Git"]
};

const categories = [
  { name: "Frontend", icon: Code2, skills: techStack.frontend },
  { name: "Backend", icon: Server, skills: techStack.backend },
  { name: "Database", icon: Database, skills: techStack.database },
  { name: "DevOps", icon: Wrench, skills: techStack.devops }
];

export default function TechStack() {
  return (
    <Section
      title="Stack Tecnológico"
      subtitle="Tecnologías y herramientas con las que trabajo"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((category, idx) => (
          <motion.div
            key={category.name}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            variants={scaleIn}
            className="bg-[var(--card)] border border-[var(--border)] rounded-3xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-[var(--accent)]/20">
                <category.icon className="text-[var(--accent)]" size={24} />
              </div>
              <h3 className="text-lg font-bold text-foreground">
                {category.name}
              </h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <Badge key={skill} variant="default">
                  {skill}
                </Badge>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

