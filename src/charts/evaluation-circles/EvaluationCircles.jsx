import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sector from './Sector';
import SectorModal from './SectorModal';
import ControlPanel from './ControlPanel';
import {
  getMaxRadius,
  getSectorAngles,
  calculateLayerRadii,
} from '../utils/circleCalculations';
import { getPalette, getColorFromPalette } from '../utils/colorUtils';
import {
  CircleContainer,
  SvgContainer,
  CircleGroup,
  CenterText,
  ChartTitle,
} from './EvaluationCircles.styles';

/**
 * EvaluationCircles - The star component of the app!
 * A beautiful circular sector diagram with customizable sectors and layers
 *
 * @param {Object} props
 * @param {Array} props.sectors - Array of sector data
 * @param {Function} props.onSectorsChange - Callback when sectors are modified
 * @param {Object} props.config - Configuration options
 * @param {Object} props.theme - Theme object
 */
const EvaluationCircles = ({
  sectors: initialSectors = [],
  onSectorsChange,
  config = {},
  theme = {},
}) => {
  // Default configuration
  const defaultConfig = {
    centerRadius: 60,
    layerCount: 5,
    layerThickness: 30,
    layerGap: 2,
    maxValue: 5,
    showLabels: true,
    showCenter: true,
    palette: 'vibrant',
    enableInteraction: true,
    enableCustomization: true,
    title: '',
    ...config,
  };

  const [sectors, setSectors] = useState(initialSectors);
  const [hoveredSector, setHoveredSector] = useState(null);
  const [selectedSector, setSelectedSector] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const containerRef = useRef(null);

  // Initialize sectors if empty
  useEffect(() => {
    if (sectors.length === 0 && initialSectors.length === 0) {
      const palette = getPalette(defaultConfig.palette);
      const defaultSectors = [
        { id: 1, name: 'Mathematics', value: 4, color: getColorFromPalette(palette, 0), description: '' },
        { id: 2, name: 'Physics', value: 3, color: getColorFromPalette(palette, 1), description: '' },
        { id: 3, name: 'Programming', value: 5, color: getColorFromPalette(palette, 2), description: '' },
        { id: 4, name: 'Design', value: 4, color: getColorFromPalette(palette, 3), description: '' },
        { id: 5, name: 'Communication', value: 3, color: getColorFromPalette(palette, 4), description: '' },
        { id: 6, name: 'Leadership', value: 4, color: getColorFromPalette(palette, 5), description: '' },
      ];
      setSectors(defaultSectors);
    } else if (initialSectors.length > 0 && sectors.length === 0) {
      setSectors(initialSectors);
    }
  }, []);

  // Update parent when sectors change
  useEffect(() => {
    if (onSectorsChange) {
      onSectorsChange(sectors);
    }
  }, [sectors, onSectorsChange]);

  // Handle container resize
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        setDimensions({ width, height });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Calculate circle dimensions
  const maxRadius = useMemo(
    () =>
      getMaxRadius(
        defaultConfig.centerRadius,
        defaultConfig.layerCount,
        defaultConfig.layerThickness,
        defaultConfig.layerGap
      ),
    [defaultConfig.centerRadius, defaultConfig.layerCount, defaultConfig.layerThickness, defaultConfig.layerGap]
  );

  const layerRadii = useMemo(
    () =>
      calculateLayerRadii(
        defaultConfig.centerRadius,
        defaultConfig.layerCount,
        defaultConfig.layerThickness,
        defaultConfig.layerGap
      ),
    [defaultConfig.centerRadius, defaultConfig.layerCount, defaultConfig.layerThickness, defaultConfig.layerGap]
  );

  // Calculate viewBox with padding for labels
  const padding = 80; // Extra space for labels
  const viewBoxSize = (maxRadius + padding) * 2;
  const center = maxRadius + padding;

  // Handlers
  const handleSectorClick = (sector) => {
    if (!defaultConfig.enableInteraction) return;
    setSelectedSector(sector);
    setShowModal(true);
  };

  const handleSectorHover = (sectorId) => {
    if (!defaultConfig.enableInteraction) return;
    setHoveredSector(sectorId);
  };

  const handleSectorLeave = () => {
    setHoveredSector(null);
  };

  const handleAddSector = () => {
    const palette = getPalette(defaultConfig.palette);
    const newSector = {
      id: Date.now(),
      name: `Sector ${sectors.length + 1}`,
      value: 3,
      color: getColorFromPalette(palette, sectors.length),
      description: '',
    };
    setSectors([...sectors, newSector]);
  };

  const handleRemoveSector = (sectorId) => {
    if (sectors.length <= 1) return; // Keep at least one sector
    setSectors(sectors.filter((s) => s.id !== sectorId));
  };

  const handleUpdateSector = (sectorId, updates) => {
    setSectors(
      sectors.map((s) => (s.id === sectorId ? { ...s, ...updates } : s))
    );
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedSector(null);
  };

  const handleModalSave = (updates) => {
    if (selectedSector) {
      handleUpdateSector(selectedSector.id, updates);
    }
    handleModalClose();
  };

  return (
    <CircleContainer ref={containerRef}>
      {defaultConfig.title && <ChartTitle>{defaultConfig.title}</ChartTitle>}

      <SvgContainer
        viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Define gradients and filters */}
        <defs>
          {sectors.map((sector) => (
            <radialGradient
              key={`gradient-${sector.id}`}
              id={`sector-gradient-${sector.id}`}
            >
              <stop offset="0%" stopColor={sector.color} stopOpacity="1" />
              <stop offset="70%" stopColor={sector.color} stopOpacity="0.9" />
              <stop offset="100%" stopColor={sector.color} stopOpacity="0.7" />
            </radialGradient>
          ))}

          {/* Drop shadow filter */}
          <filter id="drop-shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
            <feOffset dx="0" dy="2" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.3" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Main circle group */}
        <CircleGroup transform={`translate(${center}, ${center})`}>
          {/* Render sectors */}
          <AnimatePresence mode="sync">
            {sectors.map((sector, index) => {
              const angles = getSectorAngles(index, sectors.length);
              const normalizedValue = Math.min(
                sector.value / defaultConfig.maxValue,
                1
              );
              const activeLayers = Math.ceil(
                normalizedValue * defaultConfig.layerCount
              );

              return (
                <Sector
                  key={sector.id}
                  sector={sector}
                  index={index}
                  totalSectors={sectors.length}
                  centerRadius={defaultConfig.centerRadius}
                  layerRadii={layerRadii.slice(0, activeLayers)}
                  angles={angles}
                  isHovered={hoveredSector === sector.id}
                  showLabel={defaultConfig.showLabels}
                  maxRadius={maxRadius}
                  onHover={() => handleSectorHover(sector.id)}
                  onLeave={handleSectorLeave}
                  onClick={() => handleSectorClick(sector)}
                  onRemove={
                    defaultConfig.enableCustomization
                      ? () => handleRemoveSector(sector.id)
                      : null
                  }
                />
              );
            })}
          </AnimatePresence>

          {/* Center text */}
          {defaultConfig.showCenter && (
            <motion.g
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <CenterText
                textAnchor="middle"
                dominantBaseline="middle"
                fill={theme.text || '#2C3E50'}
              >
                {hoveredSector
                  ? sectors.find((s) => s.id === hoveredSector)?.name
                  : 'Skills'}
              </CenterText>
            </motion.g>
          )}
        </CircleGroup>
      </SvgContainer>

      {/* Control Panel */}
      {defaultConfig.enableCustomization && (
        <ControlPanel
          onAddSector={handleAddSector}
          canRemove={sectors.length > 1}
        />
      )}

      {/* Sector Modal */}
      <AnimatePresence>
        {showModal && selectedSector && (
          <SectorModal
            sector={selectedSector}
            maxValue={defaultConfig.maxValue}
            onClose={handleModalClose}
            onSave={handleModalSave}
          />
        )}
      </AnimatePresence>
    </CircleContainer>
  );
};

export default EvaluationCircles;
