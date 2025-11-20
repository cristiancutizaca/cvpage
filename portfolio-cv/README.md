# Portfolio CV - Next.js 14

Portafolio-CV extendido con **Next.js 14 (App Router)**, **TypeScript** y **TailwindCSS**, con estética espacial púrpura oscura, fondo animado de planetas (40% Saturno con anillos) y secciones completas.

## 🚀 Tecnologías

- **Next.js 14** - App Router (sin carpeta src/)
- **React 19** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **TailwindCSS** - Framework de estilos
- **Framer Motion** - Animaciones fluidas
- **Lucide React** - Iconos modernos
- **React Wrap Balancer** - Tipografía balanceada

## 🎨 Características

### Diseño Visual
- **Paleta púrpura oscura** con variables CSS personalizadas
- **Fondo animado** con 12 planetas orbitando (40% tipo Saturno con anillos)
- **Animaciones suaves** con parallax en scroll
- **Efectos de brillo** (glow) en elementos interactivos
- **Diseño responsivo** mobile-first

### Secciones
- **Home** (`/`): Hero con presentación y CTAs, Stack tecnológico
- **About** (`/about`): Bio, experiencia laboral y skills ampliadas
- **Projects** (`/projects`): Galería de proyectos con filtros por tags
- **Favorites** (`/favorites`): Tabs con Música, Manhwas, Animes y Películas
- **Contact** (`/contact`): Información de contacto y enlaces sociales

## 📁 Estructura del Proyecto

```
portfolio-cv/
├── app/
│   ├── layout.tsx          # Layout global con PlanetField, Navbar, Footer
│   ├── page.tsx            # Página Home
│   ├── about/
│   │   └── page.tsx        # Página About
│   ├── projects/
│   │   └── page.tsx        # Página Projects
│   ├── favorites/
│   │   └── page.tsx        # Página Favorites
│   └── contact/
│       └── page.tsx        # Página Contact
├── components/
│   ├── ui/
│   │   ├── Button.tsx      # Componente Button
│   │   ├── Card.tsx        # Componente Card
│   │   ├── Badge.tsx       # Componente Badge
│   │   ├── Section.tsx     # Componente Section
│   │   └── Tabs.tsx        # Componente Tabs con animaciones
│   ├── PlanetField.tsx     # Fondo animado de planetas
│   ├── Navbar.tsx          # Navegación sticky
│   ├── Footer.tsx          # Footer minimal
│   ├── Hero.tsx            # Hero section
│   ├── TechStack.tsx       # Stack tecnológico
│   ├── ProjectCard.tsx     # Tarjeta de proyecto
│   └── FavoritesGrid.tsx   # Grid de favoritos
├── lib/
│   ├── data.ts             # Datos mock del portafolio
│   └── utils.ts            # Utilidades y variants de animación
├── styles/
│   └── globals.css         # Estilos globales y keyframes
├── public/
│   └── images/             # Imágenes de proyectos y favoritos
├── tailwind.config.ts      # Configuración de Tailwind
├── next.config.mjs         # Configuración de Next.js
└── package.json
```

## 🚀 Desarrollo

\`\`\`bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
\`\`\`

El sitio estará disponible en [http://localhost:3000](http://localhost:3000)

## 🎨 Personalización

### Cambiar Paleta de Colores

Edita las variables CSS en `styles/globals.css`:

\`\`\`css
:root {
  --bg: #0b050d;           /* Fondo principal */
  --surface: #230d29;       /* Superficies (cards) */
  --surface-2: #38133f;     /* Superficies secundarias */
  --primary: #673b7a;       /* Color primario */
  --secondary: #492754;     /* Color secundario */
  --accent: #805096;        /* Color de acento */
  --glow: #caa7ff;         /* Brillo (rim light) */
}
\`\`\`

### Añadir Proyectos

Edita `lib/data.ts` en el array `projects`:

\`\`\`typescript
export const projects: Project[] = [
  {
    title: "Nombre del Proyecto",
    desc: "Descripción breve del proyecto",
    tags: ["React", "Node.js", "PostgreSQL"],
    repo: "https://github.com/usuario/proyecto",
    demo: "https://demo.com",
    image: "/images/proyecto.jpg"
  },
  // ... más proyectos
];
\`\`\`

### Añadir Favoritos

Edita `lib/data.ts` en el objeto `favorites`:

\`\`\`typescript
export const favorites: Favorites = {
  music: [
    {
      title: "Nombre del Álbum",
      cover: "/images/album.jpg",
      meta: "Artista · Año",
      link: "https://spotify.com/..."
    }
  ],
  // ... otras categorías (manhwas, animes, movies)
};
\`\`\`

### Modificar Perfil

Edita `lib/data.ts` en el objeto `profile`:

\`\`\`typescript
export const profile: Profile = {
  name: "Tu Nombre",
  role: "Tu Rol | Stack Principal",
  location: "Tu Ubicación",
  summary: "Tu descripción breve",
  links: {
    github: "https://github.com/tu-usuario",
    linkedin: "https://linkedin.com/in/tu-usuario",
    email: "tu@email.com"
  }
};
\`\`\`

### Añadir Imágenes

1. Coloca tus imágenes en `public/images/`
2. Referencia con rutas absolutas: `/images/mi-imagen.jpg`
3. Para imágenes externas, configura `next.config.mjs`:

\`\`\`javascript
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'tu-dominio.com',
      },
    ],
  },
};
\`\`\`

## 🎯 Características de Accesibilidad

- Navegación semántica con landmarks
- Roles ARIA en tabs y filtros
- Textos alternativos en imágenes
- Focus visible en elementos interactivos
- Contraste de color AA/AAA
- Soporte completo de teclado

## 📊 Performance

- App Router de Next.js 14 con Server Components
- Lazy loading de imágenes con next/image
- Animaciones eficientes con Framer Motion
- CSS optimizado con TailwindCSS
- Build optimizado con Turbopack (opcional)

## 📝 Notas Técnicas

- **Sin carpeta src/**: Estructura en raíz según especificaciones
- **Sin Vite**: Usa el bundler nativo de Next.js
- **Sin wouter**: Usa next/link y next/navigation
- **App Router**: Rutas basadas en sistema de archivos
- **PlanetField global**: Montado desde `app/layout.tsx`

## 📝 Licencia

MIT - Siéntete libre de usar este template para tu propio portafolio.

