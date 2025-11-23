# Data Import & Table Management Module

**Agent 2 Implementation**
Version: 1.0.0
Last Updated: 2025-11-23

## Overview

This module provides complete data management capabilities for the Dashy dashboard application, including data import, table creation/editing, data preview, and export APIs for chart integration.

## Features

### 1. Data Import System

#### File Import
- **Excel Files** (.xlsx, .xls)
  - Multi-sheet support
  - Automatic type detection
  - Header row detection
  - Skip rows option

- **CSV/TSV Files**
  - Auto-delimiter detection
  - Custom delimiter support
  - Multiple encoding options (UTF-8, ISO-8859-1, Windows-1252)
  - Header row configuration

#### Database Connections
- **MongoDB**
  - Collection browsing
  - Data import from collections
  - Mock connection (requires backend for production)

- **MySQL/MariaDB**
  - Table browsing
  - Query execution
  - Mock connection (requires backend for production)

- **PostgreSQL**
  - Table browsing
  - Query execution
  - Mock connection (requires backend for production)

### 2. Table Management

#### Table Creation
- Create tables from scratch
- Define custom columns with types
- Set data types per column:
  - String/Text
  - Number
  - Currency
  - Percentage
  - Date
  - DateTime
  - Boolean

#### Table Editing
- Inline cell editing
- Add/remove rows
- Add/remove columns
- Row selection and bulk delete
- Column type modification
- Real-time data validation

### 3. Data Preview & Statistics

#### Table Preview
- Paginated table view
- Sortable columns
- Search/filter functionality
- Customizable page size
- Responsive design

#### Statistics
- Row and column counts
- Numeric column statistics:
  - Min/Max values
  - Average
  - Sum
  - Standard deviation
- Non-null value counts
- Unique value counts

### 4. Data Export API

Clean API for chart integration (Agent 3):

```javascript
import { exportTableForChart, getAvailableColumns } from '@/data';

// Export data for charts
const chartData = exportTableForChart(table, {
  labelColumn: 'month',
  dataColumns: ['revenue', 'expenses'],
  aggregation: 'sum',
  groupBy: 'category'
});

// Get available columns
const columns = getAvailableColumns(table);
```

## Module Structure

```
src/data/
├── import/
│   ├── FileUpload.js              # Drag & drop file upload UI
│   ├── DatabaseConnection.js      # Database connection UI
│   ├── fileParsers.js            # Excel/CSV parsers
│   └── dbConnectors.js           # Database connectors
├── tables/
│   ├── TableEditor.js            # Inline table editor
│   └── TableConstructor.js       # Table creation UI
├── preview/
│   ├── TablePreview.js           # Paginated table view
│   └── TableStats.js             # Statistics display
├── ui/
│   └── DataManager.js            # Main data management UI
├── store/
│   └── DataContext.js            # React Context for state
├── types/
│   └── index.js                  # Type definitions
├── utils/
│   ├── formatters.js             # Data formatting utilities
│   └── dataExport.js             # Chart export API
├── index.js                      # Module exports
└── README.md                     # This file
```

## Usage

### 1. Setup Data Provider

Wrap your app with the DataProvider:

```javascript
import { DataProvider } from '@/data';

function App() {
  return (
    <DataProvider>
      <YourApp />
    </DataProvider>
  );
}
```

### 2. Import Data

```javascript
import { FileUpload, DatabaseConnection } from '@/data';

function ImportPage() {
  const handleFileImport = (data) => {
    console.log('Imported:', data);
  };

  return (
    <div>
      <FileUpload onFileProcessed={handleFileImport} />
      <DatabaseConnection onConnectionSuccess={handleFileImport} />
    </div>
  );
}
```

### 3. Manage Tables

```javascript
import { useData, TableEditor, TableConstructor } from '@/data';

function TableManagement() {
  const { tables, addTable, activeTableId } = useData();

  const handleCreateTable = (table) => {
    console.log('Created:', table);
  };

  return (
    <div>
      <TableConstructor onTableCreated={handleCreateTable} />
      {activeTableId && <TableEditor tableId={activeTableId} />}
    </div>
  );
}
```

### 4. Preview Data

```javascript
import { TablePreview, TableStats } from '@/data';

function DataPreview({ tableId }) {
  return (
    <div>
      <TablePreview tableId={tableId} pageSize={10} />
      <TableStats tableId={tableId} />
    </div>
  );
}
```

### 5. Export for Charts

```javascript
import { useData, exportTableForChart } from '@/data';

function ChartComponent({ tableId }) {
  const { getTable } = useData();
  const table = getTable(tableId);

  const chartData = exportTableForChart(table, {
    labelColumn: 'date',
    dataColumns: ['sales', 'profit'],
    aggregation: 'sum'
  });

  // Use chartData with your chart library
  return <YourChart data={chartData} />;
}
```

## Data Format for Charts

The module exports data in chart-ready formats:

### Standard Chart Format
```javascript
{
  labels: ['Jan', 'Feb', 'Mar'],
  datasets: [
    {
      label: 'Sales',
      data: [100, 150, 200],
      columnId: 'sales',
      columnType: 'currency'
    },
    {
      label: 'Profit',
      data: [20, 30, 45],
      columnId: 'profit',
      columnType: 'currency'
    }
  ]
}
```

### Pie Chart Format
```javascript
{
  labels: ['Category A', 'Category B', 'Category C'],
  datasets: [{
    data: [30, 50, 20]
  }]
}
```

### Time Series Format
```javascript
{
  labels: ['2024-01', '2024-02', '2024-03'],
  datasets: [{
    label: 'Revenue',
    data: [1000, 1500, 2000]
  }]
}
```

### Scatter Chart Format
```javascript
{
  datasets: [{
    label: 'Price vs Quantity',
    data: [
      { x: 10, y: 100 },
      { x: 20, y: 85 },
      { x: 30, y: 70 }
    ]
  }]
}
```

## Export Functions

### exportTableForChart(table, config)
Export table data for standard charts (bar, line, area).

**Config Options:**
- `labelColumn`: Column ID for x-axis labels
- `dataColumns`: Array of column IDs for datasets
- `rowFilter`: Function to filter rows
- `valueTransform`: Function to transform values
- `aggregation`: 'sum', 'avg', 'count', 'min', 'max'
- `groupBy`: Column ID to group data

### exportTableForPieChart(table, config)
Export data for pie/doughnut charts.

**Config Options:**
- `labelColumn`: Column ID for labels
- `valueColumn`: Column ID for values
- `topN`: Limit to top N values
- `rowFilter`: Function to filter rows

### exportTableForTimeSeriesChart(table, config)
Export data for time-based charts.

**Config Options:**
- `dateColumn`: Column ID with dates
- `dataColumns`: Array of value column IDs
- `dateFormat`: 'year', 'month', 'day', 'full', 'auto'
- `sortByDate`: Auto-sort by date

### exportTableForScatterChart(table, config)
Export data for scatter plots.

**Config Options:**
- `xColumn`: Column ID for x-axis
- `yColumn`: Column ID for y-axis
- `labelColumn`: Column ID for point labels
- `rowFilter`: Function to filter rows

## Data Storage

- **Primary**: React Context (in-memory)
- **Persistence**: localStorage
- **Keys**:
  - `dashy_tables`: All table data
  - `dashy_data_sources`: Data source configurations
  - `dashy_db_connections`: Database connections

## Type System

### Data Types
- `STRING`: Text data
- `NUMBER`: Numeric values
- `CURRENCY`: Money values (formatted)
- `PERCENTAGE`: Percentage values
- `DATE`: Date only
- `DATETIME`: Date and time
- `BOOLEAN`: True/false values
- `AUTO`: Auto-detect type

### Type Detection
Automatic type detection from imported data:
- Date patterns: `YYYY-MM-DD`, `YYYY-MM-DD HH:MM:SS`
- Currency patterns: `$123.45`, `€123.45`
- Percentage patterns: `45.5%`
- Boolean patterns: `true/false`, `yes/no`, `1/0`
- Numbers: Numeric values

## Validation

Built-in validation rules:
- `REQUIRED`: Value cannot be empty
- `UNIQUE`: Value must be unique in column
- `MIN`: Minimum numeric value
- `MAX`: Maximum numeric value
- `PATTERN`: Regex pattern match
- `CUSTOM`: Custom validation function

## Coordination with Other Agents

### Agent 1 (Grid & Blocks)
- Data preview blocks integrate with block system
- Use standard block API for dashboard placement

### Agent 3 (Charts)
- Clean data export API
- Standard chart data formats
- Column metadata for chart configuration

### Agent 5 (Testing)
- All components are testable
- Mock data generators available
- Test utilities provided

## Limitations & Notes

### Database Connections
The database connectors are currently mocked for browser-based operation. In a production environment, you would need:

1. Backend API server
2. Actual database drivers on the server
3. API endpoints for:
   - Connection testing
   - Table/collection listing
   - Data querying
   - Data import

### File Size Limits
- Default: 50MB per file
- Configurable via `maxSize` option
- Large files may impact browser performance

### Browser Storage
- localStorage has ~5-10MB limit
- For large datasets, consider:
  - IndexedDB for larger storage
  - Backend persistence
  - Chunked storage

## Example Workflows

### Import and Visualize CSV Data

1. User clicks "Import Data"
2. Selects "Import File"
3. Drags CSV file to upload area
4. Configures import options (headers, delimiter)
5. File is parsed and table is created
6. User edits table if needed
7. Agent 3 creates chart from table data
8. Chart appears on dashboard

### Create Custom Table

1. User clicks "Create Table"
2. Enters table name
3. Defines columns (name, type)
4. Table is created
5. User adds rows via inline editor
6. Data is available for charts

### Connect to Database

1. User selects "Database Connection"
2. Chooses database type (MongoDB/MySQL/PostgreSQL)
3. Enters connection details
4. Tests connection
5. Browses available tables
6. Selects table to import
7. Data is imported as new table

## API Reference

See inline JSDoc comments in source files for detailed API documentation.

## Support

For issues, questions, or feature requests related to the data module, contact Agent 2 or check the main project documentation.

---

**Implementation Status**: ✅ Complete
**Agent**: Agent 2 - Data Import & Table Management Specialist
**Last Updated**: 2025-11-23
