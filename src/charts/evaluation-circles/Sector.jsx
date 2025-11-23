import React from 'react';
import { motion } from 'framer-motion';
import {
  createSectorPath,
  createArcPath,
  getLabelPosition,
  getTextAnchor,
} from '../utils/circleCalculations';
import { addAlpha, darkenColor } from '../utils/colorUtils';
import { SectorLabel, RemoveButton } from './EvaluationCircles.styles';

/**
 * Sector component - Renders a single sector of the evaluation circle
 */
const Sector = ({
  sector,
  index,
  totalSectors,
  centerRadius,
  layerRadii,
  angles,
  isHovered,
  showLabel,
  maxRadius,
  onHover,
  onLeave,
  onClick,
  onRemove,
}) => {
  const { startAngle, endAngle, midAngle } = angles;

  // Calculate label position
  const labelPosition = getLabelPosition(midAngle, maxRadius, 25);
  const textAnchor = getTextAnchor(midAngle);

  // Center sector path
  const centerPath = createSectorPath(centerRadius, startAngle, endAngle);

  // Animation variants
  const sectorVariants = {
    initial: {
      scale: 0,
      opacity: 0,
    },
    animate: {
      scale: 1,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 20,
        delay: index * 0.05,
      },
    },
    exit: {
      scale: 0,
      opacity: 0,
      transition: {
        duration: 0.3,
      },
    },
    hover: {
      scale: 1.08,
      transition: {
        duration: 0.2,
        ease: 'easeOut',
      },
    },
  };

  const labelVariants = {
    initial: { opacity: 0, scale: 0 },
    animate: {
      opacity: 1,
      scale: 1,
      transition: {
        delay: index * 0.05 + 0.2,
        duration: 0.3,
      },
    },
    exit: { opacity: 0, scale: 0 },
  };

  return (
    <motion.g
      initial="initial"
      animate={isHovered ? 'hover' : 'animate'}
      exit="exit"
      variants={sectorVariants}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {/* Center sector */}
      <motion.path
        d={centerPath}
        fill={`url(#sector-gradient-${sector.id})`}
        stroke={darkenColor(sector.color, 20)}
        strokeWidth="1"
        onClick={onClick}
        filter="url(#drop-shadow)"
        style={{ cursor: 'pointer' }}
        whileHover={{ filter: 'brightness(1.1)' }}
        whileTap={{ scale: 0.95 }}
      />

      {/* Layer arcs */}
      {layerRadii.map((layer, layerIndex) => {
        const arcPath = createArcPath(
          layer.innerRadius,
          layer.outerRadius,
          startAngle,
          endAngle,
          4 // Corner radius
        );

        const opacity = 1 - (layerIndex * 0.15);

        return (
          <motion.path
            key={`layer-${layerIndex}`}
            d={arcPath}
            fill={addAlpha(sector.color, opacity)}
            stroke={darkenColor(sector.color, 20)}
            strokeWidth="1"
            onClick={onClick}
            style={{ cursor: 'pointer' }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: index * 0.05 + layerIndex * 0.05,
              duration: 0.3,
            }}
            whileHover={{ filter: 'brightness(1.1)' }}
            whileTap={{ scale: 0.95 }}
          />
        );
      })}

      {/* Label */}
      {showLabel && (
        <motion.g variants={labelVariants}>
          {/* Leader line */}
          <motion.line
            x1={Math.cos(midAngle) * (maxRadius + 5)}
            y1={Math.sin(midAngle) * (maxRadius + 5)}
            x2={labelPosition.x - (textAnchor === 'end' ? 5 : textAnchor === 'start' ? -5 : 0)}
            y2={labelPosition.y}
            stroke={sector.color}
            strokeWidth="1.5"
            opacity={isHovered ? 1 : 0.6}
          />

          {/* Label text */}
          <SectorLabel
            x={labelPosition.x}
            y={labelPosition.y}
            textAnchor={textAnchor}
            dominantBaseline="middle"
            fill={sector.color}
            isHovered={isHovered}
          >
            <tspan fontWeight="600">{sector.name}</tspan>
            <tspan x={labelPosition.x} dy="1.2em" fontSize="12" opacity="0.8">
              {sector.value}
            </tspan>
          </SectorLabel>

          {/* Remove button (only shown on hover if onRemove is provided) */}
          {onRemove && isHovered && (
            <motion.g
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
            >
              <RemoveButton
                cx={labelPosition.x + (textAnchor === 'end' ? -60 : textAnchor === 'start' ? 60 : 0)}
                cy={labelPosition.y}
                r="10"
                fill={darkenColor(sector.color, 30)}
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove();
                }}
                style={{ cursor: 'pointer' }}
              />
              <text
                x={labelPosition.x + (textAnchor === 'end' ? -60 : textAnchor === 'start' ? 60 : 0)}
                y={labelPosition.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="white"
                fontSize="14"
                fontWeight="bold"
                pointerEvents="none"
              >
                −
              </text>
            </motion.g>
          )}
        </motion.g>
      )}

      {/* Value indicator on hover */}
      {isHovered && (
        <motion.text
          x={Math.cos(midAngle) * (centerRadius * 0.7)}
          y={Math.sin(midAngle) * (centerRadius * 0.7)}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="white"
          fontSize="20"
          fontWeight="bold"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          pointerEvents="none"
        >
          {sector.value}
        </motion.text>
      )}
    </motion.g>
  );
};

export default Sector;
