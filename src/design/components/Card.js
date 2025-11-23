/**
 * Card Component - Premium card containers
 * Beautiful cards with elevation and hover effects
 */

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { spacing } from '../system/spacing';
import { borderRadius } from '../system/borders';
import { typeStyles } from '../system/typography';
import { tokens } from '../system/tokens';
import { elevatedShadows } from '../system/shadows';
import { premiumCardHover } from '../animations/hoverEffects';

// Base card
const CardContainer = styled(motion.div)`
  background: ${props => props.theme.background.elevated};
  border: 1px solid ${props => props.theme.border.light};
  border-radius: ${props => {
    if (props.size === 'small') return borderRadius.lg;
    if (props.size === 'large') return borderRadius['2xl'];
    return borderRadius.xl;
  }};
  box-shadow: ${elevatedShadows.card.resting};
  overflow: hidden;
  transition: all ${tokens.transitions.normal} ${tokens.easings.easeInOut};

  ${props => props.interactive && `
    cursor: pointer;
  `}

  ${props => props.variant === 'outlined' && `
    border: 2px solid ${props.theme.border.medium};
    box-shadow: none;
  `}

  ${props => props.variant === 'elevated' && `
    box-shadow: ${elevatedShadows.card.hover};
  `}

  ${props => props.variant === 'flat' && `
    border: none;
    box-shadow: none;
  `}
`;

// Card header
const CardHeader = styled.div`
  padding: ${props => {
    if (props.size === 'small') return `${spacing[4]} ${spacing[4]}`;
    if (props.size === 'large') return `${spacing[8]} ${spacing[8]}`;
    return `${spacing[6]} ${spacing[6]}`;
  }};
  border-bottom: 1px solid ${props => props.theme.border.light};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing[4]};

  ${props => props.noBorder && `
    border-bottom: none;
  `}
`;

const CardTitle = styled.h3`
  ${typeStyles.h4};
  color: ${props => props.theme.text.primary};
  margin: 0;

  ${props => props.size === 'small' && `
    ${typeStyles.h5};
  `}

  ${props => props.size === 'large' && `
    ${typeStyles.h3};
  `}
`;

const CardSubtitle = styled.p`
  ${typeStyles.bodySmall};
  color: ${props => props.theme.text.secondary};
  margin: ${spacing[1]} 0 0 0;
`;

// Card body
const CardBody = styled.div`
  padding: ${props => {
    if (props.size === 'small') return `${spacing[4]} ${spacing[4]}`;
    if (props.size === 'large') return `${spacing[8]} ${spacing[8]}`;
    return `${spacing[6]} ${spacing[6]}`;
  }};
  color: ${props => props.theme.text.primary};

  ${props => props.noPadding && `
    padding: 0;
  `}
`;

// Card footer
const CardFooter = styled.div`
  padding: ${props => {
    if (props.size === 'small') return `${spacing[4]} ${spacing[4]}`;
    if (props.size === 'large') return `${spacing[8]} ${spacing[8]}`;
    return `${spacing[6]} ${spacing[6]}`;
  }};
  border-top: 1px solid ${props => props.theme.border.light};
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${spacing[3]};

  ${props => props.noBorder && `
    border-top: none;
  `}
`;

// Card image
const CardImage = styled.img`
  width: 100%;
  height: ${props => props.height || '200px'};
  object-fit: cover;
  display: block;
`;

// Card actions
const CardActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing[2]};
`;

/**
 * Card Component
 */
export const Card = React.forwardRef(({
  children,
  title,
  subtitle,
  image,
  imageHeight,
  footer,
  actions,
  size = 'medium',
  variant = 'default',
  interactive = false,
  onClick,
  className,
  ...props
}, ref) => {
  const cardVariants = interactive ? premiumCardHover : {};

  return (
    <CardContainer
      ref={ref}
      size={size}
      variant={variant}
      interactive={interactive}
      onClick={onClick}
      className={className}
      variants={cardVariants}
      initial="rest"
      whileHover={interactive ? "hover" : undefined}
      whileTap={interactive ? "tap" : undefined}
      {...props}
    >
      {image && (
        <CardImage src={image} alt={title || ''} height={imageHeight} />
      )}

      {(title || subtitle || actions) && (
        <CardHeader size={size}>
          <div>
            {title && <CardTitle size={size}>{title}</CardTitle>}
            {subtitle && <CardSubtitle>{subtitle}</CardSubtitle>}
          </div>
          {actions && <CardActions>{actions}</CardActions>}
        </CardHeader>
      )}

      <CardBody size={size}>
        {children}
      </CardBody>

      {footer && (
        <CardFooter size={size}>
          {footer}
        </CardFooter>
      )}
    </CardContainer>
  );
});

Card.displayName = 'Card';

/**
 * Stat Card - For displaying metrics
 */
const StatCardContainer = styled(Card)`
  text-align: center;
`;

const StatValue = styled.div`
  ${typeStyles.displayMedium};
  color: ${props => props.theme.primary[500]};
  font-weight: ${tokens.fontWeights.bold};
  margin-bottom: ${spacing[2]};
`;

const StatLabel = styled.div`
  ${typeStyles.bodyMedium};
  color: ${props => props.theme.text.secondary};
  margin-bottom: ${spacing[1]};
`;

const StatChange = styled.div`
  ${typeStyles.bodySmall};
  color: ${props => props.positive ? props.theme.success[500] : props.theme.error[500]};
  font-weight: ${tokens.fontWeights.medium};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${spacing[1]};
`;

export const StatCard = ({
  label,
  value,
  change,
  changeLabel,
  icon,
  className,
  ...props
}) => {
  const isPositive = change >= 0;

  return (
    <StatCardContainer className={className} {...props}>
      {icon && <div style={{ marginBottom: spacing[3] }}>{icon}</div>}
      <StatValue>{value}</StatValue>
      <StatLabel>{label}</StatLabel>
      {change !== undefined && (
        <StatChange positive={isPositive}>
          {isPositive ? '↑' : '↓'} {Math.abs(change)}%
          {changeLabel && ` ${changeLabel}`}
        </StatChange>
      )}
    </StatCardContainer>
  );
};

/**
 * Dashboard Card - Pre-styled for dashboards
 */
export const DashboardCard = styled(Card)`
  height: 100%;
  display: flex;
  flex-direction: column;

  ${CardBody} {
    flex: 1;
  }
`;

export default Card;
