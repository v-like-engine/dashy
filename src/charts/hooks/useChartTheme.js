import { useMemo } from 'react';
import { getThemeColors } from '../utils/colorUtils';

/**
 * useChartTheme - Hook for managing chart themes
 * Integrates with Agent 4's theme system
 */
const useChartTheme = (themeName = 'light', customTheme = {}) => {
  const theme = useMemo(() => {
    const baseTheme = getThemeColors(themeName);
    return {
      ...baseTheme,
      ...customTheme,
    };
  }, [themeName, customTheme]);

  const getChartColors = useMemo(() => {
    return {
      text: theme.text,
      background: theme.background,
      surface: theme.surface,
      border: theme.border,
      shadow: theme.shadow,
      grid: theme.border,
      axis: theme.textSecondary,
      tooltip: {
        background: 'rgba(0, 0, 0, 0.8)',
        text: '#FFFFFF',
        border: 'rgba(255, 255, 255, 0.2)',
      },
    };
  }, [theme]);

  return { theme, chartColors: getChartColors };
};

export default useChartTheme;
