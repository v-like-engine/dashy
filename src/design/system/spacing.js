/**
 * Spacing System - Consistent spacing scale for layouts
 * Based on 4px base unit for perfect alignment
 */

import { tokens } from './tokens';

const { baseUnit } = tokens;

// Spacing scale - 4px base unit
export const spacing = {
  0: '0',
  px: '1px',
  0.5: `${baseUnit * 0.5}px`,   // 2px
  1: `${baseUnit * 1}px`,        // 4px
  1.5: `${baseUnit * 1.5}px`,    // 6px
  2: `${baseUnit * 2}px`,        // 8px
  2.5: `${baseUnit * 2.5}px`,    // 10px
  3: `${baseUnit * 3}px`,        // 12px
  3.5: `${baseUnit * 3.5}px`,    // 14px
  4: `${baseUnit * 4}px`,        // 16px
  5: `${baseUnit * 5}px`,        // 20px
  6: `${baseUnit * 6}px`,        // 24px
  7: `${baseUnit * 7}px`,        // 28px
  8: `${baseUnit * 8}px`,        // 32px
  9: `${baseUnit * 9}px`,        // 36px
  10: `${baseUnit * 10}px`,      // 40px
  11: `${baseUnit * 11}px`,      // 44px
  12: `${baseUnit * 12}px`,      // 48px
  14: `${baseUnit * 14}px`,      // 56px
  16: `${baseUnit * 16}px`,      // 64px
  20: `${baseUnit * 20}px`,      // 80px
  24: `${baseUnit * 24}px`,      // 96px
  28: `${baseUnit * 28}px`,      // 112px
  32: `${baseUnit * 32}px`,      // 128px
  36: `${baseUnit * 36}px`,      // 144px
  40: `${baseUnit * 40}px`,      // 160px
  44: `${baseUnit * 44}px`,      // 176px
  48: `${baseUnit * 48}px`,      // 192px
  52: `${baseUnit * 52}px`,      // 208px
  56: `${baseUnit * 56}px`,      // 224px
  60: `${baseUnit * 60}px`,      // 240px
  64: `${baseUnit * 64}px`,      // 256px
  72: `${baseUnit * 72}px`,      // 288px
  80: `${baseUnit * 80}px`,      // 320px
  96: `${baseUnit * 96}px`       // 384px
};

// Semantic spacing - for specific use cases
export const semanticSpacing = {
  // Component internal spacing
  component: {
    xs: spacing[1],      // 4px
    sm: spacing[2],      // 8px
    md: spacing[4],      // 16px
    lg: spacing[6],      // 24px
    xl: spacing[8]       // 32px
  },

  // Layout spacing
  layout: {
    xs: spacing[4],      // 16px
    sm: spacing[6],      // 24px
    md: spacing[8],      // 32px
    lg: spacing[12],     // 48px
    xl: spacing[16],     // 64px
    '2xl': spacing[24],  // 96px
    '3xl': spacing[32]   // 128px
  },

  // Stack spacing (vertical)
  stack: {
    xs: spacing[1],      // 4px
    sm: spacing[2],      // 8px
    md: spacing[4],      // 16px
    lg: spacing[6],      // 24px
    xl: spacing[8]       // 32px
  },

  // Inline spacing (horizontal)
  inline: {
    xs: spacing[1],      // 4px
    sm: spacing[2],      // 8px
    md: spacing[3],      // 12px
    lg: spacing[4],      // 16px
    xl: spacing[6]       // 24px
  },

  // Gutter spacing (grid gaps)
  gutter: {
    xs: spacing[2],      // 8px
    sm: spacing[4],      // 16px
    md: spacing[6],      // 24px
    lg: spacing[8],      // 32px
    xl: spacing[12]      // 48px
  },

  // Padding for containers
  container: {
    xs: spacing[4],      // 16px
    sm: spacing[6],      // 24px
    md: spacing[8],      // 32px
    lg: spacing[12],     // 48px
    xl: spacing[16]      // 64px
  },

  // Section spacing
  section: {
    xs: spacing[8],      // 32px
    sm: spacing[12],     // 48px
    md: spacing[16],     // 64px
    lg: spacing[24],     // 96px
    xl: spacing[32],     // 128px
    '2xl': spacing[48]   // 192px
  }
};

// Sizing scale - for width/height
export const sizes = {
  0: '0',
  px: '1px',
  1: spacing[1],
  2: spacing[2],
  3: spacing[3],
  4: spacing[4],
  5: spacing[5],
  6: spacing[6],
  7: spacing[7],
  8: spacing[8],
  9: spacing[9],
  10: spacing[10],
  12: spacing[12],
  14: spacing[14],
  16: spacing[16],
  20: spacing[20],
  24: spacing[24],
  28: spacing[28],
  32: spacing[32],
  36: spacing[36],
  40: spacing[40],
  44: spacing[44],
  48: spacing[48],
  52: spacing[52],
  56: spacing[56],
  60: spacing[60],
  64: spacing[64],
  72: spacing[72],
  80: spacing[80],
  96: spacing[96],

  // Percentage sizes
  full: '100%',
  half: '50%',
  third: '33.333333%',
  quarter: '25%',

  // Viewport sizes
  screen: '100vh',
  screenW: '100vw',

  // Special sizes
  min: 'min-content',
  max: 'max-content',
  fit: 'fit-content',
  auto: 'auto'
};

// Icon sizes
export const iconSizes = {
  xs: spacing[3],      // 12px
  sm: spacing[4],      // 16px
  md: spacing[5],      // 20px
  lg: spacing[6],      // 24px
  xl: spacing[8],      // 32px
  '2xl': spacing[10],  // 40px
  '3xl': spacing[12],  // 48px
  '4xl': spacing[16]   // 64px
};

// Container max widths
export const containerMaxWidths = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
  full: '100%'
};

export default {
  spacing,
  semanticSpacing,
  sizes,
  iconSizes,
  containerMaxWidths
};
