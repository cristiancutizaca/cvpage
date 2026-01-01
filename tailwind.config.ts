import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta Espacial / Sailor Saturn
        'space-bg': '#080209', // Fondo casi negro
        'space-deep-purple': '#290C30', // Morado muy oscuro / profundo
        'space-panel': '#461E4F', // Morado medio para paneles / tarjetas
        'space-detail': '#5E3669', // Morado suave para detalles/bordes
        'space-accent': '#9853BE', // Morado brillante para acentos y botones
        'space-glow': '#D27BFF', // Glow lila para halos y resplandores
        // Colores de texto mejorados
        'space-foreground': '#F5F5F7', // Texto base casi blanco
        'space-muted': '#9CA3AF', // Texto secundario / descripciones
        // Colores base para mantener la estructura
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        // Fuentes personalizadas
        'display': ['Space Grotesk', 'system-ui', 'sans-serif'], // Títulos
        'body': ['Inter', 'system-ui', 'sans-serif'], // Párrafos
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s ease-out',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 10px 0px rgba(210, 123, 255, 0.5)' },
          '50%': { boxShadow: '0 0 20px 5px rgba(210, 123, 255, 0.8)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6', boxShadow: '0 0 5px rgba(210, 123, 255, 0.5)' },
          '50%': { opacity: '1', boxShadow: '0 0 15px rgba(210, 123, 255, 0.8)' },
        },
        'fadeUp': {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
