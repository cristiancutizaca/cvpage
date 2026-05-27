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
        // ── Paleta nebulosa espacial ─────────────────────────────────────
        'space-bg':           '#030010',  // Negro espacial profundo
        'space-deep-purple':  '#0d0428',  // Morado muy oscuro (profundidad)
        'space-panel':        '#1a0845',  // Panel morado oscuro
        'space-detail':       '#3d1a7a',  // Bordes / detalles morado medio
        'space-accent':       '#7b35c8',  // Acento morado brillante
        'space-glow':         '#c070f0',  // Lila glow — tono nebulosa principal
        // Azules de nebulosa (segundo tono dominante de la imagen)
        'space-blue':         '#3050b8',
        'space-blue-glow':    '#7090e8',
        // Texto
        'space-foreground':   '#F0EEFF',
        'space-muted':        '#9585b8',
        // Alias Tailwind
        background:  "var(--background)",
        foreground:  "var(--foreground)",
      },
      fontFamily: {
        'display': ['Space Grotesk', 'system-ui', 'sans-serif'],
        'body':    ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'glow-pulse':  'glow-pulse 2s cubic-bezier(0.4,0,0.6,1) infinite',
        'float':       'float 6s ease-in-out infinite',
        'float-slow':  'float 10s ease-in-out infinite',
        'shimmer':     'shimmer 2s linear infinite',
        'pulse-glow':  'pulse-glow 2s ease-in-out infinite',
        'fade-up':     'fadeUp 0.6s ease-out',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 10px 0px rgba(192,112,240,0.5)' },
          '50%':       { boxShadow: '0 0 24px 6px rgba(192,112,240,0.85)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':       { transform: 'translateY(-20px)' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6', boxShadow: '0 0 6px rgba(192,112,240,0.5)' },
          '50%':       { opacity: '1',   boxShadow: '0 0 18px rgba(192,112,240,0.9)' },
        },
        'fadeUp': {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to':   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
