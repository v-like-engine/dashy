import { render } from '@testing-library/react';
import React from 'react';

/**
 * Custom render function with common providers
 */
export const renderWithProviders = (ui, options = {}) => {
  const Wrapper = ({ children }) => {
    return <>{children}</>;
  };

  return render(ui, { wrapper: Wrapper, ...options });
};

/**
 * Mock user data for testing
 */
export const mockUser = {
  id: 'test-user-123',
  email: 'test@example.com',
  name: 'Test User',
  token: 'mock-jwt-token'
};

/**
 * Mock chart data for testing
 */
export const mockChartData = {
  labels: ['Math', 'Physics', 'Chemistry', 'Biology', 'English', 'History'],
  values: [85, 90, 75, 88, 92, 80],
  colors: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40']
};

/**
 * Mock evaluation circle configuration
 */
export const mockEvaluationCircle = {
  id: 'eval-circle-1',
  title: 'Skills Assessment',
  sectors: [
    {
      id: 'sector-1',
      name: 'Mathematics',
      description: 'Mathematical skills and problem solving',
      color: '#FF6384',
      layers: [
        { value: 8, label: 'Advanced' },
        { value: 6, label: 'Intermediate' },
        { value: 4, label: 'Basic' }
      ]
    },
    {
      id: 'sector-2',
      name: 'Physics',
      description: 'Understanding of physics principles',
      color: '#36A2EB',
      layers: [
        { value: 9, label: 'Advanced' },
        { value: 7, label: 'Intermediate' },
        { value: 5, label: 'Basic' }
      ]
    }
  ]
};

/**
 * Mock table data for testing
 */
export const mockTableData = [
  { id: 1, name: 'Item 1', value: 100, category: 'A' },
  { id: 2, name: 'Item 2', value: 200, category: 'B' },
  { id: 3, name: 'Item 3', value: 150, category: 'A' },
  { id: 4, name: 'Item 4', value: 300, category: 'C' }
];

/**
 * Mock workspace configuration
 */
export const mockWorkspace = {
  id: 'workspace-1',
  name: 'Test Workspace',
  theme: 'light',
  blocks: [
    {
      id: 'block-1',
      type: 'evaluation-circle',
      position: { x: 100, y: 100 },
      size: { width: 400, height: 400 },
      data: mockEvaluationCircle
    },
    {
      id: 'block-2',
      type: 'chart',
      chartType: 'pie',
      position: { x: 600, y: 100 },
      size: { width: 400, height: 400 },
      data: mockChartData
    }
  ]
};

/**
 * Wait for async updates
 */
export const waitForAsync = () => new Promise(resolve => setTimeout(resolve, 0));

/**
 * Create mock file for upload testing
 */
export const createMockFile = (name, size, type) => {
  const blob = new Blob(['a'.repeat(size)], { type });
  blob.name = name;
  return blob;
};

/**
 * Mock CSV data
 */
export const mockCSVData = `name,value,category
Item 1,100,A
Item 2,200,B
Item 3,150,A
Item 4,300,C`;

/**
 * Mock Excel data structure
 */
export const mockExcelData = {
  SheetNames: ['Sheet1'],
  Sheets: {
    Sheet1: {
      A1: { v: 'name' },
      B1: { v: 'value' },
      C1: { v: 'category' },
      A2: { v: 'Item 1' },
      B2: { v: 100 },
      C2: { v: 'A' }
    }
  }
};
