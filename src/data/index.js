/**
 * Data Module
 * Main entry point for the data import and table management system
 *
 * This module provides:
 * - Data import from Excel, CSV, TSV files
 * - Database connections (MongoDB, MySQL, PostgreSQL)
 * - Table creation and editing
 * - Data preview and statistics
 * - Data export API for charts
 */

// Store and Context
export { DataProvider, useData } from './store/DataContext';

// Types and Constants
export {
  DataSourceType,
  DataType,
  ImportStatus,
  ConnectionStatus,
  ValidationRule,
  createTable,
  createColumn,
  createRow,
  createDataSource,
  createDatabaseConnection,
  createImportConfig,
  createChartData,
  validators,
  detectDataType,
  detectColumnType
} from './types';

// Import Components
export { default as FileUpload } from './import/FileUpload';
export { default as DatabaseConnection } from './import/DatabaseConnection';

// Import Utilities
export {
  parseExcelFile,
  parseCSVFile,
  parseFile,
  detectFileType,
  getDelimiterForType,
  validateFile
} from './import/fileParsers';

export {
  MongoDBConnector,
  MySQLConnector,
  PostgreSQLConnector,
  createConnector,
  getDefaultPort,
  validateConnectionConfig
} from './import/dbConnectors';

// Table Components
export { default as TableEditor } from './tables/TableEditor';
export { default as TableConstructor } from './tables/TableConstructor';

// Preview Components
export { default as TablePreview } from './preview/TablePreview';
export { default as TableStats } from './preview/TableStats';

// UI Components
export { default as DataManager } from './ui/DataManager';
export { default as TableSelector } from './ui/TableSelector';

// Utilities
export {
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
} from './utils/formatters';

// Data Export API (for Agent 3 - Charts)
export {
  exportTableForChart,
  exportTableForPieChart,
  exportTableForTimeSeriesChart,
  exportTableForScatterChart,
  getAvailableColumns,
  validateChartConfig,
  getDataSummary
} from './utils/dataExport';

/**
 * Version information
 */
export const DATA_MODULE_VERSION = '1.0.0';

/**
 * Module metadata
 */
export const DATA_MODULE_INFO = {
  version: DATA_MODULE_VERSION,
  name: 'Data Import & Table Management',
  description: 'Complete data management system with import, editing, and export capabilities',
  features: [
    'Excel/CSV/TSV file import',
    'Database connections (MongoDB, MySQL, PostgreSQL)',
    'Table creation and editing',
    'Inline cell editing with validation',
    'Data preview and statistics',
    'Pagination and sorting',
    'Data export API for charts',
    'Type detection and formatting'
  ],
  author: 'Agent 2',
  lastUpdated: '2025-11-23'
};

export default {
  version: DATA_MODULE_VERSION,
  info: DATA_MODULE_INFO
};
