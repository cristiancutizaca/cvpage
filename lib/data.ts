export interface Profile {
  name: string;
  role: string;
  location: string;
  availability: string;
  summary: string;
  interests: string[];
  links: {
    github: string;
    linkedin: string;
    email: string;
  };
}

export interface Project {
  title: string;
  desc: string;
  tags: string[];
  role?: string;
  repo?: string;
  demo?: string;
  image?: string;
  type?: 'fullstack' | 'frontend' | 'backend';
  features?: string[];
  status?: 'production' | 'wip' | 'archived';
}

export interface Experience {
  year: string;
  title: string;
  description: string;
  stack?: string[];
  responsibilities?: string[];
  learnings?: string[];
}

export interface Favorite {
  title: string;
  cover: string;
  meta?: string;
  genres?: string[];
  description?: string;
  link?: string;
  status?: string;
}

export interface Favorites {
  music: Favorite[];
  manhwas: Favorite[];
  movies: Favorite[];
}

export const profile: Profile = {
  name: "Cristian Cutizaca",
  role: "Fullstack Developer · Next.js · NestJS · PostgreSQL",
  location: "Perú",
  availability: "Disponible para proyectos remotos",
  summary: "Desarrollador apasionado por crear experiencias web excepcionales y sistemas escalables. Especializado en arquitecturas modernas, diseño de interfaces intuitivas y soluciones backend robustas. Con experiencia en proyectos desde startups hasta empresas consolidadas, enfocado en sistemas para estaciones de servicio, paneles administrativos y proyectos impulsados por IA.",
  interests: ["Astronomía", "IA", "Linux", "JRPGs", "Manhwa", "Videojuegos"],
  links: {
    github: "https://github.com/cristiancutizaca",
    linkedin: "https://linkedin.com/in/cristiancutizaca",
    email: "cutizacamachacacristian@gmail.com"
  }
};

export const projects: Project[] = [
  {
    title: "Grifosis - Sistema de Gestión para Grifos",
    desc: "Plataforma completa de gestión para estaciones de servicio con control de ventas, créditos, reportes detallados y análisis de inventario. Sistema diseñado para optimizar operaciones diarias y proporcionar insights de negocio.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "TypeORM", "Tailwind CSS"],
    role: "Fullstack",
    type: "fullstack",
    repo: "https://github.com/cristiancutizaca/grifosis",
    demo: "",
    status: "production",
    features: [
      "Dashboard interactivo con gráficos en tiempo real",
      "Gestión de ventas y créditos",
      "Sistema de reportes avanzados",
      "Análisis de inventario",
      "Autenticación y autorización de roles"
    ],
    image: "/images/project-grifosis.jpg"
  },
  {
    title: "Inalta - Landing & Web",
    desc: "Sitio web profesional para empresa con diseño moderno, optimización SEO, integración de formularios de contacto y panel administrativo para gestión de contenido.",
    tags: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    role: "Frontend/Fullstack",
    type: "frontend",
    repo: "https://github.com/cristiancutizaca/inalta",
    demo: "https://inalta.com",
    status: "production",
    features: [
      "Diseño responsivo y moderno",
      "Optimización SEO completa",
      "Formularios de contacto integrados",
      "Panel administrativo para contenido",
      "Performance optimizado"
    ],
    image: "/images/project-inalta.jpg"
  },
  {
    title: "Panel Administrativo Avanzado",
    desc: "Dashboard interactivo con visualización de datos en tiempo real, gráficos personalizables, exportación de reportes y gestión de usuarios con roles y permisos.",
    tags: ["React", "TypeScript", "Chart.js", "Express", "PostgreSQL"],
    role: "Fullstack",
    type: "fullstack",
    repo: "https://github.com/cristiancutizaca/admin-dashboard",
    demo: "",
    status: "production",
    features: [
      "Visualización de datos en tiempo real",
      "Gráficos personalizables",
      "Exportación de reportes (PDF, Excel)",
      "Gestión de usuarios y roles",
      "Sistema de auditoría"
    ],
    image: "/images/project-dashboard.jpg"
  },
  {
    title: "Portafolio Personal Anterior",
    desc: "Portafolio personal anterior con showcase de proyectos, blog integrado y animaciones CSS avanzadas. Diseño responsive y optimizado para SEO.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    role: "Fullstack",
    type: "frontend",
    repo: "https://github.com/cristiancutizaca/portfolio-v1",
    demo: "",
    status: "archived",
    features: [
      "Showcase de proyectos interactivo",
      "Blog integrado con MDX",
      "Animaciones CSS avanzadas",
      "Diseño responsive",
      "Optimización SEO"
    ],
    image: "/images/project-portfolio.jpg"
  }
];

export const experience: Experience[] = [
  {
    year: "2024 - Presente",
    title: "Desarrollador Fullstack Independiente",
    description: "Creación de soluciones web personalizadas para clientes, enfocándose en sistemas de gestión, paneles administrativos y aplicaciones web modernas.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "TypeScript", "Tailwind CSS"],
    responsibilities: [
      "Diseño y desarrollo de arquitecturas escalables",
      "Implementación de APIs RESTful y GraphQL",
      "Optimización de rendimiento y SEO",
      "Gestión de bases de datos"
    ],
    learnings: [
      "Arquitectura de microservicios",
      "Optimización de bases de datos",
      "Mejores prácticas de seguridad web",
      "Deployment y CI/CD"
    ]
  },
  {
    year: "2023 - 2024",
    title: "Desarrollador Backend (NestJS)",
    description: "Desarrollo de APIs robustas y escalables utilizando NestJS, PostgreSQL y TypeORM. Implementación de autenticación, autorización y patrones de diseño avanzados.",
    stack: ["NestJS", "PostgreSQL", "TypeORM", "JWT", "Docker"],
    responsibilities: [
      "Desarrollo de APIs RESTful",
      "Implementación de autenticación y autorización",
      "Diseño de esquemas de base de datos",
      "Documentación de APIs (Swagger)"
    ],
    learnings: [
      "Patrones de diseño en backend",
      "Seguridad en APIs",
      "Testing unitario e integración",
      "Containerización con Docker"
    ]
  },
  {
    year: "2022 - 2023",
    title: "Desarrollador Frontend (React)",
    description: "Construcción de interfaces de usuario modernas con React, TypeScript y Tailwind CSS. Enfoque en UX/UI, accesibilidad y rendimiento.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    responsibilities: [
      "Desarrollo de componentes reutilizables",
      "Implementación de animaciones y transiciones",
      "Optimización de rendimiento",
      "Testing con Jest y React Testing Library"
    ],
    learnings: [
      "Hooks avanzados de React",
      "State management (Redux, Context API)",
      "Accesibilidad web (WCAG)",
      "Performance optimization"
    ]
  },
  {
    year: "2021 - 2022",
    title: "Inicio en Programación",
    description: "Aprendizaje autodidacta de JavaScript, HTML, CSS y primeros pasos con React. Creación de proyectos personales para consolidar conocimientos.",
    stack: ["JavaScript", "HTML", "CSS", "React"],
    responsibilities: [
      "Aprendizaje de fundamentos web",
      "Creación de proyectos personales",
      "Participación en comunidades de desarrollo",
      "Lectura de documentación y tutoriales"
    ],
    learnings: [
      "Fundamentos de JavaScript",
      "Conceptos de React",
      "Versionamiento con Git",
      "Buenas prácticas de código"
    ]
  }
];

export const favorites: Favorites = {
  music: [
    {
      title: "Through the Fire and Flames",
      cover: "/images/music-dragonforce.jpg",
      meta: "DragonForce · 2006",
      genres: ["Música", "Metal", "Power Metal", "Dragones"],
      description: "Una de las canciones más épicas del power metal, conocida por su velocidad extrema y su energía sin límites.",
      link: "https://www.youtube.com/watch?v=0jgrwzn4IHw"
    }
  ],
  manhwas: [
    {
      title: "La Regresión 100 del Jugador de Nivel Máximo",
      cover: "/images/manhwa-regression.jpg",
      meta: "Toika · 2021",
      genres: ["Acción", "Fantasía", "Aventura", "Sobrenatural", "Sistema de Niveles", "Artes Marciales"],
      description: "Un jugador de nivel máximo es traicionado y asesinado, pero logra regresar 100 años al pasado para cambiar su destino.",
      link: "https://www.webtoons.com/regression",
      status: "Top absoluto"
    },
    {
      title: "Mi Esposa Es De Hace Mil Años",
      cover: "/images/manhwa-wife.jpg",
      meta: "Autor desconocido · 2020",
      genres: ["Drama", "Romance", "Comedia", "Recuentos de la vida"],
      description: "Una chica de la dinastía Tang viaja mil años al futuro y debe adaptarse a la vida moderna mientras desarrolla una relación con el protagonista.",
      link: "https://www.webtoons.com/wife-thousand-years",
      status: "En lectura"
    },
    {
      title: "Grand Blue",
      cover: "/images/manhwa-grandblue.jpg",
      meta: "Kenji Inoue · 2014",
      genres: ["Romance", "Ecchi", "Comedia", "Vida Escolar", "Deporte"],
      description: "Un estudiante universitario se une a un club de buceo y vive aventuras cómicas y románticas con sus compañeros.",
      link: "https://www.webtoons.com/grand-blue"
    },
    {
      title: "Yo Maté al Jugador de la Academia",
      cover: "/images/manhwa-killed-player.jpg",
      meta: "Autor desconocido · 2021",
      genres: ["Acción", "Aventura", "Comedia", "Fantasía"],
      description: "Un estudiante ordinario mata al jugador más fuerte de la academia y debe lidiar con las consecuencias mientras se vuelve más poderoso.",
      link: "https://www.webtoons.com/killed-player"
    },
    {
      title: "Loco Frontera (Lloyd Frontera)",
      cover: "/images/manhwa-lloyd.jpg",
      meta: "Autor desconocido · 2021",
      genres: ["Acción", "Aventura", "Comedia", "Fantasía"],
      description: "Un estudiante ordinario despierta como Lloyd Frontera, un ingeniero legendario, y usa su ingenio para cambiar su futuro.",
      link: "https://www.webtoons.com/lloyd-frontera",
      status: "Top absoluto"
    },
    {
      title: "Todos Alaben al Líder de Secta",
      cover: "/images/manhwa-cult-leader.jpg",
      meta: "Autor desconocido · 2021",
      genres: ["Drama", "Acción", "Artes Marciales", "Fantasía", "Reencarnación", "Parodia"],
      description: "Un hombre es reencarnado como el líder de una secta y debe mantener su posición mientras descubre los secretos del mundo.",
      link: "https://www.webtoons.com/cult-leader"
    },
    {
      title: "Novato Solo a Nivel Máximo",
      cover: "/images/manhwa-novice-max.jpg",
      meta: "Autor desconocido · 2021",
      genres: ["Acción", "Sobrenatural", "Fantasía", "Aventura", "Comedia", "Magia"],
      description: "Un novato descubre que tiene el nivel máximo en un juego misterioso y debe ocultar su verdadera fuerza mientras avanza.",
      link: "https://www.webtoons.com/novice-max"
    },
    {
      title: "Lector Omnisciente",
      cover: "/images/manhwa-omniscient.jpg",
      meta: "Autor desconocido · 2021",
      genres: ["Drama", "Acción", "Fantasía", "Apocalíptico", "Aventura"],
      description: "Un hombre puede leer el desarrollo futuro de una novela apocalíptica y debe usar este conocimiento para sobrevivir y cambiar el destino.",
      link: "https://www.webtoons.com/omniscient-reader",
      status: "Top absoluto"
    }
  ],
  movies: [
    {
      title: "The Matrix",
      cover: "/images/movie-matrix.jpg",
      meta: "Wachowski · 1999",
      genres: ["Sci-Fi", "Acción", "Cyberpunk"],
      description: "Un hacker descubre la verdadera naturaleza de su realidad y su papel en la guerra contra los controladores de la máquina.",
      link: "https://www.imdb.com/title/tt0133093"
    },
    {
      title: "Blade Runner 2049",
      cover: "/images/movie-br2049.jpg",
      meta: "Denis Villeneuve · 2017",
      genres: ["Sci-Fi", "Thriller", "Cyberpunk"],
      description: "Un oficial de policía descubre un secreto que podría cambiar el futuro de la humanidad en un mundo distópico.",
      link: "https://www.imdb.com/title/tt1856101"
    },
    {
      title: "Interstellar",
      cover: "/images/movie-interstellar.jpg",
      meta: "Christopher Nolan · 2014",
      genres: ["Sci-Fi", "Aventura", "Drama"],
      description: "Un grupo de astronautas viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad.",
      link: "https://www.imdb.com/title/tt0816692"
    }
  ]
};
