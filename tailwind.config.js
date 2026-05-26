/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './index.html'],
  darkMode: 'class',
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      black: '#000000',
      white: '#ffffff',
      slate: {
        50: '#f8fafc',
        100: '#f1f5f9',
        200: '#e2e8f0',
        300: '#cbd5e1',
        400: '#94a3b8',
        500: '#64748b',
        600: '#475569',
        700: '#334155',
        800: '#1e293b',
        900: '#0f172a',
        950: '#020617',
      },
      amber: {
        100: '#fef3c7',
        400: '#fbbf24',
        600: '#f59e0b',
      },
      orange: {
        300: '#fb923c',
        500: '#f97316',
        600: '#ea580c',
      },
      red: {
        50: '#fef2f2',
        100: '#fee2e2',
        300: '#fca5a5',
        500: '#ef4444',
        600: '#dc2626',
      },
      rose: {
        400: '#fb7185',
        500: '#f43f5e',
      },
      emerald: {
        400: '#34d399',
        500: '#10b981',
      },
      green: {
        100: '#dcfce7',
      },
      sky: {
        500: '#0ea5e9',
        600: '#0284c7',
      },
      blue: {
        500: '#3b82f6',
        600: '#2563eb',
      },
      indigo: {
        600: '#2563eb',
      },
      violet: {
        600: '#7c3aed',
      },
      pink: {
        500: '#ec4899',
      },
    },
  },
  plugins: [],
}

