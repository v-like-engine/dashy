import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * useChartResize - Hook for responsive chart sizing
 * Monitors container size and provides dimensions for charts
 */
const useChartResize = () => {
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const updateDimensions = useCallback(() => {
    if (containerRef.current) {
      const { width, height } = containerRef.current.getBoundingClientRect();
      setDimensions({ width, height });
    }
  }, []);

  useEffect(() => {
    // Initial measurement
    updateDimensions();

    // Create ResizeObserver for efficient monitoring
    const resizeObserver = new ResizeObserver(() => {
      updateDimensions();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // Fallback to window resize event
    window.addEventListener('resize', updateDimensions);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateDimensions);
    };
  }, [updateDimensions]);

  return { containerRef, dimensions };
};

export default useChartResize;
