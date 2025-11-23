/**
 * Table Selector Component
 * Allows users to select tables and configure column mapping for charts
 */

import React, { useState, useMemo } from 'react';
import styled from 'styled-components';
import { useData } from '../store/DataContext';
import { getAvailableColumns, validateChartConfig } from '../utils/dataExport';
import { DataType } from '../types';

const TableSelector = ({ onSelectionChange, chartType = 'bar', value = null }) => {
  const { tables } = useData();

  const [selectedTableId, setSelectedTableId] = useState(value?.tableId || null);
  const [labelColumn, setLabelColumn] = useState(value?.labelColumn || null);
  const [dataColumns, setDataColumns] = useState(value?.dataColumns || []);

  const selectedTable = useMemo(() => {
    return tables.find(t => t.id === selectedTableId);
  }, [tables, selectedTableId]);

  const availableColumns = useMemo(() => {
    if (!selectedTable) return [];
    return getAvailableColumns(selectedTable);
  }, [selectedTable]);

  const labelColumns = useMemo(() => {
    return availableColumns.filter(col =>
      col.type === DataType.STRING ||
      col.type === DataType.DATE ||
      col.type === DataType.DATETIME
    );
  }, [availableColumns]);

  const numericColumns = useMemo(() => {
    return availableColumns.filter(col =>
      col.type === DataType.NUMBER ||
      col.type === DataType.CURRENCY ||
      col.type === DataType.PERCENTAGE
    );
  }, [availableColumns]);

  /**
   * Handle table selection
   */
  const handleTableSelect = (tableId) => {
    setSelectedTableId(tableId);
    setLabelColumn(null);
    setDataColumns([]);
    notifyChange(tableId, null, []);
  };

  /**
   * Handle label column selection
   */
  const handleLabelColumnSelect = (columnId) => {
    setLabelColumn(columnId);
    notifyChange(selectedTableId, columnId, dataColumns);
  };

  /**
   * Handle data column selection
   */
  const handleDataColumnToggle = (columnId) => {
    const newDataColumns = dataColumns.includes(columnId)
      ? dataColumns.filter(id => id !== columnId)
      : [...dataColumns, columnId];

    setDataColumns(newDataColumns);
    notifyChange(selectedTableId, labelColumn, newDataColumns);
  };

  /**
   * Notify parent of selection change
   */
  const notifyChange = (tableId, label, data) => {
    if (onSelectionChange) {
      const validation = selectedTable
        ? validateChartConfig(selectedTable, {
            labelColumn: label,
            dataColumns: data
          })
        : { valid: false };

      onSelectionChange({
        tableId,
        labelColumn: label,
        dataColumns: data,
        valid: validation.valid,
        table: selectedTable
      });
    }
  };

  return (
    <SelectorContainer>
      <Section>
        <SectionTitle>Select Table</SectionTitle>
        {tables.length === 0 ? (
          <EmptyMessage>
            No tables available. Import data or create a table first.
          </EmptyMessage>
        ) : (
          <TableList>
            {tables.map(table => (
              <TableOption
                key={table.id}
                $selected={selectedTableId === table.id}
                onClick={() => handleTableSelect(table.id)}
              >
                <TableIcon>📊</TableIcon>
                <TableInfo>
                  <TableName>{table.name}</TableName>
                  <TableMeta>
                    {table.rows.length} rows × {table.columns.length} columns
                  </TableMeta>
                </TableInfo>
                {selectedTableId === table.id && (
                  <SelectedBadge>✓</SelectedBadge>
                )}
              </TableOption>
            ))}
          </TableList>
        )}
      </Section>

      {selectedTable && (
        <>
          <Section>
            <SectionTitle>
              Label Column
              <HelpText>(X-axis / Categories)</HelpText>
            </SectionTitle>
            {labelColumns.length === 0 ? (
              <EmptyMessage>
                No suitable label columns found. Table should have text or date columns.
              </EmptyMessage>
            ) : (
              <ColumnList>
                {labelColumns.map(column => (
                  <ColumnOption
                    key={column.id}
                    $selected={labelColumn === column.id}
                    onClick={() => handleLabelColumnSelect(column.id)}
                  >
                    <ColumnName>{column.name}</ColumnName>
                    <ColumnType>{column.type}</ColumnType>
                    {labelColumn === column.id && (
                      <SelectedBadge>✓</SelectedBadge>
                    )}
                  </ColumnOption>
                ))}
              </ColumnList>
            )}
          </Section>

          <Section>
            <SectionTitle>
              Data Columns
              <HelpText>(Y-axis / Values)</HelpText>
            </SectionTitle>
            {numericColumns.length === 0 ? (
              <EmptyMessage>
                No suitable data columns found. Table should have numeric columns.
              </EmptyMessage>
            ) : (
              <ColumnList>
                {numericColumns.map(column => (
                  <ColumnOption
                    key={column.id}
                    $selected={dataColumns.includes(column.id)}
                    $multi
                    onClick={() => handleDataColumnToggle(column.id)}
                  >
                    <ColumnCheckbox
                      type="checkbox"
                      checked={dataColumns.includes(column.id)}
                      readOnly
                    />
                    <ColumnName>{column.name}</ColumnName>
                    <ColumnType>{column.type}</ColumnType>
                  </ColumnOption>
                ))}
              </ColumnList>
            )}
            <HelpText>Select one or more data columns</HelpText>
          </Section>

          {labelColumn && dataColumns.length > 0 && (
            <Section>
              <PreviewSection>
                <PreviewTitle>Selection Summary</PreviewTitle>
                <PreviewContent>
                  <PreviewItem>
                    <PreviewLabel>Table:</PreviewLabel>
                    <PreviewValue>{selectedTable.name}</PreviewValue>
                  </PreviewItem>
                  <PreviewItem>
                    <PreviewLabel>Labels:</PreviewLabel>
                    <PreviewValue>
                      {selectedTable.columns.find(c => c.id === labelColumn)?.name}
                    </PreviewValue>
                  </PreviewItem>
                  <PreviewItem>
                    <PreviewLabel>Data:</PreviewLabel>
                    <PreviewValue>
                      {dataColumns.map(id =>
                        selectedTable.columns.find(c => c.id === id)?.name
                      ).join(', ')}
                    </PreviewValue>
                  </PreviewItem>
                  <PreviewItem>
                    <PreviewLabel>Rows:</PreviewLabel>
                    <PreviewValue>{selectedTable.rows.length}</PreviewValue>
                  </PreviewItem>
                </PreviewContent>
              </PreviewSection>
            </Section>
          )}
        </>
      )}
    </SelectorContainer>
  );
};

// Styled Components
const SelectorContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Section = styled.div`
  background: white;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #e1e8ed;
`;

const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 16px 0;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const HelpText = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: #7f8c8d;
`;

const TableList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const TableOption = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 2px solid ${props => props.$selected ? '#3498db' : '#e1e8ed'};
  border-radius: 6px;
  background: ${props => props.$selected ? 'rgba(52, 152, 219, 0.05)' : 'white'};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #3498db;
  }
`;

const TableIcon = styled.div`
  font-size: 24px;
`;

const TableInfo = styled.div`
  flex: 1;
`;

const TableName = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #2c3e50;
`;

const TableMeta = styled.div`
  font-size: 12px;
  color: #7f8c8d;
  margin-top: 2px;
`;

const SelectedBadge = styled.div`
  width: 24px;
  height: 24px;
  background: #27ae60;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 700;
`;

const ColumnList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ColumnOption = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border: 2px solid ${props => props.$selected ? '#3498db' : '#e1e8ed'};
  border-radius: 6px;
  background: ${props => props.$selected ? 'rgba(52, 152, 219, 0.05)' : 'white'};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #3498db;
  }
`;

const ColumnCheckbox = styled.input`
  width: 16px;
  height: 16px;
  cursor: pointer;
`;

const ColumnName = styled.div`
  flex: 1;
  font-size: 14px;
  font-weight: 500;
  color: #2c3e50;
`;

const ColumnType = styled.div`
  font-size: 11px;
  color: white;
  background: #3498db;
  padding: 3px 8px;
  border-radius: 4px;
  text-transform: uppercase;
  font-weight: 600;
`;

const EmptyMessage = styled.div`
  padding: 20px;
  text-align: center;
  color: #7f8c8d;
  font-size: 14px;
  background: #f8f9fa;
  border-radius: 6px;
`;

const PreviewSection = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  border-radius: 8px;
  color: white;
`;

const PreviewTitle = styled.h4`
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 16px 0;
  opacity: 0.9;
`;

const PreviewContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const PreviewItem = styled.div`
  display: flex;
  gap: 8px;
`;

const PreviewLabel = styled.div`
  font-size: 13px;
  font-weight: 500;
  min-width: 80px;
  opacity: 0.9;
`;

const PreviewValue = styled.div`
  font-size: 13px;
  font-weight: 600;
  flex: 1;
`;

export default TableSelector;
