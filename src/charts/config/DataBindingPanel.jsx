import React from 'react';
import { motion } from 'framer-motion';
import {
  DataSourceList,
  DataSourceItem,
  DataSourceName,
  DataSourceType,
  EmptyState,
} from './ChartConfig.styles';
import { Button } from '../evaluation-circles/EvaluationCircles.styles';

/**
 * DataBindingPanel - Connect charts to data sources
 * Integrates with Agent 2's data system
 */
const DataBindingPanel = ({
  chartType,
  dataSource,
  availableData,
  onDataSourceChange,
  theme,
}) => {
  // Mock data sources - In production, these come from Agent 2
  const mockDataSources = availableData.length > 0 ? availableData : [
    {
      id: 'sample-1',
      name: 'Sales Data',
      type: 'CSV',
      fields: ['Month', 'Sales', 'Profit'],
      rows: 12,
    },
    {
      id: 'sample-2',
      name: 'User Statistics',
      type: 'JSON',
      fields: ['Date', 'Users', 'Sessions'],
      rows: 30,
    },
    {
      id: 'sample-3',
      name: 'Performance Metrics',
      type: 'Database',
      fields: ['Category', 'Score', 'Target'],
      rows: 6,
    },
  ];

  const handleSelectDataSource = (source) => {
    onDataSourceChange(source);
  };

  const getChartDataRequirements = () => {
    switch (chartType) {
      case 'evaluation-circles':
        return 'Requires: Categories and Values (0-5 scale)';
      case 'pie':
      case 'donut':
        return 'Requires: Labels and Values';
      case 'line':
        return 'Requires: X-axis labels and one or more Y-axis datasets';
      case 'bar':
      case 'column':
        return 'Requires: Categories and Values';
      default:
        return 'Select a chart type first';
    }
  };

  return (
    <div>
      <div style={{
        padding: '12px',
        background: theme.surface || '#F8F9FA',
        borderRadius: '8px',
        marginBottom: '16px',
        fontSize: '14px',
        color: theme.textSecondary || '#7F8C8D',
      }}>
        {getChartDataRequirements()}
      </div>

      {mockDataSources.length === 0 ? (
        <EmptyState>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>📊</div>
          <div style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
            No Data Sources Available
          </div>
          <div style={{ fontSize: '14px', opacity: 0.7, marginBottom: '16px' }}>
            Import data using the Data Manager
          </div>
          <Button variant="primary">Import Data</Button>
        </EmptyState>
      ) : (
        <>
          <div style={{
            fontSize: '14px',
            marginBottom: '12px',
            color: theme.text || '#2C3E50',
          }}>
            Available Data Sources:
          </div>
          <DataSourceList>
            {mockDataSources.map((source, index) => (
              <DataSourceItem
                key={source.id}
                as={motion.div}
                isSelected={dataSource?.id === source.id}
                onClick={() => handleSelectDataSource(source)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <DataSourceName>{source.name}</DataSourceName>
                <DataSourceType>{source.type}</DataSourceType>
                <div style={{
                  fontSize: '12px',
                  opacity: 0.7,
                  marginTop: '4px',
                }}>
                  {source.rows} rows • {source.fields.length} columns
                </div>
                <div style={{
                  fontSize: '11px',
                  opacity: 0.6,
                  marginTop: '4px',
                }}>
                  {source.fields.join(', ')}
                </div>
              </DataSourceItem>
            ))}
          </DataSourceList>

          {dataSource && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ marginTop: '16px' }}
            >
              <div style={{
                padding: '12px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                borderRadius: '8px',
                fontSize: '14px',
              }}>
                ✓ Connected to: <strong>{dataSource.name}</strong>
              </div>
            </motion.div>
          )}
        </>
      )}
    </div>
  );
};

export default DataBindingPanel;
