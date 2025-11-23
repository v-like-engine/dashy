import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { ChartContainer } from './StandardCharts.styles';
import { addAlpha, darkenColor } from '../utils/colorUtils';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

/**
 * LineChart - Beautiful line chart with smooth curves and gradients
 *
 * @param {Object} props
 * @param {Array} props.datasets - Chart datasets [{ label, data, color }]
 * @param {Array} props.labels - X-axis labels
 * @param {Object} props.config - Chart configuration
 * @param {Object} props.theme - Theme object
 */
const LineChart = ({
  datasets = [],
  labels = [],
  config = {},
  theme = {},
}) => {
  const defaultConfig = {
    title: '',
    showLegend: true,
    smooth: true,
    fill: true,
    showGrid: true,
    showPoints: true,
    tension: 0.4,
    ...config,
  };

  // Prepare chart data
  const chartData = useMemo(() => {
    const processedDatasets = datasets.map((dataset, index) => {
      const color = dataset.color || '#667eea';
      const fillColor = addAlpha(color, 0.1);
      const borderColor = color;

      return {
        label: dataset.label || `Dataset ${index + 1}`,
        data: dataset.data || [],
        borderColor: borderColor,
        backgroundColor: defaultConfig.fill ? fillColor : 'transparent',
        borderWidth: 3,
        tension: defaultConfig.smooth ? defaultConfig.tension : 0,
        fill: defaultConfig.fill,
        pointRadius: defaultConfig.showPoints ? 5 : 0,
        pointHoverRadius: 8,
        pointBackgroundColor: color,
        pointBorderColor: '#FFFFFF',
        pointBorderWidth: 2,
        pointHoverBackgroundColor: color,
        pointHoverBorderColor: '#FFFFFF',
        pointHoverBorderWidth: 3,
      };
    });

    return {
      labels,
      datasets: processedDatasets,
    };
  }, [datasets, labels, defaultConfig]);

  // Chart options
  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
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
      <Line data={chartData} options={options} />
    </ChartContainer>
  );
};

export default LineChart;
