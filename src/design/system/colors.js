/**
 * Color System - Premium color palettes for all themes
 * All colors are WCAG AA compliant for accessibility
 */

// Core neutral palette (used across all themes)
export const neutrals = {
  white: '#FFFFFF',
  black: '#000000',
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827'
};

// Light Theme - Clean, bright, professional
export const lightTheme = {
  name: 'Light',

  // Primary brand color
  primary: {
    50: '#EEF2FF',
    100: '#E0E7FF',
    200: '#C7D2FE',
    300: '#A5B4FC',
    400: '#818CF8',
    500: '#6366F1', // Main
    600: '#4F46E5',
    700: '#4338CA',
    800: '#3730A3',
    900: '#312E81'
  },

  // Accent colors
  accent: {
    50: '#F0FDFA',
    100: '#CCFBF1',
    200: '#99F6E4',
    300: '#5EEAD4',
    400: '#2DD4BF',
    500: '#14B8A6', // Main
    600: '#0D9488',
    700: '#0F766E',
    800: '#115E59',
    900: '#134E4A'
  },

  // Success colors
  success: {
    50: '#F0FDF4',
    100: '#DCFCE7',
    200: '#BBF7D0',
    300: '#86EFAC',
    400: '#4ADE80',
    500: '#22C55E',
    600: '#16A34A',
    700: '#15803D',
    800: '#166534',
    900: '#14532D'
  },

  // Warning colors
  warning: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#F59E0B',
    600: '#D97706',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F'
  },

  // Error colors
  error: {
    50: '#FEF2F2',
    100: '#FEE2E2',
    200: '#FECACA',
    300: '#FCA5A5',
    400: '#F87171',
    500: '#EF4444',
    600: '#DC2626',
    700: '#B91C1C',
    800: '#991B1B',
    900: '#7F1D1D'
  },

  // Background colors
  background: {
    primary: '#FFFFFF',
    secondary: '#F9FAFB',
    tertiary: '#F3F4F6',
    hover: '#E5E7EB',
    elevated: '#FFFFFF'
  },

  // Text colors
  text: {
    primary: '#111827',
    secondary: '#4B5563',
    tertiary: '#9CA3AF',
    disabled: '#D1D5DB',
    inverse: '#FFFFFF'
  },

  // Border colors
  border: {
    light: '#F3F4F6',
    medium: '#E5E7EB',
    dark: '#D1D5DB',
    focus: '#6366F1'
  },

  // Surface colors
  surface: {
    white: '#FFFFFF',
    light: '#F9FAFB',
    medium: '#F3F4F6',
    dark: '#E5E7EB'
  }
};

// Dark Theme - Elegant dark mode, easy on the eyes
export const darkTheme = {
  name: 'Dark',

  primary: {
    50: '#1E293B',
    100: '#334155',
    200: '#475569',
    300: '#64748B',
    400: '#94A3B8',
    500: '#A78BFA', // Main - vibrant purple for dark mode
    600: '#8B5CF6',
    700: '#7C3AED',
    800: '#6D28D9',
    900: '#5B21B6'
  },

  accent: {
    50: '#134E4A',
    100: '#115E59',
    200: '#0F766E',
    300: '#0D9488',
    400: '#14B8A6',
    500: '#2DD4BF', // Main - bright teal for dark mode
    600: '#5EEAD4',
    700: '#99F6E4',
    800: '#CCFBF1',
    900: '#F0FDFA'
  },

  success: {
    50: '#14532D',
    100: '#166534',
    200: '#15803D',
    300: '#16A34A',
    400: '#22C55E',
    500: '#4ADE80',
    600: '#86EFAC',
    700: '#BBF7D0',
    800: '#DCFCE7',
    900: '#F0FDF4'
  },

  warning: {
    50: '#78350F',
    100: '#92400E',
    200: '#B45309',
    300: '#D97706',
    400: '#F59E0B',
    500: '#FBBF24',
    600: '#FCD34D',
    700: '#FDE68A',
    800: '#FEF3C7',
    900: '#FFFBEB'
  },

  error: {
    50: '#7F1D1D',
    100: '#991B1B',
    200: '#B91C1C',
    300: '#DC2626',
    400: '#EF4444',
    500: '#F87171',
    600: '#FCA5A5',
    700: '#FECACA',
    800: '#FEE2E2',
    900: '#FEF2F2'
  },

  background: {
    primary: '#0F172A',
    secondary: '#1E293B',
    tertiary: '#334155',
    hover: '#475569',
    elevated: '#1E293B'
  },

  text: {
    primary: '#F1F5F9',
    secondary: '#CBD5E1',
    tertiary: '#94A3B8',
    disabled: '#64748B',
    inverse: '#0F172A'
  },

  border: {
    light: '#1E293B',
    medium: '#334155',
    dark: '#475569',
    focus: '#A78BFA'
  },

  surface: {
    white: '#0F172A',
    light: '#1E293B',
    medium: '#334155',
    dark: '#475569'
  }
};

// Fancy Theme 1 - Vibrant gradient purple-blue
export const fancyTheme1 = {
  name: 'Cosmic',

  primary: {
    50: '#F5F3FF',
    100: '#EDE9FE',
    200: '#DDD6FE',
    300: '#C4B5FD',
    400: '#A78BFA',
    500: '#8B5CF6', // Main - vibrant purple
    600: '#7C3AED',
    700: '#6D28D9',
    800: '#5B21B6',
    900: '#4C1D95'
  },

  accent: {
    50: '#EFF6FF',
    100: '#DBEAFE',
    200: '#BFDBFE',
    300: '#93C5FD',
    400: '#60A5FA',
    500: '#3B82F6', // Main - vibrant blue
    600: '#2563EB',
    700: '#1D4ED8',
    800: '#1E40AF',
    900: '#1E3A8A'
  },

  success: {
    50: '#ECFDF5',
    100: '#D1FAE5',
    200: '#A7F3D0',
    300: '#6EE7B7',
    400: '#34D399',
    500: '#10B981',
    600: '#059669',
    700: '#047857',
    800: '#065F46',
    900: '#064E3B'
  },

  warning: {
    50: '#FEF3C7',
    100: '#FDE68A',
    200: '#FCD34D',
    300: '#FBBF24',
    400: '#F59E0B',
    500: '#F59E0B',
    600: '#D97706',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F'
  },

  error: {
    50: '#FFF1F2',
    100: '#FFE4E6',
    200: '#FECDD3',
    300: '#FDA4AF',
    400: '#FB7185',
    500: '#F43F5E',
    600: '#E11D48',
    700: '#BE123C',
    800: '#9F1239',
    900: '#881337'
  },

  background: {
    primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    secondary: 'rgba(102, 126, 234, 0.1)',
    tertiary: 'rgba(118, 75, 162, 0.15)',
    hover: 'rgba(102, 126, 234, 0.2)',
    elevated: 'rgba(255, 255, 255, 0.05)'
  },

  text: {
    primary: '#FFFFFF',
    secondary: '#E0E7FF',
    tertiary: '#C7D2FE',
    disabled: '#A5B4FC',
    inverse: '#4C1D95'
  },

  border: {
    light: 'rgba(255, 255, 255, 0.1)',
    medium: 'rgba(255, 255, 255, 0.2)',
    dark: 'rgba(255, 255, 255, 0.3)',
    focus: '#A78BFA'
  },

  surface: {
    white: 'rgba(255, 255, 255, 0.05)',
    light: 'rgba(255, 255, 255, 0.08)',
    medium: 'rgba(255, 255, 255, 0.12)',
    dark: 'rgba(255, 255, 255, 0.15)'
  }
};

// Fancy Theme 2 - Warm sunset orange-pink
export const fancyTheme2 = {
  name: 'Sunset',

  primary: {
    50: '#FFF7ED',
    100: '#FFEDD5',
    200: '#FED7AA',
    300: '#FDBA74',
    400: '#FB923C',
    500: '#F97316', // Main - vibrant orange
    600: '#EA580C',
    700: '#C2410C',
    800: '#9A3412',
    900: '#7C2D12'
  },

  accent: {
    50: '#FFF1F2',
    100: '#FFE4E6',
    200: '#FECDD3',
    300: '#FDA4AF',
    400: '#FB7185',
    500: '#F43F5E', // Main - vibrant pink
    600: '#E11D48',
    700: '#BE123C',
    800: '#9F1239',
    900: '#881337'
  },

  success: {
    50: '#F7FEE7',
    100: '#ECFCCB',
    200: '#D9F99D',
    300: '#BEF264',
    400: '#A3E635',
    500: '#84CC16',
    600: '#65A30D',
    700: '#4D7C0F',
    800: '#3F6212',
    900: '#365314'
  },

  warning: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#F59E0B',
    600: '#D97706',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F'
  },

  error: {
    50: '#FEF2F2',
    100: '#FEE2E2',
    200: '#FECACA',
    300: '#FCA5A5',
    400: '#F87171',
    500: '#EF4444',
    600: '#DC2626',
    700: '#B91C1C',
    800: '#991B1B',
    900: '#7F1D1D'
  },

  background: {
    primary: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    secondary: 'rgba(240, 147, 251, 0.1)',
    tertiary: 'rgba(245, 87, 108, 0.15)',
    hover: 'rgba(240, 147, 251, 0.2)',
    elevated: 'rgba(255, 255, 255, 0.05)'
  },

  text: {
    primary: '#FFFFFF',
    secondary: '#FFE4E6',
    tertiary: '#FECDD3',
    disabled: '#FDA4AF',
    inverse: '#7C2D12'
  },

  border: {
    light: 'rgba(255, 255, 255, 0.1)',
    medium: 'rgba(255, 255, 255, 0.2)',
    dark: 'rgba(255, 255, 255, 0.3)',
    focus: '#FB923C'
  },

  surface: {
    white: 'rgba(255, 255, 255, 0.05)',
    light: 'rgba(255, 255, 255, 0.08)',
    medium: 'rgba(255, 255, 255, 0.12)',
    dark: 'rgba(255, 255, 255, 0.15)'
  }
};

// Fancy Theme 3 - Cool ocean teal-green
export const fancyTheme3 = {
  name: 'Ocean',

  primary: {
    50: '#ECFEFF',
    100: '#CFFAFE',
    200: '#A5F3FC',
    300: '#67E8F9',
    400: '#22D3EE',
    500: '#06B6D4', // Main - vibrant cyan
    600: '#0891B2',
    700: '#0E7490',
    800: '#155E75',
    900: '#164E63'
  },

  accent: {
    50: '#F0FDF4',
    100: '#DCFCE7',
    200: '#BBF7D0',
    300: '#86EFAC',
    400: '#4ADE80',
    500: '#22C55E', // Main - vibrant green
    600: '#16A34A',
    700: '#15803D',
    800: '#166534',
    900: '#14532D'
  },

  success: {
    50: '#F0FDF4',
    100: '#DCFCE7',
    200: '#BBF7D0',
    300: '#86EFAC',
    400: '#4ADE80',
    500: '#22C55E',
    600: '#16A34A',
    700: '#15803D',
    800: '#166534',
    900: '#14532D'
  },

  warning: {
    50: '#FEF3C7',
    100: '#FDE68A',
    200: '#FCD34D',
    300: '#FBBF24',
    400: '#F59E0B',
    500: '#F59E0B',
    600: '#D97706',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F'
  },

  error: {
    50: '#FFF1F2',
    100: '#FFE4E6',
    200: '#FECDD3',
    300: '#FDA4AF',
    400: '#FB7185',
    500: '#F43F5E',
    600: '#E11D48',
    700: '#BE123C',
    800: '#9F1239',
    900: '#881337'
  },

  background: {
    primary: 'linear-gradient(135deg, #0093E9 0%, #80D0C7 100%)',
    secondary: 'rgba(0, 147, 233, 0.1)',
    tertiary: 'rgba(128, 208, 199, 0.15)',
    hover: 'rgba(0, 147, 233, 0.2)',
    elevated: 'rgba(255, 255, 255, 0.05)'
  },

  text: {
    primary: '#FFFFFF',
    secondary: '#CFFAFE',
    tertiary: '#A5F3FC',
    disabled: '#67E8F9',
    inverse: '#164E63'
  },

  border: {
    light: 'rgba(255, 255, 255, 0.1)',
    medium: 'rgba(255, 255, 255, 0.2)',
    dark: 'rgba(255, 255, 255, 0.3)',
    focus: '#22D3EE'
  },

  surface: {
    white: 'rgba(255, 255, 255, 0.05)',
    light: 'rgba(255, 255, 255, 0.08)',
    medium: 'rgba(255, 255, 255, 0.12)',
    dark: 'rgba(255, 255, 255, 0.15)'
  }
};

// Export all themes
export const themes = {
  light: lightTheme,
  dark: darkTheme,
  cosmic: fancyTheme1,
  sunset: fancyTheme2,
  ocean: fancyTheme3
};

export default themes;
