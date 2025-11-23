/**
 * Dropdown Component - Elegant dropdown menus
 * Accessible and keyboard navigable
 */

import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { spacing } from '../system/spacing';
import { borderRadius } from '../system/borders';
import { typeStyles } from '../system/typography';
import { tokens } from '../system/tokens';
import { elevatedShadows } from '../system/shadows';

// Dropdown container
const DropdownContainer = styled.div`
  position: relative;
  display: inline-block;
`;

// Dropdown trigger button
const DropdownTrigger = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing[2]};
  padding: ${spacing[3]} ${spacing[4]};
  background: ${props => props.theme.surface.light};
  border: 1px solid ${props => props.theme.border.medium};
  border-radius: ${borderRadius.md};
  color: ${props => props.theme.text.primary};
  font-family: ${typeStyles.bodyMedium.fontFamily};
  font-size: ${typeStyles.bodyMedium.fontSize};
  cursor: pointer;
  transition: all ${tokens.transitions.fast} ${tokens.easings.easeInOut};
  min-width: ${props => props.fullWidth ? '100%' : '150px'};

  &:hover {
    background: ${props => props.theme.surface.medium};
    border-color: ${props => props.theme.border.dark};
  }

  &:focus-visible {
    outline: 2px solid ${props => props.theme.primary[500]};
    outline-offset: 2px;
  }

  svg {
    width: 16px;
    height: 16px;
    transition: transform ${tokens.transitions.fast} ${tokens.easings.easeInOut};
    transform: ${props => props.isOpen ? 'rotate(180deg)' : 'rotate(0deg)'};
  }
`;

// Dropdown menu
const DropdownMenu = styled(motion.div)`
  position: absolute;
  top: calc(100% + ${spacing[2]});
  ${props => props.align === 'right' ? 'right: 0;' : 'left: 0;'}
  min-width: 100%;
  background: ${props => props.theme.background.elevated};
  border: 1px solid ${props => props.theme.border.medium};
  border-radius: ${borderRadius.lg};
  box-shadow: ${elevatedShadows.dropdown.menu};
  overflow: hidden;
  z-index: ${tokens.zIndex.dropdown};
  max-height: 300px;
  overflow-y: auto;

  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: ${props => props.theme.background.secondary};
  }

  &::-webkit-scrollbar-thumb {
    background: ${props => props.theme.primary[400]};
    border-radius: 3px;
  }
`;

// Dropdown item
const DropdownItem = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: ${spacing[3]};
  width: 100%;
  padding: ${spacing[3]} ${spacing[4]};
  background: transparent;
  border: none;
  color: ${props => props.theme.text.primary};
  font-family: ${typeStyles.bodyMedium.fontFamily};
  font-size: ${typeStyles.bodyMedium.fontSize};
  text-align: left;
  cursor: pointer;
  transition: all ${tokens.transitions.fast} ${tokens.easings.easeInOut};

  &:hover {
    background: ${props => props.theme.background.hover};
  }

  &:active {
    background: ${props => props.theme.surface.medium};
  }

  &:not(:last-child) {
    border-bottom: 1px solid ${props => props.theme.border.light};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }

  ${props => props.isSelected && `
    background: ${props.theme.primary[500]}22;
    color: ${props.theme.primary[500]};
    font-weight: ${tokens.fontWeights.medium};
  `}
`;

// Dropdown divider
const DropdownDivider = styled.div`
  height: 1px;
  background: ${props => props.theme.border.medium};
  margin: ${spacing[1]} 0;
`;

// Chevron down icon
const ChevronDownIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

/**
 * Dropdown Component
 */
export const Dropdown = ({
  label,
  options = [],
  value,
  onChange,
  placeholder = 'Select...',
  align = 'left',
  fullWidth = false,
  disabled = false,
  className
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen]);

  const handleSelect = (option) => {
    onChange?.(option);
    setIsOpen(false);
  };

  const selectedOption = options.find(opt => opt.value === value);
  const displayLabel = selectedOption?.label || placeholder;

  return (
    <DropdownContainer ref={dropdownRef} className={className}>
      <DropdownTrigger
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        isOpen={isOpen}
        fullWidth={fullWidth}
        whileHover={{ scale: disabled ? 1 : 1.01 }}
        whileTap={{ scale: disabled ? 1 : 0.99 }}
      >
        <span>{label || displayLabel}</span>
        <ChevronDownIcon />
      </DropdownTrigger>

      <AnimatePresence>
        {isOpen && (
          <DropdownMenu
            align={align}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {options.map((option, index) => {
              if (option.divider) {
                return <DropdownDivider key={`divider-${index}`} />;
              }

              return (
                <DropdownItem
                  key={option.value || index}
                  onClick={() => handleSelect(option)}
                  disabled={option.disabled}
                  isSelected={option.value === value}
                  whileHover={{ x: 4 }}
                >
                  {option.icon && <span>{option.icon}</span>}
                  <span>{option.label}</span>
                </DropdownItem>
              );
            })}
          </DropdownMenu>
        )}
      </AnimatePresence>
    </DropdownContainer>
  );
};

/**
 * Simple Select Component (alternative styling)
 */
export const Select = styled.select`
  width: 100%;
  padding: ${spacing[3]} ${spacing[4]};
  background: ${props => props.theme.background.primary};
  border: 1px solid ${props => props.theme.border.medium};
  border-radius: ${borderRadius.md};
  color: ${props => props.theme.text.primary};
  font-family: ${typeStyles.bodyMedium.fontFamily};
  font-size: ${typeStyles.bodyMedium.fontSize};
  cursor: pointer;
  transition: all ${tokens.transitions.fast} ${tokens.easings.easeInOut};

  &:hover:not(:disabled) {
    border-color: ${props => props.theme.border.dark};
  }

  &:focus {
    outline: none;
    border-color: ${props => props.theme.primary[500]};
    box-shadow: 0 0 0 3px ${props => `${props.theme.primary[500]}33`};
  }

  &:disabled {
    background: ${props => props.theme.background.secondary};
    color: ${props => props.theme.text.disabled};
    cursor: not-allowed;
  }
`;

export default Dropdown;
