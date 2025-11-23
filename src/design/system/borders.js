/**
 * Border System - Consistent border radius and styles
 * Provides smooth, modern border treatments
 */

import { tokens } from './tokens';

// Border radius scale - smooth corners
export const borderRadius = {
  none: '0',
  xs: '2px',
  sm: '4px',
  md: '6px',
  lg: '8px',
  xl: '12px',
  '2xl': '16px',
  '3xl': '24px',
  '4xl': '32px',
  full: '9999px',  // Fully rounded (pills)
  circle: '50%'     // Perfect circles
};

// Semantic border radius - for specific components
export const semanticBorderRadius = {
  button: {
    sm: borderRadius.md,
    md: borderRadius.lg,
    lg: borderRadius.xl
  },
  input: {
    sm: borderRadius.sm,
    md: borderRadius.md,
    lg: borderRadius.lg
  },
  card: {
    sm: borderRadius.lg,
    md: borderRadius.xl,
    lg: borderRadius['2xl']
  },
  modal: borderRadius['2xl'],
  dropdown: borderRadius.lg,
  tooltip: borderRadius.md,
  badge: borderRadius.full,
  avatar: borderRadius.circle,
  panel: borderRadius.xl,
  image: borderRadius.lg
};

// Border widths (from tokens)
export const borderWidths = tokens.borderWidths;

// Border styles
export const borderStyles = {
  none: 'none',
  solid: 'solid',
  dashed: 'dashed',
  dotted: 'dotted',
  double: 'double',
  groove: 'groove',
  ridge: 'ridge',
  inset: 'inset',
  outset: 'outset'
};

// Divider styles
export const dividers = {
  horizontal: {
    thin: `${borderWidths.thin} solid`,
    medium: `${borderWidths.medium} solid`,
    thick: `${borderWidths.thick} solid`
  },
  vertical: {
    thin: `${borderWidths.thin} solid`,
    medium: `${borderWidths.medium} solid`,
    thick: `${borderWidths.thick} solid`
  }
};

// Outline styles - for focus states
export const outlines = {
  none: 'none',
  thin: `${borderWidths.thin} solid`,
  medium: `${borderWidths.medium} solid`,
  thick: `${borderWidths.thick} solid`,
  offset: {
    sm: '2px',
    md: '4px',
    lg: '8px'
  }
};

// Ring styles - modern focus indicators
export const rings = {
  sm: '0 0 0 2px',
  md: '0 0 0 3px',
  lg: '0 0 0 4px',
  xl: '0 0 0 6px'
};

export default {
  borderRadius,
  semanticBorderRadius,
  borderWidths,
  borderStyles,
  dividers,
  outlines,
  rings
};
