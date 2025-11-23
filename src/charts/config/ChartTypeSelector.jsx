import React from 'react';
import { motion } from 'framer-motion';
import { ChartTypeGrid, ChartTypeCard, ChartIcon, ChartTypeName } from './ChartConfig.styles';

/**
 * ChartTypeSelector - Visual selector for chart types
 */
const ChartTypeSelector = ({ selectedType, onTypeSelect, theme }) => {
  const chartTypes = [
    {
      id: 'evaluation-circles',
      name: 'Evaluation Circles',
      icon: '◉',
      description: 'Circular sector diagram',
    },
    {
      id: 'pie',
      name: 'Pie Chart',
      icon: '◔',
      description: 'Show proportions',
    },
    {
      id: 'donut',
      name: 'Donut Chart',
      icon: '◕',
      description: 'Pie with center hole',
    },
    {
      id: 'line',
      name: 'Line Chart',
      icon: '📈',
      description: 'Track trends over time',
    },
    {
      id: 'bar',
      name: 'Bar Chart',
      icon: '📊',
      description: 'Compare categories',
    },
    {
      id: 'column',
      name: 'Column Chart',
      icon: '📊',
      description: 'Vertical bars',
    },
  ];

  return (
    <ChartTypeGrid>
      {chartTypes.map((type) => (
        <ChartTypeCard
          key={type.id}
          as={motion.div}
          isSelected={selectedType === type.id}
          onClick={() => onTypeSelect(type.id)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          <ChartIcon>{type.icon}</ChartIcon>
          <ChartTypeName>{type.name}</ChartTypeName>
          <div style={{ fontSize: '12px', opacity: 0.7, marginTop: '4px' }}>
            {type.description}
          </div>
        </ChartTypeCard>
      ))}
    </ChartTypeGrid>
  );
};

export default ChartTypeSelector;
