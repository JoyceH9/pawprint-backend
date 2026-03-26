/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#fbf5f0',
        primary: '#805100',
        primaryContainer: '#feb246',
        onPrimary: '#fff0e3',
        secondary: '#35626c',
        secondaryContainer: '#bceaf6',
        onSecondaryContainer: '#2a5862',
        tertiary: '#3d6441',
        tertiaryContainer: '#ccfacc',
        onTertiaryContainer: '#39613f',
        tertiaryFixedDim: '#beebbf',
        secondaryFixedDim: '#aedce7',
        surface: '#fbf5f0',
        surfaceContainerLowest: '#ffffff',
        surfaceContainerLow: '#f6f0ea',
        surfaceContainer: '#ede7e2',
        surfaceContainerHigh: '#e7e1dc',
        surfaceContainerHighest: '#e2dcd6',
        onSurface: '#302e2b',
        onSurfaceVariant: '#5e5b57',
        outlineVariant: '#b1aca8',
        error: '#b02500',
        errorContainer: '#f95630',
      },
      fontFamily: {
        headline: ['PlusJakartaSans_700Bold'],
        headlineMedium: ['PlusJakartaSans_600SemiBold'],
        body: ['BeVietnamPro_400Regular'],
        bodyMedium: ['BeVietnamPro_500Medium'],
        bodySemiBold: ['BeVietnamPro_600SemiBold'],
      },
      borderRadius: {
        card: '16px',
      },
    },
  },
  plugins: [],
};
