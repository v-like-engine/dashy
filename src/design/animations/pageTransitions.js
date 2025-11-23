/**
 * Page Transitions - Smooth navigation animations
 * Makes page changes feel seamless and professional
 */

import { tokens } from '../system/tokens';

// Fade transition
export const fadeVariants = {
  initial: {
    opacity: 0
  },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeIn
    }
  }
};

// Slide from right
export const slideRightVariants = {
  initial: {
    x: '100%',
    opacity: 0
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    x: '-100%',
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeIn
    }
  }
};

// Slide from left
export const slideLeftVariants = {
  initial: {
    x: '-100%',
    opacity: 0
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeIn
    }
  }
};

// Slide from bottom
export const slideUpVariants = {
  initial: {
    y: '100%',
    opacity: 0
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    y: '-100%',
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeIn
    }
  }
};

// Slide from top
export const slideDownVariants = {
  initial: {
    y: '-100%',
    opacity: 0
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    y: '100%',
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeIn
    }
  }
};

// Scale up (zoom in)
export const scaleUpVariants = {
  initial: {
    scale: 0.8,
    opacity: 0
  },
  animate: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    scale: 1.2,
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeIn
    }
  }
};

// Scale down (zoom out)
export const scaleDownVariants = {
  initial: {
    scale: 1.2,
    opacity: 0
  },
  animate: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    scale: 0.8,
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeIn
    }
  }
};

// Rotate in
export const rotateInVariants = {
  initial: {
    rotate: -180,
    scale: 0,
    opacity: 0
  },
  animate: {
    rotate: 0,
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: tokens.easings.spring
    }
  },
  exit: {
    rotate: 180,
    scale: 0,
    opacity: 0,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeIn
    }
  }
};

// Flip horizontal
export const flipHorizontalVariants = {
  initial: {
    rotateY: -90,
    opacity: 0
  },
  animate: {
    rotateY: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    rotateY: 90,
    opacity: 0,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeIn
    }
  }
};

// Flip vertical
export const flipVerticalVariants = {
  initial: {
    rotateX: -90,
    opacity: 0
  },
  animate: {
    rotateX: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    rotateX: 90,
    opacity: 0,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeIn
    }
  }
};

// Blur transition
export const blurVariants = {
  initial: {
    filter: 'blur(10px)',
    opacity: 0
  },
  animate: {
    filter: 'blur(0px)',
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    filter: 'blur(10px)',
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeIn
    }
  }
};

// Reveal (wipe from left)
export const revealLeftVariants = {
  initial: {
    clipPath: 'inset(0 100% 0 0)'
  },
  animate: {
    clipPath: 'inset(0 0% 0 0)',
    transition: {
      duration: 0.5,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    clipPath: 'inset(0 0 0 100%)',
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeIn
    }
  }
};

// Reveal (wipe from top)
export const revealTopVariants = {
  initial: {
    clipPath: 'inset(100% 0 0 0)'
  },
  animate: {
    clipPath: 'inset(0% 0 0 0)',
    transition: {
      duration: 0.5,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    clipPath: 'inset(0 0 100% 0)',
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeIn
    }
  }
};

// Diagonal slide
export const diagonalSlideVariants = {
  initial: {
    x: '-100%',
    y: '-100%',
    opacity: 0
  },
  animate: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    x: '100%',
    y: '100%',
    opacity: 0,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeIn
    }
  }
};

// Push (slide and push previous page)
export const pushLeftVariants = {
  initial: {
    x: '100%'
  },
  animate: {
    x: 0,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    x: '-30%',
    opacity: 0.5,
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeOut
    }
  }
};

// Modal/overlay entrance
export const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 20
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 20,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeIn
    }
  }
};

// Backdrop fade
export const backdropVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.2
    }
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.2,
      delay: 0.1
    }
  }
};

// Stagger container for child elements
export const staggerContainerVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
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

// Stagger child elements
export const staggerItemVariants = {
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

// Drawer slide in from side
export const drawerVariants = {
  left: {
    initial: { x: '-100%' },
    animate: { x: 0 },
    exit: { x: '-100%' }
  },
  right: {
    initial: { x: '100%' },
    animate: { x: 0 },
    exit: { x: '100%' }
  },
  top: {
    initial: { y: '-100%' },
    animate: { y: 0 },
    exit: { y: '-100%' }
  },
  bottom: {
    initial: { y: '100%' },
    animate: { y: 0 },
    exit: { y: '100%' }
  }
};

// Add transition timing to all drawer variants
Object.keys(drawerVariants).forEach(direction => {
  drawerVariants[direction].animate.transition = {
    duration: 0.3,
    ease: tokens.easings.easeOut
  };
  drawerVariants[direction].exit.transition = {
    duration: 0.25,
    ease: tokens.easings.easeIn
  };
});

/**
 * Page transition wrapper configuration
 */
export const pageTransitionConfig = {
  mode: 'wait', // Wait for exit animation before entering
  initial: false // Don't animate on initial render
};

/**
 * Get transition variants by name
 */
export const getTransitionVariants = (transitionName) => {
  const transitions = {
    fade: fadeVariants,
    slideRight: slideRightVariants,
    slideLeft: slideLeftVariants,
    slideUp: slideUpVariants,
    slideDown: slideDownVariants,
    scaleUp: scaleUpVariants,
    scaleDown: scaleDownVariants,
    rotateIn: rotateInVariants,
    flipHorizontal: flipHorizontalVariants,
    flipVertical: flipVerticalVariants,
    blur: blurVariants,
    revealLeft: revealLeftVariants,
    revealTop: revealTopVariants,
    diagonalSlide: diagonalSlideVariants,
    pushLeft: pushLeftVariants,
    modal: modalVariants
  };

  return transitions[transitionName] || fadeVariants;
};

export default {
  fadeVariants,
  slideRightVariants,
  slideLeftVariants,
  slideUpVariants,
  slideDownVariants,
  scaleUpVariants,
  scaleDownVariants,
  rotateInVariants,
  flipHorizontalVariants,
  flipVerticalVariants,
  blurVariants,
  revealLeftVariants,
  revealTopVariants,
  diagonalSlideVariants,
  pushLeftVariants,
  modalVariants,
  backdropVariants,
  staggerContainerVariants,
  staggerItemVariants,
  drawerVariants,
  pageTransitionConfig,
  getTransitionVariants
};
