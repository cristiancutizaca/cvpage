export interface Profile {
  name: string;
  role: string;
  location: string;
  summary: string;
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
  repo?: string;
  demo?: string;
  image?: string;
}

export interface Favorite {
  title: string;
  cover: string;
  meta?: string;
  link?: string;
}

export interface Favorites {
  music: Favorite[];
  manhwas: Favorite[];
  animes: Favorite[];
  movies: Favorite[];
}

export const profile: Profile = {
  name: "Cutizaca Developer",
  role: "Full-Stack Developer | React · Node.js · TypeScript",
  location: "Remote",
  summary: "Desarrollador apasionado por crear experiencias web excepcionales. Especializado en arquitecturas modernas, diseño de interfaces intuitivas y soluciones escalables. Con experiencia en proyectos desde startups hasta empresas consolidadas.",
  links: {
    github: "https://github.com/cristiancutizaca",
    linkedin: "",
    email: "cutizacamachacacristian@gmail.com"
  }
};

export const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    desc: "Plataforma de comercio electrónico completa con sistema de pagos, gestión de inventario y panel administrativo.",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
    repo: "https://github.com/cristiancutizaca",
    demo: "https://",
    image: "/images/project-ecommerce.jpg"
  },
  {
    title: "Task Management App",
    desc: "Aplicación de gestión de tareas con colaboración en tiempo real, notificaciones y análisis de productividad.",
    tags: ["Next.js", "TypeScript", "Prisma", "WebSockets"],
    repo: "https://github.com/cristiancutizaca",
    demo: "",
    image: "/images/project-tasks.jpg"
  },
  {
    title: "Analytics Dashboard",
    desc: "Dashboard interactivo para visualización de datos con gráficos personalizables y exportación de reportes.",
    tags: ["React", "D3.js", "Express", "MongoDB"],
    repo: "https://github.com/",
    image: "/images/project-analytics.jpg"
  },
  {
    title: "Social Media API",
    desc: "API RESTful escalable para aplicación social con autenticación, posts, comentarios y sistema de likes.",
    tags: ["Node.js", "Express", "Redis", "JWT"],
    repo: "https://github.com/alexdev/social-api",
    image: "/images/project-api.jpg"
  }
];

export const favorites: Favorites = {
  music: [
    {
      title: "Interstellar OST",
      cover: "/images/music-interstellar.jpg",
      meta: "Hans Zimmer · 2014",
      link: "https://open.spotify.com/album/interstellar"
    },
    {
      title: "Blade Runner 2049 OST",
      cover: "/images/music-bladerunner.jpg",
      meta: "Hans Zimmer & Benjamin Wallfisch · 2017",
      link: "https://open.spotify.com/album/bladerunner"
    },
    {
      title: "Daft Punk - Random Access Memories",
      cover: "/images/music-daftpunk.jpg",
      meta: "Daft Punk · 2013",
      link: "https://open.spotify.com/album/ram"
    }
  ],
  manhwas: [
    {
      title: "Solo Leveling",
      cover: "/images/manhwa-solo.jpg",
      meta: "Chugong · 2018",
      link: "https://www.webtoons.com/solo-leveling"
    },
    {
      title: "Tower of God",
      cover: "/images/manhwa-tog.jpg",
      meta: "SIU · 2010",
      link: "https://www.webtoons.com/tower-of-god"
    },
    {
      title: "The Beginning After The End",
      cover: "/images/manhwa-tbate.jpg",
      meta: "TurtleMe · 2018",
      link: "https://tapas.io/tbate"
    }
  ],
  animes: [
    {
      title: "Steins;Gate",
      cover: "/images/anime-steinsgate.jpg",
      meta: "White Fox · 2011",
      link: "https://myanimelist.net/anime/9253"
    },
    {
      title: "Attack on Titan",
      cover: "/images/anime-aot.jpg",
      meta: "Wit Studio · 2013",
      link: "https://myanimelist.net/anime/16498"
    },
    {
      title: "Cowboy Bebop",
      cover: "/images/anime-bebop.jpg",
      meta: "Sunrise · 1998",
      link: "https://myanimelist.net/anime/1"
    }
  ],
  movies: [
    {
      title: "Blade Runner 2049",
      cover: "/images/movie-br2049.jpg",
      meta: "Denis Villeneuve · 2017",
      link: "https://www.imdb.com/title/tt1856101"
    },
    {
      title: "Interstellar",
      cover: "/images/movie-interstellar.jpg",
      meta: "Christopher Nolan · 2014",
      link: "https://www.imdb.com/title/tt0816692"
    },
    {
      title: "The Matrix",
      cover: "/images/movie-matrix.jpg",
      meta: "Wachowski · 1999",
      link: "https://www.imdb.com/title/tt0133093"
    }
  ]
};

