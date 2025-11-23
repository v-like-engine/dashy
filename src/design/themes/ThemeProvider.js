/**
 * Theme Provider - Manages theme state and switching
 * Provides theme context to all components
 */

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { ThemeProvider as StyledThemeProvider, createGlobalStyle } from 'styled-components';
import { themes } from '../system/colors';
import { fontFamilies, googleFontsUrl } from '../system/typography';
import { tokens } from '../system/tokens';

// Create theme context
const ThemeContext = createContext();

// Available theme keys
export const THEME_KEYS = {
  LIGHT: 'light',
  DARK: 'dark',
  COSMIC: 'cosmic',
  SUNSET: 'sunset',
  OCEAN: 'ocean'
};

// Theme display names
export const THEME_NAMES = {
  [THEME_KEYS.LIGHT]: 'Light',
  [THEME_KEYS.DARK]: 'Dark',
  [THEME_KEYS.COSMIC]: 'Cosmic',
  [THEME_KEYS.SUNSET]: 'Sunset',
  [THEME_KEYS.OCEAN]: 'Ocean'
};

// Local storage key
const THEME_STORAGE_KEY = 'dashy-theme-preference';

// Global styles with smooth theme transitions
const GlobalStyles = createGlobalStyle`
  /* Import Google Fonts */
  @import url('${googleFontsUrl}');

  /* CSS Reset and Base Styles */
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    font-family: ${fontFamilies.primary};
    background: ${props => props.theme.background.primary};
    color: ${props => props.theme.text.primary};
    transition: background ${tokens.transitions.normal} ${tokens.easings.easeInOut},
                color ${tokens.transitions.normal} ${tokens.easings.easeInOut};
    overflow-x: hidden;
  }

  /* Smooth scrolling */
  html {
    scroll-behavior: smooth;
  }

  /* Custom scrollbar styles */
  ::-webkit-scrollbar {
    width: 12px;
    height: 12px;
  }

  ::-webkit-scrollbar-track {
    background: ${props => props.theme.background.secondary};
  }

  ::-webkit-scrollbar-thumb {
    background: ${props => props.theme.primary[400]};
    border-radius: 6px;
    border: 2px solid ${props => props.theme.background.secondary};
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${props => props.theme.primary[500]};
  }

  /* Selection styles */
  ::selection {
    background: ${props => props.theme.primary[500]};
    color: ${props => props.theme.text.inverse};
  }

  ::-moz-selection {
    background: ${props => props.theme.primary[500]};
    color: ${props => props.theme.text.inverse};
  }

  /* Focus visible styles */
  :focus-visible {
    outline: 2px solid ${props => props.theme.primary[500]};
    outline-offset: 2px;
  }

  /* Remove default button styles */
  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    background: none;
  }

  /* Remove default input styles */
  input, textarea, select {
    font-family: inherit;
  }

  /* Remove default link styles */
  a {
    color: inherit;
    text-decoration: none;
  }

  /* Headings */
  h1, h2, h3, h4, h5, h6 {
    font-family: ${fontFamilies.heading};
    font-weight: ${tokens.fontWeights.bold};
  }

  /* Code blocks */
  code, pre {
    font-family: ${fontFamilies.mono};
  }

  /* Accessibility: Respect prefers-reduced-motion */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

/**
 * Custom hook to use theme context
 */
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

/**
 * Theme Provider Component
 */
export const ThemeProvider = ({ children, defaultTheme = THEME_KEYS.LIGHT }) => {
  // Initialize theme from localStorage or use default
  const [currentThemeKey, setCurrentThemeKey] = useState(() => {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      return stored && Object.values(THEME_KEYS).includes(stored) ? stored : defaultTheme;
    } catch {
      return defaultTheme;
    }
  });

  // Get the actual theme object
  const theme = useMemo(() => themes[currentThemeKey], [currentThemeKey]);

  // Save theme preference to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, currentThemeKey);
    } catch (error) {
      console.warn('Failed to save theme preference:', error);
    }
  }, [currentThemeKey]);

  // Add theme class to body for CSS variables
  useEffect(() => {
    document.body.setAttribute('data-theme', currentThemeKey);
  }, [currentThemeKey]);

  // Theme switching function
  const setTheme = (themeKey) => {
    if (Object.values(THEME_KEYS).includes(themeKey)) {
      setCurrentThemeKey(themeKey);
    } else {
      console.warn(`Invalid theme key: ${themeKey}`);
    }
  };

  // Toggle between light and dark
  const toggleTheme = () => {
    setCurrentThemeKey(prev =>
      prev === THEME_KEYS.LIGHT ? THEME_KEYS.DARK : THEME_KEYS.LIGHT
    );
  };

  // Cycle through all themes
  const cycleTheme = () => {
    const themeKeys = Object.values(THEME_KEYS);
    const currentIndex = themeKeys.indexOf(currentThemeKey);
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    setCurrentThemeKey(themeKeys[nextIndex]);
  };

  // Check if current theme is dark
  const isDark = useMemo(() =>
    currentThemeKey === THEME_KEYS.DARK ||
    currentThemeKey === THEME_KEYS.COSMIC ||
    currentThemeKey === THEME_KEYS.SUNSET ||
    currentThemeKey === THEME_KEYS.OCEAN,
    [currentThemeKey]
  );

  // Check if current theme is a fancy theme
  const isFancy = useMemo(() =>
    currentThemeKey === THEME_KEYS.COSMIC ||
    currentThemeKey === THEME_KEYS.SUNSET ||
    currentThemeKey === THEME_KEYS.OCEAN,
    [currentThemeKey]
  );

  // Context value
  const contextValue = useMemo(() => ({
    currentTheme: currentThemeKey,
    themeName: THEME_NAMES[currentThemeKey],
    setTheme,
    toggleTheme,
    cycleTheme,
    isDark,
    isFancy,
    availableThemes: THEME_KEYS,
    themeNames: THEME_NAMES
  }), [currentThemeKey, isDark, isFancy]);

  return (
    <ThemeContext.Provider value={contextValue}>
      <StyledThemeProvider theme={theme}>
        <GlobalStyles />
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
