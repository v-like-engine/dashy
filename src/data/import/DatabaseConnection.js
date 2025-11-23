/**
 * Database Connection Component
 * UI for setting up and testing database connections
 */

import React, { useState } from 'react';
import styled from 'styled-components';
import { DataSourceType, ConnectionStatus } from '../types';
import {
  createConnector,
  getDefaultPort,
  validateConnectionConfig
} from './dbConnectors';

const DatabaseConnection = ({ onConnectionSuccess, onError }) => {
  const [dbType, setDbType] = useState(DataSourceType.DATABASE_MONGODB);
  const [config, setConfig] = useState({
    host: 'localhost',
    port: getDefaultPort(DataSourceType.DATABASE_MONGODB),
    database: '',
    username: '',
    password: ''
  });
  const [connectionStatus, setConnectionStatus] = useState(ConnectionStatus.DISCONNECTED);
  const [error, setError] = useState(null);
  const [testResult, setTestResult] = useState(null);
  const [connector, setConnector] = useState(null);
  const [availableTables, setAvailableTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);

  /**
   * Handle database type change
   */
  const handleTypeChange = (type) => {
    setDbType(type);
    setConfig(prev => ({
      ...prev,
      port: getDefaultPort(type)
    }));
    setConnectionStatus(ConnectionStatus.DISCONNECTED);
    setTestResult(null);
    setError(null);
    setAvailableTables([]);
  };

  /**
   * Handle config change
   */
  const handleConfigChange = (field, value) => {
    setConfig(prev => ({ ...prev, [field]: value }));
    setError(null);
  };

  /**
   * Test connection
   */
  const handleTestConnection = async () => {
    setError(null);
    setTestResult(null);

    // Validate config
    const validation = validateConnectionConfig(config);
    if (!validation.valid) {
      setError(validation.errors.join(', '));
      return;
    }

    try {
      setConnectionStatus(ConnectionStatus.CONNECTING);

      // Create connector
      const conn = createConnector(dbType, config);
      setConnector(conn);

      // Test connection
      const result = await conn.testConnection();

      if (result.success) {
        setConnectionStatus(ConnectionStatus.CONNECTED);
        setTestResult(result);

        // Get available tables
        const tables = await conn.getTables();
        setAvailableTables(tables);
      } else {
        setConnectionStatus(ConnectionStatus.ERROR);
        setError(result.message);
      }
    } catch (err) {
      setConnectionStatus(ConnectionStatus.ERROR);
      setError(err.message);
      if (onError) onError(err);
    }
  };

  /**
   * Import table data
   */
  const handleImportTable = async () => {
    if (!selectedTable || !connector) return;

    try {
      // Get table data
      const tableData = await connector.getTableData(selectedTable);

      // Call success handler
      if (onConnectionSuccess) {
        onConnectionSuccess({
          tableData,
          sourceConfig: {
            name: `${config.database}.${selectedTable}`,
            type: dbType,
            config: {
              ...config,
              tableName: selectedTable
            },
            metadata: {
              ...testResult.serverInfo,
              importedAt: new Date().toISOString()
            }
          }
        });
      }

      // Reset selection
      setSelectedTable(null);
    } catch (err) {
      setError(err.message);
      if (onError) onError(err);
    }
  };

  return (
    <ConnectionContainer>
      <Section>
        <SectionTitle>Database Type</SectionTitle>
        <DatabaseTypeGrid>
          <TypeButton
            $active={dbType === DataSourceType.DATABASE_MONGODB}
            onClick={() => handleTypeChange(DataSourceType.DATABASE_MONGODB)}
          >
            <TypeIcon>🍃</TypeIcon>
            <TypeName>MongoDB</TypeName>
          </TypeButton>

          <TypeButton
            $active={dbType === DataSourceType.DATABASE_MYSQL}
            onClick={() => handleTypeChange(DataSourceType.DATABASE_MYSQL)}
          >
            <TypeIcon>🐬</TypeIcon>
            <TypeName>MySQL</TypeName>
          </TypeButton>

          <TypeButton
            $active={dbType === DataSourceType.DATABASE_POSTGRESQL}
            onClick={() => handleTypeChange(DataSourceType.DATABASE_POSTGRESQL)}
          >
            <TypeIcon>🐘</TypeIcon>
            <TypeName>PostgreSQL</TypeName>
          </TypeButton>
        </DatabaseTypeGrid>
      </Section>

      <Section>
        <SectionTitle>Connection Details</SectionTitle>
        <FormGrid>
          <FormGroup>
            <Label>Host</Label>
            <Input
              type="text"
              placeholder="localhost"
              value={config.host}
              onChange={(e) => handleConfigChange('host', e.target.value)}
              disabled={connectionStatus === ConnectionStatus.CONNECTING}
            />
          </FormGroup>

          <FormGroup>
            <Label>Port</Label>
            <Input
              type="number"
              placeholder={getDefaultPort(dbType).toString()}
              value={config.port}
              onChange={(e) => handleConfigChange('port', parseInt(e.target.value))}
              disabled={connectionStatus === ConnectionStatus.CONNECTING}
            />
          </FormGroup>

          <FormGroup $fullWidth>
            <Label>Database Name</Label>
            <Input
              type="text"
              placeholder="my_database"
              value={config.database}
              onChange={(e) => handleConfigChange('database', e.target.value)}
              disabled={connectionStatus === ConnectionStatus.CONNECTING}
            />
          </FormGroup>

          <FormGroup>
            <Label>Username</Label>
            <Input
              type="text"
              placeholder="username"
              value={config.username}
              onChange={(e) => handleConfigChange('username', e.target.value)}
              disabled={connectionStatus === ConnectionStatus.CONNECTING}
            />
          </FormGroup>

          <FormGroup>
            <Label>Password</Label>
            <Input
              type="password"
              placeholder="password"
              value={config.password}
              onChange={(e) => handleConfigChange('password', e.target.value)}
              disabled={connectionStatus === ConnectionStatus.CONNECTING}
            />
          </FormGroup>
        </FormGrid>

        <ButtonGroup>
          <TestButton
            onClick={handleTestConnection}
            disabled={connectionStatus === ConnectionStatus.CONNECTING}
          >
            {connectionStatus === ConnectionStatus.CONNECTING
              ? 'Testing Connection...'
              : 'Test Connection'}
          </TestButton>
        </ButtonGroup>

        {error && (
          <ErrorBox>
            <ErrorIcon>❌</ErrorIcon>
            <ErrorText>{error}</ErrorText>
          </ErrorBox>
        )}

        {testResult && testResult.success && (
          <SuccessBox>
            <SuccessIcon>✅</SuccessIcon>
            <SuccessText>
              Connected successfully!
              <br />
              <small>
                Server: {testResult.serverInfo.version} |
                Database: {testResult.serverInfo.database}
              </small>
            </SuccessText>
          </SuccessBox>
        )}
      </Section>

      {connectionStatus === ConnectionStatus.CONNECTED && availableTables.length > 0 && (
        <Section>
          <SectionTitle>Select Table to Import</SectionTitle>
          <TableList>
            {availableTables.map((table) => (
              <TableItem
                key={table.name}
                $selected={selectedTable === table.name}
                onClick={() => setSelectedTable(table.name)}
              >
                <TableIcon>📊</TableIcon>
                <TableInfo>
                  <TableName>{table.name}</TableName>
                  <TableMeta>
                    {table.type} • {table.rows || table.count || 0} rows
                  </TableMeta>
                </TableInfo>
              </TableItem>
            ))}
          </TableList>

          <ButtonGroup>
            <ImportButton
              onClick={handleImportTable}
              disabled={!selectedTable}
            >
              Import Selected Table
            </ImportButton>
          </ButtonGroup>
        </Section>
      )}
    </ConnectionContainer>
  );
};

// Styled Components
const ConnectionContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const Section = styled.div`
  margin-bottom: 32px;
  padding: 24px;
  background: white;
  border-radius: 12px;
  border: 1px solid #e1e8ed;
`;

const SectionTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 20px 0;
`;

const DatabaseTypeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
`;

const TypeButton = styled.button`
  padding: 20px;
  border: 2px solid ${props => props.$active ? '#3498db' : '#dfe6e9'};
  border-radius: 8px;
  background: ${props => props.$active ? 'rgba(52, 152, 219, 0.05)' : 'white'};
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  &:hover {
    border-color: #3498db;
  }
`;

const TypeIcon = styled.div`
  font-size: 32px;
`;

const TypeName = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #2c3e50;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
`;

const FormGroup = styled.div`
  grid-column: ${props => props.$fullWidth ? '1 / -1' : 'auto'};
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
  padding: 10px 14px;
  border: 1px solid #dfe6e9;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #3498db;
  }

  &:disabled {
    background: #f8f9fa;
    cursor: not-allowed;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 20px;
`;

const TestButton = styled.button`
  padding: 12px 24px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover:not(:disabled) {
    background: #2980b9;
  }

  &:disabled {
    background: #95a5a6;
    cursor: not-allowed;
  }
`;

const ImportButton = styled.button`
  padding: 12px 24px;
  background: #27ae60;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover:not(:disabled) {
    background: #229954;
  }

  &:disabled {
    background: #95a5a6;
    cursor: not-allowed;
  }
`;

const ErrorBox = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  margin-top: 16px;
  background: rgba(231, 76, 60, 0.1);
  border: 1px solid #e74c3c;
  border-radius: 6px;
`;

const ErrorIcon = styled.div`
  font-size: 24px;
`;

const ErrorText = styled.div`
  font-size: 14px;
  color: #c0392b;
  flex: 1;
`;

const SuccessBox = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  margin-top: 16px;
  background: rgba(39, 174, 96, 0.1);
  border: 1px solid #27ae60;
  border-radius: 6px;
`;

const SuccessIcon = styled.div`
  font-size: 24px;
`;

const SuccessText = styled.div`
  font-size: 14px;
  color: #27ae60;
  flex: 1;

  small {
    font-size: 12px;
    color: #16a085;
  }
`;

const TableList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 300px;
  overflow-y: auto;
`;

const TableItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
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

export default DatabaseConnection;
