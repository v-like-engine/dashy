/**
 * Design Tokens - Central source of truth for design values
 * These tokens are used across all themes and components
 */

export const tokens = {
  // Base unit for spacing calculations
  baseUnit: 4,

  // Breakpoints for responsive design
  breakpoints: {
    mobile: '320px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1440px',
    ultrawide: '1920px'
  },

  // Z-index scale for layering
  zIndex: {
    base: 0,
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modalBackdrop: 1040,
    modal: 1050,
    popover: 1060,
    tooltip: 1070,
    notification: 1080,
    max: 9999
  },

  // Transition timing for animations
  transitions: {
    instant: '100ms',
    fast: '200ms',
    normal: '300ms',
    slow: '500ms',
    slowest: '800ms'
  },

  // Easing functions for smooth animations
  easings: {
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
    spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
  },

  // Font weights
  fontWeights: {
    thin: 100,
    extraLight: 200,
    light: 300,
    regular: 400,
    medium: 500,
    semiBold: 600,
    bold: 700,
    extraBold: 800,
    black: 900
  },

  // Line heights
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2
  },

  // Letter spacing
  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em'
  },

  // Opacity values
  opacity: {
    invisible: 0,
    faint: 0.05,
    subtle: 0.1,
    light: 0.2,
    medium: 0.5,
    strong: 0.7,
    heavy: 0.9,
    full: 1
  },

  // Border widths
  borderWidths: {
    none: 0,
    thin: '1px',
    medium: '2px',
    thick: '4px',
    heavy: '8px'
  }
};

export default tokens;
