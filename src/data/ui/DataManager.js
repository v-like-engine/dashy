/**
 * Data Manager Component
 * Main data management interface with tabs for import, tables, and sources
 */

import React, { useState } from 'react';
import styled from 'styled-components';
import { useData } from '../store/DataContext';
import FileUpload from '../import/FileUpload';
import DatabaseConnection from '../import/DatabaseConnection';
import TableConstructor from '../tables/TableConstructor';
import TableEditor from '../tables/TableEditor';
import TablePreview from '../preview/TablePreview';
import TableStats from '../preview/TableStats';
import { DataSourceType } from '../types';

const DataManager = () => {
  const {
    tables,
    dataSources,
    activeTableId,
    setActiveTableId,
    deleteTable,
    importData
  } = useData();

  const [activeTab, setActiveTab] = useState('tables');
  const [importMethod, setImportMethod] = useState('file');
  const [showTableConstructor, setShowTableConstructor] = useState(false);
  const [viewMode, setViewMode] = useState('edit'); // 'edit', 'preview', 'stats'

  /**
   * Handle file import
   */
  const handleFileImport = (data) => {
    try {
      importData(data.sourceConfig, data.tableData);
      alert('File imported successfully!');
    } catch (error) {
      alert(`Import failed: ${error.message}`);
    }
  };

  /**
   * Handle database import
   */
  const handleDatabaseImport = (data) => {
    try {
      importData(data.sourceConfig, data.tableData);
      alert('Database table imported successfully!');
    } catch (error) {
      alert(`Import failed: ${error.message}`);
    }
  };

  /**
   * Handle table creation
   */
  const handleTableCreated = (table) => {
    setShowTableConstructor(false);
    setActiveTableId(table.id);
    setActiveTab('tables');
  };

  /**
   * Handle table deletion
   */
  const handleDeleteTable = (tableId) => {
    const table = tables.find(t => t.id === tableId);
    if (!window.confirm(`Delete table "${table?.name}"?`)) return;

    deleteTable(tableId);
  };

  return (
    <ManagerContainer>
      <Header>
        <Title>Data Management</Title>
        <Subtitle>Import, create, and manage your data sources and tables</Subtitle>
      </Header>

      <TabBar>
        <Tab
          $active={activeTab === 'tables'}
          onClick={() => setActiveTab('tables')}
        >
          📊 Tables ({tables.length})
        </Tab>
        <Tab
          $active={activeTab === 'import'}
          onClick={() => setActiveTab('import')}
        >
          📥 Import Data
        </Tab>
        <Tab
          $active={activeTab === 'sources'}
          onClick={() => setActiveTab('sources')}
        >
          🔗 Data Sources ({dataSources.length})
        </Tab>
      </TabBar>

      <Content>
        {/* Tables Tab */}
        {activeTab === 'tables' && (
          <TabContent>
            {showTableConstructor ? (
              <TableConstructor
                onTableCreated={handleTableCreated}
                onCancel={() => setShowTableConstructor(false)}
              />
            ) : (
              <>
                <TableListSection>
                  <SectionHeader>
                    <SectionTitle>Your Tables</SectionTitle>
                    <CreateButton onClick={() => setShowTableConstructor(true)}>
                      ➕ Create Table
                    </CreateButton>
                  </SectionHeader>

                  {tables.length === 0 ? (
                    <EmptyState>
                      <EmptyIcon>📊</EmptyIcon>
                      <EmptyText>No tables yet</EmptyText>
                      <EmptyHint>Create a table or import data to get started</EmptyHint>
                    </EmptyState>
                  ) : (
                    <TableGrid>
                      {tables.map((table) => (
                        <TableCard
                          key={table.id}
                          $active={activeTableId === table.id}
                          onClick={() => setActiveTableId(table.id)}
                        >
                          <TableCardHeader>
                            <TableCardTitle>{table.name}</TableCardTitle>
                            <DeleteButton
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteTable(table.id);
                              }}
                              title="Delete Table"
                            >
                              🗑️
                            </DeleteButton>
                          </TableCardHeader>
                          <TableCardMeta>
                            {table.rows.length} rows × {table.columns.length} columns
                          </TableCardMeta>
                          <TableCardDate>
                            Updated: {new Date(table.updatedAt).toLocaleDateString()}
                          </TableCardDate>
                        </TableCard>
                      ))}
                    </TableGrid>
                  )}
                </TableListSection>

                {activeTableId && (
                  <TableEditorSection>
                    <EditorHeader>
                      <EditorTitle>
                        {tables.find(t => t.id === activeTableId)?.name}
                      </EditorTitle>
                      <ViewModeButtons>
                        <ViewButton
                          $active={viewMode === 'edit'}
                          onClick={() => setViewMode('edit')}
                        >
                          ✏️ Edit
                        </ViewButton>
                        <ViewButton
                          $active={viewMode === 'preview'}
                          onClick={() => setViewMode('preview')}
                        >
                          👁️ Preview
                        </ViewButton>
                        <ViewButton
                          $active={viewMode === 'stats'}
                          onClick={() => setViewMode('stats')}
                        >
                          📈 Statistics
                        </ViewButton>
                      </ViewModeButtons>
                    </EditorHeader>

                    <EditorContent>
                      {viewMode === 'edit' && <TableEditor tableId={activeTableId} />}
                      {viewMode === 'preview' && (
                        <TablePreview tableId={activeTableId} pageSize={20} />
                      )}
                      {viewMode === 'stats' && <TableStats tableId={activeTableId} />}
                    </EditorContent>
                  </TableEditorSection>
                )}
              </>
            )}
          </TabContent>
        )}

        {/* Import Tab */}
        {activeTab === 'import' && (
          <TabContent>
            <ImportMethodSelector>
              <MethodButton
                $active={importMethod === 'file'}
                onClick={() => setImportMethod('file')}
              >
                <MethodIcon>📁</MethodIcon>
                <MethodName>Import File</MethodName>
                <MethodDesc>Excel, CSV, TSV</MethodDesc>
              </MethodButton>

              <MethodButton
                $active={importMethod === 'database'}
                onClick={() => setImportMethod('database')}
              >
                <MethodIcon>🗄️</MethodIcon>
                <MethodName>Database Connection</MethodName>
                <MethodDesc>MongoDB, MySQL, PostgreSQL</MethodDesc>
              </MethodButton>
            </ImportMethodSelector>

            <ImportContent>
              {importMethod === 'file' && (
                <FileUpload
                  onFileProcessed={handleFileImport}
                  onError={(error) => console.error('Import error:', error)}
                />
              )}

              {importMethod === 'database' && (
                <DatabaseConnection
                  onConnectionSuccess={handleDatabaseImport}
                  onError={(error) => console.error('Database error:', error)}
                />
              )}
            </ImportContent>
          </TabContent>
        )}

        {/* Data Sources Tab */}
        {activeTab === 'sources' && (
          <TabContent>
            <SectionHeader>
              <SectionTitle>Data Sources</SectionTitle>
            </SectionHeader>

            {dataSources.length === 0 ? (
              <EmptyState>
                <EmptyIcon>🔗</EmptyIcon>
                <EmptyText>No data sources</EmptyText>
                <EmptyHint>Import data to create data sources</EmptyHint>
              </EmptyState>
            ) : (
              <SourcesList>
                {dataSources.map((source) => (
                  <SourceCard key={source.id}>
                    <SourceIcon>
                      {source.type === DataSourceType.FILE_EXCEL ? '📊' :
                       source.type === DataSourceType.FILE_CSV ? '📄' :
                       source.type === DataSourceType.FILE_TSV ? '📄' :
                       '🗄️'}
                    </SourceIcon>
                    <SourceInfo>
                      <SourceName>{source.name}</SourceName>
                      <SourceType>{source.type.replace('_', ' ')}</SourceType>
                      <SourceDate>
                        Created: {new Date(source.createdAt).toLocaleDateString()}
                      </SourceDate>
                    </SourceInfo>
                  </SourceCard>
                ))}
              </SourcesList>
            )}
          </TabContent>
        )}
      </Content>
    </ManagerContainer>
  );
};

// Styled Components
const ManagerContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #f5f7fa;
`;

const Header = styled.div`
  padding: 24px 32px;
  background: white;
  border-bottom: 1px solid #e1e8ed;
`;

const Title = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 8px 0;
`;

const Subtitle = styled.p`
  font-size: 14px;
  color: #7f8c8d;
  margin: 0;
`;

const TabBar = styled.div`
  display: flex;
  gap: 4px;
  padding: 0 32px;
  background: white;
  border-bottom: 2px solid #e1e8ed;
`;

const Tab = styled.button`
  padding: 16px 24px;
  background: ${props => props.$active ? 'white' : 'transparent'};
  border: none;
  border-bottom: 3px solid ${props => props.$active ? '#3498db' : 'transparent'};
  color: ${props => props.$active ? '#3498db' : '#7f8c8d'};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;

  &:hover {
    color: #3498db;
  }
`;

const Content = styled.div`
  flex: 1;
  overflow: auto;
  padding: 32px;
`;

const TabContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const TableListSection = styled.div`
  margin-bottom: 32px;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const SectionTitle = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
`;

const CreateButton = styled.button`
  padding: 10px 20px;
  background: #27ae60;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #229954;
  }
`;

const TableGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
`;

const TableCard = styled.div`
  padding: 20px;
  background: white;
  border: 2px solid ${props => props.$active ? '#3498db' : '#e1e8ed'};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #3498db;
    box-shadow: 0 4px 12px rgba(52, 152, 219, 0.15);
  }
`;

const TableCardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
`;

const TableCardTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
  flex: 1;
`;

const DeleteButton = styled.button`
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  opacity: 0.5;
  transition: opacity 0.2s;

  &:hover {
    opacity: 1;
  }
`;

const TableCardMeta = styled.div`
  font-size: 13px;
  color: #7f8c8d;
  margin-bottom: 8px;
`;

const TableCardDate = styled.div`
  font-size: 12px;
  color: #95a5a6;
`;

const TableEditorSection = styled.div`
  background: white;
  border-radius: 8px;
  border: 1px solid #e1e8ed;
  overflow: hidden;
  min-height: 600px;
  display: flex;
  flex-direction: column;
`;

const EditorHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: #f8f9fa;
  border-bottom: 1px solid #e1e8ed;
`;

const EditorTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
`;

const ViewModeButtons = styled.div`
  display: flex;
  gap: 8px;
`;

const ViewButton = styled.button`
  padding: 8px 16px;
  background: ${props => props.$active ? '#3498db' : 'white'};
  color: ${props => props.$active ? 'white' : '#7f8c8d'};
  border: 1px solid ${props => props.$active ? '#3498db' : '#dfe6e9'};
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${props => props.$active ? '#2980b9' : '#f8f9fa'};
  }
`;

const EditorContent = styled.div`
  flex: 1;
  overflow: auto;
`;

const ImportMethodSelector = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
`;

const MethodButton = styled.button`
  padding: 32px 24px;
  background: white;
  border: 2px solid ${props => props.$active ? '#3498db' : '#e1e8ed'};
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
  text-align: center;

  &:hover {
    border-color: #3498db;
    box-shadow: 0 4px 12px rgba(52, 152, 219, 0.15);
  }
`;

const MethodIcon = styled.div`
  font-size: 48px;
  margin-bottom: 16px;
`;

const MethodName = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 8px;
`;

const MethodDesc = styled.div`
  font-size: 13px;
  color: #7f8c8d;
`;

const ImportContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 32px;
  border: 1px solid #e1e8ed;
`;

const SourcesList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
`;

const SourceCard = styled.div`
  display: flex;
  gap: 16px;
  padding: 20px;
  background: white;
  border: 1px solid #e1e8ed;
  border-radius: 8px;
  transition: all 0.2s;

  &:hover {
    border-color: #3498db;
    box-shadow: 0 4px 12px rgba(52, 152, 219, 0.1);
  }
`;

const SourceIcon = styled.div`
  font-size: 40px;
`;

const SourceInfo = styled.div`
  flex: 1;
`;

const SourceName = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 4px;
`;

const SourceType = styled.div`
  font-size: 12px;
  color: #7f8c8d;
  text-transform: uppercase;
  margin-bottom: 8px;
`;

const SourceDate = styled.div`
  font-size: 12px;
  color: #95a5a6;
`;

const EmptyState = styled.div`
  padding: 80px 20px;
  text-align: center;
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

export default DataManager;
