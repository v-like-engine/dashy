/**
 * Modal Component - Premium modal dialogs
 * Accessible, animated, and beautiful
 */

import React, { useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { spacing } from '../system/spacing';
import { borderRadius } from '../system/borders';
import { typeStyles } from '../system/typography';
import { tokens } from '../system/tokens';
import { elevatedShadows } from '../system/shadows';
import { modalVariants, backdropVariants } from '../animations/pageTransitions';

// Backdrop
const Backdrop = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: ${tokens.zIndex.modalBackdrop};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${spacing[4]};
  overflow-y: auto;
`;

// Modal container
const ModalContainer = styled(motion.div)`
  background: ${props => props.theme.background.elevated};
  border-radius: ${borderRadius['2xl']};
  box-shadow: ${elevatedShadows.modal.content};
  width: 100%;
  max-width: ${props => {
    if (props.size === 'small') return '400px';
    if (props.size === 'large') return '800px';
    if (props.size === 'full') return '95vw';
    return '600px'; // medium
  }};
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid ${props => props.theme.border.medium};
`;

// Modal header
const ModalHeader = styled.div`
  padding: ${spacing[6]} ${spacing[6]} ${spacing[4]};
  border-bottom: 1px solid ${props => props.theme.border.light};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing[4]};
`;

const ModalTitle = styled.h2`
  ${typeStyles.h3};
  color: ${props => props.theme.text.primary};
  margin: 0;
`;

const CloseButton = styled(motion.button)`
  width: 32px;
  height: 32px;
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

  &:active {
    background: ${props => props.theme.surface.medium};
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;

// Modal body
const ModalBody = styled.div`
  padding: ${spacing[6]};
  overflow-y: auto;
  flex: 1;
  color: ${props => props.theme.text.primary};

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
`;

// Modal footer
const ModalFooter = styled.div`
  padding: ${spacing[4]} ${spacing[6]} ${spacing[6]};
  border-top: 1px solid ${props => props.theme.border.light};
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${spacing[3]};
`;

// Close icon
const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

/**
 * Modal Component
 */
export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'medium',
  showCloseButton = true,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  className
}) => {
  // Handle escape key
  useEffect(() => {
    if (!closeOnEscape || !isOpen) return;

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose, closeOnEscape]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleBackdropClick = (e) => {
    if (closeOnBackdropClick && e.target === e.currentTarget) {
      onClose?.();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <Backdrop
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={handleBackdropClick}
        >
          <ModalContainer
            size={size}
            className={className}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {(title || showCloseButton) && (
              <ModalHeader>
                {title && <ModalTitle>{title}</ModalTitle>}
                {showCloseButton && (
                  <CloseButton
                    onClick={onClose}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Close modal"
                  >
                    <CloseIcon />
                  </CloseButton>
                )}
              </ModalHeader>
            )}

            <ModalBody>
              {children}
            </ModalBody>

            {footer && (
              <ModalFooter>
                {footer}
              </ModalFooter>
            )}
          </ModalContainer>
        </Backdrop>
      )}
    </AnimatePresence>
  );
};

/**
 * Confirmation Modal - Pre-configured for confirmations
 */
export const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'primary'
}) => {
  const Button = require('./Button').default;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="small"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            {cancelText}
          </Button>
          <Button
            variant={variant}
            onClick={() => {
              onConfirm?.();
              onClose?.();
            }}
          >
            {confirmText}
          </Button>
        </>
      }
    >
      {message}
    </Modal>
  );
};

export default Modal;
