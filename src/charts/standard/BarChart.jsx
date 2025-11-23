import React, { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { ChartContainer } from './StandardCharts.styles';
import { generateLayerGradient, darkenColor } from '../utils/colorUtils';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

/**
 * BarChart - Beautiful bar/column chart with gradients
 *
 * @param {Object} props
 * @param {Array} props.datasets - Chart datasets [{ label, data, color }]
 * @param {Array} props.labels - X-axis labels
 * @param {Object} props.config - Chart configuration
 * @param {Object} props.theme - Theme object
 */
const BarChart = ({
  datasets = [],
  labels = [],
  config = {},
  theme = {},
}) => {
  const defaultConfig = {
    title: '',
    showLegend: true,
    horizontal: false,
    stacked: false,
    showGrid: true,
    ...config,
  };

  // Prepare chart data
  const chartData = useMemo(() => {
    const processedDatasets = datasets.map((dataset, index) => {
      const color = dataset.color || '#667eea';
      const borderColor = darkenColor(color, 20);

      return {
        label: dataset.label || `Dataset ${index + 1}`,
        data: dataset.data || [],
        backgroundColor: color,
        borderColor: borderColor,
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
        hoverBackgroundColor: darkenColor(color, 10),
        hoverBorderWidth: 3,
      };
    });

    return {
      labels,
      datasets: processedDatasets,
    };
  }, [datasets, labels]);

  // Chart options
  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: defaultConfig.horizontal ? 'y' : 'x',
      interaction: {
        mode: 'index',
        intersect: false,
      },
      plugins: {
        legend: {
          display: defaultConfig.showLegend,
          position: 'top',
          labels: {
            color: theme.text || '#2C3E50',
            font: {
              size: 14,
              weight: '500',
            },
            padding: 15,
            usePointStyle: true,
            pointStyle: 'circle',
          },
        },
        tooltip: {
          enabled: true,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: '#FFFFFF',
          bodyColor: '#FFFFFF',
          borderColor: 'rgba(255, 255, 255, 0.2)',
          borderWidth: 1,
          padding: 12,
          cornerRadius: 8,
          titleFont: {
            size: 14,
            weight: 'bold',
          },
          bodyFont: {
            size: 13,
          },
          displayColors: true,
          callbacks: {
            label: function (context) {
              let label = context.dataset.label || '';
              if (label) {
                label += ': ';
              }
              if (context.parsed.y !== null) {
                label += context.parsed.y.toFixed(2);
              }
              return label;
            },
          },
        },
        title: {
          display: !!defaultConfig.title,
          text: defaultConfig.title,
          color: theme.text || '#2C3E50',
          font: {
            size: 18,
            weight: '600',
          },
          padding: {
            top: 10,
            bottom: 20,
          },
        },
      },
      scales: {
        x: {
          display: true,
          stacked: defaultConfig.stacked,
          grid: {
            display: defaultConfig.showGrid,
            color: theme.border || 'rgba(0, 0, 0, 0.1)',
            drawBorder: true,
            drawTicks: true,
          },
          ticks: {
            color: theme.textSecondary || '#7F8C8D',
            font: {
              size: 12,
            },
          },
        },
        y: {
          display: true,
          stacked: defaultConfig.stacked,
          grid: {
            display: defaultConfig.showGrid,
            color: theme.border || 'rgba(0, 0, 0, 0.1)',
            drawBorder: true,
          },
          ticks: {
            color: theme.textSecondary || '#7F8C8D',
            font: {
              size: 12,
            },
          },
        },
      },
      animation: {
        duration: 800,
        easing: 'easeInOutQuart',
      },
      layout: {
        padding: 10,
      },
    }),
    [defaultConfig, theme]
  );

  if (!datasets || datasets.length === 0) {
    return (
      <ChartContainer>
        <div style={{ textAlign: 'center', color: theme.textSecondary || '#7F8C8D' }}>
          No data available
        </div>
      </ChartContainer>
    );
  }

  return (
    <ChartContainer>
      <Bar data={chartData} options={options} />
    </ChartContainer>
  );
};

export default BarChart;
