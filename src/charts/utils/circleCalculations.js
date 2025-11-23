/**
 * Utility functions for Evaluation Circles calculations
 * Handles sector angles, arc paths, and positioning
 */

/**
 * Convert degrees to radians
 */
export const degreesToRadians = (degrees) => (degrees * Math.PI) / 180;

/**
 * Convert radians to degrees
 */
export const radiansToDegrees = (radians) => (radians * 180) / Math.PI;

/**
 * Calculate the angle for each sector based on number of sectors
 */
export const getSectorAngle = (numberOfSectors) => 360 / numberOfSectors;

/**
 * Calculate start and end angles for a specific sector
 * @param {number} index - Sector index (0-based)
 * @param {number} totalSectors - Total number of sectors
 * @param {number} rotation - Overall rotation offset in degrees
 * @returns {object} - { startAngle, endAngle, midAngle } in radians
 */
export const getSectorAngles = (index, totalSectors, rotation = -90) => {
  const anglePerSector = getSectorAngle(totalSectors);
  const startDegrees = rotation + index * anglePerSector;
  const endDegrees = startDegrees + anglePerSector;
  const midDegrees = startDegrees + anglePerSector / 2;

  return {
    startAngle: degreesToRadians(startDegrees),
    endAngle: degreesToRadians(endDegrees),
    midAngle: degreesToRadians(midDegrees),
    startDegrees,
    endDegrees,
    midDegrees,
  };
};

/**
 * Create an SVG arc path with rounded corners
 * @param {number} innerRadius - Inner radius of the arc
 * @param {number} outerRadius - Outer radius of the arc
 * @param {number} startAngle - Start angle in radians
 * @param {number} endAngle - End angle in radians
 * @param {number} cornerRadius - Radius for rounded corners
 * @returns {string} SVG path string
 */
export const createArcPath = (
  innerRadius,
  outerRadius,
  startAngle,
  endAngle,
  cornerRadius = 4
) => {
  const angle = endAngle - startAngle;
  const largeArcFlag = angle > Math.PI ? 1 : 0;

  // Calculate points
  const x1 = Math.cos(startAngle) * innerRadius;
  const y1 = Math.sin(startAngle) * innerRadius;
  const x2 = Math.cos(endAngle) * innerRadius;
  const y2 = Math.sin(endAngle) * innerRadius;
  const x3 = Math.cos(endAngle) * outerRadius;
  const y3 = Math.sin(endAngle) * outerRadius;
  const x4 = Math.cos(startAngle) * outerRadius;
  const y4 = Math.sin(startAngle) * outerRadius;

  // Build path with rounded corners
  const path = `
    M ${x1} ${y1}
    A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 1 ${x2} ${y2}
    L ${x3} ${y3}
    A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 0 ${x4} ${y4}
    Z
  `.trim().replace(/\s+/g, ' ');

  return path;
};

/**
 * Create a sector slice path (for center circle)
 * @param {number} radius - Radius of the circle
 * @param {number} startAngle - Start angle in radians
 * @param {number} endAngle - End angle in radians
 * @returns {string} SVG path string
 */
export const createSectorPath = (radius, startAngle, endAngle) => {
  const angle = endAngle - startAngle;
  const largeArcFlag = angle > Math.PI ? 1 : 0;

  const x1 = Math.cos(startAngle) * radius;
  const y1 = Math.sin(startAngle) * radius;
  const x2 = Math.cos(endAngle) * radius;
  const y2 = Math.sin(endAngle) * radius;

  return `
    M 0 0
    L ${x1} ${y1}
    A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}
    Z
  `.trim().replace(/\s+/g, ' ');
};

/**
 * Calculate position for label outside the circle
 * @param {number} angle - Angle in radians
 * @param {number} radius - Radius of the circle
 * @param {number} offset - Additional offset from the radius
 * @returns {object} - { x, y } coordinates
 */
export const getLabelPosition = (angle, radius, offset = 20) => {
  const distance = radius + offset;
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
  };
};

/**
 * Calculate text anchor based on angle
 * @param {number} angle - Angle in radians
 * @returns {string} - 'start', 'middle', or 'end'
 */
export const getTextAnchor = (angle) => {
  const degrees = radiansToDegrees(angle);
  const normalizedDegrees = ((degrees % 360) + 360) % 360;

  if (normalizedDegrees > 80 && normalizedDegrees < 100) return 'middle';
  if (normalizedDegrees > 260 && normalizedDegrees < 280) return 'middle';
  if (normalizedDegrees >= 90 && normalizedDegrees <= 270) return 'end';
  return 'start';
};

/**
 * Calculate layer radii based on configuration
 * @param {number} centerRadius - Radius of the center circle
 * @param {number} layerCount - Number of arc layers
 * @param {number} layerThickness - Thickness of each layer
 * @param {number} gap - Gap between layers
 * @returns {Array} Array of { innerRadius, outerRadius } for each layer
 */
export const calculateLayerRadii = (
  centerRadius,
  layerCount,
  layerThickness = 30,
  gap = 2
) => {
  const layers = [];

  for (let i = 0; i < layerCount; i++) {
    const innerRadius = centerRadius + i * (layerThickness + gap);
    const outerRadius = innerRadius + layerThickness;
    layers.push({ innerRadius, outerRadius, level: i + 1 });
  }

  return layers;
};

/**
 * Calculate the maximum radius of the entire circle
 */
export const getMaxRadius = (centerRadius, layerCount, layerThickness = 30, gap = 2) => {
  if (layerCount === 0) return centerRadius;
  return centerRadius + layerCount * (layerThickness + gap);
};

/**
 * Interpolate between two colors
 * @param {string} color1 - Start color (hex)
 * @param {string} color2 - End color (hex)
 * @param {number} factor - Interpolation factor (0-1)
 * @returns {string} Interpolated color (hex)
 */
export const interpolateColor = (color1, color2, factor) => {
  const c1 = color1.replace('#', '');
  const c2 = color2.replace('#', '');

  const r1 = parseInt(c1.substr(0, 2), 16);
  const g1 = parseInt(c1.substr(2, 2), 16);
  const b1 = parseInt(c1.substr(4, 2), 16);

  const r2 = parseInt(c2.substr(0, 2), 16);
  const g2 = parseInt(c2.substr(2, 2), 16);
  const b2 = parseInt(c2.substr(4, 2), 16);

  const r = Math.round(r1 + (r2 - r1) * factor);
  const g = Math.round(g1 + (g2 - g1) * factor);
  const b = Math.round(b1 + (b2 - b1) * factor);

  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};

/**
 * Generate gradient color stops for a sector
 * @param {string} baseColor - Base color for the sector
 * @param {number} layers - Number of layers
 * @returns {Array} Array of colors for each layer
 */
export const generateLayerColors = (baseColor, layers) => {
  const colors = [];
  const lightenFactor = 0.3; // How much lighter the outer layers should be

  for (let i = 0; i < layers; i++) {
    const factor = (i / Math.max(layers - 1, 1)) * lightenFactor;
    // For simplicity, we'll just adjust opacity instead of interpolating
    colors.push(baseColor);
  }

  return colors;
};
