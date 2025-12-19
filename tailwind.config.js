/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark theme base colors
        dark: {
          bg: '#0A0E27',
          surface: '#0F1629',
          card: '#161D3A',
          border: '#1E2A4A',
          hover: '#1A2340',
        },
        // Accent color - Electric blue/cyan
        accent: {
          50: '#E0F7FF',
          100: '#B8EEFF',
          200: '#7DE1FF',
          300: '#42D4FF',
          400: '#14C9FF',
          500: '#00B8FF', // Main accent
          600: '#0099E6',
          700: '#007ACC',
          800: '#005C99',
          900: '#003D66',
        },
        // Success/Danger for trading
        success: {
          500: '#00C896',
          600: '#00B387',
          700: '#009E78',
        },
        danger: {
          500: '#FF4976',
          600: '#E63F68',
          700: '#CC355A',
        },
        // Neutral grays
        neutral: {
          50: '#F8F9FB',
          100: '#F1F3F7',
          200: '#E4E8EF',
          300: '#CBD2E0',
          400: '#9BA6BE',
          500: '#6B7894',
          600: '#4B5668',
          700: '#364152',
          800: '#252D3D',
          900: '#1A2130',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'Monaco', 'monospace'],
      },
      fontSize: {
        '2xs': '0.625rem',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(0, 184, 255, 0.5)' },
          '50%': { boxShadow: '0 0 20px rgba(0, 184, 255, 0.8)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}