import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
        background: 'rgb(var(--color-background) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        text: 'rgb(var(--color-text) / <alpha-value>)',
        backgroundWarm: 'rgb(var(--color-background-warm) / <alpha-value>)',
        surfaceSubtle: 'rgb(var(--color-surface-subtle) / <alpha-value>)',
        surfaceEmphasis: 'rgb(var(--color-surface-emphasis) / <alpha-value>)',
        textSecondary: 'rgb(var(--color-text-secondary) / <alpha-value>)',
        textInverse: 'rgb(var(--color-text-inverse) / <alpha-value>)',
        textBrand: 'rgb(var(--color-text-brand) / <alpha-value>)',
        action: 'rgb(var(--color-action) / <alpha-value>)',
        actionHover: 'rgb(var(--color-action-hover) / <alpha-value>)',
        actionPressed: 'rgb(var(--color-action-pressed) / <alpha-value>)',
        actionContent: 'rgb(var(--color-action-content) / <alpha-value>)',
        focus: 'rgb(var(--color-focus) / <alpha-value>)',
        borderStrong: 'rgb(var(--color-border-strong) / <alpha-value>)',
        accentSand: 'rgb(var(--color-accent-sand) / <alpha-value>)',
        accentClay: 'rgb(var(--color-accent-clay) / <alpha-value>)',
        pagination: 'rgb(var(--color-pagination) / <alpha-value>)',
        footer: 'rgb(var(--color-footer) / <alpha-value>)',
        collections: 'rgb(var(--color-collections) / <alpha-value>)',
      },
      borderRadius: {
        control: 'var(--radius-control)',
        pill: 'var(--radius-pill)',
      },
    },
  },
  plugins: [],
} satisfies Config

