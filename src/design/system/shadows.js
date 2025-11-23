/**
 * Shadow System - Premium elevation and depth
 * Multi-layered shadows for realistic depth perception
 */

// Base shadows - subtle to dramatic
export const shadows = {
  none: 'none',

  // Subtle elevations
  xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',

  // Inner shadows
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
  innerMd: 'inset 0 4px 8px 0 rgba(0, 0, 0, 0.1)',
  innerLg: 'inset 0 8px 16px 0 rgba(0, 0, 0, 0.15)'
};

// Elevated shadows - for floating elements
export const elevatedShadows = {
  // Card elevations
  card: {
    resting: '0 2px 8px rgba(0, 0, 0, 0.08), 0 1px 4px rgba(0, 0, 0, 0.04)',
    hover: '0 8px 24px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08)',
    active: '0 1px 4px rgba(0, 0, 0, 0.08)'
  },

  // Modal elevations
  modal: {
    backdrop: 'none',
    content: '0 24px 48px rgba(0, 0, 0, 0.2), 0 12px 24px rgba(0, 0, 0, 0.15)'
  },

  // Dropdown elevations
  dropdown: {
    menu: '0 8px 16px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.04)'
  },

  // Tooltip elevations
  tooltip: {
    default: '0 4px 12px rgba(0, 0, 0, 0.15), 0 2px 6px rgba(0, 0, 0, 0.1)'
  },

  // Button elevations
  button: {
    resting: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.08)',
    hover: '0 4px 12px rgba(0, 0, 0, 0.15), 0 2px 6px rgba(0, 0, 0, 0.1)',
    active: '0 1px 2px rgba(0, 0, 0, 0.1)'
  },

  // Panel elevations
  panel: {
    floating: '0 12px 32px rgba(0, 0, 0, 0.1), 0 6px 16px rgba(0, 0, 0, 0.08)'
  }
};

// Colored shadows - for emphasis
export const coloredShadows = {
  // Primary color shadows
  primary: {
    sm: '0 4px 12px rgba(99, 102, 241, 0.15)',
    md: '0 8px 24px rgba(99, 102, 241, 0.2)',
    lg: '0 12px 32px rgba(99, 102, 241, 0.25)'
  },

  // Success color shadows
  success: {
    sm: '0 4px 12px rgba(34, 197, 94, 0.15)',
    md: '0 8px 24px rgba(34, 197, 94, 0.2)',
    lg: '0 12px 32px rgba(34, 197, 94, 0.25)'
  },

  // Warning color shadows
  warning: {
    sm: '0 4px 12px rgba(245, 158, 11, 0.15)',
    md: '0 8px 24px rgba(245, 158, 11, 0.2)',
    lg: '0 12px 32px rgba(245, 158, 11, 0.25)'
  },

  // Error color shadows
  error: {
    sm: '0 4px 12px rgba(239, 68, 68, 0.15)',
    md: '0 8px 24px rgba(239, 68, 68, 0.2)',
    lg: '0 12px 32px rgba(239, 68, 68, 0.25)'
  },

  // Accent color shadows
  accent: {
    sm: '0 4px 12px rgba(20, 184, 166, 0.15)',
    md: '0 8px 24px rgba(20, 184, 166, 0.2)',
    lg: '0 12px 32px rgba(20, 184, 166, 0.25)'
  }
};

// Glow effects - for fancy themes
export const glowEffects = {
  // Subtle glows
  subtle: {
    primary: '0 0 20px rgba(99, 102, 241, 0.3)',
    accent: '0 0 20px rgba(20, 184, 166, 0.3)',
    white: '0 0 20px rgba(255, 255, 255, 0.3)'
  },

  // Medium glows
  medium: {
    primary: '0 0 40px rgba(99, 102, 241, 0.4), 0 0 20px rgba(99, 102, 241, 0.2)',
    accent: '0 0 40px rgba(20, 184, 166, 0.4), 0 0 20px rgba(20, 184, 166, 0.2)',
    white: '0 0 40px rgba(255, 255, 255, 0.4), 0 0 20px rgba(255, 255, 255, 0.2)'
  },

  // Strong glows
  strong: {
    primary: '0 0 60px rgba(99, 102, 241, 0.5), 0 0 30px rgba(99, 102, 241, 0.3), 0 0 15px rgba(99, 102, 241, 0.2)',
    accent: '0 0 60px rgba(20, 184, 166, 0.5), 0 0 30px rgba(20, 184, 166, 0.3), 0 0 15px rgba(20, 184, 166, 0.2)',
    white: '0 0 60px rgba(255, 255, 255, 0.5), 0 0 30px rgba(255, 255, 255, 0.3), 0 0 15px rgba(255, 255, 255, 0.2)'
  }
};

// Text shadows
export const textShadows = {
  none: 'none',
  sm: '0 1px 2px rgba(0, 0, 0, 0.5)',
  md: '0 2px 4px rgba(0, 0, 0, 0.5)',
  lg: '0 4px 8px rgba(0, 0, 0, 0.5)',
  glow: '0 0 10px rgba(255, 255, 255, 0.5), 0 0 20px rgba(255, 255, 255, 0.3)'
};

// Focus shadows - for accessibility
export const focusShadows = {
  default: '0 0 0 3px rgba(99, 102, 241, 0.5)',
  error: '0 0 0 3px rgba(239, 68, 68, 0.5)',
  success: '0 0 0 3px rgba(34, 197, 94, 0.5)',
  warning: '0 0 0 3px rgba(245, 158, 11, 0.5)'
};

// Neumorphism shadows - for special effects
export const neumorphicShadows = {
  light: {
    convex: '8px 8px 16px rgba(0, 0, 0, 0.1), -8px -8px 16px rgba(255, 255, 255, 0.8)',
    concave: 'inset 8px 8px 16px rgba(0, 0, 0, 0.1), inset -8px -8px 16px rgba(255, 255, 255, 0.8)',
    flat: '4px 4px 8px rgba(0, 0, 0, 0.1), -4px -4px 8px rgba(255, 255, 255, 0.8)'
  },
  dark: {
    convex: '8px 8px 16px rgba(0, 0, 0, 0.4), -8px -8px 16px rgba(255, 255, 255, 0.05)',
    concave: 'inset 8px 8px 16px rgba(0, 0, 0, 0.4), inset -8px -8px 16px rgba(255, 255, 255, 0.05)',
    flat: '4px 4px 8px rgba(0, 0, 0, 0.4), -4px -4px 8px rgba(255, 255, 255, 0.05)'
  }
};

export default {
  shadows,
  elevatedShadows,
  coloredShadows,
  glowEffects,
  textShadows,
  focusShadows,
  neumorphicShadows
};
