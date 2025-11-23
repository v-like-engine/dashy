# Data API Documentation

Agent 2's Data API provides comprehensive data import, table management, and data preview functionality.

## Import API

### Import Excel File

```javascript
import { importExcel } from '@/data/import';

// Import Excel file
const result = await importExcel(file, options);

// Parameters
interface ImportExcelOptions {
  sheetName?: string;        // Specific sheet to import (default: first sheet)
  hasHeaders?: boolean;      // First row contains headers (default: true)
  startRow?: number;         // Start importing from row (default: 0)
  endRow?: number;           // End at row (default: all)
  columnTypes?: object;      // Override detected column types
}

// Returns
interface ImportResult {
  success: boolean;
  data: Array<object>;       // Parsed data
  headers: Array<string>;    // Column headers
  rowCount: number;
  columnCount: number;
  sheetNames: Array<string>; // All sheets in file
  errors?: Array<string>;    // Any errors/warnings
}

// Example
const result = await importExcel(file, {
  sheetName: 'Sales Data',
  hasHeaders: true,
  columnTypes: {
    'Date': 'date',
    'Amount': 'number'
  }
});

if (result.success) {
  console.log(`Imported ${result.rowCount} rows`);
  createTable('sales', result.data, result.headers);
}
```

### Import CSV File

```javascript
import { importCSV } from '@/data/import';

// Import CSV
const result = await importCSV(file, options);

// Parameters
interface ImportCSVOptions {
  delimiter?: string;        // Column delimiter (default: auto-detect)
  hasHeaders?: boolean;      // First row is header (default: true)
  encoding?: string;         // File encoding (default: 'utf-8')
  skipEmptyLines?: boolean;  // Skip empty rows (default: true)
  trimValues?: boolean;      // Trim whitespace (default: true)
}

// Example
const result = await importCSV(file, {
  delimiter: ',',
  hasHeaders: true,
  trimValues: true
});
```

### Database Connections

#### MongoDB

```javascript
import { connectMongoDB, queryMongoDB } from '@/data/import';

// Connect
const connection = await connectMongoDB({
  host: 'localhost',
  port: 27017,
  database: 'mydb',
  username: 'user',
  password: 'pass'
});

// Query
const data = await queryMongoDB(connection, {
  collection: 'users',
  query: { status: 'active' },
  projection: { name: 1, email: 1 },
  limit: 100
});

// Disconnect
connection.close();
```

#### MySQL/MariaDB

```javascript
import { connectMySQL, queryMySQL } from '@/data/import';

// Connect
const connection = await connectMySQL({
  host: 'localhost',
  port: 3306,
  database: 'mydb',
  user: 'root',
  password: 'pass'
});

// Query
const data = await queryMySQL(connection, {
  sql: 'SELECT * FROM users WHERE status = ?',
  params: ['active'],
  limit: 100
});

// Close
connection.end();
```

#### PostgreSQL

```javascript
import { connectPostgres, queryPostgres } from '@/data/import';

// Connect
const connection = await connectPostgres({
  host: 'localhost',
  port: 5432,
  database: 'mydb',
  user: 'postgres',
  password: 'pass'
});

// Query
const data = await queryPostgres(connection, {
  text: 'SELECT * FROM users WHERE status = $1',
  values: ['active']
});
```

## Table Management API

### Create Table

```javascript
import { createTable } from '@/data/tables';

// Create table
const table = createTable(name, columns, options);

// Parameters
interface Column {
  name: string;
  type: 'text' | 'number' | 'date' | 'boolean' | 'json';
  required?: boolean;
  default?: any;
  validation?: (value: any) => boolean;
}

// Example
const table = createTable('users', [
  { name: 'id', type: 'number', required: true },
  { name: 'name', type: 'text', required: true },
  { name: 'email', type: 'text', required: true },
  { name: 'age', type: 'number' },
  { name: 'active', type: 'boolean', default: true }
], {
  primaryKey: 'id',
  autoIncrement: true
});
```

### Table Operations

```javascript
// Get table
const table = getTable(tableId);

// Update table structure
table.addColumn({
  name: 'phone',
  type: 'text'
});

table.removeColumn('age');

table.renameColumn('name', 'fullName');

// Get table data
const data = table.getData();

// Add rows
table.addRow({ id: 1, name: 'John', email: 'john@example.com' });
table.addRows([
  { id: 2, name: 'Jane', email: 'jane@example.com' },
  { id: 3, name: 'Bob', email: 'bob@example.com' }
]);

// Update rows
table.updateRow(rowId, { name: 'John Doe' });
table.updateRows([
  { id: 1, name: 'John Smith' },
  { id: 2, age: 30 }
]);

// Delete rows
table.deleteRow(rowId);
table.deleteRows([rowId1, rowId2]);

// Query data
const filtered = table.query({
  where: { active: true },
  orderBy: 'name',
  limit: 10
});

// Get statistics
const stats = table.getStatistics('age');
// Returns: { min, max, avg, sum, count }
```

### Data Validation

```javascript
// Add validation rules
table.addValidation('email', (value) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
});

table.addValidation('age', (value) => {
  return value >= 0 && value <= 120;
});

// Validate data
const validation = table.validate();
if (!validation.valid) {
  console.error('Validation errors:', validation.errors);
}
```

## Data Preview API

### Create Preview Block

```javascript
import { createDataPreview } from '@/data/preview';

// Create preview block
const preview = createDataPreview(options);

// Parameters
interface DataPreviewOptions {
  dataSource: string;        // Table ID
  columns?: Array<string>;   // Columns to show (default: all)
  rowsPerPage?: number;      // Pagination size (default: 10)
  showStatistics?: boolean;  // Show summary stats (default: true)
  filters?: object;          // Data filters
  sortBy?: string;          // Sort column
  sortOrder?: 'asc' | 'desc';
}

// Example
const preview = createDataPreview({
  dataSource: 'users',
  columns: ['name', 'email', 'age'],
  rowsPerPage: 20,
  showStatistics: true,
  filters: { active: true },
  sortBy: 'name',
  sortOrder: 'asc'
});
```

### Preview Operations

```javascript
// Navigate pages
preview.nextPage();
preview.previousPage();
preview.goToPage(pageNumber);

// Update filters
preview.setFilters({ age: { $gt: 18 } });

// Update sorting
preview.setSorting('email', 'desc');

// Refresh data
preview.refresh();

// Get current data
const data = preview.getCurrentData();

// Get statistics
const stats = preview.getStatistics();
```

## Events

### Data Import Events

```javascript
import { dataEvents } from '@/data';

// Import started
dataEvents.on('import:start', ({ filename, type }) => {
  console.log(`Importing ${filename}...`);
});

// Import progress
dataEvents.on('import:progress', ({ progress, rows }) => {
  console.log(`Progress: ${progress}% (${rows} rows)`);
});

// Import completed
dataEvents.on('import:complete', ({ result }) => {
  console.log('Import successful:', result);
});

// Import error
dataEvents.on('import:error', ({ error }) => {
  console.error('Import failed:', error);
});
```

### Table Events

```javascript
// Table created
dataEvents.on('table:created', ({ tableId, name }) => {});

// Table updated
dataEvents.on('table:updated', ({ tableId, changes }) => {});

// Table deleted
dataEvents.on('table:deleted', ({ tableId }) => {});

// Row added
dataEvents.on('row:added', ({ tableId, row }) => {});

// Row updated
dataEvents.on('row:updated', ({ tableId, rowId, changes }) => {});

// Row deleted
dataEvents.on('row:deleted', ({ tableId, rowId }) => {});

// Validation error
dataEvents.on('validation:error', ({ tableId, errors }) => {});
```

## Utility Functions

### Data Type Detection

```javascript
import { detectType } from '@/data/utils';

// Detect column data type
const type = detectType(values);
// Returns: 'text' | 'number' | 'date' | 'boolean' | 'mixed'

// Example
const ages = [25, 30, 35, 40];
detectType(ages); // 'number'

const names = ['John', 'Jane', 'Bob'];
detectType(names); // 'text'
```

### Data Transformation

```javascript
import { transformData } from '@/data/utils';

// Transform data
const transformed = transformData(data, transformations);

// Transformations
interface Transformation {
  column: string;
  operation: 'uppercase' | 'lowercase' | 'trim' | 'round' | 'format' | 'custom';
  params?: any;
}

// Example
const transformed = transformData(users, [
  { column: 'name', operation: 'uppercase' },
  { column: 'email', operation: 'lowercase' },
  { column: 'age', operation: 'round', params: { decimals: 0 } }
]);
```

### Data Export

```javascript
import { exportToCSV, exportToExcel } from '@/data/export';

// Export to CSV
const csv = exportToCSV(data, options);

// Export to Excel
const excel = exportToExcel(data, options);

// Options
interface ExportOptions {
  includeHeaders?: boolean;
  delimiter?: string;        // For CSV
  sheetName?: string;        // For Excel
  filename?: string;
}
```

## Error Handling

```javascript
try {
  const result = await importExcel(file);

  if (!result.success) {
    // Handle validation errors
    result.errors.forEach(error => {
      console.error(error);
    });
  }
} catch (error) {
  if (error.code === 'INVALID_FILE') {
    // Handle invalid file
  } else if (error.code === 'PARSE_ERROR') {
    // Handle parse error
  } else {
    // Handle other errors
  }
}
```

## Best Practices

1. **Validate data before import**
2. **Use appropriate column types**
3. **Handle large datasets with pagination**
4. **Add meaningful validation rules**
5. **Use transactions for batch operations**
6. **Clean up database connections**
7. **Cache frequently accessed data**
8. **Monitor memory usage with large imports**
9. **Provide progress feedback**
10. **Test with various file formats**
