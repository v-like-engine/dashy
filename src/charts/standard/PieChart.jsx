import React, { useMemo } from 'react';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from 'chart.js';
import { ChartContainer, ChartTitle } from './StandardCharts.styles';
import { generateLayerGradient, getContrastColor } from '../utils/colorUtils';

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend, Title);

/**
 * PieChart - Beautiful pie/donut chart with evaluation circles aesthetic
 *
 * @param {Object} props
 * @param {Array} props.data - Chart data [{ label, value, color }]
 * @param {Object} props.config - Chart configuration
 * @param {Object} props.theme - Theme object
 */
const PieChart = ({
  data = [],
  config = {},
  theme = {},
}) => {
  const defaultConfig = {
    title: '',
    donut: false,
    showLegend: true,
    showLabels: true,
    cutout: '50%',
    ...config,
  };

  // Prepare chart data
  const chartData = useMemo(() => {
    const labels = data.map((item) => item.label || item.name);
    const values = data.map((item) => item.value);
    const colors = data.map((item) => item.color);

    // Create gradients for each segment
    const backgroundColors = colors.map((color, index) => {
      // For a more 3D effect, use subtle gradients
      const gradient = generateLayerGradient(color, 2);
      return gradient[0];
    });

    const borderColors = colors.map((color) => {
      // Slightly darker border
      const rgb = parseInt(color.slice(1), 16);
      const r = Math.max(0, ((rgb >> 16) & 0xff) - 30);
      const g = Math.max(0, ((rgb >> 8) & 0xff) - 30);
      const b = Math.max(0, (rgb & 0xff) - 30);
      return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
    });

    return {
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: backgroundColors,
          borderColor: borderColors,
          borderWidth: 2,
          hoverOffset: 15,
          hoverBorderWidth: 3,
        },
      ],
    };
  }, [data]);

  // Chart options
  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: defaultConfig.showLegend,
          position: 'right',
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
              const label = context.label || '';
              const value = context.parsed || 0;
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((value / total) * 100).toFixed(1);
              return `${label}: ${value} (${percentage}%)`;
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
      cutout: defaultConfig.donut ? defaultConfig.cutout : 0,
      animation: {
        animateRotate: true,
        animateScale: true,
        duration: 800,
        easing: 'easeInOutQuart',
      },
      layout: {
        padding: 20,
      },
    }),
    [defaultConfig, theme]
  );

  if (!data || data.length === 0) {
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
      <Pie data={chartData} options={options} />
    </ChartContainer>
  );
};

export default PieChart;
