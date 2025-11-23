/**
 * Button Component - Premium styled buttons
 * Variants: primary, secondary, outline, ghost, icon
 */

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { spacing } from '../system/spacing';
import { borderRadius } from '../system/borders';
import { typeStyles } from '../system/typography';
import { tokens } from '../system/tokens';
import { primaryButtonVariants, secondaryButtonVariants, iconButtonVariants, fabVariants } from '../animations/buttonAnimations';

// Base button styles
const BaseButton = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${spacing[2]};
  border: none;
  cursor: pointer;
  font-family: ${typeStyles.buttonMedium.fontFamily};
  font-weight: ${typeStyles.buttonMedium.fontWeight};
  letter-spacing: ${typeStyles.buttonMedium.letterSpacing};
  transition: all ${tokens.transitions.fast} ${tokens.easings.easeInOut};
  position: relative;
  overflow: hidden;
  user-select: none;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }

  &:focus-visible {
    outline: 2px solid ${props => props.theme.primary[500]};
    outline-offset: 2px;
  }
`;

// Primary button
const PrimaryButtonStyled = styled(BaseButton)`
  background: ${props => props.theme.primary[500]};
  color: ${props => props.theme.text.inverse};
  padding: ${props => {
    if (props.size === 'small') return `${spacing[2]} ${spacing[4]}`;
    if (props.size === 'large') return `${spacing[4]} ${spacing[8]}`;
    return `${spacing[3]} ${spacing[6]}`;
  }};
  border-radius: ${props => {
    if (props.size === 'small') return borderRadius.md;
    if (props.size === 'large') return borderRadius.xl;
    return borderRadius.lg;
  }};
  font-size: ${props => {
    if (props.size === 'small') return typeStyles.buttonSmall.fontSize;
    if (props.size === 'large') return typeStyles.buttonLarge.fontSize;
    return typeStyles.buttonMedium.fontSize;
  }};

  &:hover:not(:disabled) {
    background: ${props => props.theme.primary[600]};
  }

  &:active:not(:disabled) {
    background: ${props => props.theme.primary[700]};
  }
`;

// Secondary button
const SecondaryButtonStyled = styled(BaseButton)`
  background: ${props => props.theme.surface.light};
  color: ${props => props.theme.text.primary};
  border: 1px solid ${props => props.theme.border.medium};
  padding: ${props => {
    if (props.size === 'small') return `${spacing[2]} ${spacing[4]}`;
    if (props.size === 'large') return `${spacing[4]} ${spacing[8]}`;
    return `${spacing[3]} ${spacing[6]}`;
  }};
  border-radius: ${props => {
    if (props.size === 'small') return borderRadius.md;
    if (props.size === 'large') return borderRadius.xl;
    return borderRadius.lg;
  }};
  font-size: ${props => {
    if (props.size === 'small') return typeStyles.buttonSmall.fontSize;
    if (props.size === 'large') return typeStyles.buttonLarge.fontSize;
    return typeStyles.buttonMedium.fontSize;
  }};

  &:hover:not(:disabled) {
    background: ${props => props.theme.surface.medium};
    border-color: ${props => props.theme.border.dark};
  }

  &:active:not(:disabled) {
    background: ${props => props.theme.surface.dark};
  }
`;

// Outline button
const OutlineButtonStyled = styled(BaseButton)`
  background: transparent;
  color: ${props => props.theme.primary[500]};
  border: 2px solid ${props => props.theme.primary[500]};
  padding: ${props => {
    if (props.size === 'small') return `${spacing[2]} ${spacing[4]}`;
    if (props.size === 'large') return `${spacing[4]} ${spacing[8]}`;
    return `${spacing[3]} ${spacing[6]}`;
  }};
  border-radius: ${props => {
    if (props.size === 'small') return borderRadius.md;
    if (props.size === 'large') return borderRadius.xl;
    return borderRadius.lg;
  }};
  font-size: ${props => {
    if (props.size === 'small') return typeStyles.buttonSmall.fontSize;
    if (props.size === 'large') return typeStyles.buttonLarge.fontSize;
    return typeStyles.buttonMedium.fontSize;
  }};

  &:hover:not(:disabled) {
    background: ${props => props.theme.primary[500]};
    color: ${props => props.theme.text.inverse};
  }

  &:active:not(:disabled) {
    background: ${props => props.theme.primary[600]};
  }
`;

// Ghost button
const GhostButtonStyled = styled(BaseButton)`
  background: transparent;
  color: ${props => props.theme.text.primary};
  border: none;
  padding: ${props => {
    if (props.size === 'small') return `${spacing[2]} ${spacing[4]}`;
    if (props.size === 'large') return `${spacing[4]} ${spacing[8]}`;
    return `${spacing[3]} ${spacing[6]}`;
  }};
  border-radius: ${props => {
    if (props.size === 'small') return borderRadius.md;
    if (props.size === 'large') return borderRadius.xl;
    return borderRadius.lg;
  }};
  font-size: ${props => {
    if (props.size === 'small') return typeStyles.buttonSmall.fontSize;
    if (props.size === 'large') return typeStyles.buttonLarge.fontSize;
    return typeStyles.buttonMedium.fontSize;
  }};

  &:hover:not(:disabled) {
    background: ${props => props.theme.background.hover};
  }

  &:active:not(:disabled) {
    background: ${props => props.theme.surface.medium};
  }
`;

// Icon button
const IconButtonStyled = styled(BaseButton)`
  background: ${props => props.theme.surface.light};
  color: ${props => props.theme.text.primary};
  border: 1px solid ${props => props.theme.border.medium};
  padding: ${props => {
    if (props.size === 'small') return spacing[2];
    if (props.size === 'large') return spacing[4];
    return spacing[3];
  }};
  border-radius: ${borderRadius.lg};
  width: ${props => {
    if (props.size === 'small') return '32px';
    if (props.size === 'large') return '48px';
    return '40px';
  }};
  height: ${props => {
    if (props.size === 'small') return '32px';
    if (props.size === 'large') return '48px';
    return '40px';
  }};

  &:hover:not(:disabled) {
    background: ${props => props.theme.surface.medium};
    border-color: ${props => props.theme.border.dark};
  }

  &:active:not(:disabled) {
    background: ${props => props.theme.surface.dark};
  }
`;

// FAB (Floating Action Button)
const FABStyled = styled(BaseButton)`
  background: ${props => props.theme.primary[500]};
  color: ${props => props.theme.text.inverse};
  border-radius: ${borderRadius.full};
  width: 56px;
  height: 56px;
  padding: 0;
  position: fixed;
  bottom: ${spacing[6]};
  right: ${spacing[6]};
  z-index: ${tokens.zIndex.sticky};

  &:hover:not(:disabled) {
    background: ${props => props.theme.primary[600]};
  }

  &:active:not(:disabled) {
    background: ${props => props.theme.primary[700]};
  }
`;

/**
 * Button Component
 */
export const Button = React.forwardRef(({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  onClick,
  type = 'button',
  className,
  leftIcon,
  rightIcon,
  ...props
}, ref) => {
  const getButtonComponent = () => {
    switch (variant) {
      case 'secondary':
        return SecondaryButtonStyled;
      case 'outline':
        return OutlineButtonStyled;
      case 'ghost':
        return GhostButtonStyled;
      case 'icon':
        return IconButtonStyled;
      case 'fab':
        return FABStyled;
      default:
        return PrimaryButtonStyled;
    }
  };

  const getVariants = () => {
    switch (variant) {
      case 'secondary':
      case 'outline':
      case 'ghost':
        return secondaryButtonVariants;
      case 'icon':
        return iconButtonVariants;
      case 'fab':
        return fabVariants;
      default:
        return primaryButtonVariants;
    }
  };

  const ButtonComponent = getButtonComponent();
  const variants = getVariants();

  return (
    <ButtonComponent
      ref={ref}
      size={size}
      disabled={disabled}
      onClick={onClick}
      type={type}
      className={className}
      variants={variants}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      {...props}
    >
      {leftIcon && <span>{leftIcon}</span>}
      {children}
      {rightIcon && <span>{rightIcon}</span>}
    </ButtonComponent>
  );
});

Button.displayName = 'Button';

export default Button;
