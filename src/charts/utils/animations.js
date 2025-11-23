/**
 * Animation utilities for charts
 * Provides easing functions and animation helpers
 */

/**
 * Easing functions for smooth animations
 */
export const easing = {
  // No easing, no acceleration
  linear: (t) => t,

  // Accelerating from zero velocity
  easeInQuad: (t) => t * t,
  easeInCubic: (t) => t * t * t,
  easeInQuart: (t) => t * t * t * t,
  easeInQuint: (t) => t * t * t * t * t,

  // Decelerating to zero velocity
  easeOutQuad: (t) => t * (2 - t),
  easeOutCubic: (t) => (--t) * t * t + 1,
  easeOutQuart: (t) => 1 - (--t) * t * t * t,
  easeOutQuint: (t) => 1 + (--t) * t * t * t * t,

  // Acceleration until halfway, then deceleration
  easeInOutQuad: (t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t),
  easeInOutCubic: (t) =>
    t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
  easeInOutQuart: (t) =>
    t < 0.5 ? 8 * t * t * t * t : 1 - 8 * (--t) * t * t * t,
  easeInOutQuint: (t) =>
    t < 0.5 ? 16 * t * t * t * t * t : 1 + 16 * (--t) * t * t * t * t,

  // Elastic and bounce effects
  easeInElastic: (t) => {
    if (t === 0 || t === 1) return t;
    const p = 0.3;
    const s = p / 4;
    return -(Math.pow(2, 10 * (t -= 1)) * Math.sin(((t - s) * (2 * Math.PI)) / p));
  },
  easeOutElastic: (t) => {
    if (t === 0 || t === 1) return t;
    const p = 0.3;
    const s = p / 4;
    return Math.pow(2, -10 * t) * Math.sin(((t - s) * (2 * Math.PI)) / p) + 1;
  },
  easeInOutElastic: (t) => {
    if (t === 0 || t === 1) return t;
    const p = 0.45;
    const s = p / 4;
    t = t * 2 - 1;
    if (t < 0) {
      return -0.5 * (Math.pow(2, 10 * t) * Math.sin(((t - s) * (2 * Math.PI)) / p));
    }
    return 0.5 * Math.pow(2, -10 * t) * Math.sin(((t - s) * (2 * Math.PI)) / p) + 1;
  },

  easeOutBounce: (t) => {
    if (t < 1 / 2.75) {
      return 7.5625 * t * t;
    } else if (t < 2 / 2.75) {
      return 7.5625 * (t -= 1.5 / 2.75) * t + 0.75;
    } else if (t < 2.5 / 2.75) {
      return 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375;
    } else {
      return 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
    }
  },
};

/**
 * Default animation configuration
 */
export const animationConfig = {
  duration: 600,
  easing: easing.easeInOutCubic,
  stagger: 50, // ms delay between elements
};

/**
 * Spring animation configuration for smooth, bouncy transitions
 */
export const springConfig = {
  tension: 280,
  friction: 60,
  mass: 1,
};

/**
 * Animation variants for Framer Motion
 */
export const motionVariants = {
  // Fade in/out
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },

  // Scale in/out
  scaleIn: {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0, opacity: 0 },
  },

  // Slide from bottom
  slideUp: {
    initial: { y: 20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: 20, opacity: 0 },
  },

  // Sector hover effect
  sectorHover: {
    rest: { scale: 1, opacity: 1 },
    hover: {
      scale: 1.05,
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
    tap: { scale: 0.98 },
  },

  // Stagger children
  staggerContainer: {
    animate: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  },

  // Label animation
  label: {
    initial: { scale: 0, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 20,
      },
    },
    exit: { scale: 0, opacity: 0 },
  },
};

/**
 * Transition configurations for Framer Motion
 */
export const transitions = {
  smooth: {
    type: 'spring',
    stiffness: 300,
    damping: 30,
  },

  bouncy: {
    type: 'spring',
    stiffness: 400,
    damping: 15,
  },

  slow: {
    type: 'spring',
    stiffness: 100,
    damping: 20,
  },

  quick: {
    duration: 0.2,
    ease: 'easeOut',
  },

  fade: {
    duration: 0.3,
    ease: 'easeInOut',
  },
};

/**
 * Request animation frame helper for manual animations
 * @param {Function} callback - Function to call on each frame
 * @param {number} duration - Duration in ms
 * @param {Function} easingFn - Easing function
 */
export const animate = (callback, duration = 600, easingFn = easing.easeInOutCubic) => {
  const startTime = performance.now();
  let animationFrameId;

  const step = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easingFn(progress);

    callback(easedProgress);

    if (progress < 1) {
      animationFrameId = requestAnimationFrame(step);
    }
  };

  animationFrameId = requestAnimationFrame(step);

  // Return cancel function
  return () => cancelAnimationFrame(animationFrameId);
};

/**
 * Stagger animation helper
 * @param {Array} items - Items to animate
 * @param {Function} callback - Function to call for each item
 * @param {number} stagger - Delay between items in ms
 * @param {number} duration - Duration of each animation
 */
export const staggerAnimate = (items, callback, stagger = 50, duration = 600) => {
  const cancellers = [];

  items.forEach((item, index) => {
    const delay = index * stagger;
    const timeoutId = setTimeout(() => {
      const cancel = animate(
        (progress) => callback(item, index, progress),
        duration
      );
      cancellers.push(cancel);
    }, delay);

    cancellers.push(() => clearTimeout(timeoutId));
  });

  // Return cancel function
  return () => cancellers.forEach((cancel) => cancel());
};

/**
 * Value interpolation
 * @param {number} start - Start value
 * @param {number} end - End value
 * @param {number} progress - Progress (0-1)
 * @returns {number} Interpolated value
 */
export const interpolate = (start, end, progress) => {
  return start + (end - start) * progress;
};

/**
 * Create a smooth transition for SVG path morphing
 * @param {string} fromPath - Starting path
 * @param {string} toPath - Ending path
 * @param {number} progress - Progress (0-1)
 * @returns {string} Interpolated path
 */
export const interpolatePath = (fromPath, toPath, progress) => {
  // This is a simplified version - for production, use a library like flubber
  // For now, we'll just switch at 50%
  return progress < 0.5 ? fromPath : toPath;
};
