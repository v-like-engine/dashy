/**
 * Sector Animations - Smooth animations for evaluation circle sectors
 * Works with Agent 3's evaluation circles
 */

import { tokens } from '../system/tokens';

// Framer Motion variants for sector add/remove
export const sectorVariants = {
  // Initial state (hidden)
  initial: {
    opacity: 0,
    scale: 0,
    rotate: -180
  },

  // Animate in
  enter: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.5,
      ease: tokens.easings.spring,
      opacity: { duration: 0.3 },
      scale: { type: 'spring', stiffness: 300, damping: 25 },
      rotate: { duration: 0.5, ease: tokens.easings.easeOut }
    }
  },

  // Animate out
  exit: {
    opacity: 0,
    scale: 0,
    rotate: 180,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeIn,
      opacity: { duration: 0.2, delay: 0.1 },
      scale: { duration: 0.3 },
      rotate: { duration: 0.4 }
    }
  },

  // Hover state
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },

  // Active/pressed state
  tap: {
    scale: 0.95,
    transition: {
      duration: 0.1,
      ease: tokens.easings.easeIn
    }
  }
};

// Animation for sector selection
export const sectorSelectVariants = {
  unselected: {
    opacity: 0.7,
    scale: 1
  },
  selected: {
    opacity: 1,
    scale: 1.1,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 20
    }
  }
};

// Animation for sector value change
export const sectorValueChangeVariants = {
  initial: {
    scale: 1
  },
  pulse: {
    scale: [1, 1.15, 1],
    transition: {
      duration: 0.5,
      ease: tokens.easings.easeInOut
    }
  }
};

// Stagger children animation for multiple sectors
export const sectorContainerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1
    }
  }
};

// Animation for sector drag
export const sectorDragVariants = {
  rest: {
    scale: 1,
    boxShadow: '0 0 0 rgba(0, 0, 0, 0)'
  },
  dragging: {
    scale: 1.1,
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
    zIndex: 1000,
    transition: {
      duration: 0.2
    }
  }
};

// Keyframes for sector glow effect
export const sectorGlowKeyframes = `
  @keyframes sectorGlow {
    0% {
      filter: brightness(1) drop-shadow(0 0 0px transparent);
    }
    50% {
      filter: brightness(1.2) drop-shadow(0 0 8px currentColor);
    }
    100% {
      filter: brightness(1) drop-shadow(0 0 0px transparent);
    }
  }
`;

// CSS animation for sector rotation (for loading states)
export const sectorRotateKeyframes = `
  @keyframes sectorRotate {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
`;

// Spring configuration for smooth sector movements
export const sectorSpringConfig = {
  type: 'spring',
  stiffness: 300,
  damping: 25,
  mass: 1
};

// Smooth spring for dragging
export const sectorDragSpring = {
  type: 'spring',
  stiffness: 500,
  damping: 30
};

/**
 * Helper function to create custom sector entrance animation
 * @param {number} index - Sector index for stagger delay
 * @param {number} totalSectors - Total number of sectors
 */
export const createSectorEntranceAnimation = (index, totalSectors) => ({
  initial: {
    opacity: 0,
    scale: 0,
    rotate: -360 * (index / totalSectors)
  },
  animate: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      delay: index * 0.05,
      duration: 0.6,
      ease: tokens.easings.spring
    }
  }
});

/**
 * Helper function for sector highlight animation
 */
export const sectorHighlight = {
  initial: {
    filter: 'brightness(1)'
  },
  animate: {
    filter: ['brightness(1)', 'brightness(1.3)', 'brightness(1)'],
    transition: {
      duration: 0.6,
      ease: tokens.easings.easeInOut
    }
  }
};

export default {
  sectorVariants,
  sectorSelectVariants,
  sectorValueChangeVariants,
  sectorContainerVariants,
  sectorDragVariants,
  sectorGlowKeyframes,
  sectorRotateKeyframes,
  sectorSpringConfig,
  sectorDragSpring,
  createSectorEntranceAnimation,
  sectorHighlight
};
