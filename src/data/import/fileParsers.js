/**
 * File Parsers for Excel and CSV/TSV files
 * Handles parsing of uploaded files into table data
 */

import * as XLSX from 'xlsx';
import Papa from 'papaparse';
import { detectColumnType, DataSourceType, createColumn } from '../types';

/**
 * Parse Excel file (.xlsx, .xls)
 * @param {File} file - Excel file
 * @param {Object} options - Parse options
 * @returns {Promise<Object>} Parsed table data
 */
export const parseExcelFile = (file, options = {}) => {
  return new Promise((resolve, reject) => {
    const {
      sheetName = null,
      hasHeaders = true,
      skipRows = 0
    } = options;

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });

        // Get sheet to parse
        const sheet = sheetName
          ? workbook.Sheets[sheetName]
          : workbook.Sheets[workbook.SheetNames[0]];

        if (!sheet) {
          reject(new Error(`Sheet not found: ${sheetName || workbook.SheetNames[0]}`));
          return;
        }

        // Convert sheet to JSON
        const jsonData = XLSX.utils.sheet_to_json(sheet, {
          header: 1,
          defval: null,
          blankrows: false
        });

        if (jsonData.length === 0) {
          reject(new Error('No data found in Excel file'));
          return;
        }

        // Skip rows if specified
        const dataRows = skipRows > 0 ? jsonData.slice(skipRows) : jsonData;

        if (dataRows.length === 0) {
          reject(new Error('No data after skipping rows'));
          return;
        }

        // Parse into table structure
        const result = parseArrayData(dataRows, { hasHeaders });

        // Add metadata
        result.metadata = {
          fileName: file.name,
          fileSize: file.size,
          sheetName: sheetName || workbook.SheetNames[0],
          allSheets: workbook.SheetNames,
          parsedAt: new Date().toISOString()
        };

        resolve(result);
      } catch (error) {
        reject(new Error(`Failed to parse Excel file: ${error.message}`));
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read Excel file'));
    };

    reader.readAsArrayBuffer(file);
  });
};

/**
 * Parse CSV/TSV file
 * @param {File} file - CSV/TSV file
 * @param {Object} options - Parse options
 * @returns {Promise<Object>} Parsed table data
 */
export const parseCSVFile = (file, options = {}) => {
  return new Promise((resolve, reject) => {
    const {
      delimiter = ',',
      hasHeaders = true,
      skipRows = 0,
      encoding = 'UTF-8'
    } = options;

    Papa.parse(file, {
      delimiter: delimiter === 'auto' ? '' : delimiter,
      header: false,
      skipEmptyLines: true,
      encoding,
      complete: (results) => {
        try {
          if (results.errors.length > 0) {
            console.warn('CSV parsing warnings:', results.errors);
          }

          if (!results.data || results.data.length === 0) {
            reject(new Error('No data found in CSV file'));
            return;
          }

          // Skip rows if specified
          const dataRows = skipRows > 0 ? results.data.slice(skipRows) : results.data;

          if (dataRows.length === 0) {
            reject(new Error('No data after skipping rows'));
            return;
          }

          // Parse into table structure
          const result = parseArrayData(dataRows, { hasHeaders });

          // Add metadata
          result.metadata = {
            fileName: file.name,
            fileSize: file.size,
            delimiter: results.meta.delimiter,
            encoding,
            parsedAt: new Date().toISOString()
          };

          resolve(result);
        } catch (error) {
          reject(new Error(`Failed to parse CSV file: ${error.message}`));
        }
      },
      error: (error) => {
        reject(new Error(`CSV parsing error: ${error.message}`));
      }
    });
  });
};

/**
 * Parse array data into table structure
 * @param {Array<Array>} data - 2D array of data
 * @param {Object} options - Parse options
 * @returns {Object} Table data with columns and rows
 */
const parseArrayData = (data, options = {}) => {
  const { hasHeaders = true } = options;

  if (data.length === 0) {
    return { columns: [], rows: [] };
  }

  // Extract headers
  let headers;
  let dataStart;

  if (hasHeaders) {
    headers = data[0].map((h, i) => h || `Column ${i + 1}`);
    dataStart = 1;
  } else {
    headers = data[0].map((_, i) => `Column ${i + 1}`);
    dataStart = 0;
  }

  // Create columns with type detection
  const columns = headers.map((name, index) => {
    const columnValues = data.slice(dataStart).map(row => row[index]);
    const detectedType = detectColumnType(columnValues);

    return createColumn({
      id: `col-${index}`,
      name: String(name),
      type: detectedType
    });
  });

  // Create rows
  const rows = data.slice(dataStart).map((row, rowIndex) => {
    const rowData = {};
    columns.forEach((col, colIndex) => {
      rowData[col.id] = row[colIndex] !== undefined ? row[colIndex] : null;
    });

    return {
      id: `row-${rowIndex}`,
      data: rowData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  });

  return {
    name: 'Imported Data',
    columns,
    rows
  };
};

/**
 * Detect file type from extension
 * @param {string} fileName - File name
 * @returns {string} Data source type
 */
export const detectFileType = (fileName) => {
  const extension = fileName.split('.').pop().toLowerCase();

  const typeMap = {
    'xlsx': DataSourceType.FILE_EXCEL,
    'xls': DataSourceType.FILE_EXCEL,
    'csv': DataSourceType.FILE_CSV,
    'tsv': DataSourceType.FILE_TSV,
    'txt': DataSourceType.FILE_CSV
  };

  return typeMap[extension] || DataSourceType.FILE_CSV;
};

/**
 * Get delimiter for file type
 * @param {string} type - Data source type
 * @returns {string} Delimiter character
 */
export const getDelimiterForType = (type) => {
  const delimiterMap = {
    [DataSourceType.FILE_CSV]: ',',
    [DataSourceType.FILE_TSV]: '\t'
  };

  return delimiterMap[type] || ',';
};

/**
 * Validate file before parsing
 * @param {File} file - File to validate
 * @param {Object} options - Validation options
 * @returns {Object} Validation result
 */
export const validateFile = (file, options = {}) => {
  const {
    maxSize = 50 * 1024 * 1024, // 50MB default
    allowedTypes = [
      DataSourceType.FILE_EXCEL,
      DataSourceType.FILE_CSV,
      DataSourceType.FILE_TSV
    ]
  } = options;

  const errors = [];

  // Check file size
  if (file.size > maxSize) {
    errors.push(`File size (${formatBytes(file.size)}) exceeds maximum (${formatBytes(maxSize)})`);
  }

  // Check file type
  const fileType = detectFileType(file.name);
  if (!allowedTypes.includes(fileType)) {
    errors.push(`File type not supported: ${file.name.split('.').pop()}`);
  }

  return {
    valid: errors.length === 0,
    errors,
    fileType
  };
};

/**
 * Format bytes to human-readable string
 */
const formatBytes = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

/**
 * Parse file based on type
 * @param {File} file - File to parse
 * @param {Object} options - Parse options
 * @returns {Promise<Object>} Parsed table data
 */
export const parseFile = async (file, options = {}) => {
  // Validate file
  const validation = validateFile(file, options);
  if (!validation.valid) {
    throw new Error(validation.errors.join(', '));
  }

  const fileType = validation.fileType;

  // Parse based on type
  switch (fileType) {
    case DataSourceType.FILE_EXCEL:
      return parseExcelFile(file, options);

    case DataSourceType.FILE_CSV:
      return parseCSVFile(file, {
        ...options,
        delimiter: getDelimiterForType(DataSourceType.FILE_CSV)
      });

    case DataSourceType.FILE_TSV:
      return parseCSVFile(file, {
        ...options,
        delimiter: getDelimiterForType(DataSourceType.FILE_TSV)
      });

    default:
      throw new Error(`Unsupported file type: ${fileType}`);
  }
};

export default {
  parseExcelFile,
  parseCSVFile,
  parseFile,
  detectFileType,
  getDelimiterForType,
  validateFile
};
