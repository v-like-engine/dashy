/**
 * Data Export API
 * Clean API for Agent 3 (charts) to consume table data in chart-ready formats
 */

/**
 * Export table data for charts
 * @param {Object} table - Table object from data store
 * @param {Object} config - Configuration for data export
 * @returns {Object} Chart-ready data in standard format
 */
export const exportTableForChart = (table, config = {}) => {
  if (!table || !table.rows || table.rows.length === 0) {
    return {
      labels: [],
      datasets: []
    };
  }

  const {
    labelColumn = null,           // Column ID to use for labels
    dataColumns = [],             // Array of column IDs for datasets
    rowFilter = null,             // Function to filter rows
    valueTransform = null,        // Function to transform values
    aggregation = null,           // Aggregation type: 'sum', 'avg', 'count', 'min', 'max'
    groupBy = null                // Column ID to group by
  } = config;

  let rows = table.rows;

  // Apply row filter if provided
  if (rowFilter && typeof rowFilter === 'function') {
    rows = rows.filter(rowFilter);
  }

  // Group data if groupBy is specified
  if (groupBy) {
    return exportGroupedData(table, rows, {
      labelColumn,
      dataColumns,
      groupBy,
      aggregation,
      valueTransform
    });
  }

  // Extract labels
  const labels = labelColumn
    ? rows.map(row => row.data[labelColumn] || '')
    : rows.map((_, i) => `Row ${i + 1}`);

  // Extract datasets
  const datasets = dataColumns.map(colId => {
    const column = table.columns.find(c => c.id === colId);
    const data = rows.map(row => {
      let value = row.data[colId];

      // Convert to number if needed
      if (typeof value === 'string' && !isNaN(value)) {
        value = parseFloat(value);
      } else if (typeof value !== 'number') {
        value = 0;
      }

      // Apply transformation if provided
      if (valueTransform && typeof valueTransform === 'function') {
        value = valueTransform(value, row, column);
      }

      return value;
    });

    return {
      label: column?.name || colId,
      data,
      columnId: colId,
      columnType: column?.type
    };
  });

  return { labels, datasets };
};

/**
 * Export grouped data with aggregation
 */
const exportGroupedData = (table, rows, config) => {
  const { labelColumn, dataColumns, groupBy, aggregation = 'sum', valueTransform } = config;

  // Group rows by groupBy column
  const groups = rows.reduce((acc, row) => {
    const groupValue = row.data[groupBy] || 'Unknown';
    if (!acc[groupValue]) {
      acc[groupValue] = [];
    }
    acc[groupValue].push(row);
    return acc;
  }, {});

  const labels = Object.keys(groups);

  // Aggregate data for each group
  const datasets = dataColumns.map(colId => {
    const column = table.columns.find(c => c.id === colId);
    const data = labels.map(label => {
      const groupRows = groups[label];
      const values = groupRows.map(row => {
        let value = row.data[colId];
        if (typeof value === 'string' && !isNaN(value)) {
          value = parseFloat(value);
        }
        return typeof value === 'number' ? value : 0;
      });

      return aggregateValues(values, aggregation);
    });

    return {
      label: column?.name || colId,
      data,
      columnId: colId,
      columnType: column?.type
    };
  });

  return { labels, datasets };
};

/**
 * Aggregate array of values
 */
const aggregateValues = (values, type) => {
  if (values.length === 0) return 0;

  switch (type) {
    case 'sum':
      return values.reduce((a, b) => a + b, 0);

    case 'avg':
    case 'average':
      return values.reduce((a, b) => a + b, 0) / values.length;

    case 'count':
      return values.length;

    case 'min':
      return Math.min(...values);

    case 'max':
      return Math.max(...values);

    default:
      return values.reduce((a, b) => a + b, 0);
  }
};

/**
 * Export table data for pie/doughnut charts
 * @param {Object} table - Table object
 * @param {Object} config - Configuration
 * @returns {Object} Pie chart data
 */
export const exportTableForPieChart = (table, config = {}) => {
  const {
    labelColumn,
    valueColumn,
    rowFilter = null,
    topN = null  // Limit to top N values
  } = config;

  if (!table || !labelColumn || !valueColumn) {
    return { labels: [], datasets: [{ data: [] }] };
  }

  let rows = table.rows;

  if (rowFilter && typeof rowFilter === 'function') {
    rows = rows.filter(rowFilter);
  }

  // Extract data
  let data = rows.map(row => ({
    label: row.data[labelColumn] || 'Unknown',
    value: parseFloat(row.data[valueColumn]) || 0
  }));

  // Sort by value descending
  data.sort((a, b) => b.value - a.value);

  // Limit to top N if specified
  if (topN && topN > 0) {
    const topData = data.slice(0, topN);
    const otherValue = data.slice(topN).reduce((sum, item) => sum + item.value, 0);

    if (otherValue > 0) {
      topData.push({ label: 'Other', value: otherValue });
    }

    data = topData;
  }

  return {
    labels: data.map(d => d.label),
    datasets: [{
      data: data.map(d => d.value)
    }]
  };
};

/**
 * Export table data for time series charts
 * @param {Object} table - Table object
 * @param {Object} config - Configuration
 * @returns {Object} Time series data
 */
export const exportTableForTimeSeriesChart = (table, config = {}) => {
  const {
    dateColumn,
    dataColumns = [],
    dateFormat = 'auto',
    sortByDate = true
  } = config;

  if (!table || !dateColumn || dataColumns.length === 0) {
    return { labels: [], datasets: [] };
  }

  let rows = [...table.rows];

  // Sort by date if requested
  if (sortByDate) {
    rows.sort((a, b) => {
      const dateA = new Date(a.data[dateColumn]);
      const dateB = new Date(b.data[dateColumn]);
      return dateA - dateB;
    });
  }

  // Extract dates as labels
  const labels = rows.map(row => {
    const date = new Date(row.data[dateColumn]);
    return formatDate(date, dateFormat);
  });

  // Extract datasets
  const datasets = dataColumns.map(colId => {
    const column = table.columns.find(c => c.id === colId);
    const data = rows.map(row => {
      const value = row.data[colId];
      return typeof value === 'number' ? value : parseFloat(value) || 0;
    });

    return {
      label: column?.name || colId,
      data,
      columnId: colId,
      columnType: column?.type
    };
  });

  return { labels, datasets };
};

/**
 * Format date for display
 */
const formatDate = (date, format) => {
  if (isNaN(date.getTime())) return 'Invalid Date';

  switch (format) {
    case 'year':
      return date.getFullYear().toString();

    case 'month':
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });

    case 'day':
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    case 'full':
      return date.toLocaleDateString('en-US');

    case 'auto':
    default:
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
};

/**
 * Export table data for scatter charts
 * @param {Object} table - Table object
 * @param {Object} config - Configuration
 * @returns {Object} Scatter chart data
 */
export const exportTableForScatterChart = (table, config = {}) => {
  const {
    xColumn,
    yColumn,
    labelColumn = null,
    rowFilter = null
  } = config;

  if (!table || !xColumn || !yColumn) {
    return { datasets: [] };
  }

  let rows = table.rows;

  if (rowFilter && typeof rowFilter === 'function') {
    rows = rows.filter(rowFilter);
  }

  const data = rows.map(row => ({
    x: parseFloat(row.data[xColumn]) || 0,
    y: parseFloat(row.data[yColumn]) || 0,
    label: labelColumn ? row.data[labelColumn] : null
  }));

  const xCol = table.columns.find(c => c.id === xColumn);
  const yCol = table.columns.find(c => c.id === yColumn);

  return {
    datasets: [{
      label: `${xCol?.name || xColumn} vs ${yCol?.name || yColumn}`,
      data
    }]
  };
};

/**
 * Get available columns for chart binding
 * @param {Object} table - Table object
 * @returns {Array} Array of column info for chart configuration
 */
export const getAvailableColumns = (table) => {
  if (!table || !table.columns) return [];

  return table.columns.map(col => ({
    id: col.id,
    name: col.name,
    type: col.type,
    suitable: getSuitableChartTypes(col.type)
  }));
};

/**
 * Get suitable chart types for a column data type
 */
const getSuitableChartTypes = (dataType) => {
  const suitability = {
    string: ['label', 'category', 'pie'],
    number: ['value', 'line', 'bar', 'scatter'],
    currency: ['value', 'bar', 'line'],
    percentage: ['value', 'bar', 'line'],
    date: ['label', 'timeSeries'],
    datetime: ['label', 'timeSeries'],
    boolean: ['category', 'pie']
  };

  return suitability[dataType] || ['value'];
};

/**
 * Validate chart configuration
 * @param {Object} table - Table object
 * @param {Object} config - Chart configuration
 * @returns {Object} Validation result
 */
export const validateChartConfig = (table, config) => {
  const errors = [];
  const warnings = [];

  if (!table) {
    errors.push('Table not found');
    return { valid: false, errors, warnings };
  }

  if (!config.dataColumns || config.dataColumns.length === 0) {
    errors.push('At least one data column is required');
  }

  // Validate column IDs exist
  const columnIds = table.columns.map(c => c.id);

  if (config.labelColumn && !columnIds.includes(config.labelColumn)) {
    errors.push(`Label column "${config.labelColumn}" not found`);
  }

  if (config.dataColumns) {
    config.dataColumns.forEach(colId => {
      if (!columnIds.includes(colId)) {
        errors.push(`Data column "${colId}" not found`);
      }
    });
  }

  // Check for empty table
  if (table.rows.length === 0) {
    warnings.push('Table has no data');
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings
  };
};

/**
 * Get data summary for preview
 * @param {Object} table - Table object
 * @param {number} limit - Number of rows to include
 * @returns {Object} Data summary
 */
export const getDataSummary = (table, limit = 5) => {
  if (!table) return null;

  return {
    name: table.name,
    rowCount: table.rows.length,
    columnCount: table.columns.length,
    columns: table.columns.map(col => ({
      id: col.id,
      name: col.name,
      type: col.type
    })),
    preview: table.rows.slice(0, limit).map(row => row.data)
  };
};

export default {
  exportTableForChart,
  exportTableForPieChart,
  exportTableForTimeSeriesChart,
  exportTableForScatterChart,
  getAvailableColumns,
  validateChartConfig,
  getDataSummary
};
