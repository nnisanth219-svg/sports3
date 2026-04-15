/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'aura-teal': '#0D9488',
        'aura-emerald': '#10B981',
        'aura-coral': '#F97316',
        'aura-amber': '#FBBF24',
        'aura-slate': '#0F172A',
        'aura-graphite': '#1E293B',
        'aura-stone': '#334155',
        'aura-mist': '#94A3B8',
        'aura-cream': '#FAFAF9',
        'aura-soft': '#F1F5F9',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'widest-xl': '0.15em',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'soft-glow': 'linear-gradient(135deg, #0D9488 0%, #10B981 50%, #0D9488 100%)',
      },
      borderRadius: {
        'xl': '16px',
        '2xl': '20px',
      },
    },
  },
  plugins: [],
};