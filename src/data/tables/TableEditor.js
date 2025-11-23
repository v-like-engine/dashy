/**
 * Table Editor Component
 * Inline editing interface for tables with add/remove rows and columns
 */

import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { useData } from '../store/DataContext';
import { DataType, createColumn } from '../types';
import { formatValue, parseValue } from '../utils/formatters';

const TableEditor = ({ tableId }) => {
  const {
    getTable,
    updateTable,
    addRow,
    updateRow,
    deleteRow,
    addColumn,
    updateColumn,
    deleteColumn
  } = useData();

  const [editingCell, setEditingCell] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [selectedColumns, setSelectedColumns] = useState(new Set());
  const inputRef = useRef(null);

  const table = getTable(tableId);

  useEffect(() => {
    if (editingCell && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingCell]);

  if (!table) {
    return <ErrorMessage>Table not found</ErrorMessage>;
  }

  /**
   * Handle cell edit
   */
  const handleCellClick = (rowId, columnId, currentValue) => {
    setEditingCell({ rowId, columnId });
    setEditValue(currentValue ?? '');
  };

  /**
   * Save cell edit
   */
  const handleCellSave = () => {
    if (!editingCell) return;

    const { rowId, columnId } = editingCell;
    const column = table.columns.find(c => c.id === columnId);

    // Parse value based on column type
    const parsedValue = parseValue(editValue, column?.type);

    // Update row
    updateRow(tableId, rowId, { [columnId]: parsedValue });

    setEditingCell(null);
    setEditValue('');
  };

  /**
   * Cancel cell edit
   */
  const handleCellCancel = () => {
    setEditingCell(null);
    setEditValue('');
  };

  /**
   * Handle key press in cell
   */
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCellSave();
    } else if (e.key === 'Escape') {
      handleCellCancel();
    }
  };

  /**
   * Add new row
   */
  const handleAddRow = () => {
    const newRowData = table.columns.reduce((acc, col) => {
      acc[col.id] = null;
      return acc;
    }, {});
    addRow(tableId, newRowData);
  };

  /**
   * Delete selected rows
   */
  const handleDeleteRows = () => {
    if (selectedRows.size === 0) return;
    if (!window.confirm(`Delete ${selectedRows.size} row(s)?`)) return;

    selectedRows.forEach(rowId => {
      deleteRow(tableId, rowId);
    });
    setSelectedRows(new Set());
  };

  /**
   * Add new column
   */
  const handleAddColumn = () => {
    const columnName = prompt('Enter column name:');
    if (!columnName) return;

    addColumn(tableId, {
      name: columnName,
      type: DataType.STRING
    });
  };

  /**
   * Delete column
   */
  const handleDeleteColumn = (columnId) => {
    const column = table.columns.find(c => c.id === columnId);
    if (!window.confirm(`Delete column "${column?.name}"?`)) return;

    deleteColumn(tableId, columnId);
  };

  /**
   * Update column type
   */
  const handleColumnTypeChange = (columnId, newType) => {
    updateColumn(tableId, columnId, { type: newType });
  };

  /**
   * Toggle row selection
   */
  const toggleRowSelection = (rowId) => {
    const newSelection = new Set(selectedRows);
    if (newSelection.has(rowId)) {
      newSelection.delete(rowId);
    } else {
      newSelection.add(rowId);
    }
    setSelectedRows(newSelection);
  };

  /**
   * Select all rows
   */
  const toggleSelectAll = () => {
    if (selectedRows.size === table.rows.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(table.rows.map(r => r.id)));
    }
  };

  return (
    <EditorContainer>
      <Toolbar>
        <ToolbarSection>
          <ToolbarButton onClick={handleAddRow} title="Add Row">
            ➕ Add Row
          </ToolbarButton>
          <ToolbarButton
            onClick={handleDeleteRows}
            disabled={selectedRows.size === 0}
            $danger
            title="Delete Selected Rows"
          >
            🗑️ Delete Rows ({selectedRows.size})
          </ToolbarButton>
        </ToolbarSection>

        <ToolbarSection>
          <ToolbarButton onClick={handleAddColumn} title="Add Column">
            ➕ Add Column
          </ToolbarButton>
        </ToolbarSection>

        <ToolbarSection>
          <TableInfo>
            {table.rows.length} rows × {table.columns.length} columns
          </TableInfo>
        </ToolbarSection>
      </Toolbar>

      <TableContainer>
        <Table>
          <thead>
            <tr>
              <SelectHeader>
                <Checkbox
                  type="checkbox"
                  checked={selectedRows.size === table.rows.length && table.rows.length > 0}
                  onChange={toggleSelectAll}
                />
              </SelectHeader>
              {table.columns.map((column) => (
                <TableHeader key={column.id}>
                  <HeaderContent>
                    <ColumnName>{column.name}</ColumnName>
                    <ColumnTypeSelector
                      value={column.type}
                      onChange={(e) => handleColumnTypeChange(column.id, e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <option value={DataType.STRING}>Text</option>
                      <option value={DataType.NUMBER}>Number</option>
                      <option value={DataType.CURRENCY}>Currency</option>
                      <option value={DataType.PERCENTAGE}>Percentage</option>
                      <option value={DataType.DATE}>Date</option>
                      <option value={DataType.DATETIME}>DateTime</option>
                      <option value={DataType.BOOLEAN}>Boolean</option>
                    </ColumnTypeSelector>
                    <DeleteColumnButton
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteColumn(column.id);
                      }}
                      title="Delete Column"
                    >
                      ×
                    </DeleteColumnButton>
                  </HeaderContent>
                </TableHeader>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <TableRow key={row.id} $selected={selectedRows.has(row.id)}>
                <SelectCell>
                  <Checkbox
                    type="checkbox"
                    checked={selectedRows.has(row.id)}
                    onChange={() => toggleRowSelection(row.id)}
                  />
                </SelectCell>
                {table.columns.map((column) => {
                  const isEditing = editingCell?.rowId === row.id &&
                    editingCell?.columnId === column.id;
                  const cellValue = row.data[column.id];

                  return (
                    <TableCell
                      key={column.id}
                      onClick={() => !isEditing && handleCellClick(row.id, column.id, cellValue)}
                      $isEditing={isEditing}
                    >
                      {isEditing ? (
                        <CellInput
                          ref={inputRef}
                          type="text"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onBlur={handleCellSave}
                          onKeyDown={handleKeyDown}
                        />
                      ) : (
                        <CellValue>
                          {formatValue(cellValue, column.type)}
                        </CellValue>
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </tbody>
        </Table>

        {table.rows.length === 0 && (
          <EmptyState>
            <EmptyIcon>📊</EmptyIcon>
            <EmptyText>No data yet</EmptyText>
            <EmptyHint>Click "Add Row" to start adding data</EmptyHint>
          </EmptyState>
        )}
      </TableContainer>
    </EditorContainer>
  );
};

// Styled Components
const EditorContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background: white;
  border-radius: 8px;
  border: 1px solid #e1e8ed;
  overflow: hidden;
`;

const Toolbar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #f8f9fa;
  border-bottom: 1px solid #e1e8ed;
  gap: 16px;
  flex-wrap: wrap;
`;

const ToolbarSection = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ToolbarButton = styled.button`
  padding: 8px 16px;
  background: ${props => props.$danger ? '#e74c3c' : '#3498db'};
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${props => props.$danger ? '#c0392b' : '#2980b9'};
  }

  &:disabled {
    background: #95a5a6;
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

const TableInfo = styled.div`
  font-size: 13px;
  color: #7f8c8d;
  font-weight: 500;
`;

const TableContainer = styled.div`
  flex: 1;
  overflow: auto;
  position: relative;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
`;

const SelectHeader = styled.th`
  width: 40px;
  padding: 12px 8px;
  background: #34495e;
  border-bottom: 2px solid #2c3e50;
  position: sticky;
  top: 0;
  z-index: 10;
`;

const TableHeader = styled.th`
  padding: 12px;
  background: #34495e;
  color: white;
  font-weight: 600;
  text-align: left;
  border-bottom: 2px solid #2c3e50;
  position: sticky;
  top: 0;
  z-index: 10;
  min-width: 150px;
`;

const HeaderContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ColumnName = styled.div`
  font-size: 14px;
  font-weight: 600;
`;

const ColumnTypeSelector = styled.select`
  padding: 4px 8px;
  border: 1px solid #7f8c8d;
  border-radius: 4px;
  font-size: 12px;
  background: white;
  color: #2c3e50;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const DeleteColumnButton = styled.button`
  position: absolute;
  top: 4px;
  right: 4px;
  width: 20px;
  height: 20px;
  border: none;
  background: rgba(231, 76, 60, 0.9);
  color: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.7;
  transition: opacity 0.2s;

  &:hover {
    opacity: 1;
  }
`;

const TableRow = styled.tr`
  background: ${props => props.$selected ? 'rgba(52, 152, 219, 0.1)' : 'white'};
  transition: background 0.2s;

  &:hover {
    background: ${props => props.$selected ? 'rgba(52, 152, 219, 0.15)' : '#f8f9fa'};
  }
`;

const SelectCell = styled.td`
  width: 40px;
  padding: 8px;
  border-bottom: 1px solid #e1e8ed;
  text-align: center;
`;

const TableCell = styled.td`
  padding: 8px 12px;
  border-bottom: 1px solid #e1e8ed;
  cursor: ${props => props.$isEditing ? 'text' : 'pointer'};
  background: ${props => props.$isEditing ? '#fffbea' : 'transparent'};
  transition: background 0.2s;

  &:hover {
    background: ${props => props.$isEditing ? '#fffbea' : 'rgba(52, 152, 219, 0.05)'};
  }
`;

const CellValue = styled.div`
  min-height: 20px;
  color: #2c3e50;
`;

const CellInput = styled.input`
  width: 100%;
  padding: 4px 8px;
  border: 2px solid #3498db;
  border-radius: 4px;
  font-size: 14px;
  background: white;

  &:focus {
    outline: none;
  }
`;

const Checkbox = styled.input`
  cursor: pointer;
  width: 16px;
  height: 16px;
`;

const EmptyState = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  padding: 40px;
`;

const EmptyIcon = styled.div`
  font-size: 64px;
  margin-bottom: 16px;
`;

const EmptyText = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 8px;
`;

const EmptyHint = styled.div`
  font-size: 14px;
  color: #7f8c8d;
`;

const ErrorMessage = styled.div`
  padding: 40px;
  text-align: center;
  color: #e74c3c;
  font-size: 16px;
`;

export default TableEditor;
