/**
 * Data Formatters and Utilities
 * Helper functions for formatting, parsing, and manipulating data
 */

import { DataType } from '../types';

/**
 * Format value based on data type
 * @param {any} value - Value to format
 * @param {string} type - Data type
 * @param {Object} options - Format options
 * @returns {string} Formatted value
 */
export const formatValue = (value, type = DataType.STRING, options = {}) => {
  if (value === null || value === undefined || value === '') {
    return options.defaultValue || '-';
  }

  switch (type) {
    case DataType.NUMBER:
      return formatNumber(value, options);

    case DataType.CURRENCY:
      return formatCurrency(value, options);

    case DataType.PERCENTAGE:
      return formatPercentage(value, options);

    case DataType.DATE:
      return formatDate(value, options);

    case DataType.DATETIME:
      return formatDateTime(value, options);

    case DataType.BOOLEAN:
      return formatBoolean(value, options);

    case DataType.STRING:
    default:
      return String(value);
  }
};

/**
 * Format number
 */
export const formatNumber = (value, options = {}) => {
  const {
    decimals = 2,
    thousandsSeparator = ',',
    decimalSeparator = '.'
  } = options;

  const num = parseFloat(value);
  if (isNaN(num)) return String(value);

  const parts = num.toFixed(decimals).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, thousandsSeparator);

  return parts.join(decimalSeparator);
};

/**
 * Format currency
 */
export const formatCurrency = (value, options = {}) => {
  const {
    currency = 'USD',
    locale = 'en-US',
    decimals = 2
  } = options;

  const num = parseFloat(value);
  if (isNaN(num)) return String(value);

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(num);
  } catch (error) {
    return `$${formatNumber(num, { decimals })}`;
  }
};

/**
 * Format percentage
 */
export const formatPercentage = (value, options = {}) => {
  const { decimals = 1 } = options;

  const num = parseFloat(value);
  if (isNaN(num)) return String(value);

  return `${formatNumber(num, { decimals })}%`;
};

/**
 * Format date
 */
export const formatDate = (value, options = {}) => {
  const { format = 'short', locale = 'en-US' } = options;

  try {
    const date = new Date(value);
    if (isNaN(date.getTime())) return String(value);

    const formatOptions = {
      short: { year: 'numeric', month: '2-digit', day: '2-digit' },
      medium: { year: 'numeric', month: 'short', day: 'numeric' },
      long: { year: 'numeric', month: 'long', day: 'numeric' }
    };

    return new Intl.DateTimeFormat(locale, formatOptions[format] || formatOptions.short).format(date);
  } catch (error) {
    return String(value);
  }
};

/**
 * Format datetime
 */
export const formatDateTime = (value, options = {}) => {
  const { format = 'short', locale = 'en-US' } = options;

  try {
    const date = new Date(value);
    if (isNaN(date.getTime())) return String(value);

    const formatOptions = {
      short: {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      },
      medium: {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      },
      long: {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }
    };

    return new Intl.DateTimeFormat(locale, formatOptions[format] || formatOptions.short).format(date);
  } catch (error) {
    return String(value);
  }
};

/**
 * Format boolean
 */
export const formatBoolean = (value, options = {}) => {
  const { trueLabel = 'Yes', falseLabel = 'No' } = options;
  return value ? trueLabel : falseLabel;
};

/**
 * Parse value to specific type
 * @param {any} value - Value to parse
 * @param {string} type - Target data type
 * @returns {any} Parsed value
 */
export const parseValue = (value, type = DataType.STRING) => {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  switch (type) {
    case DataType.NUMBER:
    case DataType.CURRENCY:
    case DataType.PERCENTAGE:
      const num = parseFloat(String(value).replace(/[^0-9.-]/g, ''));
      return isNaN(num) ? null : num;

    case DataType.BOOLEAN:
      if (typeof value === 'boolean') return value;
      const str = String(value).toLowerCase();
      return str === 'true' || str === 'yes' || str === '1';

    case DataType.DATE:
    case DataType.DATETIME:
      const date = new Date(value);
      return isNaN(date.getTime()) ? null : date.toISOString();

    case DataType.STRING:
    default:
      return String(value);
  }
};

/**
 * Format file size in human-readable format
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted size
 */
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

/**
 * Truncate text
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};

/**
 * Generate CSV from table data
 * @param {Object} table - Table object
 * @param {Object} options - CSV options
 * @returns {string} CSV string
 */
export const generateCSV = (table, options = {}) => {
  const { delimiter = ',', includeHeaders = true } = options;

  const rows = [];

  // Add headers
  if (includeHeaders) {
    rows.push(table.columns.map(col => escapeCSV(col.name, delimiter)).join(delimiter));
  }

  // Add data rows
  table.rows.forEach(row => {
    const values = table.columns.map(col => {
      const value = row.data[col.id];
      return escapeCSV(formatValue(value, col.type), delimiter);
    });
    rows.push(values.join(delimiter));
  });

  return rows.join('\n');
};

/**
 * Escape CSV value
 */
const escapeCSV = (value, delimiter = ',') => {
  const str = String(value || '');
  if (str.includes(delimiter) || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

/**
 * Calculate summary statistics for numeric array
 * @param {Array} values - Array of numeric values
 * @returns {Object} Statistics object
 */
export const calculateStats = (values) => {
  const numbers = values
    .map(v => parseFloat(v))
    .filter(n => !isNaN(n));

  if (numbers.length === 0) {
    return {
      count: 0,
      sum: 0,
      min: null,
      max: null,
      mean: null,
      median: null,
      stdDev: null
    };
  }

  const sorted = [...numbers].sort((a, b) => a - b);
  const sum = numbers.reduce((a, b) => a + b, 0);
  const mean = sum / numbers.length;

  const variance = numbers.reduce((acc, val) => {
    return acc + Math.pow(val - mean, 2);
  }, 0) / numbers.length;

  const stdDev = Math.sqrt(variance);

  const median = numbers.length % 2 === 0
    ? (sorted[numbers.length / 2 - 1] + sorted[numbers.length / 2]) / 2
    : sorted[Math.floor(numbers.length / 2)];

  return {
    count: numbers.length,
    sum,
    min: sorted[0],
    max: sorted[sorted.length - 1],
    mean,
    median,
    stdDev
  };
};

/**
 * Paginate array
 * @param {Array} array - Array to paginate
 * @param {number} page - Page number (1-based)
 * @param {number} pageSize - Items per page
 * @returns {Object} Pagination result
 */
export const paginate = (array, page = 1, pageSize = 10) => {
  const totalItems = array.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);

  return {
    items: array.slice(startIndex, endIndex),
    currentPage,
    pageSize,
    totalItems,
    totalPages,
    hasNext: currentPage < totalPages,
    hasPrev: currentPage > 1
  };
};

/**
 * Sort array of objects by key
 * @param {Array} array - Array to sort
 * @param {string} key - Key to sort by
 * @param {string} direction - 'asc' or 'desc'
 * @returns {Array} Sorted array
 */
export const sortByKey = (array, key, direction = 'asc') => {
  return [...array].sort((a, b) => {
    const aVal = a[key];
    const bVal = b[key];

    if (aVal === bVal) return 0;
    if (aVal === null || aVal === undefined) return 1;
    if (bVal === null || bVal === undefined) return -1;

    const comparison = aVal > bVal ? 1 : -1;
    return direction === 'asc' ? comparison : -comparison;
  });
};

/**
 * Filter array by search term
 * @param {Array} array - Array to filter
 * @param {string} searchTerm - Search term
 * @param {Array} searchKeys - Keys to search in
 * @returns {Array} Filtered array
 */
export const filterBySearch = (array, searchTerm, searchKeys) => {
  if (!searchTerm) return array;

  const term = searchTerm.toLowerCase();

  return array.filter(item => {
    return searchKeys.some(key => {
      const value = String(item[key] || '').toLowerCase();
      return value.includes(term);
    });
  });
};

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in ms
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait = 300) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Deep clone object
 * @param {any} obj - Object to clone
 * @returns {any} Cloned object
 */
export const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  if (obj instanceof Array) return obj.map(item => deepClone(item));

  const clonedObj = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clonedObj[key] = deepClone(obj[key]);
    }
  }
  return clonedObj;
};

export default {
  formatValue,
  formatNumber,
  formatCurrency,
  formatPercentage,
  formatDate,
  formatDateTime,
  formatBoolean,
  parseValue,
  formatFileSize,
  truncateText,
  generateCSV,
  calculateStats,
  paginate,
  sortByKey,
  filterBySearch,
  debounce,
  deepClone
};
