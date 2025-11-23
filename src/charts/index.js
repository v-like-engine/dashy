/**
 * Charts Module - Main Export
 *
 * This module provides all chart components and utilities for the Dashy application.
 * The star feature is the Evaluation Circles component - a beautiful circular sector diagram.
 */

// Evaluation Circles (PRIMARY FEATURE)
export {
  EvaluationCircles,
  Sector,
  SectorModal,
  ControlPanel,
} from './evaluation-circles';

// Standard Charts
export {
  PieChart,
  LineChart,
  BarChart,
} from './standard';

// Configuration UI
export {
  ChartEditor,
  ChartTypeSelector,
  DataBindingPanel,
  StylePanel,
} from './config';

// Utilities
export * from './utils/circleCalculations';
export * from './utils/animations';
export * from './utils/colorUtils';

// Hooks
export {
  useChartResize,
  useChartAnimation,
  useChartTheme,
} from './hooks';
