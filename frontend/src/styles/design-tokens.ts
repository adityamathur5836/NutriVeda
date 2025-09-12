// Professional Medical Design Tokens for NutriVeda Doctor Dashboard
// Calming, clinical, and trustworthy color palette for healthcare professionals

export const designTokens = {
  // Medical Color Palette - Calming blues, healing greens, clinical whites
  colors: {
    // Primary Colors - Calming Medical Blue
    primary: {
      50: '#f0f9ff',   // Very light blue
      100: '#e0f2fe',  // Light blue
      200: '#bae6fd',  // Soft blue
      300: '#7dd3fc',  // Medium blue
      400: '#38bdf8',  // Blue accent
      500: '#0ea5e9',  // Primary medical blue
      600: '#0284c7',  // Dark blue
      700: '#0369a1',  // Darker blue
      800: '#075985',  // Very dark blue
      900: '#0c4a6e',  // Deepest blue
    },

    // Secondary Colors - Healing Green
    secondary: {
      50: '#f0fdf4',   // Very light green
      100: '#dcfce7',  // Light green
      200: '#bbf7d0',  // Soft green
      300: '#86efac',  // Medium green
      400: '#4ade80',  // Green accent
      500: '#22c55e',  // Primary healing green
      600: '#16a34a',  // Dark green
      700: '#15803d',  // Darker green
      800: '#166534',  // Very dark green
      900: '#14532d',  // Deepest green
    },

    // Tertiary Colors - Warm Accent
    tertiary: {
      50: '#fefce8',   // Very light yellow
      100: '#fef3c7',  // Light yellow
      200: '#fde68a',  // Soft yellow
      300: '#fcd34d',  // Medium yellow
      400: '#fbbf24',  // Yellow accent
      500: '#f59e0b',  // Primary warm accent
      600: '#d97706',  // Dark yellow
      700: '#b45309',  // Darker yellow
      800: '#92400e',  // Very dark yellow
      900: '#78350f',  // Deepest yellow
    },
    
    // Neutral Colors - Clinical grays and whites
    neutral: {
      50: '#fefefe',   // Pure white
      100: '#f8fafc',  // Clinical white
      200: '#f1f5f9',  // Very light gray
      300: '#e2e8f0',  // Light gray
      400: '#cbd5e1',  // Medium light gray
      500: '#94a3b8',  // Medium gray
      600: '#64748b',  // Dark gray
      700: '#475569',  // Darker gray
      800: '#334155',  // Very dark gray
      900: '#1e293b',  // Almost black
    },

    // Medical Status Colors
    medical: {
      critical: '#dc2626',    // Critical red
      warning: '#ea580c',     // Warning orange
      stable: '#22c55e',      // Stable green
      improving: '#0ea5e9',   // Improving blue
      monitoring: '#8b5cf6',  // Monitoring purple
    },

    // Semantic Colors
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#0ea5e9',
    
    // Background Colors - Clinical and calming
    background: {
      primary: '#ffffff',      // Pure white
      secondary: '#f8fafc',    // Clinical white
      tertiary: '#f1f5f9',     // Very light gray
      accent: '#f0f9ff',       // Light blue accent
      card: '#ffffff',         // Card background
      hover: '#f8fafc',        // Hover state
      selected: '#e0f2fe',     // Selected state
    },

    // Text Colors - Professional hierarchy
    text: {
      primary: '#1e293b',      // Dark slate
      secondary: '#475569',    // Medium slate
      tertiary: '#64748b',     // Light slate
      inverse: '#ffffff',      // White text
      accent: '#0ea5e9',       // Blue accent
      success: '#22c55e',      // Success green
      warning: '#f59e0b',      // Warning amber
      error: '#ef4444',        // Error red
    },

    // Border Colors - Subtle and clean
    border: {
      light: '#f1f5f9',        // Very light
      medium: '#e2e8f0',       // Light
      dark: '#cbd5e1',         // Medium
      accent: '#bae6fd',       // Blue accent
      focus: '#0ea5e9',        // Focus blue
    }
  },
  
  // Typography - Professional medical fonts
  typography: {
    fontFamily: {
      primary: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
      secondary: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      display: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['JetBrains Mono', 'Consolas', 'monospace'],
    },
    
    fontSize: {
      xs: '0.75rem',    // 12px
      sm: '0.875rem',   // 14px
      base: '1rem',     // 16px
      lg: '1.125rem',   // 18px
      xl: '1.25rem',    // 20px
      '2xl': '1.5rem',  // 24px
      '3xl': '1.875rem', // 30px
      '4xl': '2.25rem', // 36px
      '5xl': '3rem',    // 48px
    },
    
    fontWeight: {
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
    },
    
    lineHeight: {
      tight: '1.25',
      normal: '1.5',
      relaxed: '1.75',
    },
  },
  
  // Spacing - Generous whitespace
  spacing: {
    0: '0',
    1: '0.25rem',   // 4px
    2: '0.5rem',    // 8px
    3: '0.75rem',   // 12px
    4: '1rem',      // 16px
    5: '1.25rem',   // 20px
    6: '1.5rem',    // 24px
    8: '2rem',      // 32px
    10: '2.5rem',   // 40px
    12: '3rem',     // 48px
    16: '4rem',     // 64px
    20: '5rem',     // 80px
    24: '6rem',     // 96px
    32: '8rem',     // 128px
  },
  
  // Border Radius - 2xl rounded corners
  borderRadius: {
    none: '0',
    sm: '0.125rem',   // 2px
    base: '0.25rem',  // 4px
    md: '0.375rem',   // 6px
    lg: '0.5rem',     // 8px
    xl: '0.75rem',    // 12px
    '2xl': '1rem',    // 16px - Primary radius
    '3xl': '1.5rem',  // 24px
    full: '9999px',
  },
  
  // Shadows - Soft shadows
  boxShadow: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    base: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    soft: '0 4px 20px 0 rgb(0 0 0 / 0.05)', // Custom soft shadow
  },
  
  // Layout
  layout: {
    sidebar: {
      width: '16rem', // 256px
      collapsedWidth: '4rem', // 64px
    },
    header: {
      height: '4rem', // 64px
    },
    container: {
      maxWidth: '1440px',
    },
  },
  
  // Z-Index
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modal: 1040,
    popover: 1050,
    tooltip: 1060,
  },
  
  // Transitions and Animations
  transition: {
    fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    normal: '250ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '350ms cubic-bezier(0.4, 0, 0.2, 1)',
    bounce: '300ms cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },

  // Animation Durations
  animation: {
    duration: {
      fast: '150ms',
      normal: '250ms',
      slow: '350ms',
      slower: '500ms',
    },
    easing: {
      ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    },
  },
} as const;

// Export individual token categories for easier imports
export const colors = designTokens.colors;
export const typography = designTokens.typography;
export const spacing = designTokens.spacing;
export const borderRadius = designTokens.borderRadius;
export const boxShadow = designTokens.boxShadow;
export const layout = designTokens.layout;
export const zIndex = designTokens.zIndex;
export const transition = designTokens.transition;

// Type definitions for TypeScript
export type ColorToken = keyof typeof colors;
export type SpacingToken = keyof typeof spacing;
export type BorderRadiusToken = keyof typeof borderRadius;
export type BoxShadowToken = keyof typeof boxShadow;
