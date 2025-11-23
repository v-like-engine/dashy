/**
 * Hover Effects - Delightful micro-interactions for UI elements
 * Premium hover animations for an expensive feel
 */

import { tokens } from '../system/tokens';

// Subtle lift effect
export const liftEffect = {
  rest: {
    y: 0,
    scale: 1,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    y: -4,
    scale: 1.02,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  tap: {
    y: 0,
    scale: 0.98,
    transition: {
      duration: 0.1,
      ease: tokens.easings.easeIn
    }
  }
};

// Scale effect (enlarge on hover)
export const scaleEffect = {
  rest: {
    scale: 1,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  tap: {
    scale: 0.95,
    transition: {
      duration: 0.1,
      ease: tokens.easings.easeIn
    }
  }
};

// Glow effect (for fancy themes)
export const glowEffect = {
  rest: {
    filter: 'brightness(1) drop-shadow(0 0 0px transparent)',
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    filter: 'brightness(1.1) drop-shadow(0 0 12px currentColor)',
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  }
};

// Shine effect (glossy highlight sweep)
export const shineKeyframes = `
  @keyframes shine {
    0% {
      background-position: -200% center;
    }
    100% {
      background-position: 200% center;
    }
  }
`;

// Bounce effect
export const bounceEffect = {
  rest: {
    y: 0,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    y: [0, -8, -4],
    transition: {
      duration: 0.4,
      ease: tokens.easings.bounce
    }
  }
};

// Rotate effect
export const rotateEffect = {
  rest: {
    rotate: 0,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    rotate: 5,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  }
};

// Tilt effect (3D rotation)
export const tiltEffect = {
  rest: {
    rotateX: 0,
    rotateY: 0,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    rotateX: 5,
    rotateY: 5,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  }
};

// Shimmer effect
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

// Pulse effect
export const pulseEffect = {
  rest: {
    scale: 1,
    opacity: 1
  },
  hover: {
    scale: [1, 1.05, 1],
    opacity: [1, 0.9, 1],
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: tokens.easings.easeInOut
    }
  }
};

// Shadow grow effect
export const shadowGrowEffect = {
  rest: {
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    y: 0,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    boxShadow: '0 12px 24px rgba(0, 0, 0, 0.15)',
    y: -2,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  tap: {
    boxShadow: '0 1px 4px rgba(0, 0, 0, 0.08)',
    y: 0,
    transition: {
      duration: 0.1,
      ease: tokens.easings.easeIn
    }
  }
};

// Border glow effect
export const borderGlowEffect = {
  rest: {
    borderColor: 'transparent',
    boxShadow: '0 0 0 0px transparent',
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    borderColor: 'currentColor',
    boxShadow: '0 0 0 2px currentColor',
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  }
};

// Float effect (gentle up and down)
export const floatKeyframes = `
  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-10px);
    }
  }
`;

// Wiggle effect
export const wiggleEffect = {
  rest: {
    rotate: 0
  },
  hover: {
    rotate: [0, -5, 5, -5, 5, 0],
    transition: {
      duration: 0.5,
      ease: tokens.easings.easeInOut
    }
  }
};

// Flip effect
export const flipEffect = {
  rest: {
    rotateY: 0,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    rotateY: 180,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeOut
    }
  }
};

// Expand effect (width increase)
export const expandEffect = {
  rest: {
    width: 'auto',
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    width: 'calc(100% + 16px)',
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  }
};

// Color shift effect
export const colorShiftEffect = {
  rest: {
    filter: 'hue-rotate(0deg) saturate(1)',
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    filter: 'hue-rotate(10deg) saturate(1.2)',
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  }
};

// Ripple effect (for clicks)
export const rippleKeyframes = `
  @keyframes ripple {
    0% {
      transform: scale(0);
      opacity: 0.6;
    }
    100% {
      transform: scale(4);
      opacity: 0;
    }
  }
`;

/**
 * Combine multiple effects
 */
export const combineEffects = (...effects) => {
  const combined = { rest: {}, hover: {}, tap: {} };

  effects.forEach(effect => {
    Object.keys(effect).forEach(state => {
      combined[state] = { ...combined[state], ...effect[state] };
    });
  });

  return combined;
};

/**
 * Premium card hover effect (combines lift + shadow + scale)
 */
export const premiumCardHover = combineEffects(liftEffect, shadowGrowEffect);

/**
 * Button hover effect (combines scale + shadow)
 */
export const buttonHover = combineEffects(scaleEffect, shadowGrowEffect);

export default {
  liftEffect,
  scaleEffect,
  glowEffect,
  bounceEffect,
  rotateEffect,
  tiltEffect,
  pulseEffect,
  shadowGrowEffect,
  borderGlowEffect,
  wiggleEffect,
  flipEffect,
  expandEffect,
  colorShiftEffect,
  combineEffects,
  premiumCardHover,
  buttonHover,
  // Keyframes
  shineKeyframes,
  shimmerKeyframes,
  floatKeyframes,
  rippleKeyframes
};
