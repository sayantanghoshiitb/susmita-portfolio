/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", /* light-gray-300 */
        input: "var(--color-input)", /* white */
        ring: "var(--color-ring)", /* deep-spiritual-purple */
        background: "var(--color-background)", /* sacred-cream */
        foreground: "var(--color-foreground)", /* grounded-charcoal */
        primary: {
          DEFAULT: "var(--color-primary)", /* deep-spiritual-purple */
          foreground: "var(--color-primary-foreground)", /* white */
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", /* grounding-forest-green */
          foreground: "var(--color-secondary-foreground)", /* white */
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", /* root-chakra-earth */
          foreground: "var(--color-destructive-foreground)", /* white */
        },
        muted: {
          DEFAULT: "var(--color-muted)", /* subtle-warmth */
          foreground: "var(--color-muted-foreground)", /* clear-hierarchy */
        },
        accent: {
          DEFAULT: "var(--color-accent)", /* warm-gold */
          foreground: "var(--color-accent-foreground)", /* grounded-charcoal */
        },
        popover: {
          DEFAULT: "var(--color-popover)", /* white */
          foreground: "var(--color-popover-foreground)", /* grounded-charcoal */
        },
        card: {
          DEFAULT: "var(--color-card)", /* subtle-warmth */
          foreground: "var(--color-card-foreground)", /* grounded-charcoal */
        },
        success: {
          DEFAULT: "var(--color-success)", /* heart-chakra-green */
          foreground: "var(--color-success-foreground)", /* white */
        },
        warning: {
          DEFAULT: "var(--color-warning)", /* solar-plexus-gold */
          foreground: "var(--color-warning-foreground)", /* white */
        },
        error: {
          DEFAULT: "var(--color-error)", /* root-chakra-earth */
          foreground: "var(--color-error-foreground)", /* white */
        },
        /* Chakra Color System */
        'root-chakra': {
          DEFAULT: "var(--color-root-chakra)", /* crimson */
          foreground: "var(--color-root-chakra-foreground)", /* white */
        },
        'sacral-chakra': {
          DEFAULT: "var(--color-sacral-chakra)", /* dark-orange */
          foreground: "var(--color-sacral-chakra-foreground)", /* white */
        },
        'solar-chakra': {
          DEFAULT: "var(--color-solar-chakra)", /* gold */
          foreground: "var(--color-solar-chakra-foreground)", /* grounded-charcoal */
        },
        'heart-chakra': {
          DEFAULT: "var(--color-heart-chakra)", /* lime-green */
          foreground: "var(--color-heart-chakra-foreground)", /* white */
        },
        'throat-chakra': {
          DEFAULT: "var(--color-throat-chakra)", /* royal-blue */
          foreground: "var(--color-throat-chakra-foreground)", /* white */
        },
        'third-eye-chakra': {
          DEFAULT: "var(--color-third-eye-chakra)", /* indigo */
          foreground: "var(--color-third-eye-chakra-foreground)", /* white */
        },
        'crown-chakra': {
          DEFAULT: "var(--color-crown-chakra)", /* violet */
          foreground: "var(--color-crown-chakra-foreground)", /* white */
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'inter': ['Inter', 'sans-serif'],
        'dancing': ['Dancing Script', 'cursive'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      spacing: {
        '13': '3.25rem',
        '21': '5.25rem',
        '34': '8.5rem',
        '55': '13.75rem',
      },
      animation: {
        'chakra-wheel': 'chakra-wheel-rotate 2s linear infinite',
        'breathing': 'breathing-pulse 4s ease-in-out infinite',
        'golden-glow': 'golden-glow 3s ease-in-out infinite',
      },
      keyframes: {
        'chakra-wheel-rotate': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'breathing-pulse': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
        },
        'golden-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 215, 0, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(255, 215, 0, 0.5)' },
        },
      },
      boxShadow: {
        'sacred': '0 4px 20px rgba(139, 75, 156, 0.1)',
        'warm': '0 4px 20px rgba(255, 215, 0, 0.15)',
        'chakra': '0 0 20px rgba(255, 215, 0, 0.3)',
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionDuration: {
        '600': '600ms',
        '800': '800ms',
      },
      transitionTimingFunction: {
        'spiritual': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
}