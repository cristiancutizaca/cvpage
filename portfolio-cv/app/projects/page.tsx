"use client";

import { Section } from "@/components/ui/Section";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

const allTags = Array.from(new Set(projects.flatMap(p => p.tags)));

export default function Projects() {
  return (
    <Section
      title="Proyectos"
      subtitle="Una selección de mis trabajos más destacados"
    >
      <div className="mb-12 flex justify-center">
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">Todos</TabsTrigger>
            {allTags.slice(0, 5).map(tag => (
              <TabsTrigger key={tag} value={tag}>
                {tag}
              </TabsTrigger>
            ))}
          </TabsList>
          
          <TabsContent value="all">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
              {projects.map((project, idx) => (
                <ProjectCard 
                  key={project.title} 
                  project={project} 
                  delay={idx * 0.1}
                />
              ))}
            </div>
          </TabsContent>
          
          {allTags.slice(0, 5).map(tag => (
            <TabsContent key={tag} value={tag}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                {projects
                  .filter(p => p.tags.includes(tag))
                  .map((project, idx) => (
                    <ProjectCard 
                      key={project.title} 
                      project={project} 
                      delay={idx * 0.1}
                    />
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </Section>
  );
}

