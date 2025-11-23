/**
 * Theme Switcher Component - Beautiful theme switching UI
 * Features sun/moon toggle and dropdown for all themes
 */

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme, THEME_KEYS, THEME_NAMES } from './ThemeProvider';
import { spacing } from '../system/spacing';
import { borderRadius } from '../system/borders';
import { shadows, elevatedShadows } from '../system/shadows';
import { tokens } from '../system/tokens';

// Styled components
const SwitcherContainer = styled.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: ${spacing[2]};
`;

const ToggleButton = styled(motion.button)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: ${borderRadius.lg};
  background: ${props => props.theme.surface.light};
  border: 1px solid ${props => props.theme.border.medium};
  color: ${props => props.theme.text.primary};
  cursor: pointer;
  transition: all ${tokens.transitions.fast} ${tokens.easings.easeInOut};
  box-shadow: ${shadows.sm};

  &:hover {
    background: ${props => props.theme.surface.medium};
    box-shadow: ${shadows.md};
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
    box-shadow: ${shadows.xs};
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;

const ThemeDropdown = styled(motion.div)`
  position: absolute;
  top: calc(100% + ${spacing[2]});
  right: 0;
  min-width: 180px;
  background: ${props => props.theme.background.elevated};
  border: 1px solid ${props => props.theme.border.medium};
  border-radius: ${borderRadius.lg};
  box-shadow: ${elevatedShadows.dropdown.menu};
  overflow: hidden;
  z-index: ${tokens.zIndex.dropdown};
`;

const ThemeOption = styled(motion.button)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: ${spacing[3]} ${spacing[4]};
  background: transparent;
  border: none;
  color: ${props => props.theme.text.primary};
  font-size: 14px;
  font-weight: ${props => props.isActive ? tokens.fontWeights.semiBold : tokens.fontWeights.regular};
  cursor: pointer;
  transition: all ${tokens.transitions.fast} ${tokens.easings.easeInOut};

  &:hover {
    background: ${props => props.theme.background.hover};
  }

  &:not(:last-child) {
    border-bottom: 1px solid ${props => props.theme.border.light};
  }
`;

const ThemeIndicator = styled.span`
  display: inline-flex;
  width: 16px;
  height: 16px;
  border-radius: ${borderRadius.circle};
  background: ${props => props.color};
  border: 2px solid ${props => props.theme.border.medium};
  margin-left: ${spacing[2]};
`;

const Checkmark = styled(motion.span)`
  color: ${props => props.theme.primary[500]};
  font-weight: ${tokens.fontWeights.bold};
`;

// Sun icon
const SunIcon = () => (
  <motion.svg
    initial={{ rotate: -90, scale: 0 }}
    animate={{ rotate: 0, scale: 1 }}
    exit={{ rotate: 90, scale: 0 }}
    transition={{ duration: 0.2 }}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </motion.svg>
);

// Moon icon
const MoonIcon = () => (
  <motion.svg
    initial={{ rotate: 90, scale: 0 }}
    animate={{ rotate: 0, scale: 1 }}
    exit={{ rotate: -90, scale: 0 }}
    transition={{ duration: 0.2 }}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </motion.svg>
);

// Theme color indicators
const themeColors = {
  [THEME_KEYS.LIGHT]: '#6366F1',
  [THEME_KEYS.DARK]: '#A78BFA',
  [THEME_KEYS.COSMIC]: '#8B5CF6',
  [THEME_KEYS.SUNSET]: '#F97316',
  [THEME_KEYS.OCEAN]: '#06B6D4'
};

/**
 * Theme Switcher Component
 */
export const ThemeSwitcher = ({ showDropdown = true, className }) => {
  const { currentTheme, setTheme, toggleTheme, isDark, availableThemes, themeNames } = useTheme();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleToggle = () => {
    if (showDropdown) {
      setIsDropdownOpen(!isDropdownOpen);
    } else {
      toggleTheme();
    }
  };

  const handleThemeSelect = (themeKey) => {
    setTheme(themeKey);
    setIsDropdownOpen(false);
  };

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (isDropdownOpen && !event.target.closest('[data-theme-switcher]')) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDropdownOpen]);

  return (
    <SwitcherContainer data-theme-switcher className={className}>
      <ToggleButton
        onClick={handleToggle}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      >
        <AnimatePresence mode="wait">
          {isDark ? <MoonIcon key="moon" /> : <SunIcon key="sun" />}
        </AnimatePresence>
      </ToggleButton>

      {showDropdown && (
        <AnimatePresence>
          {isDropdownOpen && (
            <ThemeDropdown
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: tokens.easings.easeOut }}
            >
              {Object.values(availableThemes).map((themeKey) => (
                <ThemeOption
                  key={themeKey}
                  onClick={() => handleThemeSelect(themeKey)}
                  isActive={currentTheme === themeKey}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>{themeNames[themeKey]}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: spacing[2] }}>
                    {currentTheme === themeKey && (
                      <Checkmark
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      >
                        ✓
                      </Checkmark>
                    )}
                    <ThemeIndicator color={themeColors[themeKey]} />
                  </div>
                </ThemeOption>
              ))}
            </ThemeDropdown>
          )}
        </AnimatePresence>
      )}
    </SwitcherContainer>
  );
};

/**
 * Simple Toggle Button (without dropdown)
 */
export const SimpleThemeToggle = ({ className }) => {
  return <ThemeSwitcher showDropdown={false} className={className} />;
};

export default ThemeSwitcher;
