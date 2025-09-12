import type { Config } from "tailwindcss";
import { designTokens } from "./src/styles/design-tokens";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Medical design system colors
        primary: designTokens.colors.primary,
        secondary: designTokens.colors.secondary,
        tertiary: designTokens.colors.tertiary,
        neutral: designTokens.colors.neutral,
        medical: designTokens.colors.medical,
        success: designTokens.colors.success,
        warning: designTokens.colors.warning,
        error: designTokens.colors.error,
        info: designTokens.colors.info,

        // Background colors
        background: designTokens.colors.background,

        // Text colors
        text: designTokens.colors.text,

        // Border colors
        border: designTokens.colors.border,

        // Legacy colors for backward compatibility
        accent: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308', // Turmeric
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
        },
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: designTokens.typography.fontFamily.primary,
        display: designTokens.typography.fontFamily.secondary,
        mono: designTokens.typography.fontFamily.mono,
        serif: ['Playfair Display', 'serif'], // Keep for legacy
      },

      fontSize: designTokens.typography.fontSize,
      fontWeight: designTokens.typography.fontWeight,
      lineHeight: designTokens.typography.lineHeight,

      spacing: {
        ...designTokens.spacing,
        '18': '4.5rem', // Keep legacy
        '88': '22rem',  // Keep legacy
      },

      borderRadius: {
        ...designTokens.borderRadius,
      },

      boxShadow: {
        ...designTokens.boxShadow,
        'ayurveda': '0 4px 20px -2px rgba(249, 115, 22, 0.1)', // Keep legacy
      },

      zIndex: designTokens.zIndex,

      transitionDuration: {
        fast: '150ms',
        normal: '250ms',
        slow: '350ms',
      },

      backgroundImage: {
        'ayurveda-gradient': 'linear-gradient(135deg, #fafaf9 0%, #f5f5f4 100%)',
        'dashboard-gradient': 'linear-gradient(135deg, #fafafa 0%, #f0fdf4 100%)',
        'medical-gradient': 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
        'healing-gradient': 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
      },

      maxWidth: {
        'container': designTokens.layout.container.maxWidth,
      },

      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'slide-left': 'slideLeft 0.5s ease-out',
        'slide-right': 'slideRight 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'bounce-gentle': 'bounceGentle 0.6s ease-out',
        'pulse-gentle': 'pulseGentle 2s ease-in-out infinite',
        'shake': 'shake 0.5s ease-in-out',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
        'ripple': 'ripple 0.6s linear',
        'shimmer': 'shimmer 2s linear infinite',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        bounceGentle: {
          '0%, 20%, 53%, 80%, 100%': { transform: 'translate3d(0,0,0)' },
          '40%, 43%': { transform: 'translate3d(0, -8px, 0)' },
          '70%': { transform: 'translate3d(0, -4px, 0)' },
          '90%': { transform: 'translate3d(0, -2px, 0)' },
        },
        pulseGentle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-2px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(2px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(59, 130, 246, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(59, 130, 246, 0.8)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
