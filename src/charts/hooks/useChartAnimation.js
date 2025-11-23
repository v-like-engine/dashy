import { useState, useEffect, useCallback } from 'react';
import { animate, easing } from '../utils/animations';

/**
 * useChartAnimation - Hook for managing chart animations
 * Provides smooth enter/exit animations for chart data
 */
const useChartAnimation = (data, duration = 600) => {
  const [animatedData, setAnimatedData] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (!data || data.length === 0) {
      setAnimatedData([]);
      return;
    }

    setIsAnimating(true);

    // Animate data values from 0 to their actual values
    const cancel = animate(
      (progress) => {
        const easedProgress = easing.easeOutCubic(progress);
        const newData = data.map((item) => {
          if (typeof item === 'number') {
            return item * easedProgress;
          } else if (item.value !== undefined) {
            return {
              ...item,
              value: item.value * easedProgress,
            };
          }
          return item;
        });
        setAnimatedData(newData);
      },
      duration,
      easing.easeOutCubic
    );

    const timeout = setTimeout(() => {
      setIsAnimating(false);
      setAnimatedData(data);
    }, duration);

    return () => {
      cancel();
      clearTimeout(timeout);
    };
  }, [data, duration]);

  return { animatedData, isAnimating };
};

export default useChartAnimation;
