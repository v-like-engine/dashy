/**
 * Color utilities for charts
 * Handles color manipulation, gradients, and theme colors
 */

/**
 * Default color palettes for evaluation circles
 */
export const defaultPalettes = {
  vibrant: [
    '#FF6B6B', // Red
    '#4ECDC4', // Teal
    '#45B7D1', // Blue
    '#FFA07A', // Orange
    '#98D8C8', // Mint
    '#F7DC6F', // Yellow
    '#BB8FCE', // Purple
    '#85C1E2', // Sky Blue
  ],

  professional: [
    '#2C3E50', // Dark Blue
    '#E74C3C', // Red
    '#3498DB', // Blue
    '#F39C12', // Orange
    '#1ABC9C', // Turquoise
    '#9B59B6', // Purple
    '#34495E', // Gray Blue
    '#16A085', // Green
  ],

  pastel: [
    '#FFB3BA', // Pink
    '#BAFFC9', // Mint
    '#BAE1FF', // Blue
    '#FFFFBA', // Yellow
    '#FFD9BA', // Peach
    '#E0BBE4', // Lavender
    '#D4F1F4', // Cyan
    '#FEC8D8', // Rose
  ],

  ocean: [
    '#006994', // Deep Blue
    '#13293D', // Navy
    '#247BA0', // Ocean Blue
    '#1B98E0', // Bright Blue
    '#16C2D5', // Cyan
    '#4ECDC4', // Turquoise
    '#A8DADC', // Light Blue
    '#E63946', // Accent Red
  ],

  sunset: [
    '#FF6B35', // Orange Red
    '#F7931E', // Orange
    '#FDC830', // Yellow
    '#F37335', // Deep Orange
    '#C83E4D', // Red
    '#6A4C93', // Purple
    '#1D3461', // Navy
    '#1F7A8C', // Teal
  ],
};

/**
 * Get a color palette based on theme
 */
export const getPalette = (theme = 'vibrant') => {
  return defaultPalettes[theme] || defaultPalettes.vibrant;
};

/**
 * Get a color from a palette by index (wraps around)
 */
export const getColorFromPalette = (palette, index) => {
  return palette[index % palette.length];
};

/**
 * Convert hex to RGB
 */
export const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
};

/**
 * Convert RGB to hex
 */
export const rgbToHex = (r, g, b) => {
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

/**
 * Lighten a color by a percentage
 */
export const lightenColor = (color, percent) => {
  const rgb = hexToRgb(color);
  if (!rgb) return color;

  const factor = 1 + percent / 100;
  const r = Math.min(255, Math.round(rgb.r * factor));
  const g = Math.min(255, Math.round(rgb.g * factor));
  const b = Math.min(255, Math.round(rgb.b * factor));

  return rgbToHex(r, g, b);
};

/**
 * Darken a color by a percentage
 */
export const darkenColor = (color, percent) => {
  const rgb = hexToRgb(color);
  if (!rgb) return color;

  const factor = 1 - percent / 100;
  const r = Math.max(0, Math.round(rgb.r * factor));
  const g = Math.max(0, Math.round(rgb.g * factor));
  const b = Math.max(0, Math.round(rgb.b * factor));

  return rgbToHex(r, g, b);
};

/**
 * Add alpha to a hex color
 */
export const addAlpha = (color, alpha) => {
  const rgb = hexToRgb(color);
  if (!rgb) return color;

  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
};

/**
 * Generate gradient colors for layers
 */
export const generateLayerGradient = (baseColor, layerCount) => {
  const colors = [];

  for (let i = 0; i < layerCount; i++) {
    const lightenPercent = (i / Math.max(layerCount - 1, 1)) * 30;
    colors.push(lightenColor(baseColor, lightenPercent));
  }

  return colors;
};

/**
 * Create SVG gradient definition
 */
export const createGradientDef = (id, color, type = 'radial') => {
  const baseColor = color;
  const lightColor = lightenColor(color, 20);
  const darkColor = darkenColor(color, 10);

  if (type === 'radial') {
    return {
      id,
      type: 'radialGradient',
      stops: [
        { offset: '0%', color: lightColor, opacity: 1 },
        { offset: '70%', color: baseColor, opacity: 1 },
        { offset: '100%', color: darkColor, opacity: 1 },
      ],
    };
  }

  return {
    id,
    type: 'linearGradient',
    stops: [
      { offset: '0%', color: lightColor, opacity: 1 },
      { offset: '100%', color: darkColor, opacity: 1 },
    ],
  };
};

/**
 * Generate gradients for all sectors
 */
export const generateSectorGradients = (sectors) => {
  return sectors.map((sector, index) => ({
    ...createGradientDef(`sector-gradient-${sector.id || index}`, sector.color),
    sectorId: sector.id || index,
  }));
};

/**
 * Get contrasting text color (black or white) for a background
 */
export const getContrastColor = (hexColor) => {
  const rgb = hexToRgb(hexColor);
  if (!rgb) return '#000000';

  // Calculate relative luminance
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;

  return luminance > 0.5 ? '#000000' : '#FFFFFF';
};

/**
 * Blend two colors
 */
export const blendColors = (color1, color2, ratio = 0.5) => {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);

  if (!rgb1 || !rgb2) return color1;

  const r = Math.round(rgb1.r * (1 - ratio) + rgb2.r * ratio);
  const g = Math.round(rgb1.g * (1 - ratio) + rgb2.g * ratio);
  const b = Math.round(rgb1.b * (1 - ratio) + rgb2.b * ratio);

  return rgbToHex(r, g, b);
};

/**
 * Generate a random color
 */
export const randomColor = () => {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
};

/**
 * Get drop shadow filter definition
 */
export const getDropShadowFilter = (id, color = '#000000', blur = 4, opacity = 0.3) => {
  return {
    id,
    type: 'dropShadow',
    dx: 0,
    dy: 2,
    stdDeviation: blur,
    floodColor: color,
    floodOpacity: opacity,
  };
};

/**
 * Color scheme generator for themes
 */
export const getThemeColors = (themeName) => {
  const themes = {
    light: {
      background: '#FFFFFF',
      surface: '#F8F9FA',
      text: '#2C3E50',
      textSecondary: '#7F8C8D',
      border: '#E0E0E0',
      shadow: 'rgba(0, 0, 0, 0.1)',
    },
    dark: {
      background: '#1A1A2E',
      surface: '#16213E',
      text: '#EAEAEA',
      textSecondary: '#B0B0B0',
      border: '#2D3748',
      shadow: 'rgba(0, 0, 0, 0.3)',
    },
    blue: {
      background: '#E8F4F8',
      surface: '#D4E9F0',
      text: '#1E3A5F',
      textSecondary: '#4A6FA5',
      border: '#B8D4E5',
      shadow: 'rgba(30, 58, 95, 0.1)',
    },
    green: {
      background: '#E8F5E9',
      surface: '#C8E6C9',
      text: '#1B5E20',
      textSecondary: '#388E3C',
      border: '#A5D6A7',
      shadow: 'rgba(27, 94, 32, 0.1)',
    },
    purple: {
      background: '#F3E5F5',
      surface: '#E1BEE7',
      text: '#4A148C',
      textSecondary: '#7B1FA2',
      border: '#CE93D8',
      shadow: 'rgba(74, 20, 140, 0.1)',
    },
  };

  return themes[themeName] || themes.light;
};
