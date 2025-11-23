/**
 * Button Animations - Juicy button press animations
 * Makes every click feel satisfying
 */

import { tokens } from '../system/tokens';

// Primary button animation
export const primaryButtonVariants = {
  rest: {
    scale: 1,
    y: 0,
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    scale: 1.03,
    y: -2,
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  tap: {
    scale: 0.97,
    y: 0,
    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
    transition: {
      duration: 0.1,
      ease: tokens.easings.easeIn
    }
  },
  disabled: {
    scale: 1,
    opacity: 0.5,
    cursor: 'not-allowed'
  }
};

// Secondary button animation (more subtle)
export const secondaryButtonVariants = {
  rest: {
    scale: 1,
    borderWidth: '1px',
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    scale: 1.02,
    borderWidth: '2px',
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  tap: {
    scale: 0.98,
    transition: {
      duration: 0.1,
      ease: tokens.easings.easeIn
    }
  }
};

// Icon button animation
export const iconButtonVariants = {
  rest: {
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    scale: 1.1,
    rotate: 5,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  tap: {
    scale: 0.9,
    rotate: 0,
    transition: {
      duration: 0.1,
      ease: tokens.easings.easeIn
    }
  }
};

// Floating action button (FAB)
export const fabVariants = {
  rest: {
    scale: 1,
    y: 0,
    rotate: 0,
    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)',
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    scale: 1.1,
    y: -4,
    rotate: 90,
    boxShadow: '0 12px 24px rgba(0, 0, 0, 0.2)',
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  tap: {
    scale: 0.95,
    y: 0,
    rotate: 90,
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
    transition: {
      duration: 0.1,
      ease: tokens.easings.easeIn
    }
  }
};

// Loading state animation
export const loadingButtonVariants = {
  idle: {
    width: 'auto',
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  loading: {
    width: '48px',
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  }
};

// Success animation (checkmark bounce)
export const successButtonVariants = {
  hidden: {
    scale: 0,
    opacity: 0
  },
  visible: {
    scale: [0, 1.2, 1],
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: tokens.easings.spring
    }
  }
};

// Spinner animation for loading buttons
export const spinnerVariants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: 'linear'
    }
  }
};

// Button content slide animation
export const buttonContentSlideVariants = {
  initial: {
    x: 0,
    opacity: 1
  },
  exit: {
    x: -20,
    opacity: 0,
    transition: {
      duration: 0.2
    }
  },
  enter: {
    x: 20,
    opacity: 0
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.2
    }
  }
};

// Button group stagger animation
export const buttonGroupVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

export const buttonGroupItemVariants = {
  hidden: {
    opacity: 0,
    y: 20
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  }
};

// Ripple effect on click
export const rippleAnimation = {
  initial: {
    scale: 0,
    opacity: 0.6
  },
  animate: {
    scale: 4,
    opacity: 0,
    transition: {
      duration: 0.6,
      ease: tokens.easings.easeOut
    }
  }
};

// Shockwave effect on click
export const shockwaveAnimation = {
  initial: {
    scale: 1,
    opacity: 0.8
  },
  animate: {
    scale: 2,
    opacity: 0,
    transition: {
      duration: 0.5,
      ease: tokens.easings.easeOut
    }
  }
};

// Toggle button animation
export const toggleButtonVariants = {
  off: {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  on: {
    backgroundColor: 'currentColor',
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  }
};

export const toggleIndicatorVariants = {
  off: {
    x: 2,
    transition: {
      type: 'spring',
      stiffness: 500,
      damping: 30
    }
  },
  on: {
    x: 22,
    transition: {
      type: 'spring',
      stiffness: 500,
      damping: 30
    }
  }
};

// Keyframes for pulse effect
export const buttonPulseKeyframes = `
  @keyframes buttonPulse {
    0% {
      box-shadow: 0 0 0 0 currentColor;
    }
    70% {
      box-shadow: 0 0 0 10px transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }
`;

// Glow pulse animation
export const glowPulseVariants = {
  animate: {
    boxShadow: [
      '0 0 0px rgba(99, 102, 241, 0)',
      '0 0 20px rgba(99, 102, 241, 0.6)',
      '0 0 0px rgba(99, 102, 241, 0)'
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: tokens.easings.easeInOut
    }
  }
};

/**
 * Create custom button spring animation
 */
export const createButtonSpring = (stiffness = 400, damping = 20) => ({
  type: 'spring',
  stiffness,
  damping
});

/**
 * Button state transition configuration
 */
export const buttonStateTransition = {
  duration: 0.2,
  ease: tokens.easings.easeInOut
};

export default {
  primaryButtonVariants,
  secondaryButtonVariants,
  iconButtonVariants,
  fabVariants,
  loadingButtonVariants,
  successButtonVariants,
  spinnerVariants,
  buttonContentSlideVariants,
  buttonGroupVariants,
  buttonGroupItemVariants,
  rippleAnimation,
  shockwaveAnimation,
  toggleButtonVariants,
  toggleIndicatorVariants,
  glowPulseVariants,
  createButtonSpring,
  buttonStateTransition,
  buttonPulseKeyframes
};
