/**
 * Micro-interactions - Delightful small animations
 * Makes the interface feel alive and responsive
 */

import { tokens } from '../system/tokens';

// Haptic feedback (visual response to user action)
export const hapticFeedback = {
  // Gentle press
  press: {
    scale: [1, 0.97, 1],
    transition: {
      duration: 0.15,
      ease: tokens.easings.easeInOut
    }
  },

  // Bounce press
  bouncePress: {
    scale: [1, 0.95, 1.02, 1],
    transition: {
      duration: 0.3,
      ease: tokens.easings.spring
    }
  },

  // Success feedback
  success: {
    scale: [1, 1.1, 1],
    rotate: [0, -5, 5, 0],
    transition: {
      duration: 0.5,
      ease: tokens.easings.spring
    }
  },

  // Error shake
  error: {
    x: [0, -10, 10, -10, 10, 0],
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeInOut
    }
  }
};

// Number increment animation
export const numberIncrement = {
  variants: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  },
  transition: {
    duration: 0.3,
    ease: tokens.easings.easeOut
  }
};

// Checkbox check animation
export const checkboxAnimation = {
  unchecked: {
    pathLength: 0,
    opacity: 0
  },
  checked: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: {
        duration: 0.3,
        ease: tokens.easings.easeOut
      },
      opacity: {
        duration: 0.1
      }
    }
  }
};

// Toggle switch animation
export const toggleSwitch = {
  off: {
    x: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.2)'
  },
  on: {
    x: 24,
    backgroundColor: 'currentColor',
    transition: {
      type: 'spring',
      stiffness: 500,
      damping: 30
    }
  }
};

// Like/heart animation
export const likeAnimation = {
  unliked: {
    scale: 1,
    rotate: 0
  },
  liked: {
    scale: [1, 1.3, 0.9, 1.1, 1],
    rotate: [0, -10, 10, -5, 0],
    transition: {
      duration: 0.6,
      ease: tokens.easings.spring
    }
  }
};

// Star rating animation
export const starRating = {
  empty: {
    scale: 1,
    fill: 'none'
  },
  filled: {
    scale: [1, 1.3, 1],
    fill: 'currentColor',
    transition: {
      duration: 0.3,
      ease: tokens.easings.spring
    }
  }
};

// Counter badge animation
export const counterBadge = {
  variants: {
    initial: { scale: 0, opacity: 0 },
    animate: {
      scale: [0, 1.2, 1],
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: tokens.easings.spring
      }
    },
    exit: {
      scale: 0,
      opacity: 0,
      transition: {
        duration: 0.2
      }
    }
  }
};

// Notification pop-in
export const notificationPopIn = {
  variants: {
    hidden: {
      opacity: 0,
      y: -50,
      scale: 0.3
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 500,
        damping: 25
      }
    },
    exit: {
      opacity: 0,
      y: -20,
      scale: 0.8,
      transition: {
        duration: 0.2
      }
    }
  }
};

// Menu expand/collapse
export const menuAnimation = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeIn
    }
  },
  expanded: {
    height: 'auto',
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  }
};

// Accordion animation
export const accordionAnimation = {
  collapsed: {
    height: 0,
    opacity: 0,
    marginTop: 0,
    marginBottom: 0,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeIn
    }
  },
  expanded: {
    height: 'auto',
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  }
};

// Tab switch animation
export const tabSwitch = {
  enter: {
    x: 20,
    opacity: 0
  },
  center: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    x: -20,
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeIn
    }
  }
};

// Progress fill animation
export const progressFill = (value) => ({
  initial: {
    width: 0
  },
  animate: {
    width: `${value}%`,
    transition: {
      duration: 0.6,
      ease: tokens.easings.easeOut
    }
  }
});

// Input focus glow
export const inputFocusGlow = {
  blur: {
    boxShadow: '0 0 0 0px transparent',
    borderColor: 'currentColor'
  },
  focus: {
    boxShadow: '0 0 0 3px rgba(99, 102, 241, 0.2)',
    borderColor: 'rgb(99, 102, 241)',
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  }
};

// Scroll progress indicator
export const scrollProgress = {
  initial: {
    scaleX: 0,
    transformOrigin: 'left'
  },
  animate: {
    scaleX: 1,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  }
};

// Tooltip reveal
export const tooltipReveal = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    y: 5
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.15,
      ease: tokens.easings.easeOut
    }
  }
};

// Loading dots animation
export const loadingDots = (index) => ({
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 0.6,
      repeat: Infinity,
      delay: index * 0.15,
      ease: tokens.easings.easeInOut
    }
  }
});

// Skeleton shimmer
export const skeletonShimmer = {
  animate: {
    backgroundPosition: ['200% 0', '-200% 0'],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'linear'
    }
  }
};

// Copy to clipboard feedback
export const copyFeedback = {
  variants: {
    idle: { scale: 1, opacity: 1 },
    copying: {
      scale: 0.9,
      opacity: 0.5,
      transition: { duration: 0.1 }
    },
    copied: {
      scale: [1, 1.2, 1],
      opacity: [0.5, 1, 1],
      transition: {
        duration: 0.4,
        ease: tokens.easings.spring
      }
    }
  }
};

// File upload progress
export const uploadProgress = {
  uploading: {
    scaleX: [0, 0.3, 0.6, 0.9],
    transition: {
      duration: 2,
      ease: tokens.easings.easeInOut
    }
  },
  complete: {
    scaleX: 1,
    backgroundColor: '#22C55E',
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  error: {
    scaleX: 0.5,
    backgroundColor: '#EF4444',
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  }
};

// Keyframes for CSS animations
export const microInteractionKeyframes = {
  // Gentle pulse
  pulse: `
    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.5;
      }
    }
  `,

  // Heartbeat
  heartbeat: `
    @keyframes heartbeat {
      0%, 100% {
        transform: scale(1);
      }
      14% {
        transform: scale(1.3);
      }
      28% {
        transform: scale(1);
      }
      42% {
        transform: scale(1.3);
      }
      70% {
        transform: scale(1);
      }
    }
  `,

  // Wiggle
  wiggle: `
    @keyframes wiggle {
      0%, 100% {
        transform: rotate(0deg);
      }
      25% {
        transform: rotate(-5deg);
      }
      75% {
        transform: rotate(5deg);
      }
    }
  `,

  // Tada
  tada: `
    @keyframes tada {
      0% {
        transform: scale(1) rotate(0deg);
      }
      10%, 20% {
        transform: scale(0.9) rotate(-3deg);
      }
      30%, 50%, 70%, 90% {
        transform: scale(1.1) rotate(3deg);
      }
      40%, 60%, 80% {
        transform: scale(1.1) rotate(-3deg);
      }
      100% {
        transform: scale(1) rotate(0deg);
      }
    }
  `
};

export default {
  hapticFeedback,
  numberIncrement,
  checkboxAnimation,
  toggleSwitch,
  likeAnimation,
  starRating,
  counterBadge,
  notificationPopIn,
  menuAnimation,
  accordionAnimation,
  tabSwitch,
  progressFill,
  inputFocusGlow,
  scrollProgress,
  tooltipReveal,
  loadingDots,
  skeletonShimmer,
  copyFeedback,
  uploadProgress,
  microInteractionKeyframes
};
