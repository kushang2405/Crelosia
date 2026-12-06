/**
 * Crelosia — Tailwind CSS Runtime Configuration
 * All colors resolve dynamically via :root CSS custom properties.
 */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        plum: 'rgb(var(--c-plum) / <alpha-value>)',
        grape: 'rgb(var(--c-grape) / <alpha-value>)',
        iris: 'rgb(var(--c-iris) / <alpha-value>)',
        lilac: 'rgb(var(--c-lilac) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        canvas: 'rgb(var(--c-canvas) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        coral: 'rgb(var(--c-coral) / <alpha-value>)',
        teal: 'rgb(var(--c-teal) / <alpha-value>)',
        amber: 'rgb(var(--c-amber) / <alpha-value>)',
        emerald: 'rgb(var(--c-emerald) / <alpha-value>)',
        white: 'rgb(var(--c-white) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        lift: 'var(--shadow-lift)',
        'lift-sm': 'var(--shadow-lift-sm)',
        card: 'var(--shadow-card)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
};
