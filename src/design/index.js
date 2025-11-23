/**
 * Design System - Main export file
 * Import everything you need from here
 *
 * @example
 * import { ThemeProvider, Button, spacing, colors } from './design';
 */

// System - Design tokens and foundations
export * from './system';
export { default as tokens } from './system/tokens';
export { default as colors, themes } from './system/colors';
export { default as typography } from './system/typography';
export { default as spacing } from './system/spacing';
export { default as shadows } from './system/shadows';
export { default as borders } from './system/borders';

// Themes - Theme provider and switcher
export * from './themes';
export { ThemeProvider, useTheme, THEME_KEYS, THEME_NAMES } from './themes/ThemeProvider';
export { ThemeSwitcher, SimpleThemeToggle } from './themes/ThemeSwitcher';

// Animations - All animation variants
export * from './animations';
export { default as sectorAnimations } from './animations/sectorAnimations';
export { default as hoverEffects } from './animations/hoverEffects';
export { default as buttonAnimations } from './animations/buttonAnimations';
export { default as dragDropAnimations } from './animations/dragDropAnimations';
export { default as loadingAnimations } from './animations/loadingAnimations';
export { default as pageTransitions } from './animations/pageTransitions';

// Components - UI component library
export * from './components';
export { Button } from './components/Button';
export { Input, ColorPicker } from './components/Input';
export { Modal, ConfirmModal } from './components/Modal';
export { Dropdown, Select } from './components/Dropdown';
export { Tooltip, InfoTooltip } from './components/Tooltip';
export { Card, StatCard, DashboardCard } from './components/Card';
export { ToolPanel, Sidebar, PanelSection, PanelSectionTitle } from './components/ToolPanel';

// Effects - Visual effects and utilities
export * from './effects';
export { default as gradients } from './effects/gradients';
export { default as glassmorphism } from './effects/glassmorphism';
export { default as microInteractions } from './effects/microInteractions';
export { default as states } from './effects/states';

// Quick access to commonly used values
export const quickAccess = {
  // Commonly used spacing values
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px'
  },

  // Commonly used colors
  colors: {
    primary: '#6366F1',
    accent: '#14B8A6',
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444'
  },

  // Commonly used border radius
  radius: {
    sm: '4px',
    md: '6px',
    lg: '8px',
    xl: '12px',
    full: '9999px'
  },

  // Commonly used shadows
  shadows: {
    sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
  },

  // Commonly used transitions
  transitions: {
    fast: '200ms',
    normal: '300ms',
    slow: '500ms'
  }
};
