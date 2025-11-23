/**
 * Gradients - Beautiful gradient utilities
 * Premium gradients for backgrounds and effects
 */

// Linear gradients
export const linearGradients = {
  // Primary gradients
  primary: {
    subtle: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
    vibrant: 'linear-gradient(135deg, #6366F1 0%, #A78BFA 50%, #8B5CF6 100%)',
    dark: 'linear-gradient(135deg, #4338CA 0%, #6D28D9 100%)'
  },

  // Accent gradients
  accent: {
    subtle: 'linear-gradient(135deg, #14B8A6 0%, #06B6D4 100%)',
    vibrant: 'linear-gradient(135deg, #14B8A6 0%, #22D3EE 50%, #06B6D4 100%)',
    dark: 'linear-gradient(135deg, #0D9488 0%, #0891B2 100%)'
  },

  // Success gradients
  success: {
    subtle: 'linear-gradient(135deg, #22C55E 0%, #84CC16 100%)',
    vibrant: 'linear-gradient(135deg, #22C55E 0%, #4ADE80 50%, #84CC16 100%)',
    dark: 'linear-gradient(135deg, #16A34A 0%, #65A30D 100%)'
  },

  // Warning gradients
  warning: {
    subtle: 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)',
    vibrant: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 50%, #F97316 100%)',
    dark: 'linear-gradient(135deg, #D97706 0%, #EA580C 100%)'
  },

  // Error gradients
  error: {
    subtle: 'linear-gradient(135deg, #EF4444 0%, #F43F5E 100%)',
    vibrant: 'linear-gradient(135deg, #EF4444 0%, #F87171 50%, #F43F5E 100%)',
    dark: 'linear-gradient(135deg, #DC2626 0%, #E11D48 100%)'
  },

  // Neutral gradients
  neutral: {
    light: 'linear-gradient(135deg, #F9FAFB 0%, #F3F4F6 100%)',
    medium: 'linear-gradient(135deg, #E5E7EB 0%, #D1D5DB 100%)',
    dark: 'linear-gradient(135deg, #4B5563 0%, #1F2937 100%)'
  },

  // Fancy theme gradients
  cosmic: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  sunset: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  ocean: 'linear-gradient(135deg, #0093E9 0%, #80D0C7 100%)',

  // Rainbow
  rainbow: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)',

  // Mesh gradients (complex multi-color)
  mesh: {
    vibrant: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)',
    warm: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    cool: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    nature: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
  }
};

// Radial gradients
export const radialGradients = {
  primary: {
    center: 'radial-gradient(circle at center, #8B5CF6 0%, #6366F1 100%)',
    topLeft: 'radial-gradient(circle at top left, #8B5CF6 0%, #6366F1 100%)',
    bottomRight: 'radial-gradient(circle at bottom right, #8B5CF6 0%, #6366F1 100%)'
  },

  accent: {
    center: 'radial-gradient(circle at center, #22D3EE 0%, #14B8A6 100%)',
    topLeft: 'radial-gradient(circle at top left, #22D3EE 0%, #14B8A6 100%)',
    bottomRight: 'radial-gradient(circle at bottom right, #22D3EE 0%, #14B8A6 100%)'
  },

  glow: {
    primary: 'radial-gradient(circle at center, rgba(99, 102, 241, 0.3) 0%, transparent 70%)',
    accent: 'radial-gradient(circle at center, rgba(20, 184, 166, 0.3) 0%, transparent 70%)',
    white: 'radial-gradient(circle at center, rgba(255, 255, 255, 0.3) 0%, transparent 70%)'
  }
};

// Conic gradients
export const conicGradients = {
  rainbow: 'conic-gradient(from 0deg, #667eea, #764ba2, #f093fb, #4facfe, #00f2fe, #667eea)',
  primary: 'conic-gradient(from 0deg, #6366F1, #8B5CF6, #A78BFA, #6366F1)',
  warm: 'conic-gradient(from 0deg, #F59E0B, #F97316, #F43F5E, #F59E0B)',
  cool: 'conic-gradient(from 0deg, #06B6D4, #14B8A6, #22C55E, #06B6D4)'
};

// Animated gradients (CSS animations)
export const animatedGradientKeyframes = `
  @keyframes gradientShift {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }
`;

export const animatedGradientCSS = (gradient, speed = '15s') => `
  background: ${gradient};
  background-size: 200% 200%;
  animation: gradientShift ${speed} ease infinite;
`;

// Text gradients (for text color)
export const textGradients = {
  primary: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
  rainbow: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)',
  sunset: 'linear-gradient(135deg, #F59E0B 0%, #F97316 50%, #F43F5E 100%)',
  ocean: 'linear-gradient(135deg, #06B6D4 0%, #14B8A6 50%, #22C55E 100%)',
  gold: 'linear-gradient(135deg, #FCD34D 0%, #F59E0B 50%, #D97706 100%)',
  silver: 'linear-gradient(135deg, #E5E7EB 0%, #9CA3AF 50%, #6B7280 100%)'
};

// Helper to apply text gradient
export const applyTextGradient = (gradient) => `
  background: ${gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

// Overlay gradients (for image overlays)
export const overlayGradients = {
  dark: {
    top: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.8) 0%, transparent 100%)',
    bottom: 'linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, transparent 100%)',
    left: 'linear-gradient(to right, rgba(0, 0, 0, 0.8) 0%, transparent 100%)',
    right: 'linear-gradient(to left, rgba(0, 0, 0, 0.8) 0%, transparent 100%)',
    center: 'radial-gradient(circle at center, transparent 0%, rgba(0, 0, 0, 0.8) 100%)'
  },
  light: {
    top: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.8) 0%, transparent 100%)',
    bottom: 'linear-gradient(to top, rgba(255, 255, 255, 0.8) 0%, transparent 100%)',
    left: 'linear-gradient(to right, rgba(255, 255, 255, 0.8) 0%, transparent 100%)',
    right: 'linear-gradient(to left, rgba(255, 255, 255, 0.8) 0%, transparent 100%)',
    center: 'radial-gradient(circle at center, transparent 0%, rgba(255, 255, 255, 0.8) 100%)'
  },
  colored: {
    primary: 'linear-gradient(135deg, rgba(99, 102, 241, 0.8) 0%, rgba(139, 92, 246, 0.8) 100%)',
    accent: 'linear-gradient(135deg, rgba(20, 184, 166, 0.8) 0%, rgba(6, 182, 212, 0.8) 100%)'
  }
};

// Shimmer gradient (for loading states)
export const shimmerGradient = 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%)';

/**
 * Create custom gradient
 */
export const createGradient = (type = 'linear', colors = [], angle = '135deg') => {
  const colorStops = colors.map((color, index) => {
    const percentage = (index / (colors.length - 1)) * 100;
    return `${color} ${percentage}%`;
  }).join(', ');

  if (type === 'radial') {
    return `radial-gradient(circle, ${colorStops})`;
  }

  return `linear-gradient(${angle}, ${colorStops})`;
};

export default {
  linearGradients,
  radialGradients,
  conicGradients,
  textGradients,
  overlayGradients,
  shimmerGradient,
  animatedGradientKeyframes,
  animatedGradientCSS,
  applyTextGradient,
  createGradient
};
