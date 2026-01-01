"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Project } from "@/lib/data";
import { scaleIn } from "@/lib/utils";
import Image from "next/image";

interface ProjectCardProps {
  project: Project;
  delay?: number;
}

export default function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      transition={{ delay }}
      variants={scaleIn}
    >
      <Card hover className="h-full flex flex-col">
        {project.image && (
          <div className="w-full h-48 rounded-t-3xl overflow-hidden bg-[var(--surface-2)] relative">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>
        )}
        
        <CardHeader>
          <CardTitle>{project.title}</CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1">
          <p className="text-sm text-muted-foreground mb-4">
            {project.desc}
          </p>
          
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="accent">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
        
        <CardFooter>
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[var(--accent)] hover:text-[var(--accent)]/80 transition-colors"
            >
              <Github size={16} />
              Código
            </a>
          )}
          
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[var(--accent)] hover:text-[var(--accent)]/80 transition-colors"
            >
              <ExternalLink size={16} />
              Demo
            </a>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}

