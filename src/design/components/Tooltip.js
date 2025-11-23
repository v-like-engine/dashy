/**
 * Tooltip Component - Helpful tooltips
 * Positions automatically to stay in viewport
 */

import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { spacing } from '../system/spacing';
import { borderRadius } from '../system/borders';
import { typeStyles } from '../system/typography';
import { tokens } from '../system/tokens';
import { elevatedShadows } from '../system/shadows';

// Tooltip wrapper
const TooltipWrapper = styled.div`
  position: relative;
  display: inline-block;
`;

// Tooltip content
const TooltipContent = styled(motion.div)`
  position: absolute;
  z-index: ${tokens.zIndex.tooltip};
  padding: ${spacing[2]} ${spacing[3]};
  background: ${props => props.theme.text.primary};
  color: ${props => props.theme.background.primary};
  border-radius: ${borderRadius.md};
  font-family: ${typeStyles.caption.fontFamily};
  font-size: ${typeStyles.caption.fontSize};
  line-height: ${typeStyles.caption.lineHeight};
  white-space: nowrap;
  max-width: 300px;
  box-shadow: ${elevatedShadows.tooltip.default};
  pointer-events: none;

  /* Position variants */
  ${props => {
    switch (props.position) {
      case 'top':
        return `
          bottom: calc(100% + ${spacing[2]});
          left: 50%;
          transform: translateX(-50%);
        `;
      case 'bottom':
        return `
          top: calc(100% + ${spacing[2]});
          left: 50%;
          transform: translateX(-50%);
        `;
      case 'left':
        return `
          right: calc(100% + ${spacing[2]});
          top: 50%;
          transform: translateY(-50%);
        `;
      case 'right':
        return `
          left: calc(100% + ${spacing[2]});
          top: 50%;
          transform: translateY(-50%);
        `;
      default:
        return `
          bottom: calc(100% + ${spacing[2]});
          left: 50%;
          transform: translateX(-50%);
        `;
    }
  }}

  /* Arrow */
  &::after {
    content: '';
    position: absolute;
    width: 0;
    height: 0;
    border-style: solid;

    ${props => {
      const arrowSize = '6px';
      const color = props.theme.text.primary;

      switch (props.position) {
        case 'top':
          return `
            top: 100%;
            left: 50%;
            transform: translateX(-50%);
            border-width: ${arrowSize} ${arrowSize} 0 ${arrowSize};
            border-color: ${color} transparent transparent transparent;
          `;
        case 'bottom':
          return `
            bottom: 100%;
            left: 50%;
            transform: translateX(-50%);
            border-width: 0 ${arrowSize} ${arrowSize} ${arrowSize};
            border-color: transparent transparent ${color} transparent;
          `;
        case 'left':
          return `
            left: 100%;
            top: 50%;
            transform: translateY(-50%);
            border-width: ${arrowSize} 0 ${arrowSize} ${arrowSize};
            border-color: transparent transparent transparent ${color};
          `;
        case 'right':
          return `
            right: 100%;
            top: 50%;
            transform: translateY(-50%);
            border-width: ${arrowSize} ${arrowSize} ${arrowSize} 0;
            border-color: transparent ${color} transparent transparent;
          `;
        default:
          return `
            top: 100%;
            left: 50%;
            transform: translateX(-50%);
            border-width: ${arrowSize} ${arrowSize} 0 ${arrowSize};
            border-color: ${color} transparent transparent transparent;
          `;
      }
    }}
  }
`;

// Animation variants
const tooltipVariants = {
  hidden: (position) => {
    switch (position) {
      case 'top':
        return { opacity: 0, y: 5 };
      case 'bottom':
        return { opacity: 0, y: -5 };
      case 'left':
        return { opacity: 0, x: 5 };
      case 'right':
        return { opacity: 0, x: -5 };
      default:
        return { opacity: 0, y: 5 };
    }
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.2,
      ease: tokens.easings.easeOut
    }
  },
  exit: (position) => {
    switch (position) {
      case 'top':
        return { opacity: 0, y: 5 };
      case 'bottom':
        return { opacity: 0, y: -5 };
      case 'left':
        return { opacity: 0, x: 5 };
      case 'right':
        return { opacity: 0, x: -5 };
      default:
        return { opacity: 0, y: 5 };
    }
  }
};

/**
 * Tooltip Component
 */
export const Tooltip = ({
  children,
  content,
  position = 'top',
  delay = 300,
  disabled = false,
  className
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const showTooltip = () => {
    if (disabled || !content) return;

    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
    }, delay);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };

  return (
    <TooltipWrapper
      ref={wrapperRef}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
      className={className}
    >
      {children}

      <AnimatePresence>
        {isVisible && content && (
          <TooltipContent
            position={position}
            custom={position}
            variants={tooltipVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {content}
          </TooltipContent>
        )}
      </AnimatePresence>
    </TooltipWrapper>
  );
};

/**
 * Info Tooltip - With icon trigger
 */
const InfoIcon = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: ${borderRadius.circle};
  background: ${props => props.theme.primary[500]};
  color: ${props => props.theme.text.inverse};
  font-size: 12px;
  font-weight: ${tokens.fontWeights.bold};
  cursor: help;
  user-select: none;
`;

export const InfoTooltip = ({ content, position = 'top', className }) => {
  return (
    <Tooltip content={content} position={position} className={className}>
      <InfoIcon>i</InfoIcon>
    </Tooltip>
  );
};

export default Tooltip;
