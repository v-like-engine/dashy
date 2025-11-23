/**
 * Glassmorphism - Modern frosted glass effects
 * Premium glassmorphic UI elements
 */

import { borderRadius } from '../system/borders';
import { spacing } from '../system/spacing';

// Base glass effect
export const glassEffect = {
  light: {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px) saturate(180%)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.1)'
  },
  medium: {
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(16px) saturate(180%)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.15)'
  },
  strong: {
    background: 'rgba(255, 255, 255, 0.25)',
    backdropFilter: 'blur(20px) saturate(180%)',
    border: '1px solid rgba(255, 255, 255, 0.4)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)'
  }
};

// Dark glass effect
export const darkGlassEffect = {
  light: {
    background: 'rgba(0, 0, 0, 0.1)',
    backdropFilter: 'blur(10px) saturate(180%)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)'
  },
  medium: {
    background: 'rgba(0, 0, 0, 0.2)',
    backdropFilter: 'blur(16px) saturate(180%)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.4)'
  },
  strong: {
    background: 'rgba(0, 0, 0, 0.3)',
    backdropFilter: 'blur(20px) saturate(180%)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.5)'
  }
};

// Colored glass effects
export const coloredGlassEffect = {
  primary: {
    light: {
      background: 'rgba(99, 102, 241, 0.1)',
      backdropFilter: 'blur(12px) saturate(180%)',
      border: '1px solid rgba(99, 102, 241, 0.3)',
      boxShadow: '0 8px 32px 0 rgba(99, 102, 241, 0.2)'
    },
    medium: {
      background: 'rgba(99, 102, 241, 0.2)',
      backdropFilter: 'blur(16px) saturate(180%)',
      border: '1px solid rgba(99, 102, 241, 0.4)',
      boxShadow: '0 8px 32px 0 rgba(99, 102, 241, 0.3)'
    }
  },
  accent: {
    light: {
      background: 'rgba(20, 184, 166, 0.1)',
      backdropFilter: 'blur(12px) saturate(180%)',
      border: '1px solid rgba(20, 184, 166, 0.3)',
      boxShadow: '0 8px 32px 0 rgba(20, 184, 166, 0.2)'
    },
    medium: {
      background: 'rgba(20, 184, 166, 0.2)',
      backdropFilter: 'blur(16px) saturate(180%)',
      border: '1px solid rgba(20, 184, 166, 0.4)',
      boxShadow: '0 8px 32px 0 rgba(20, 184, 166, 0.3)'
    }
  },
  success: {
    light: {
      background: 'rgba(34, 197, 94, 0.1)',
      backdropFilter: 'blur(12px) saturate(180%)',
      border: '1px solid rgba(34, 197, 94, 0.3)',
      boxShadow: '0 8px 32px 0 rgba(34, 197, 94, 0.2)'
    },
    medium: {
      background: 'rgba(34, 197, 94, 0.2)',
      backdropFilter: 'blur(16px) saturate(180%)',
      border: '1px solid rgba(34, 197, 94, 0.4)',
      boxShadow: '0 8px 32px 0 rgba(34, 197, 94, 0.3)'
    }
  },
  warning: {
    light: {
      background: 'rgba(245, 158, 11, 0.1)',
      backdropFilter: 'blur(12px) saturate(180%)',
      border: '1px solid rgba(245, 158, 11, 0.3)',
      boxShadow: '0 8px 32px 0 rgba(245, 158, 11, 0.2)'
    },
    medium: {
      background: 'rgba(245, 158, 11, 0.2)',
      backdropFilter: 'blur(16px) saturate(180%)',
      border: '1px solid rgba(245, 158, 11, 0.4)',
      boxShadow: '0 8px 32px 0 rgba(245, 158, 11, 0.3)'
    }
  },
  error: {
    light: {
      background: 'rgba(239, 68, 68, 0.1)',
      backdropFilter: 'blur(12px) saturate(180%)',
      border: '1px solid rgba(239, 68, 68, 0.3)',
      boxShadow: '0 8px 32px 0 rgba(239, 68, 68, 0.2)'
    },
    medium: {
      background: 'rgba(239, 68, 68, 0.2)',
      backdropFilter: 'blur(16px) saturate(180%)',
      border: '1px solid rgba(239, 68, 68, 0.4)',
      boxShadow: '0 8px 32px 0 rgba(239, 68, 68, 0.3)'
    }
  }
};

// Frosted glass for cards
export const frostedCard = {
  light: `
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(20px) saturate(180%);
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: ${borderRadius.xl};
    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.1);
  `,
  dark: `
    background: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(20px) saturate(180%);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: ${borderRadius.xl};
    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.4);
  `
};

// Frosted modal backdrop
export const frostedBackdrop = {
  light: `
    background: rgba(255, 255, 255, 0.4);
    backdrop-filter: blur(8px) saturate(150%);
  `,
  medium: `
    background: rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(12px) saturate(150%);
  `,
  dark: `
    background: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(16px) saturate(150%);
  `
};

// Frosted navigation bar
export const frostedNavbar = `
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(20px) saturate(180%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 2px 16px 0 rgba(0, 0, 0, 0.1);
`;

// Frosted sidebar
export const frostedSidebar = {
  light: `
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(24px) saturate(180%);
    border-right: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow: 4px 0 24px 0 rgba(0, 0, 0, 0.1);
  `,
  dark: `
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(24px) saturate(180%);
    border-right: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 4px 0 24px 0 rgba(0, 0, 0, 0.3);
  `
};

// Frosted button
export const frostedButton = {
  light: `
    background: rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(10px) saturate(180%);
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: ${borderRadius.lg};

    &:hover {
      background: rgba(255, 255, 255, 0.3);
      border-color: rgba(255, 255, 255, 0.4);
    }
  `,
  dark: `
    background: rgba(0, 0, 0, 0.2);
    backdrop-filter: blur(10px) saturate(180%);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: ${borderRadius.lg};

    &:hover {
      background: rgba(0, 0, 0, 0.3);
      border-color: rgba(255, 255, 255, 0.3);
    }
  `
};

// Frosted input
export const frostedInput = `
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(12px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: ${borderRadius.md};

  &:focus {
    background: rgba(255, 255, 255, 0.15);
    border-color: rgba(255, 255, 255, 0.4);
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }
`;

// Frosted panel
export const frostedPanel = {
  floating: `
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(16px) saturate(180%);
    border: 1px solid rgba(255, 255, 255, 0.25);
    border-radius: ${borderRadius['2xl']};
    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.1);
  `,
  attached: `
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(12px) saturate(180%);
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 4px 16px 0 rgba(0, 0, 0, 0.08);
  `
};

/**
 * Create custom glass effect
 */
export const createGlassEffect = ({
  background = 'rgba(255, 255, 255, 0.1)',
  blur = '10px',
  saturation = '180%',
  borderColor = 'rgba(255, 255, 255, 0.2)',
  shadow = '0 8px 32px 0 rgba(0, 0, 0, 0.1)'
} = {}) => ({
  background,
  backdropFilter: `blur(${blur}) saturate(${saturation})`,
  border: `1px solid ${borderColor}`,
  boxShadow: shadow
});

/**
 * Apply glass effect as CSS string
 */
export const applyGlassEffect = (effect) => {
  return `
    background: ${effect.background};
    backdrop-filter: ${effect.backdropFilter};
    border: ${effect.border};
    box-shadow: ${effect.boxShadow};
  `;
};

export default {
  glassEffect,
  darkGlassEffect,
  coloredGlassEffect,
  frostedCard,
  frostedBackdrop,
  frostedNavbar,
  frostedSidebar,
  frostedButton,
  frostedInput,
  frostedPanel,
  createGlassEffect,
  applyGlassEffect
};
