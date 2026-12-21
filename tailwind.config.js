/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/app/**/*.{ts,js,tsx,jsx,pcss,mdx}',
    './src/pages/**/*.{ts,js,tsx,jsx,pcss,mdx}',
    './src/components/**/*.{ts,js,tsx,jsx,pcss,mdx}',
    './src/**/*.{ts,js,tsx,jsx,pcss,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#131313',
        secondary: '#1E1E1E',
        tertiary: '#1A1A1A',
        activeprimary: '#00579F',
        activesecondary: '#06AEF7',
        text: '#ECEEEF',
        toast: '#333333',
        danger: '#EF4444',
        warning: '#F59E0B',
        quote: '#323232',
        scrollbar: '#38BDF8',
        heading: 'hsl(196, 100%, 56%)',
        discord: '#5865F2',
        gridfade: 'rgba(255, 255, 255, 0.03)',
      },
      fontFamily: {
        sans: ['var(--font-space-grotesk)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        article: ['"Source Serif Pro"', 'Georgia', 'Cambria', '"Times New Roman"', 'Times', 'serif'],
      },
      fontSize: {
        article: '1.25rem',
      },
    },
  },
  plugins: [require('tailwind-scrollbar')],
};
