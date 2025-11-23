/**
 * Loading Animations - Beautiful loading states
 * Spinners, skeletons, and progress indicators
 */

import { tokens } from '../system/tokens';

// Spinner variants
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

// Pulse loader
export const pulseVariants = {
  animate: {
    scale: [1, 1.2, 1],
    opacity: [1, 0.5, 1],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: tokens.easings.easeInOut
    }
  }
};

// Dots loader (three dots bouncing)
export const dotsContainerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.2,
      repeat: Infinity
    }
  }
};

export const dotVariants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 0.6,
      repeat: Infinity,
      ease: tokens.easings.easeInOut
    }
  }
};

// Wave loader
export const waveContainerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      repeat: Infinity
    }
  }
};

export const waveBarVariants = {
  animate: {
    scaleY: [1, 1.5, 1],
    transition: {
      duration: 0.8,
      repeat: Infinity,
      ease: tokens.easings.easeInOut
    }
  }
};

// Skeleton loading animation
export const skeletonVariants = {
  animate: {
    backgroundPosition: ['200% 0', '-200% 0'],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'linear'
    }
  }
};

// Progress bar animation
export const progressBarVariants = {
  initial: {
    scaleX: 0,
    transformOrigin: 'left'
  },
  animate: (progress) => ({
    scaleX: progress / 100,
    transition: {
      duration: 0.5,
      ease: tokens.easings.easeOut
    }
  })
};

// Indeterminate progress bar
export const indeterminateProgressVariants = {
  animate: {
    x: ['-100%', '100%'],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: tokens.easings.easeInOut
    }
  }
};

// Circular progress
export const circularProgressVariants = {
  initial: {
    pathLength: 0,
    opacity: 0
  },
  animate: (progress) => ({
    pathLength: progress / 100,
    opacity: 1,
    transition: {
      pathLength: {
        duration: 0.5,
        ease: tokens.easings.easeOut
      },
      opacity: {
        duration: 0.2
      }
    }
  })
};

// Loading overlay fade
export const loadingOverlayVariants = {
  hidden: {
    opacity: 0,
    pointerEvents: 'none'
  },
  visible: {
    opacity: 1,
    pointerEvents: 'all',
    transition: {
      duration: 0.2
    }
  }
};

// Content placeholder (skeleton screen)
export const placeholderVariants = {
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
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeIn
    }
  }
};

// Shimmer effect for skeletons
export const shimmerKeyframes = `
  @keyframes shimmer {
    0% {
      background-position: -1000px 0;
    }
    100% {
      background-position: 1000px 0;
    }
  }
`;

// Gradient shimmer CSS
export const shimmerGradient = `
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.2) 20%,
    rgba(255, 255, 255, 0.5) 60%,
    rgba(255, 255, 255, 0)
  );
  background-size: 200% 100%;
  animation: shimmer 2s infinite;
`;

// Bounce loader
export const bounceContainerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.15,
      repeat: Infinity
    }
  }
};

export const bounceVariants = {
  animate: {
    y: [0, -20, 0],
    transition: {
      duration: 0.6,
      repeat: Infinity,
      ease: tokens.easings.easeInOut
    }
  }
};

// Orbit loader (spinning circles)
export const orbitContainerVariants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'linear'
    }
  }
};

// Ring loader
export const ringVariants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'linear'
    }
  }
};

// Grid loader
export const gridItemVariants = {
  animate: (i) => ({
    scale: [1, 0, 1],
    transition: {
      duration: 1.2,
      repeat: Infinity,
      delay: i * 0.1,
      ease: tokens.easings.easeInOut
    }
  })
};

// Typing indicator (chat bubbles)
export const typingDotVariants = {
  animate: (i) => ({
    y: [0, -8, 0],
    transition: {
      duration: 0.6,
      repeat: Infinity,
      delay: i * 0.15,
      ease: tokens.easings.easeInOut
    }
  })
};

// Loading text animation
export const loadingTextVariants = {
  animate: {
    opacity: [1, 0.5, 1],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: tokens.easings.easeInOut
    }
  }
};

// Fade in content after loading
export const contentFadeVariants = {
  loading: {
    opacity: 0
  },
  loaded: {
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: tokens.easings.easeOut
    }
  }
};

// Stagger fade in for list items
export const listContainerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export const listItemVariants = {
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

// Skeleton pulse
export const skeletonPulseKeyframes = `
  @keyframes skeletonPulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.4;
    }
  }
`;

// Loading bar across top of screen
export const topLoadingBarVariants = {
  initial: {
    scaleX: 0,
    transformOrigin: 'left'
  },
  loading: {
    scaleX: [0, 0.3, 0.6, 0.8],
    transition: {
      duration: 2,
      ease: tokens.easings.easeInOut
    }
  },
  complete: {
    scaleX: 1,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  }
};

/**
 * Create custom spinner with size
 */
export const createSpinner = (size = 40, borderWidth = 4) => ({
  width: `${size}px`,
  height: `${size}px`,
  border: `${borderWidth}px solid rgba(0, 0, 0, 0.1)`,
  borderTopColor: 'currentColor',
  borderRadius: '50%',
  animation: 'spin 1s linear infinite'
});

/**
 * Spinner keyframes
 */
export const spinKeyframes = `
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

export default {
  spinnerVariants,
  pulseVariants,
  dotsContainerVariants,
  dotVariants,
  waveContainerVariants,
  waveBarVariants,
  skeletonVariants,
  progressBarVariants,
  indeterminateProgressVariants,
  circularProgressVariants,
  loadingOverlayVariants,
  placeholderVariants,
  bounceContainerVariants,
  bounceVariants,
  orbitContainerVariants,
  ringVariants,
  gridItemVariants,
  typingDotVariants,
  loadingTextVariants,
  contentFadeVariants,
  listContainerVariants,
  listItemVariants,
  topLoadingBarVariants,
  createSpinner,
  // Keyframes
  shimmerKeyframes,
  shimmerGradient,
  skeletonPulseKeyframes,
  spinKeyframes
};
