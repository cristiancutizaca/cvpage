"use client";

import { useEffect, useState } from "react";

interface SkillCategory {
  name: string;
  skills: string[];
}

const skillsData: SkillCategory[] = [
  {
    name: "Frontend",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "HTML/CSS"],
  },
  {
    name: "Backend",
    skills: ["NestJS", "Node.js", "PostgreSQL", "TypeORM", "Express", "REST APIs"],
  },
  {
    name: "DevOps / Infra",
    skills: ["Docker", "DigitalOcean", "Linux", "GitHub Actions", "Git", "Nginx"],
  },
  {
    name: "Otros",
    skills: ["Figma (Básico)", "MongoDB", "Redis", "GraphQL", "Jest", "Prisma"],
  },
];

export default function Skills() {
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

    const element = document.getElementById("skills");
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
    <section id="skills" className="relative z-10 py-20 md:py-32">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-space-glow to-space-accent bg-clip-text text-transparent">
            Skills
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {skillsData.map((category) => (
            <div
              key={category.name}
              className={`transform transition-all duration-700 ${
                visibleSkills[category.name]
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="p-6 rounded-lg border border-space-detail/50 bg-space-panel/30 hover:bg-space-panel/50 hover:border-space-glow transition-all duration-300">
                <h3 className="text-xl font-bold text-space-glow mb-4">
                  {category.name}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={skill}
                      className={`px-4 py-2 rounded-lg border border-space-detail/50 bg-space-bg/50 text-space-detail hover:text-space-glow hover:border-space-glow hover:bg-space-panel/50 font-medium text-sm transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-space-glow/20 ${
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
      </div>
    </section>
  );
}
