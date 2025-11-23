/**
 * Data Module Usage Examples
 * Demonstrates how to use the data import and table management system
 */

import React from 'react';
import {
  DataProvider,
  useData,
  FileUpload,
  DatabaseConnection,
  TableConstructor,
  TableEditor,
  TablePreview,
  TableStats,
  TableSelector,
  DataManager,
  exportTableForChart,
  exportTableForPieChart,
  getAvailableColumns
} from '../index';

/**
 * Example 1: Basic Setup
 * Wrap your app with DataProvider to enable data management
 */
export function Example1_BasicSetup() {
  return (
    <DataProvider>
      <YourApp />
    </DataProvider>
  );
}

function YourApp() {
  return <div>Your application content</div>;
}

/**
 * Example 2: File Import
 * Import data from Excel or CSV files
 */
export function Example2_FileImport() {
  const handleFileProcessed = (data) => {
    console.log('Imported table:', data.tableData);
    console.log('Data source:', data.sourceConfig);
    alert(`Successfully imported ${data.tableData.rows.length} rows!`);
  };

  const handleError = (error) => {
    console.error('Import error:', error);
    alert(`Import failed: ${error.message}`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Import Your Data</h2>
      <FileUpload
        onFileProcessed={handleFileProcessed}
        onError={handleError}
      />
    </div>
  );
}

/**
 * Example 3: Database Connection
 * Connect to MongoDB, MySQL, or PostgreSQL
 */
export function Example3_DatabaseConnection() {
  const handleConnectionSuccess = (data) => {
    console.log('Imported from database:', data);
    alert('Database table imported successfully!');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Connect to Database</h2>
      <DatabaseConnection onConnectionSuccess={handleConnectionSuccess} />
    </div>
  );
}

/**
 * Example 4: Create Table Manually
 * Build a table from scratch with custom columns
 */
export function Example4_CreateTable() {
  const handleTableCreated = (table) => {
    console.log('Created table:', table);
    alert(`Table "${table.name}" created with ${table.columns.length} columns`);
  };

  const handleCancel = () => {
    console.log('Table creation cancelled');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Create New Table</h2>
      <TableConstructor
        onTableCreated={handleTableCreated}
        onCancel={handleCancel}
      />
    </div>
  );
}

/**
 * Example 5: Edit Table
 * Inline editing with add/remove rows and columns
 */
export function Example5_EditTable() {
  const { tables } = useData();
  const tableId = tables[0]?.id; // Use first table

  if (!tableId) {
    return <div>No tables available. Import or create a table first.</div>;
  }

  return (
    <div style={{ padding: '20px', height: '600px' }}>
      <h2>Edit Table</h2>
      <TableEditor tableId={tableId} />
    </div>
  );
}

/**
 * Example 6: Preview Table Data
 * Display table with pagination and search
 */
export function Example6_PreviewTable() {
  const { tables } = useData();
  const tableId = tables[0]?.id;

  if (!tableId) {
    return <div>No tables available</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Table Preview</h2>
      <TablePreview
        tableId={tableId}
        pageSize={10}
        showPagination={true}
        maxHeight="400px"
      />
    </div>
  );
}

/**
 * Example 7: View Table Statistics
 * Display summary statistics for table data
 */
export function Example7_TableStatistics() {
  const { tables } = useData();
  const tableId = tables[0]?.id;

  if (!tableId) {
    return <div>No tables available</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Table Statistics</h2>
      <TableStats tableId={tableId} />
    </div>
  );
}

/**
 * Example 8: Complete Data Manager UI
 * Full-featured data management interface
 */
export function Example8_DataManager() {
  return (
    <div style={{ height: '100vh' }}>
      <DataManager />
    </div>
  );
}

/**
 * Example 9: Table Selector for Charts
 * Select table and columns for chart visualization
 */
export function Example9_TableSelector() {
  const [selection, setSelection] = React.useState(null);

  const handleSelectionChange = (newSelection) => {
    console.log('Selection changed:', newSelection);
    setSelection(newSelection);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px' }}>
      <h2>Select Data for Chart</h2>
      <TableSelector
        onSelectionChange={handleSelectionChange}
        chartType="bar"
      />

      {selection?.valid && (
        <div style={{ marginTop: '20px', padding: '15px', background: '#e8f5e9', borderRadius: '8px' }}>
          <strong>Selection Valid!</strong>
          <p>Table: {selection.table.name}</p>
          <p>Ready to create chart</p>
        </div>
      )}
    </div>
  );
}

/**
 * Example 10: Export Data for Bar/Line Chart
 * Convert table data to chart format
 */
export function Example10_ExportForChart() {
  const { getTable, tables } = useData();
  const tableId = tables[0]?.id;
  const table = getTable(tableId);

  if (!table) {
    return <div>No tables available</div>;
  }

  // Export data for chart
  const chartData = exportTableForChart(table, {
    labelColumn: table.columns[0]?.id,  // First column as labels
    dataColumns: [table.columns[1]?.id], // Second column as data
    aggregation: 'sum'
  });

  return (
    <div style={{ padding: '20px' }}>
      <h2>Chart Data Export</h2>
      <pre style={{ background: '#f5f5f5', padding: '15px', borderRadius: '8px' }}>
        {JSON.stringify(chartData, null, 2)}
      </pre>
    </div>
  );
}

/**
 * Example 11: Export Data for Pie Chart
 * Convert table data to pie chart format
 */
export function Example11_ExportForPieChart() {
  const { getTable, tables } = useData();
  const tableId = tables[0]?.id;
  const table = getTable(tableId);

  if (!table) {
    return <div>No tables available</div>;
  }

  // Export data for pie chart
  const pieData = exportTableForPieChart(table, {
    labelColumn: table.columns[0]?.id,
    valueColumn: table.columns[1]?.id,
    topN: 5  // Show top 5 + "Other"
  });

  return (
    <div style={{ padding: '20px' }}>
      <h2>Pie Chart Data Export</h2>
      <pre style={{ background: '#f5f5f5', padding: '15px', borderRadius: '8px' }}>
        {JSON.stringify(pieData, null, 2)}
      </pre>
    </div>
  );
}

/**
 * Example 12: Using Data Hook
 * Access and manipulate data using the useData hook
 */
export function Example12_UseDataHook() {
  const {
    tables,
    addTable,
    updateTable,
    deleteTable,
    addRow,
    updateRow,
    deleteRow,
    addColumn,
    activeTableId,
    setActiveTableId
  } = useData();

  const createSampleTable = () => {
    const newTable = addTable({
      name: 'Sample Table',
      columns: [
        { id: 'col1', name: 'Name', type: 'string' },
        { id: 'col2', name: 'Value', type: 'number' }
      ],
      rows: []
    });

    // Add some rows
    addRow(newTable.id, { col1: 'Item 1', col2: 100 });
    addRow(newTable.id, { col1: 'Item 2', col2: 200 });
    addRow(newTable.id, { col1: 'Item 3', col2: 300 });

    setActiveTableId(newTable.id);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Data Hook Example</h2>
      <button onClick={createSampleTable} style={{ padding: '10px 20px', marginBottom: '20px' }}>
        Create Sample Table
      </button>

      <div>
        <strong>Tables:</strong> {tables.length}
      </div>
      <div>
        <strong>Active Table:</strong> {activeTableId || 'None'}
      </div>

      {tables.length > 0 && (
        <ul style={{ marginTop: '20px' }}>
          {tables.map(table => (
            <li key={table.id}>
              {table.name} - {table.rows.length} rows × {table.columns.length} columns
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * Example 13: Get Available Columns
 * Get column information for chart configuration
 */
export function Example13_GetColumns() {
  const { getTable, tables } = useData();
  const tableId = tables[0]?.id;
  const table = getTable(tableId);

  if (!table) {
    return <div>No tables available</div>;
  }

  const columns = getAvailableColumns(table);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Available Columns</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f5f5f5' }}>
            <th style={{ padding: '10px', textAlign: 'left' }}>Name</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Type</th>
            <th style={{ padding: '10px', textAlign: 'left' }}>Suitable For</th>
          </tr>
        </thead>
        <tbody>
          {columns.map(col => (
            <tr key={col.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '10px' }}>{col.name}</td>
              <td style={{ padding: '10px' }}>{col.type}</td>
              <td style={{ padding: '10px' }}>{col.suitable.join(', ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Example 14: Complete Integration Example
 * Shows how to integrate all components in a real application
 */
export function Example14_CompleteIntegration() {
  const { tables, activeTableId, setActiveTableId } = useData();
  const [view, setView] = React.useState('import'); // 'import', 'manage', 'visualize'
  const [chartSelection, setChartSelection] = React.useState(null);

  return (
    <DataProvider>
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
        {/* Navigation */}
        <nav style={{ padding: '15px', background: '#2c3e50', color: 'white', display: 'flex', gap: '15px' }}>
          <button onClick={() => setView('import')} style={{ padding: '8px 15px' }}>
            Import Data
          </button>
          <button onClick={() => setView('manage')} style={{ padding: '8px 15px' }}>
            Manage Tables
          </button>
          <button onClick={() => setView('visualize')} style={{ padding: '8px 15px' }}>
            Create Chart
          </button>
        </nav>

        {/* Content */}
        <div style={{ flex: 1, overflow: 'auto', padding: '20px' }}>
          {view === 'import' && (
            <div>
              <h2>Import Your Data</h2>
              <FileUpload
                onFileProcessed={(data) => {
                  alert('Data imported successfully!');
                  setView('manage');
                }}
              />
            </div>
          )}

          {view === 'manage' && (
            <div style={{ height: '100%' }}>
              <DataManager />
            </div>
          )}

          {view === 'visualize' && (
            <div>
              <h2>Create Chart from Data</h2>
              <TableSelector
                onSelectionChange={setChartSelection}
                chartType="bar"
              />

              {chartSelection?.valid && (
                <div style={{ marginTop: '30px' }}>
                  <button
                    onClick={() => {
                      const chartData = exportTableForChart(chartSelection.table, {
                        labelColumn: chartSelection.labelColumn,
                        dataColumns: chartSelection.dataColumns
                      });
                      console.log('Chart data:', chartData);
                      alert('Chart data ready! Check console for details.');
                    }}
                    style={{ padding: '12px 24px', background: '#3498db', color: 'white', border: 'none', borderRadius: '6px' }}
                  >
                    Generate Chart
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </DataProvider>
  );
}

// Export all examples
export default {
  Example1_BasicSetup,
  Example2_FileImport,
  Example3_DatabaseConnection,
  Example4_CreateTable,
  Example5_EditTable,
  Example6_PreviewTable,
  Example7_TableStatistics,
  Example8_DataManager,
  Example9_TableSelector,
  Example10_ExportForChart,
  Example11_ExportForPieChart,
  Example12_UseDataHook,
  Example13_GetColumns,
  Example14_CompleteIntegration
};
