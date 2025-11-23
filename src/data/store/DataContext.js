/**
 * Data Context and Store
 * Centralized state management for all data sources, tables, and connections
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  createTable,
  createDataSource,
  createDatabaseConnection,
  DataSourceType,
  ConnectionStatus
} from '../types';

const DataContext = createContext(null);

/**
 * Local storage keys
 */
const STORAGE_KEYS = {
  TABLES: 'dashy_tables',
  DATA_SOURCES: 'dashy_data_sources',
  DB_CONNECTIONS: 'dashy_db_connections'
};

/**
 * Data Provider Component
 */
export const DataProvider = ({ children }) => {
  // State
  const [tables, setTables] = useState([]);
  const [dataSources, setDataSources] = useState([]);
  const [dbConnections, setDbConnections] = useState([]);
  const [activeTableId, setActiveTableId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    loadFromStorage();
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    saveToStorage();
  }, [tables, dataSources, dbConnections]);

  /**
   * Load data from localStorage
   */
  const loadFromStorage = () => {
    try {
      const storedTables = localStorage.getItem(STORAGE_KEYS.TABLES);
      const storedSources = localStorage.getItem(STORAGE_KEYS.DATA_SOURCES);
      const storedConnections = localStorage.getItem(STORAGE_KEYS.DB_CONNECTIONS);

      if (storedTables) setTables(JSON.parse(storedTables));
      if (storedSources) setDataSources(JSON.parse(storedSources));
      if (storedConnections) setDbConnections(JSON.parse(storedConnections));
    } catch (error) {
      console.error('Error loading data from storage:', error);
    }
  };

  /**
   * Save data to localStorage
   */
  const saveToStorage = () => {
    try {
      localStorage.setItem(STORAGE_KEYS.TABLES, JSON.stringify(tables));
      localStorage.setItem(STORAGE_KEYS.DATA_SOURCES, JSON.stringify(dataSources));
      localStorage.setItem(STORAGE_KEYS.DB_CONNECTIONS, JSON.stringify(dbConnections));
    } catch (error) {
      console.error('Error saving data to storage:', error);
    }
  };

  /**
   * Table Management
   */
  const addTable = useCallback((tableConfig) => {
    const newTable = createTable(tableConfig);
    setTables(prev => [...prev, newTable]);
    setActiveTableId(newTable.id);
    return newTable;
  }, []);

  const updateTable = useCallback((tableId, updates) => {
    setTables(prev => prev.map(table =>
      table.id === tableId
        ? { ...table, ...updates, updatedAt: new Date().toISOString() }
        : table
    ));
  }, []);

  const deleteTable = useCallback((tableId) => {
    setTables(prev => prev.filter(table => table.id !== tableId));
    if (activeTableId === tableId) {
      setActiveTableId(tables[0]?.id || null);
    }
  }, [activeTableId, tables]);

  const getTable = useCallback((tableId) => {
    return tables.find(table => table.id === tableId);
  }, [tables]);

  /**
   * Row Management
   */
  const addRow = useCallback((tableId, rowData) => {
    const table = getTable(tableId);
    if (!table) return;

    const newRow = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      data: rowData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    updateTable(tableId, {
      rows: [...table.rows, newRow],
      metadata: {
        ...table.metadata,
        rowCount: table.rows.length + 1
      }
    });

    return newRow;
  }, [getTable, updateTable]);

  const updateRow = useCallback((tableId, rowId, updates) => {
    const table = getTable(tableId);
    if (!table) return;

    updateTable(tableId, {
      rows: table.rows.map(row =>
        row.id === rowId
          ? { ...row, data: { ...row.data, ...updates }, updatedAt: new Date().toISOString() }
          : row
      )
    });
  }, [getTable, updateTable]);

  const deleteRow = useCallback((tableId, rowId) => {
    const table = getTable(tableId);
    if (!table) return;

    updateTable(tableId, {
      rows: table.rows.filter(row => row.id !== rowId),
      metadata: {
        ...table.metadata,
        rowCount: table.rows.length - 1
      }
    });
  }, [getTable, updateTable]);

  /**
   * Column Management
   */
  const addColumn = useCallback((tableId, columnConfig) => {
    const table = getTable(tableId);
    if (!table) return;

    const newColumn = {
      id: columnConfig.id || `col-${Date.now()}`,
      name: columnConfig.name || 'New Column',
      type: columnConfig.type || 'string',
      format: columnConfig.format || null,
      validations: columnConfig.validations || []
    };

    // Add column to table
    const updatedRows = table.rows.map(row => ({
      ...row,
      data: { ...row.data, [newColumn.id]: null }
    }));

    updateTable(tableId, {
      columns: [...table.columns, newColumn],
      rows: updatedRows,
      metadata: {
        ...table.metadata,
        columnCount: table.columns.length + 1
      }
    });

    return newColumn;
  }, [getTable, updateTable]);

  const updateColumn = useCallback((tableId, columnId, updates) => {
    const table = getTable(tableId);
    if (!table) return;

    updateTable(tableId, {
      columns: table.columns.map(col =>
        col.id === columnId ? { ...col, ...updates } : col
      )
    });
  }, [getTable, updateTable]);

  const deleteColumn = useCallback((tableId, columnId) => {
    const table = getTable(tableId);
    if (!table) return;

    // Remove column from rows
    const updatedRows = table.rows.map(row => {
      const newData = { ...row.data };
      delete newData[columnId];
      return { ...row, data: newData };
    });

    updateTable(tableId, {
      columns: table.columns.filter(col => col.id !== columnId),
      rows: updatedRows,
      metadata: {
        ...table.metadata,
        columnCount: table.columns.length - 1
      }
    });
  }, [getTable, updateTable]);

  /**
   * Data Source Management
   */
  const addDataSource = useCallback((sourceConfig) => {
    const newSource = createDataSource(sourceConfig);
    setDataSources(prev => [...prev, newSource]);
    return newSource;
  }, []);

  const updateDataSource = useCallback((sourceId, updates) => {
    setDataSources(prev => prev.map(source =>
      source.id === sourceId
        ? { ...source, ...updates, updatedAt: new Date().toISOString() }
        : source
    ));
  }, []);

  const deleteDataSource = useCallback((sourceId) => {
    setDataSources(prev => prev.filter(source => source.id !== sourceId));
    // Also delete associated tables
    setTables(prev => prev.filter(table => table.dataSourceId !== sourceId));
  }, []);

  /**
   * Database Connection Management
   */
  const addDbConnection = useCallback((connectionConfig) => {
    const newConnection = createDatabaseConnection(connectionConfig);
    setDbConnections(prev => [...prev, newConnection]);
    return newConnection;
  }, []);

  const updateDbConnection = useCallback((connectionId, updates) => {
    setDbConnections(prev => prev.map(conn =>
      conn.id === connectionId ? { ...conn, ...updates } : conn
    ));
  }, []);

  const deleteDbConnection = useCallback((connectionId) => {
    setDbConnections(prev => prev.filter(conn => conn.id !== connectionId));
  }, []);

  /**
   * Import data into new table
   */
  const importData = useCallback((sourceConfig, tableData) => {
    setIsLoading(true);
    try {
      // Create data source
      const dataSource = addDataSource(sourceConfig);

      // Create table from imported data
      const table = addTable({
        name: tableData.name || sourceConfig.name,
        dataSourceId: dataSource.id,
        columns: tableData.columns,
        rows: tableData.rows
      });

      setIsLoading(false);
      return { dataSource, table };
    } catch (error) {
      setIsLoading(false);
      throw error;
    }
  }, [addDataSource, addTable]);

  /**
   * Export table data for charts
   */
  const exportTableForChart = useCallback((tableId, config = {}) => {
    const table = getTable(tableId);
    if (!table) return null;

    const { labelColumn, dataColumns = [] } = config;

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
  }, [getTable]);

  /**
   * Get table statistics
   */
  const getTableStats = useCallback((tableId) => {
    const table = getTable(tableId);
    if (!table) return null;

    const stats = {
      rowCount: table.rows.length,
      columnCount: table.columns.length,
      columns: table.columns.map(col => {
        const values = table.rows.map(row => row.data[col.id]).filter(v => v != null);

        if (col.type === 'number' || col.type === 'currency' || col.type === 'percentage') {
          const numbers = values.map(v => parseFloat(v)).filter(n => !isNaN(n));
          return {
            id: col.id,
            name: col.name,
            type: col.type,
            count: values.length,
            nullCount: table.rows.length - values.length,
            min: numbers.length > 0 ? Math.min(...numbers) : null,
            max: numbers.length > 0 ? Math.max(...numbers) : null,
            avg: numbers.length > 0 ? numbers.reduce((a, b) => a + b, 0) / numbers.length : null,
            sum: numbers.length > 0 ? numbers.reduce((a, b) => a + b, 0) : null
          };
        }

        return {
          id: col.id,
          name: col.name,
          type: col.type,
          count: values.length,
          nullCount: table.rows.length - values.length,
          unique: new Set(values).size
        };
      })
    };

    return stats;
  }, [getTable]);

  /**
   * Clear all data
   */
  const clearAllData = useCallback(() => {
    setTables([]);
    setDataSources([]);
    setDbConnections([]);
    setActiveTableId(null);
    localStorage.removeItem(STORAGE_KEYS.TABLES);
    localStorage.removeItem(STORAGE_KEYS.DATA_SOURCES);
    localStorage.removeItem(STORAGE_KEYS.DB_CONNECTIONS);
  }, []);

  const value = {
    // State
    tables,
    dataSources,
    dbConnections,
    activeTableId,
    isLoading,

    // Table operations
    addTable,
    updateTable,
    deleteTable,
    getTable,
    setActiveTableId,

    // Row operations
    addRow,
    updateRow,
    deleteRow,

    // Column operations
    addColumn,
    updateColumn,
    deleteColumn,

    // Data source operations
    addDataSource,
    updateDataSource,
    deleteDataSource,

    // Database connection operations
    addDbConnection,
    updateDbConnection,
    deleteDbConnection,

    // Import/Export
    importData,
    exportTableForChart,
    getTableStats,

    // Utility
    clearAllData
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

/**
 * Custom hook to use data context
 */
export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export default DataContext;
