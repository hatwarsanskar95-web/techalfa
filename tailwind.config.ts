import type { Config } from 'tailwindcss';

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        darkBg: '#040610',
        darkCard: '#0A0E1C',
        darkBorder: '#1A233A',
        accent1: '#3D8BFF',
        accent2: '#A855F7',
        accent3: '#10B981',
      },
    },
  },
  plugins: [],
} satisfies Config;
