/**
 * States - Focus, disabled, and interactive states
 * Accessible and beautiful state management
 */

import { tokens } from '../system/tokens';
import { focusShadows } from '../system/shadows';

// Focus states
export const focusStates = {
  // Default focus ring
  default: {
    outline: `2px solid`,
    outlineColor: 'currentColor',
    outlineOffset: '2px',
    transition: `all ${tokens.transitions.fast} ${tokens.easings.easeOut}`
  },

  // Primary focus
  primary: {
    outline: 'none',
    boxShadow: focusShadows.default,
    transition: `all ${tokens.transitions.fast} ${tokens.easings.easeOut}`
  },

  // Error focus
  error: {
    outline: 'none',
    boxShadow: focusShadows.error,
    transition: `all ${tokens.transitions.fast} ${tokens.easings.easeOut}`
  },

  // Success focus
  success: {
    outline: 'none',
    boxShadow: focusShadows.success,
    transition: `all ${tokens.transitions.fast} ${tokens.easings.easeOut}`
  },

  // Warning focus
  warning: {
    outline: 'none',
    boxShadow: focusShadows.warning,
    transition: `all ${tokens.transitions.fast} ${tokens.easings.easeOut}`
  },

  // Inset focus
  inset: {
    outline: 'none',
    boxShadow: 'inset 0 0 0 2px currentColor',
    transition: `all ${tokens.transitions.fast} ${tokens.easings.easeOut}`
  },

  // Glow focus
  glow: {
    outline: 'none',
    filter: 'drop-shadow(0 0 8px currentColor)',
    transition: `all ${tokens.transitions.fast} ${tokens.easings.easeOut}`
  }
};

// Focus-visible (only show on keyboard navigation)
export const focusVisible = (focusStyle = focusStates.primary) => `
  &:focus-visible {
    ${Object.entries(focusStyle)
      .map(([key, value]) => `${key}: ${value};`)
      .join('\n    ')}
  }

  &:focus:not(:focus-visible) {
    outline: none;
    box-shadow: none;
  }
`;

// Disabled states
export const disabledStates = {
  // Default disabled
  default: {
    opacity: 0.5,
    cursor: 'not-allowed',
    pointerEvents: 'none',
    filter: 'grayscale(50%)'
  },

  // Subtle disabled
  subtle: {
    opacity: 0.6,
    cursor: 'not-allowed',
    pointerEvents: 'none'
  },

  // Strong disabled
  strong: {
    opacity: 0.3,
    cursor: 'not-allowed',
    pointerEvents: 'none',
    filter: 'grayscale(100%)'
  },

  // Dimmed disabled
  dimmed: {
    opacity: 0.4,
    cursor: 'not-allowed',
    pointerEvents: 'none',
    filter: 'brightness(0.8)'
  }
};

// Hover states
export const hoverStates = {
  // Lift on hover
  lift: {
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    transition: `all ${tokens.transitions.fast} ${tokens.easings.easeOut}`
  },

  // Scale on hover
  scale: {
    transform: 'scale(1.05)',
    transition: `all ${tokens.transitions.fast} ${tokens.easings.easeOut}`
  },

  // Brighten on hover
  brighten: {
    filter: 'brightness(1.1)',
    transition: `all ${tokens.transitions.fast} ${tokens.easings.easeOut}`
  },

  // Glow on hover
  glow: {
    boxShadow: '0 0 20px currentColor',
    transition: `all ${tokens.transitions.fast} ${tokens.easings.easeOut}`
  },

  // Underline on hover
  underline: {
    textDecoration: 'underline',
    textDecorationThickness: '2px',
    textUnderlineOffset: '4px',
    transition: `all ${tokens.transitions.fast} ${tokens.easings.easeOut}`
  }
};

// Active states (pressed/clicked)
export const activeStates = {
  // Press down
  press: {
    transform: 'scale(0.97)',
    transition: `all ${tokens.transitions.fast} ${tokens.easings.easeIn}`
  },

  // Deep press
  deepPress: {
    transform: 'translateY(2px)',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12)',
    transition: `all ${tokens.transitions.fast} ${tokens.easings.easeIn}`
  },

  // Darken on press
  darken: {
    filter: 'brightness(0.9)',
    transition: `all ${tokens.transitions.fast} ${tokens.easings.easeIn}`
  }
};

// Loading states
export const loadingStates = {
  // Pulse opacity
  pulse: {
    animation: 'pulse 1.5s ease-in-out infinite',
    '@keyframes pulse': {
      '0%, 100%': { opacity: 1 },
      '50%': { opacity: 0.5 }
    }
  },

  // Shimmer effect
  shimmer: {
    background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 2s infinite',
    '@keyframes shimmer': {
      '0%': { backgroundPosition: '-200% 0' },
      '100%': { backgroundPosition: '200% 0' }
    }
  },

  // Spinner cursor
  spinner: {
    cursor: 'wait'
  }
};

// Selected/Active states
export const selectedStates = {
  // Default selected
  default: {
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderColor: 'rgb(99, 102, 241)',
    color: 'rgb(99, 102, 241)',
    fontWeight: tokens.fontWeights.medium
  },

  // Strong selected
  strong: {
    backgroundColor: 'rgb(99, 102, 241)',
    borderColor: 'rgb(99, 102, 241)',
    color: 'white',
    fontWeight: tokens.fontWeights.semiBold
  },

  // Outline selected
  outline: {
    borderColor: 'rgb(99, 102, 241)',
    borderWidth: '2px',
    color: 'rgb(99, 102, 241)'
  }
};

// Error states
export const errorStates = {
  // Default error
  default: {
    borderColor: '#EF4444',
    color: '#EF4444'
  },

  // Strong error
  strong: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: '#EF4444',
    color: '#EF4444'
  },

  // Error with shake
  shake: {
    animation: 'shake 0.4s ease-in-out',
    '@keyframes shake': {
      '0%, 100%': { transform: 'translateX(0)' },
      '25%': { transform: 'translateX(-10px)' },
      '75%': { transform: 'translateX(10px)' }
    }
  }
};

// Success states
export const successStates = {
  // Default success
  default: {
    borderColor: '#22C55E',
    color: '#22C55E'
  },

  // Strong success
  strong: {
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    borderColor: '#22C55E',
    color: '#22C55E'
  }
};

// Warning states
export const warningStates = {
  // Default warning
  default: {
    borderColor: '#F59E0B',
    color: '#F59E0B'
  },

  // Strong warning
  strong: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderColor: '#F59E0B',
    color: '#F59E0B'
  }
};

// Read-only states
export const readOnlyStates = {
  default: {
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
    cursor: 'default',
    userSelect: 'none'
  },

  subtle: {
    opacity: 0.8,
    cursor: 'default'
  }
};

// Dragging states
export const draggingStates = {
  // Default dragging
  default: {
    opacity: 0.8,
    cursor: 'grabbing',
    transform: 'scale(1.05)',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
    zIndex: 1000
  },

  // Ghost while dragging
  ghost: {
    opacity: 0.5,
    filter: 'grayscale(50%)'
  }
};

// Helper function to apply state styles
export const applyState = (state) => {
  return Object.entries(state)
    .map(([key, value]) => {
      // Convert camelCase to kebab-case
      const kebabKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
      return `${kebabKey}: ${value};`;
    })
    .join('\n  ');
};

// Combine multiple states
export const combineStates = (...states) => {
  return Object.assign({}, ...states);
};

// CSS helper for all interactive states
export const interactiveStates = (
  hover = hoverStates.lift,
  active = activeStates.press,
  focus = focusStates.primary,
  disabled = disabledStates.default
) => `
  transition: all ${tokens.transitions.fast} ${tokens.easings.easeOut};

  &:hover:not(:disabled) {
    ${applyState(hover)}
  }

  &:active:not(:disabled) {
    ${applyState(active)}
  }

  ${focusVisible(focus)}

  &:disabled {
    ${applyState(disabled)}
  }
`;

export default {
  focusStates,
  focusVisible,
  disabledStates,
  hoverStates,
  activeStates,
  loadingStates,
  selectedStates,
  errorStates,
  successStates,
  warningStates,
  readOnlyStates,
  draggingStates,
  applyState,
  combineStates,
  interactiveStates
};
