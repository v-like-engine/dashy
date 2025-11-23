/**
 * Tool Panel Component - Floating panels and sidebars
 * Perfect for dashboards and tools
 */

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { spacing } from '../system/spacing';
import { borderRadius } from '../system/borders';
import { typeStyles } from '../system/typography';
import { tokens } from '../system/tokens';
import { elevatedShadows } from '../system/shadows';

// Panel container
const PanelContainer = styled(motion.div)`
  background: ${props => props.theme.background.elevated};
  border: 1px solid ${props => props.theme.border.medium};
  border-radius: ${borderRadius.xl};
  box-shadow: ${elevatedShadows.panel.floating};
  overflow: hidden;
  display: flex;
  flex-direction: column;

  ${props => props.position === 'fixed' && `
    position: fixed;
    z-index: ${tokens.zIndex.fixed};
  `}

  ${props => props.floating && `
    position: absolute;
    z-index: ${tokens.zIndex.dropdown};
  `}
`;

// Panel header
const PanelHeader = styled.div`
  padding: ${spacing[4]} ${spacing[5]};
  border-bottom: 1px solid ${props => props.theme.border.light};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing[4]};
  background: ${props => props.theme.surface.light};
`;

const PanelTitle = styled.h3`
  ${typeStyles.h5};
  color: ${props => props.theme.text.primary};
  margin: 0;
  display: flex;
  align-items: center;
  gap: ${spacing[2]};
`;

const PanelActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing[2]};
`;

const PanelActionButton = styled(motion.button)`
  width: 28px;
  height: 28px;
  border-radius: ${borderRadius.md};
  border: none;
  background: transparent;
  color: ${props => props.theme.text.secondary};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${tokens.transitions.fast} ${tokens.easings.easeInOut};

  &:hover {
    background: ${props => props.theme.background.hover};
    color: ${props => props.theme.text.primary};
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

// Panel body
const PanelBody = styled.div`
  padding: ${spacing[5]};
  overflow-y: auto;
  flex: 1;

  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: ${props => props.theme.background.secondary};
  }

  &::-webkit-scrollbar-thumb {
    background: ${props => props.theme.primary[400]};
    border-radius: 4px;
  }

  ${props => props.noPadding && `
    padding: 0;
  `}
`;

// Panel footer
const PanelFooter = styled.div`
  padding: ${spacing[4]} ${spacing[5]};
  border-top: 1px solid ${props => props.theme.border.light};
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${spacing[3]};
  background: ${props => props.theme.surface.light};
`;

// Panel section (within body)
const PanelSection = styled.div`
  margin-bottom: ${spacing[6]};

  &:last-child {
    margin-bottom: 0;
  }
`;

const PanelSectionTitle = styled.h4`
  ${typeStyles.labelLarge};
  color: ${props => props.theme.text.primary};
  margin: 0 0 ${spacing[3]} 0;
  text-transform: uppercase;
  letter-spacing: ${tokens.letterSpacing.wider};
`;

// Close icon
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

// Collapse icon
const CollapseIcon = ({ isCollapsed }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points={isCollapsed ? "9 18 15 12 9 6" : "6 9 12 15 18 9"} />
  </svg>
);

/**
 * Tool Panel Component
 */
export const ToolPanel = ({
  title,
  icon,
  children,
  footer,
  position,
  floating = false,
  collapsible = false,
  closable = false,
  onClose,
  defaultCollapsed = false,
  noPadding = false,
  className,
  ...props
}) => {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);

  return (
    <PanelContainer
      position={position}
      floating={floating}
      className={className}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      {...props}
    >
      {title && (
        <PanelHeader>
          <PanelTitle>
            {icon && <span>{icon}</span>}
            {title}
          </PanelTitle>
          <PanelActions>
            {collapsible && (
              <PanelActionButton
                onClick={() => setIsCollapsed(!isCollapsed)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label={isCollapsed ? 'Expand panel' : 'Collapse panel'}
              >
                <CollapseIcon isCollapsed={isCollapsed} />
              </PanelActionButton>
            )}
            {closable && onClose && (
              <PanelActionButton
                onClick={onClose}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Close panel"
              >
                <CloseIcon />
              </PanelActionButton>
            )}
          </PanelActions>
        </PanelHeader>
      )}

      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ overflow: 'hidden' }}
          >
            <PanelBody noPadding={noPadding}>
              {children}
            </PanelBody>

            {footer && (
              <PanelFooter>
                {footer}
              </PanelFooter>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </PanelContainer>
  );
};

/**
 * Sidebar Panel - Fixed side panel
 */
const SidebarContainer = styled(motion.div)`
  position: fixed;
  top: 0;
  ${props => props.side === 'right' ? 'right: 0;' : 'left: 0;'}
  height: 100vh;
  width: ${props => props.width || '320px'};
  background: ${props => props.theme.background.elevated};
  border-${props => props.side === 'right' ? 'left' : 'right'}: 1px solid ${props => props.theme.border.medium};
  box-shadow: ${props => props.side === 'right' ?
    '-4px 0 16px rgba(0, 0, 0, 0.1)' :
    '4px 0 16px rgba(0, 0, 0, 0.1)'};
  z-index: ${tokens.zIndex.fixed};
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

export const Sidebar = ({
  children,
  title,
  side = 'left',
  width,
  isOpen = true,
  onClose,
  className
}) => {
  const variants = {
    open: {
      x: 0,
      transition: {
        duration: 0.3,
        ease: tokens.easings.easeOut
      }
    },
    closed: {
      x: side === 'right' ? '100%' : '-100%',
      transition: {
        duration: 0.3,
        ease: tokens.easings.easeIn
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <SidebarContainer
          side={side}
          width={width}
          className={className}
          variants={variants}
          initial="closed"
          animate="open"
          exit="closed"
        >
          {title && (
            <PanelHeader>
              <PanelTitle>{title}</PanelTitle>
              {onClose && (
                <PanelActions>
                  <PanelActionButton
                    onClick={onClose}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <CloseIcon />
                  </PanelActionButton>
                </PanelActions>
              )}
            </PanelHeader>
          )}
          <PanelBody>
            {children}
          </PanelBody>
        </SidebarContainer>
      )}
    </AnimatePresence>
  );
};

// Export section components for composition
export { PanelSection, PanelSectionTitle };

export default ToolPanel;
