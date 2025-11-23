/**
 * Table Constructor Component
 * Create new tables from scratch with customizable columns
 */

import React, { useState } from 'react';
import styled from 'styled-components';
import { useData } from '../store/DataContext';
import { DataType, createColumn } from '../types';

const TableConstructor = ({ onTableCreated, onCancel }) => {
  const { addTable } = useData();

  const [tableName, setTableName] = useState('');
  const [columns, setColumns] = useState([
    { id: 'col-1', name: 'Column 1', type: DataType.STRING }
  ]);

  /**
   * Add new column
   */
  const handleAddColumn = () => {
    const newColumn = {
      id: `col-${Date.now()}`,
      name: `Column ${columns.length + 1}`,
      type: DataType.STRING
    };
    setColumns([...columns, newColumn]);
  };

  /**
   * Update column
   */
  const handleUpdateColumn = (index, field, value) => {
    const updatedColumns = [...columns];
    updatedColumns[index] = { ...updatedColumns[index], [field]: value };
    setColumns(updatedColumns);
  };

  /**
   * Remove column
   */
  const handleRemoveColumn = (index) => {
    if (columns.length === 1) {
      alert('Table must have at least one column');
      return;
    }
    setColumns(columns.filter((_, i) => i !== index));
  };

  /**
   * Create table
   */
  const handleCreateTable = () => {
    if (!tableName.trim()) {
      alert('Please enter a table name');
      return;
    }

    const hasInvalidColumns = columns.some(col => !col.name.trim());
    if (hasInvalidColumns) {
      alert('All columns must have a name');
      return;
    }

    // Create table with columns
    const newTable = addTable({
      name: tableName.trim(),
      columns: columns.map(col => createColumn(col)),
      rows: []
    });

    // Call success handler
    if (onTableCreated) {
      onTableCreated(newTable);
    }

    // Reset form
    setTableName('');
    setColumns([{ id: 'col-1', name: 'Column 1', type: DataType.STRING }]);
  };

  return (
    <ConstructorContainer>
      <Header>
        <Title>Create New Table</Title>
        <Subtitle>Define your table structure and start adding data</Subtitle>
      </Header>

      <FormSection>
        <Label>Table Name</Label>
        <Input
          type="text"
          placeholder="My Table"
          value={tableName}
          onChange={(e) => setTableName(e.target.value)}
          autoFocus
        />
      </FormSection>

      <FormSection>
        <SectionHeader>
          <Label>Columns</Label>
          <AddButton onClick={handleAddColumn}>
            ➕ Add Column
          </AddButton>
        </SectionHeader>

        <ColumnList>
          {columns.map((column, index) => (
            <ColumnRow key={column.id}>
              <ColumnNumber>{index + 1}</ColumnNumber>

              <ColumnInput
                type="text"
                placeholder="Column name"
                value={column.name}
                onChange={(e) => handleUpdateColumn(index, 'name', e.target.value)}
              />

              <TypeSelect
                value={column.type}
                onChange={(e) => handleUpdateColumn(index, 'type', e.target.value)}
              >
                <option value={DataType.STRING}>Text</option>
                <option value={DataType.NUMBER}>Number</option>
                <option value={DataType.CURRENCY}>Currency</option>
                <option value={DataType.PERCENTAGE}>Percentage</option>
                <option value={DataType.DATE}>Date</option>
                <option value={DataType.DATETIME}>DateTime</option>
                <option value={DataType.BOOLEAN}>Boolean</option>
              </TypeSelect>

              <RemoveButton
                onClick={() => handleRemoveColumn(index)}
                disabled={columns.length === 1}
                title="Remove Column"
              >
                🗑️
              </RemoveButton>
            </ColumnRow>
          ))}
        </ColumnList>
      </FormSection>

      <ButtonGroup>
        <CancelButton onClick={onCancel}>
          Cancel
        </CancelButton>
        <CreateButton onClick={handleCreateTable}>
          Create Table
        </CreateButton>
      </ButtonGroup>
    </ConstructorContainer>
  );
};

// Styled Components
const ConstructorContainer = styled.div`
  max-width: 700px;
  margin: 0 auto;
  padding: 32px;
  background: white;
  border-radius: 12px;
  border: 1px solid #e1e8ed;
`;

const Header = styled.div`
  margin-bottom: 32px;
`;

const Title = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 8px 0;
`;

const Subtitle = styled.p`
  font-size: 14px;
  color: #7f8c8d;
  margin: 0;
`;

const FormSection = styled.div`
  margin-bottom: 32px;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const Label = styled.label`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #34495e;
  margin-bottom: 8px;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #dfe6e9;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const AddButton = styled.button`
  padding: 8px 16px;
  background: #27ae60;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #229954;
  }
`;

const ColumnList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ColumnRow = styled.div`
  display: grid;
  grid-template-columns: 40px 1fr 140px 40px;
  gap: 12px;
  align-items: center;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 6px;
  border: 1px solid #e1e8ed;
`;

const ColumnNumber = styled.div`
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #3498db;
  color: white;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 600;
`;

const ColumnInput = styled.input`
  padding: 8px 12px;
  border: 1px solid #dfe6e9;
  border-radius: 6px;
  font-size: 14px;
  background: white;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const TypeSelect = styled.select`
  padding: 8px 12px;
  border: 1px solid #dfe6e9;
  border-radius: 6px;
  font-size: 13px;
  background: white;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const RemoveButton = styled.button`
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: ${props => props.disabled ? '#95a5a6' : '#e74c3c'};
  color: white;
  border-radius: 6px;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  font-size: 16px;
  transition: background 0.2s;
  opacity: ${props => props.disabled ? 0.5 : 1};

  &:hover:not(:disabled) {
    background: #c0392b;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #e1e8ed;
`;

const CancelButton = styled.button`
  padding: 12px 24px;
  background: white;
  color: #7f8c8d;
  border: 1px solid #dfe6e9;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #f8f9fa;
    border-color: #bdc3c7;
  }
`;

const CreateButton = styled.button`
  padding: 12px 32px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #2980b9;
  }
`;

export default TableConstructor;
