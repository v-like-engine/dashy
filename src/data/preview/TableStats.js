/**
 * Table Statistics Component
 * Display summary statistics for table data
 */

import React, { useMemo } from 'react';
import styled from 'styled-components';
import { useData } from '../store/DataContext';
import { formatValue, calculateStats } from '../utils/formatters';
import { DataType } from '../types';

const TableStats = ({ tableId, compact = false }) => {
  const { getTable, getTableStats } = useData();
  const table = getTable(tableId);

  const stats = useMemo(() => {
    if (!table) return null;
    return getTableStats(tableId);
  }, [table, tableId, getTableStats]);

  if (!table || !stats) {
    return <ErrorMessage>Table not found</ErrorMessage>;
  }

  const numericColumns = stats.columns.filter(col =>
    col.type === DataType.NUMBER ||
    col.type === DataType.CURRENCY ||
    col.type === DataType.PERCENTAGE
  );

  return (
    <StatsContainer $compact={compact}>
      <Header>
        <Title>{table.name} - Statistics</Title>
        <Subtitle>
          {stats.rowCount} rows × {stats.columnCount} columns
        </Subtitle>
      </Header>

      <OverviewSection>
        <StatCard>
          <StatIcon>📊</StatIcon>
          <StatValue>{stats.rowCount.toLocaleString()}</StatValue>
          <StatLabel>Total Rows</StatLabel>
        </StatCard>

        <StatCard>
          <StatIcon>📋</StatIcon>
          <StatValue>{stats.columnCount}</StatValue>
          <StatLabel>Columns</StatLabel>
        </StatCard>

        <StatCard>
          <StatIcon>🔢</StatIcon>
          <StatValue>{numericColumns.length}</StatValue>
          <StatLabel>Numeric Columns</StatLabel>
        </StatCard>

        <StatCard>
          <StatIcon>📈</StatIcon>
          <StatValue>
            {stats.columns.reduce((sum, col) => sum + (col.count || 0), 0).toLocaleString()}
          </StatValue>
          <StatLabel>Non-null Values</StatLabel>
        </StatCard>
      </OverviewSection>

      {!compact && (
        <ColumnStatsSection>
          <SectionTitle>Column Statistics</SectionTitle>
          <ColumnStatsGrid>
            {stats.columns.map((col) => (
              <ColumnStatCard key={col.id}>
                <ColumnHeader>
                  <ColumnName>{col.name}</ColumnName>
                  <ColumnType>{col.type}</ColumnType>
                </ColumnHeader>

                <StatsList>
                  <StatsItem>
                    <StatsItemLabel>Values:</StatsItemLabel>
                    <StatsItemValue>{col.count}/{stats.rowCount}</StatsItemValue>
                  </StatsItem>

                  <StatsItem>
                    <StatsItemLabel>Nulls:</StatsItemLabel>
                    <StatsItemValue>{col.nullCount}</StatsItemValue>
                  </StatsItem>

                  {(col.type === DataType.NUMBER ||
                    col.type === DataType.CURRENCY ||
                    col.type === DataType.PERCENTAGE) && (
                    <>
                      {col.min !== null && (
                        <StatsItem>
                          <StatsItemLabel>Min:</StatsItemLabel>
                          <StatsItemValue>
                            {formatValue(col.min, col.type)}
                          </StatsItemValue>
                        </StatsItem>
                      )}

                      {col.max !== null && (
                        <StatsItem>
                          <StatsItemLabel>Max:</StatsItemLabel>
                          <StatsItemValue>
                            {formatValue(col.max, col.type)}
                          </StatsItemValue>
                        </StatsItem>
                      )}

                      {col.avg !== null && (
                        <StatsItem>
                          <StatsItemLabel>Average:</StatsItemLabel>
                          <StatsItemValue>
                            {formatValue(col.avg, col.type)}
                          </StatsItemValue>
                        </StatsItem>
                      )}

                      {col.sum !== null && (
                        <StatsItem>
                          <StatsItemLabel>Sum:</StatsItemLabel>
                          <StatsItemValue>
                            {formatValue(col.sum, col.type)}
                          </StatsItemValue>
                        </StatsItem>
                      )}
                    </>
                  )}

                  {col.unique !== undefined && (
                    <StatsItem>
                      <StatsItemLabel>Unique:</StatsItemLabel>
                      <StatsItemValue>{col.unique}</StatsItemValue>
                    </StatsItem>
                  )}
                </StatsList>
              </ColumnStatCard>
            ))}
          </ColumnStatsGrid>
        </ColumnStatsSection>
      )}
    </StatsContainer>
  );
};

// Styled Components
const StatsContainer = styled.div`
  background: white;
  border-radius: 8px;
  border: 1px solid #e1e8ed;
  padding: ${props => props.$compact ? '16px' : '24px'};
`;

const Header = styled.div`
  margin-bottom: 24px;
`;

const Title = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 4px 0;
`;

const Subtitle = styled.div`
  font-size: 13px;
  color: #7f8c8d;
`;

const OverviewSection = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 16px;
  margin-bottom: 32px;
`;

const StatCard = styled.div`
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  text-align: center;
  color: white;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.2);

  &:nth-child(2) {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  }

  &:nth-child(3) {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  }

  &:nth-child(4) {
    background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
  }
`;

const StatIcon = styled.div`
  font-size: 32px;
  margin-bottom: 8px;
`;

const StatValue = styled.div`
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 4px;
`;

const StatLabel = styled.div`
  font-size: 12px;
  opacity: 0.9;
  font-weight: 500;
`;

const ColumnStatsSection = styled.div`
  margin-top: 32px;
`;

const SectionTitle = styled.h4`
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0 0 16px 0;
`;

const ColumnStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
`;

const ColumnStatCard = styled.div`
  padding: 16px;
  background: #f8f9fa;
  border: 1px solid #e1e8ed;
  border-radius: 8px;
`;

const ColumnHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 2px solid #e1e8ed;
`;

const ColumnName = styled.div`
  font-size: 14px;
  font-weight: 600;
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

const StatsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const StatsItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
`;

const StatsItemLabel = styled.div`
  color: #7f8c8d;
  font-weight: 500;
`;

const StatsItemValue = styled.div`
  color: #2c3e50;
  font-weight: 600;
`;

const ErrorMessage = styled.div`
  padding: 40px;
  text-align: center;
  color: #e74c3c;
  font-size: 14px;
`;

export default TableStats;
