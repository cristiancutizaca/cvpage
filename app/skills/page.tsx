"use client";

import { useEffect, useState } from "react";

interface SkillCategory {
  name: string;
  skills: string[];
}

const skillsData: SkillCategory[] = [
  {
    name: "Frontend",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "HTML/CSS", "JavaScript", "Responsive Design"],
  },
  {
    name: "Backend",
    skills: ["NestJS", "Node.js", "PostgreSQL", "TypeORM", "Express", "REST APIs", "GraphQL", "JWT Authentication"],
  },
  {
    name: "DevOps / Infra",
    skills: ["Docker", "DigitalOcean", "Linux", "GitHub Actions", "Git", "Nginx", "CI/CD", "Server Management"],
  },
  {
    name: "Otros",
    skills: ["Figma (Básico)", "MongoDB", "Redis", "Jest", "Prisma", "WebSockets", "Testing", "Agile"],
  },
];

export default function SkillsPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleSkills, setVisibleSkills] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("skills-page");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      skillsData.forEach((category, idx) => {
        setTimeout(() => {
          setVisibleSkills((prev) => ({
            ...prev,
            [category.name]: true,
          }));
        }, idx * 100);
      });
    }
  }, [isVisible]);

  return (
    <main id="skills-page" className="min-h-screen pt-24 pb-20">
      <div className="container">
        {/* Mini Hero */}
        <div className="mb-16 text-center animate-fade-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 font-display">
            <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h1>
          <p className="text-space-muted text-lg max-w-2xl mx-auto">
            Mis habilidades técnicas y herramientas que utilizo para construir soluciones web modernas y escalables.
          </p>
        </div>

        {/* Energy Divider */}
        <div className="energy-divider"></div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillsData.map((category) => (
            <div
              key={category.name}
              className={`transform transition-all duration-700 ${
                visibleSkills[category.name]
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="glass-panel-accent p-8 h-full">
                <h2 className="text-2xl font-bold text-space-glow mb-6 font-display">
                  {category.name}
                </h2>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={skill}
                      className={`px-4 py-2 rounded-lg border border-space-detail/50 bg-space-bg/50 text-space-foreground hover:text-space-glow hover:border-space-glow hover:bg-space-panel/50 font-medium text-sm transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-space-glow/20 chip-hover ${
                        visibleSkills[category.name]
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-2"
                      }`}
                      style={{
                        transitionDelay: visibleSkills[category.name]
                          ? `${idx * 50}ms`
                          : "0ms",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Learning Timeline */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-12 font-display">
            <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
              Línea de Aprendizaje
            </span>
          </h2>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              { year: "2021", skill: "JavaScript & HTML/CSS", desc: "Fundamentos de desarrollo web" },
              { year: "2022", skill: "React & TypeScript", desc: "Desarrollo de interfaces modernas" },
              { year: "2023", skill: "NestJS & PostgreSQL", desc: "Arquitectura backend escalable" },
              { year: "2024", skill: "Next.js 14 & Full Stack", desc: "Desarrollo fullstack avanzado" },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`glass-panel p-6 transform transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-20">
                    <span className="text-space-glow font-bold text-lg font-display">{item.year}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-space-accent mb-1 font-display">{item.skill}</h3>
                    <p className="text-space-muted">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
