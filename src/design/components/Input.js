/**
 * Input Component - Form input fields
 * Variants: text, number, email, password, textarea, color picker
 */

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { spacing } from '../system/spacing';
import { borderRadius } from '../system/borders';
import { typeStyles } from '../system/typography';
import { tokens } from '../system/tokens';
import { shadows } from '../system/shadows';

// Input wrapper
const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing[1.5]};
  width: 100%;
`;

// Label
const Label = styled.label`
  ${typeStyles.labelMedium};
  color: ${props => props.theme.text.secondary};
  font-weight: ${tokens.fontWeights.medium};

  ${props => props.required && `
    &::after {
      content: ' *';
      color: ${props.theme.error[500]};
    }
  `}
`;

// Base input styles
const BaseInput = styled(motion.input)`
  width: 100%;
  padding: ${spacing[3]} ${spacing[4]};
  background: ${props => props.theme.background.primary};
  border: 1px solid ${props => props.error ? props.theme.error[500] : props.theme.border.medium};
  border-radius: ${borderRadius.md};
  color: ${props => props.theme.text.primary};
  font-family: ${typeStyles.bodyMedium.fontFamily};
  font-size: ${typeStyles.bodyMedium.fontSize};
  transition: all ${tokens.transitions.fast} ${tokens.easings.easeInOut};

  &::placeholder {
    color: ${props => props.theme.text.tertiary};
  }

  &:hover:not(:disabled) {
    border-color: ${props => props.error ? props.theme.error[600] : props.theme.border.dark};
  }

  &:focus {
    outline: none;
    border-color: ${props => props.error ? props.theme.error[500] : props.theme.primary[500]};
    box-shadow: 0 0 0 3px ${props => props.error ?
      `${props.theme.error[500]}33` :
      `${props.theme.primary[500]}33`};
  }

  &:disabled {
    background: ${props => props.theme.background.secondary};
    color: ${props => props.theme.text.disabled};
    cursor: not-allowed;
  }

  ${props => props.size === 'small' && `
    padding: ${spacing[2]} ${spacing[3]};
    font-size: ${typeStyles.bodySmall.fontSize};
  `}

  ${props => props.size === 'large' && `
    padding: ${spacing[4]} ${spacing[5]};
    font-size: ${typeStyles.bodyLarge.fontSize};
  `}
`;

// Textarea
const TextArea = styled(BaseInput).attrs({ as: 'textarea' })`
  resize: vertical;
  min-height: 100px;
  font-family: ${typeStyles.bodyMedium.fontFamily};
`;

// Input with icon wrapper
const InputWithIconWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const InputWithIconStyled = styled(BaseInput)`
  padding-left: ${props => props.hasLeftIcon ? spacing[10] : spacing[4]};
  padding-right: ${props => props.hasRightIcon ? spacing[10] : spacing[4]};
`;

const IconWrapper = styled.div`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${props => props.position === 'left' ? `left: ${spacing[3]};` : `right: ${spacing[3]};`}
  color: ${props => props.theme.text.tertiary};
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
`;

// Helper text
const HelperText = styled.span`
  ${typeStyles.caption};
  color: ${props => props.error ? props.theme.error[500] : props.theme.text.tertiary};
  margin-top: ${spacing[1]};
`;

// Color input
const ColorInputWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing[3]};
`;

const ColorPreview = styled.div`
  width: 40px;
  height: 40px;
  border-radius: ${borderRadius.md};
  background: ${props => props.color};
  border: 2px solid ${props => props.theme.border.medium};
  cursor: pointer;
  transition: all ${tokens.transitions.fast} ${tokens.easings.easeInOut};

  &:hover {
    transform: scale(1.05);
    box-shadow: ${shadows.md};
  }
`;

const ColorInput = styled.input.attrs({ type: 'color' })`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
`;

const ColorValue = styled.input`
  flex: 1;
  padding: ${spacing[3]} ${spacing[4]};
  background: ${props => props.theme.background.primary};
  border: 1px solid ${props => props.theme.border.medium};
  border-radius: ${borderRadius.md};
  color: ${props => props.theme.text.primary};
  font-family: ${typeStyles.bodyMedium.fontFamily};
  font-size: ${typeStyles.bodyMedium.fontSize};
  text-transform: uppercase;

  &:focus {
    outline: none;
    border-color: ${props => props.theme.primary[500]};
    box-shadow: 0 0 0 3px ${props => `${props.theme.primary[500]}33`};
  }
`;

/**
 * Input Component
 */
export const Input = React.forwardRef(({
  label,
  type = 'text',
  size = 'medium',
  error,
  helperText,
  required,
  disabled,
  placeholder,
  leftIcon,
  rightIcon,
  className,
  ...props
}, ref) => {
  const hasIcon = leftIcon || rightIcon;

  const renderInput = () => {
    if (type === 'textarea') {
      return (
        <TextArea
          ref={ref}
          size={size}
          error={error}
          disabled={disabled}
          placeholder={placeholder}
          {...props}
        />
      );
    }

    if (hasIcon) {
      return (
        <InputWithIconWrapper>
          {leftIcon && (
            <IconWrapper position="left">
              {leftIcon}
            </IconWrapper>
          )}
          <InputWithIconStyled
            ref={ref}
            type={type}
            size={size}
            error={error}
            disabled={disabled}
            placeholder={placeholder}
            hasLeftIcon={!!leftIcon}
            hasRightIcon={!!rightIcon}
            {...props}
          />
          {rightIcon && (
            <IconWrapper position="right">
              {rightIcon}
            </IconWrapper>
          )}
        </InputWithIconWrapper>
      );
    }

    return (
      <BaseInput
        ref={ref}
        type={type}
        size={size}
        error={error}
        disabled={disabled}
        placeholder={placeholder}
        {...props}
      />
    );
  };

  return (
    <InputWrapper className={className}>
      {label && (
        <Label required={required}>
          {label}
        </Label>
      )}
      {renderInput()}
      {(helperText || error) && (
        <HelperText error={error}>
          {error || helperText}
        </HelperText>
      )}
    </InputWrapper>
  );
});

Input.displayName = 'Input';

/**
 * Color Picker Component
 */
export const ColorPicker = ({ label, value, onChange, className }) => {
  const [colorValue, setColorValue] = useState(value || '#6366F1');

  const handleColorChange = (e) => {
    const newColor = e.target.value;
    setColorValue(newColor);
    if (onChange) onChange(newColor);
  };

  const handleTextChange = (e) => {
    const newColor = e.target.value;
    if (/^#[0-9A-F]{6}$/i.test(newColor)) {
      setColorValue(newColor);
      if (onChange) onChange(newColor);
    }
  };

  return (
    <InputWrapper className={className}>
      {label && <Label>{label}</Label>}
      <ColorInputWrapper>
        <label>
          <ColorPreview color={colorValue} />
          <ColorInput
            value={colorValue}
            onChange={handleColorChange}
          />
        </label>
        <ColorValue
          value={colorValue}
          onChange={handleTextChange}
          placeholder="#000000"
          maxLength={7}
        />
      </ColorInputWrapper>
    </InputWrapper>
  );
};

export default Input;
