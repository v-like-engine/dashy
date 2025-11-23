/**
 * Data Module Types and Interfaces
 * Central type definitions for the data import and table management system
 */

/**
 * Data source types
 */
export const DataSourceType = {
  FILE_EXCEL: 'file_excel',
  FILE_CSV: 'file_csv',
  FILE_TSV: 'file_tsv',
  DATABASE_MONGODB: 'database_mongodb',
  DATABASE_MYSQL: 'database_mysql',
  DATABASE_POSTGRESQL: 'database_postgresql',
  MANUAL: 'manual'
};

/**
 * Data types for columns
 */
export const DataType = {
  STRING: 'string',
  NUMBER: 'number',
  BOOLEAN: 'boolean',
  DATE: 'date',
  DATETIME: 'datetime',
  CURRENCY: 'currency',
  PERCENTAGE: 'percentage',
  AUTO: 'auto'
};

/**
 * Import status
 */
export const ImportStatus = {
  IDLE: 'idle',
  UPLOADING: 'uploading',
  PROCESSING: 'processing',
  SUCCESS: 'success',
  ERROR: 'error'
};

/**
 * Database connection status
 */
export const ConnectionStatus = {
  DISCONNECTED: 'disconnected',
  CONNECTING: 'connecting',
  CONNECTED: 'connected',
  ERROR: 'error'
};

/**
 * Table validation rules
 */
export const ValidationRule = {
  REQUIRED: 'required',
  UNIQUE: 'unique',
  MIN: 'min',
  MAX: 'max',
  PATTERN: 'pattern',
  CUSTOM: 'custom'
};

/**
 * Creates a new data source configuration
 * @param {Object} config - Data source configuration
 * @returns {Object} Data source object
 */
export const createDataSource = (config = {}) => ({
  id: config.id || generateId(),
  name: config.name || 'Untitled Data Source',
  type: config.type || DataSourceType.MANUAL,
  createdAt: config.createdAt || new Date().toISOString(),
  updatedAt: config.updatedAt || new Date().toISOString(),
  config: config.config || {},
  metadata: config.metadata || {}
});

/**
 * Creates a new table structure
 * @param {Object} config - Table configuration
 * @returns {Object} Table object
 */
export const createTable = (config = {}) => ({
  id: config.id || generateId(),
  name: config.name || 'Untitled Table',
  dataSourceId: config.dataSourceId || null,
  columns: config.columns || [],
  rows: config.rows || [],
  createdAt: config.createdAt || new Date().toISOString(),
  updatedAt: config.updatedAt || new Date().toISOString(),
  metadata: {
    rowCount: config.rows?.length || 0,
    columnCount: config.columns?.length || 0,
    ...config.metadata
  }
});

/**
 * Creates a new column definition
 * @param {Object} config - Column configuration
 * @returns {Object} Column object
 */
export const createColumn = (config = {}) => ({
  id: config.id || generateId(),
  name: config.name || 'Column',
  type: config.type || DataType.AUTO,
  format: config.format || null,
  validations: config.validations || [],
  metadata: config.metadata || {}
});

/**
 * Creates a new row
 * @param {Array} columns - Column definitions
 * @param {Object} data - Row data
 * @returns {Object} Row object
 */
export const createRow = (columns = [], data = {}) => ({
  id: generateId(),
  data: columns.reduce((acc, col) => {
    acc[col.id] = data[col.id] !== undefined ? data[col.id] : null;
    return acc;
  }, {}),
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});

/**
 * Creates a database connection configuration
 * @param {Object} config - Connection configuration
 * @returns {Object} Database connection object
 */
export const createDatabaseConnection = (config = {}) => ({
  id: config.id || generateId(),
  name: config.name || 'Untitled Connection',
  type: config.type || DataSourceType.DATABASE_MONGODB,
  status: config.status || ConnectionStatus.DISCONNECTED,
  host: config.host || 'localhost',
  port: config.port || getDefaultPort(config.type),
  database: config.database || '',
  username: config.username || '',
  password: config.password || '',
  options: config.options || {},
  createdAt: config.createdAt || new Date().toISOString(),
  lastConnected: config.lastConnected || null
});

/**
 * Creates an import configuration
 * @param {Object} config - Import configuration
 * @returns {Object} Import config object
 */
export const createImportConfig = (config = {}) => ({
  id: config.id || generateId(),
  type: config.type || DataSourceType.FILE_CSV,
  status: config.status || ImportStatus.IDLE,
  fileName: config.fileName || '',
  fileSize: config.fileSize || 0,
  options: {
    hasHeaders: config.options?.hasHeaders !== false,
    delimiter: config.options?.delimiter || ',',
    encoding: config.options?.encoding || 'UTF-8',
    skipRows: config.options?.skipRows || 0,
    ...config.options
  },
  progress: config.progress || 0,
  error: config.error || null,
  startedAt: config.startedAt || null,
  completedAt: config.completedAt || null
});

/**
 * Creates a chart data format from table data
 * @param {Object} table - Table object
 * @param {Object} config - Chart config (labelColumn, dataColumns)
 * @returns {Object} Chart-ready data
 */
export const createChartData = (table, config = {}) => {
  const { labelColumn, dataColumns = [] } = config;

  if (!table || !table.rows || table.rows.length === 0) {
    return { labels: [], datasets: [] };
  }

  const labels = labelColumn
    ? table.rows.map(row => row.data[labelColumn] || '')
    : table.rows.map((_, i) => `Row ${i + 1}`);

  const datasets = dataColumns.map(colId => {
    const column = table.columns.find(c => c.id === colId);
    return {
      label: column?.name || colId,
      data: table.rows.map(row => {
        const value = row.data[colId];
        return typeof value === 'number' ? value : parseFloat(value) || 0;
      })
    };
  });

  return { labels, datasets };
};

/**
 * Generates a unique ID
 * @returns {string} Unique identifier
 */
function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Gets default port for database type
 * @param {string} type - Database type
 * @returns {number} Default port
 */
function getDefaultPort(type) {
  const ports = {
    [DataSourceType.DATABASE_MONGODB]: 27017,
    [DataSourceType.DATABASE_MYSQL]: 3306,
    [DataSourceType.DATABASE_POSTGRESQL]: 5432
  };
  return ports[type] || 0;
}

/**
 * Validation functions
 */
export const validators = {
  required: (value) => ({
    valid: value !== null && value !== undefined && value !== '',
    message: 'This field is required'
  }),

  unique: (value, allValues) => ({
    valid: allValues.filter(v => v === value).length === 1,
    message: 'This value must be unique'
  }),

  min: (value, minValue) => ({
    valid: parseFloat(value) >= minValue,
    message: `Value must be at least ${minValue}`
  }),

  max: (value, maxValue) => ({
    valid: parseFloat(value) <= maxValue,
    message: `Value must be at most ${maxValue}`
  }),

  pattern: (value, pattern) => ({
    valid: new RegExp(pattern).test(value),
    message: 'Value does not match required pattern'
  })
};

/**
 * Data type detection from value
 * @param {any} value - Value to detect type
 * @returns {string} Detected data type
 */
export const detectDataType = (value) => {
  if (value === null || value === undefined || value === '') {
    return DataType.STRING;
  }

  if (typeof value === 'boolean') {
    return DataType.BOOLEAN;
  }

  if (typeof value === 'number') {
    return DataType.NUMBER;
  }

  if (typeof value === 'string') {
    // Check for date
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return DataType.DATE;
    }

    // Check for datetime
    if (/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(value)) {
      return DataType.DATETIME;
    }

    // Check for currency
    if (/^[$€£¥]\d+(\.\d{2})?$/.test(value)) {
      return DataType.CURRENCY;
    }

    // Check for percentage
    if (/^\d+(\.\d+)?%$/.test(value)) {
      return DataType.PERCENTAGE;
    }

    // Check for number
    if (!isNaN(value) && !isNaN(parseFloat(value))) {
      return DataType.NUMBER;
    }
  }

  return DataType.STRING;
};

/**
 * Detects column types from array of values
 * @param {Array} values - Array of column values
 * @returns {string} Most common data type
 */
export const detectColumnType = (values) => {
  const types = values
    .filter(v => v !== null && v !== undefined && v !== '')
    .map(detectDataType);

  if (types.length === 0) return DataType.STRING;

  // Count type occurrences
  const typeCounts = types.reduce((acc, type) => {
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {});

  // Return most common type
  return Object.entries(typeCounts)
    .sort(([, a], [, b]) => b - a)[0][0];
};

export default {
  DataSourceType,
  DataType,
  ImportStatus,
  ConnectionStatus,
  ValidationRule,
  createDataSource,
  createTable,
  createColumn,
  createRow,
  createDatabaseConnection,
  createImportConfig,
  createChartData,
  validators,
  detectDataType,
  detectColumnType
};
