import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'on-surface': '#302e2b',
        'secondary-container': '#bceaf6',
        'background': '#fbf5f0',
        'primary': '#805100',
        'primary-container': '#feb246',
        'surface-container-low': '#f6f0ea',
        'surface-container': '#ede7e2',
        'surface-container-high': '#e7e1dc',
        'surface-container-highest': '#e2dcd6',
        'surface-container-lowest': '#ffffff',
        'tertiary-container': '#ccfacc',
        'on-tertiary-container': '#39613f',
        'tertiary': '#3d6441',
        'secondary': '#35626c',
        'on-secondary-container': '#2a5862',
        'on-surface-variant': '#5e5b57',
        'outline-variant': '#b1aca8',
        'on-primary': '#fff0e3',
        'on-primary-container': '#563500',
        'tertiary-fixed-dim': '#beebbf',
        'secondary-fixed-dim': '#aedce7',
        'error': '#b02500',
        'error-container': '#f95630',
        'on-error': '#ffefec',
      },
      borderRadius: {
        DEFAULT: '1rem',
        lg: '2rem',
        xl: '3rem',
        full: '9999px',
      },
      fontFamily: {
        headline: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Be Vietnam Pro"', 'sans-serif'],
        label: ['"Be Vietnam Pro"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
