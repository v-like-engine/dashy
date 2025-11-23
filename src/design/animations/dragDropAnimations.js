/**
 * Drag & Drop Animations - Visual feedback for drag operations
 * Makes dragging feel smooth and responsive
 */

import { tokens } from '../system/tokens';

// Draggable item variants
export const draggableVariants = {
  rest: {
    scale: 1,
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    zIndex: 1,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    scale: 1.02,
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    cursor: 'grab',
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  dragging: {
    scale: 1.05,
    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.25)',
    zIndex: 1000,
    opacity: 0.9,
    rotate: 3,
    cursor: 'grabbing',
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut,
      boxShadow: {
        duration: 0.3
      }
    }
  }
};

// Drop zone variants
export const dropZoneVariants = {
  inactive: {
    borderColor: 'transparent',
    backgroundColor: 'transparent',
    scale: 1,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  active: {
    borderColor: 'currentColor',
    backgroundColor: 'rgba(99, 102, 241, 0.05)',
    scale: 1,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  hover: {
    borderColor: 'currentColor',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    scale: 1.02,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  rejected: {
    borderColor: '#EF4444',
    backgroundColor: 'rgba(239, 68, 68, 0.05)',
    scale: 1,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  }
};

// Ghost/placeholder while dragging
export const dragGhostVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    height: 0
  },
  visible: {
    opacity: 0.5,
    scale: 1,
    height: 'auto',
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  }
};

// Item being dragged over (insertion indicator)
export const dragOverIndicatorVariants = {
  hidden: {
    scaleY: 0,
    opacity: 0
  },
  visible: {
    scaleY: 1,
    opacity: 1,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  }
};

// Reorder animation for list items
export const reorderItemVariants = {
  initial: {
    opacity: 0,
    y: 50
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  exit: {
    opacity: 0,
    y: -50,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeIn
    }
  }
};

// List container for drag reordering
export const reorderListVariants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

// Drop success animation
export const dropSuccessVariants = {
  initial: {
    scale: 1,
    opacity: 1
  },
  success: {
    scale: [1, 1.1, 1],
    opacity: [1, 0.8, 1],
    transition: {
      duration: 0.5,
      ease: tokens.easings.easeInOut
    }
  }
};

// Drop error animation (shake)
export const dropErrorVariants = {
  initial: {
    x: 0
  },
  error: {
    x: [-10, 10, -10, 10, 0],
    transition: {
      duration: 0.4,
      ease: tokens.easings.easeInOut
    }
  }
};

// Drag handle animation
export const dragHandleVariants = {
  rest: {
    opacity: 0.5,
    scale: 1,
    transition: {
      duration: 0.2
    }
  },
  hover: {
    opacity: 1,
    scale: 1.1,
    transition: {
      duration: 0.2
    }
  }
};

// Upload zone animation
export const uploadZoneVariants = {
  idle: {
    borderStyle: 'dashed',
    borderColor: 'rgba(0, 0, 0, 0.2)',
    backgroundColor: 'transparent',
    scale: 1
  },
  dragOver: {
    borderStyle: 'solid',
    borderColor: 'currentColor',
    backgroundColor: 'rgba(99, 102, 241, 0.05)',
    scale: 1.02,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  uploading: {
    borderStyle: 'solid',
    borderColor: 'currentColor',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    scale: 1,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  success: {
    borderStyle: 'solid',
    borderColor: '#22C55E',
    backgroundColor: 'rgba(34, 197, 94, 0.05)',
    scale: 1,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  },
  error: {
    borderStyle: 'solid',
    borderColor: '#EF4444',
    backgroundColor: 'rgba(239, 68, 68, 0.05)',
    scale: 1,
    transition: {
      duration: 0.3,
      ease: tokens.easings.easeOut
    }
  }
};

// File preview animation
export const filePreviewVariants = {
  hidden: {
    opacity: 0,
    scale: 0.8,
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
    scale: 0.8,
    y: -20,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeIn
    }
  }
};

// Sortable item animation
export const sortableItemVariants = {
  idle: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  sorting: {
    scale: 0.95,
    opacity: 0.7,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  }
};

// Keyframes for drag pulse effect
export const dragPulseKeyframes = `
  @keyframes dragPulse {
    0% {
      box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.7);
    }
    70% {
      box-shadow: 0 0 0 10px rgba(99, 102, 241, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(99, 102, 241, 0);
    }
  }
`;

// Spring configuration for drag
export const dragSpring = {
  type: 'spring',
  stiffness: 500,
  damping: 30
};

// Layout transition for reordering
export const layoutTransition = {
  type: 'spring',
  stiffness: 350,
  damping: 25
};

/**
 * Drag constraints helper
 */
export const createDragConstraints = (containerRef) => ({
  top: 0,
  left: 0,
  right: containerRef?.current?.offsetWidth || 0,
  bottom: containerRef?.current?.offsetHeight || 0
});

/**
 * Custom drag transition
 */
export const createDragTransition = (duration = 0.2) => ({
  duration,
  ease: tokens.easings.easeOut
});

export default {
  draggableVariants,
  dropZoneVariants,
  dragGhostVariants,
  dragOverIndicatorVariants,
  reorderItemVariants,
  reorderListVariants,
  dropSuccessVariants,
  dropErrorVariants,
  dragHandleVariants,
  uploadZoneVariants,
  filePreviewVariants,
  sortableItemVariants,
  dragSpring,
  layoutTransition,
  createDragConstraints,
  createDragTransition,
  dragPulseKeyframes
};
