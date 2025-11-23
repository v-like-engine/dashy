/**
 * Typography System - Premium font stack with Google Fonts
 * Provides a comprehensive type scale and font utilities
 */

import { tokens } from './tokens';

// Font families - using premium Google Fonts
export const fontFamilies = {
  // Primary font - elegant and modern
  primary: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",

  // Headings font - bold and impactful
  heading: "'Poppins', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",

  // Monospace font - for code and data
  mono: "'JetBrains Mono', 'Fira Code', 'Consolas', 'Monaco', 'Courier New', monospace",

  // Display font - for hero sections and large text
  display: "'Space Grotesk', 'Poppins', sans-serif",

  // UI font - for buttons and controls
  ui: "'Inter', system-ui, sans-serif"
};

// Google Fonts import URL - Add this to your HTML head
export const googleFontsUrl = `https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&family=Poppins:wght@100;200;300;400;500;600;700;800;900&family=JetBrains+Mono:wght@100;200;300;400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&display=swap`;

// Type scale - Major Third (1.250) ratio for harmonious sizing
export const fontSizes = {
  xs: '0.64rem',      // 10.24px
  sm: '0.8rem',       // 12.8px
  base: '1rem',       // 16px - base size
  md: '1.25rem',      // 20px
  lg: '1.563rem',     // 25px
  xl: '1.953rem',     // 31.25px
  '2xl': '2.441rem',  // 39px
  '3xl': '3.052rem',  // 48.8px
  '4xl': '3.815rem',  // 61px
  '5xl': '4.768rem',  // 76.3px
  '6xl': '5.96rem'    // 95.4px
};

// Type styles - Pre-configured text styles
export const typeStyles = {
  // Display styles - for hero sections
  displayLarge: {
    fontFamily: fontFamilies.display,
    fontSize: fontSizes['6xl'],
    fontWeight: tokens.fontWeights.bold,
    lineHeight: tokens.lineHeights.tight,
    letterSpacing: tokens.letterSpacing.tight
  },

  displayMedium: {
    fontFamily: fontFamilies.display,
    fontSize: fontSizes['5xl'],
    fontWeight: tokens.fontWeights.bold,
    lineHeight: tokens.lineHeights.tight,
    letterSpacing: tokens.letterSpacing.tight
  },

  displaySmall: {
    fontFamily: fontFamilies.display,
    fontSize: fontSizes['4xl'],
    fontWeight: tokens.fontWeights.semiBold,
    lineHeight: tokens.lineHeights.tight,
    letterSpacing: tokens.letterSpacing.normal
  },

  // Heading styles
  h1: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes['3xl'],
    fontWeight: tokens.fontWeights.bold,
    lineHeight: tokens.lineHeights.tight,
    letterSpacing: tokens.letterSpacing.tight
  },

  h2: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes['2xl'],
    fontWeight: tokens.fontWeights.bold,
    lineHeight: tokens.lineHeights.tight,
    letterSpacing: tokens.letterSpacing.tight
  },

  h3: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes.xl,
    fontWeight: tokens.fontWeights.semiBold,
    lineHeight: tokens.lineHeights.normal,
    letterSpacing: tokens.letterSpacing.normal
  },

  h4: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes.lg,
    fontWeight: tokens.fontWeights.semiBold,
    lineHeight: tokens.lineHeights.normal,
    letterSpacing: tokens.letterSpacing.normal
  },

  h5: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes.md,
    fontWeight: tokens.fontWeights.medium,
    lineHeight: tokens.lineHeights.normal,
    letterSpacing: tokens.letterSpacing.normal
  },

  h6: {
    fontFamily: fontFamilies.heading,
    fontSize: fontSizes.base,
    fontWeight: tokens.fontWeights.medium,
    lineHeight: tokens.lineHeights.normal,
    letterSpacing: tokens.letterSpacing.wide
  },

  // Body styles
  bodyLarge: {
    fontFamily: fontFamilies.primary,
    fontSize: fontSizes.lg,
    fontWeight: tokens.fontWeights.regular,
    lineHeight: tokens.lineHeights.relaxed,
    letterSpacing: tokens.letterSpacing.normal
  },

  bodyMedium: {
    fontFamily: fontFamilies.primary,
    fontSize: fontSizes.base,
    fontWeight: tokens.fontWeights.regular,
    lineHeight: tokens.lineHeights.normal,
    letterSpacing: tokens.letterSpacing.normal
  },

  bodySmall: {
    fontFamily: fontFamilies.primary,
    fontSize: fontSizes.sm,
    fontWeight: tokens.fontWeights.regular,
    lineHeight: tokens.lineHeights.normal,
    letterSpacing: tokens.letterSpacing.normal
  },

  // Label styles
  labelLarge: {
    fontFamily: fontFamilies.ui,
    fontSize: fontSizes.base,
    fontWeight: tokens.fontWeights.medium,
    lineHeight: tokens.lineHeights.tight,
    letterSpacing: tokens.letterSpacing.wide
  },

  labelMedium: {
    fontFamily: fontFamilies.ui,
    fontSize: fontSizes.sm,
    fontWeight: tokens.fontWeights.medium,
    lineHeight: tokens.lineHeights.tight,
    letterSpacing: tokens.letterSpacing.wide
  },

  labelSmall: {
    fontFamily: fontFamilies.ui,
    fontSize: fontSizes.xs,
    fontWeight: tokens.fontWeights.medium,
    lineHeight: tokens.lineHeights.tight,
    letterSpacing: tokens.letterSpacing.wider
  },

  // Button styles
  buttonLarge: {
    fontFamily: fontFamilies.ui,
    fontSize: fontSizes.md,
    fontWeight: tokens.fontWeights.semiBold,
    lineHeight: tokens.lineHeights.tight,
    letterSpacing: tokens.letterSpacing.wide,
    textTransform: 'none'
  },

  buttonMedium: {
    fontFamily: fontFamilies.ui,
    fontSize: fontSizes.base,
    fontWeight: tokens.fontWeights.semiBold,
    lineHeight: tokens.lineHeights.tight,
    letterSpacing: tokens.letterSpacing.wide,
    textTransform: 'none'
  },

  buttonSmall: {
    fontFamily: fontFamilies.ui,
    fontSize: fontSizes.sm,
    fontWeight: tokens.fontWeights.medium,
    lineHeight: tokens.lineHeights.tight,
    letterSpacing: tokens.letterSpacing.wider,
    textTransform: 'none'
  },

  // Caption style
  caption: {
    fontFamily: fontFamilies.primary,
    fontSize: fontSizes.xs,
    fontWeight: tokens.fontWeights.regular,
    lineHeight: tokens.lineHeights.normal,
    letterSpacing: tokens.letterSpacing.normal
  },

  // Overline style
  overline: {
    fontFamily: fontFamilies.ui,
    fontSize: fontSizes.xs,
    fontWeight: tokens.fontWeights.semiBold,
    lineHeight: tokens.lineHeights.tight,
    letterSpacing: tokens.letterSpacing.widest,
    textTransform: 'uppercase'
  },

  // Code style
  code: {
    fontFamily: fontFamilies.mono,
    fontSize: fontSizes.sm,
    fontWeight: tokens.fontWeights.regular,
    lineHeight: tokens.lineHeights.relaxed,
    letterSpacing: tokens.letterSpacing.normal
  },

  // Data/Number style - for metrics and charts
  data: {
    fontFamily: fontFamilies.mono,
    fontSize: fontSizes.base,
    fontWeight: tokens.fontWeights.medium,
    lineHeight: tokens.lineHeights.tight,
    letterSpacing: tokens.letterSpacing.normal,
    fontVariantNumeric: 'tabular-nums'
  }
};

// Helper function to generate type style CSS
export const getTypeStyle = (styleName) => {
  const style = typeStyles[styleName];
  if (!style) return {};

  return {
    fontFamily: style.fontFamily,
    fontSize: style.fontSize,
    fontWeight: style.fontWeight,
    lineHeight: style.lineHeight,
    letterSpacing: style.letterSpacing,
    ...(style.textTransform && { textTransform: style.textTransform }),
    ...(style.fontVariantNumeric && { fontVariantNumeric: style.fontVariantNumeric })
  };
};

// Responsive font sizes - scales down on mobile
export const responsiveFontSizes = {
  mobile: {
    h1: fontSizes['2xl'],
    h2: fontSizes.xl,
    h3: fontSizes.lg,
    h4: fontSizes.md,
    h5: fontSizes.base,
    h6: fontSizes.sm,
    displayLarge: fontSizes['4xl'],
    displayMedium: fontSizes['3xl'],
    displaySmall: fontSizes['2xl']
  },
  tablet: {
    h1: fontSizes['3xl'],
    h2: fontSizes['2xl'],
    h3: fontSizes.xl,
    h4: fontSizes.lg,
    h5: fontSizes.md,
    h6: fontSizes.base,
    displayLarge: fontSizes['5xl'],
    displayMedium: fontSizes['4xl'],
    displaySmall: fontSizes['3xl']
  },
  desktop: fontSizes // Use full scale on desktop
};

export default {
  fontFamilies,
  fontSizes,
  typeStyles,
  getTypeStyle,
  responsiveFontSizes,
  googleFontsUrl
};
