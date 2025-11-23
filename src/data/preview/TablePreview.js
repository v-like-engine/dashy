/**
 * Table Preview Component
 * Paginated table view with sorting and filtering for dashboard blocks
 */

import React, { useState, useMemo } from 'react';
import styled from 'styled-components';
import { useData } from '../store/DataContext';
import { formatValue } from '../utils/formatters';
import { paginate, sortByKey } from '../utils/formatters';

const TablePreview = ({ tableId, pageSize = 10, showPagination = true, maxHeight = '500px' }) => {
  const { getTable } = useData();
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [searchTerm, setSearchTerm] = useState('');

  const table = getTable(tableId);

  // Filter and sort data
  const processedData = useMemo(() => {
    if (!table) return { items: [], totalPages: 0 };

    let data = [...table.rows];

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      data = data.filter(row => {
        return table.columns.some(col => {
          const value = String(row.data[col.id] || '').toLowerCase();
          return value.includes(term);
        });
      });
    }

    // Sort data
    if (sortConfig.key) {
      data = sortByKey(
        data.map(row => ({ ...row, sortValue: row.data[sortConfig.key] })),
        'sortValue',
        sortConfig.direction
      );
    }

    // Paginate
    return paginate(data, currentPage, pageSize);
  }, [table, currentPage, pageSize, sortConfig, searchTerm]);

  if (!table) {
    return <ErrorMessage>Table not found</ErrorMessage>;
  }

  /**
   * Handle column sort
   */
  const handleSort = (columnId) => {
    setSortConfig(prev => ({
      key: columnId,
      direction: prev.key === columnId && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
    setCurrentPage(1);
  };

  /**
   * Handle page change
   */
  const handlePageChange = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, processedData.totalPages)));
  };

  return (
    <PreviewContainer>
      <PreviewHeader>
        <TableTitle>{table.name}</TableTitle>
        <SearchBar>
          <SearchInput
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </SearchBar>
      </PreviewHeader>

      <TableWrapper $maxHeight={maxHeight}>
        <Table>
          <thead>
            <tr>
              {table.columns.map((column) => (
                <TableHeader
                  key={column.id}
                  onClick={() => handleSort(column.id)}
                  $sortable
                >
                  <HeaderContent>
                    <span>{column.name}</span>
                    {sortConfig.key === column.id && (
                      <SortIcon>{sortConfig.direction === 'asc' ? '↑' : '↓'}</SortIcon>
                    )}
                  </HeaderContent>
                  <ColumnType>{column.type}</ColumnType>
                </TableHeader>
              ))}
            </tr>
          </thead>
          <tbody>
            {processedData.items.map((row) => (
              <TableRow key={row.id}>
                {table.columns.map((column) => (
                  <TableCell key={column.id}>
                    {formatValue(row.data[column.id], column.type)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </tbody>
        </Table>

        {processedData.items.length === 0 && (
          <EmptyState>
            <EmptyText>
              {searchTerm ? 'No matching results' : 'No data available'}
            </EmptyText>
          </EmptyState>
        )}
      </TableWrapper>

      {showPagination && processedData.totalPages > 1 && (
        <Pagination>
          <PageInfo>
            Page {processedData.currentPage} of {processedData.totalPages}
            {' • '}
            {processedData.totalItems} total rows
          </PageInfo>
          <PageButtons>
            <PageButton
              onClick={() => handlePageChange(1)}
              disabled={!processedData.hasPrev}
            >
              ⏮
            </PageButton>
            <PageButton
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={!processedData.hasPrev}
            >
              ◀
            </PageButton>
            <PageButton
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={!processedData.hasNext}
            >
              ▶
            </PageButton>
            <PageButton
              onClick={() => handlePageChange(processedData.totalPages)}
              disabled={!processedData.hasNext}
            >
              ⏭
            </PageButton>
          </PageButtons>
        </Pagination>
      )}
    </PreviewContainer>
  );
};

// Styled Components
const PreviewContainer = styled.div`
  display: flex;
  flex-direction: column;
  background: white;
  border-radius: 8px;
  border: 1px solid #e1e8ed;
  overflow: hidden;
  height: 100%;
`;

const PreviewHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: #f8f9fa;
  border-bottom: 1px solid #e1e8ed;
  gap: 16px;
  flex-wrap: wrap;
`;

const TableTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
`;

const SearchBar = styled.div`
  flex: 1;
  max-width: 300px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #dfe6e9;
  border-radius: 6px;
  font-size: 13px;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const TableWrapper = styled.div`
  flex: 1;
  overflow: auto;
  max-height: ${props => props.$maxHeight};
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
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
  cursor: ${props => props.$sortable ? 'pointer' : 'default'};
  user-select: none;
  transition: background 0.2s;

  &:hover {
    background: ${props => props.$sortable ? '#2c3e50' : '#34495e'};
  }
`;

const HeaderContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
`;

const SortIcon = styled.span`
  font-size: 14px;
`;

const ColumnType = styled.div`
  font-size: 10px;
  color: #95a5a6;
  font-weight: 400;
  text-transform: uppercase;
`;

const TableRow = styled.tr`
  transition: background 0.2s;

  &:hover {
    background: #f8f9fa;
  }

  &:nth-child(even) {
    background: rgba(0, 0, 0, 0.02);
  }

  &:nth-child(even):hover {
    background: #f8f9fa;
  }
`;

const TableCell = styled.td`
  padding: 10px 12px;
  border-bottom: 1px solid #e1e8ed;
  color: #2c3e50;
`;

const EmptyState = styled.div`
  padding: 60px 20px;
  text-align: center;
`;

const EmptyText = styled.div`
  font-size: 14px;
  color: #7f8c8d;
`;

const Pagination = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #f8f9fa;
  border-top: 1px solid #e1e8ed;
  gap: 16px;
  flex-wrap: wrap;
`;

const PageInfo = styled.div`
  font-size: 13px;
  color: #7f8c8d;
`;

const PageButtons = styled.div`
  display: flex;
  gap: 4px;
`;

const PageButton = styled.button`
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #dfe6e9;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 14px;

  &:hover:not(:disabled) {
    background: #3498db;
    color: white;
    border-color: #3498db;
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.div`
  padding: 40px;
  text-align: center;
  color: #e74c3c;
  font-size: 14px;
`;

export default TablePreview;
