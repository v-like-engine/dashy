# Testing Guide

Comprehensive testing guide for Dashy application.

## Testing Philosophy

Dashy follows a multi-layered testing approach:
1. **Unit Tests**: Test individual components in isolation
2. **Integration Tests**: Test cross-component interactions
3. **E2E Tests**: Test complete user workflows

**Coverage Goal**: >80% overall, 100% for critical paths

## Running Tests

### All Tests

```bash
# Run all tests (unit + integration)
npm test

# Watch mode (re-run on file changes)
npm run test:watch

# With coverage report
npm run test:coverage
```

### Unit Tests Only

```bash
# Run unit tests
npm test -- --testPathPattern=unit

# Specific component
npm test -- auth.test.js
```

### Integration Tests

```bash
npm test -- --testPathPattern=integration
```

### E2E Tests

```bash
# Open Cypress Test Runner
npx cypress open

# Run headless
npx cypress run

# Specific test file
npx cypress run --spec "src/tests/e2e/onboarding-flow.cy.js"
```

## Test Structure

### Directory Organization

```
src/tests/
├── unit/                    # Unit tests
│   ├── auth/               # Agent 1 - Auth
│   ├── grid/               # Agent 1 - Grid
│   ├── export/             # Agent 1 - Export
│   ├── blocks/             # Agent 1 - Blocks
│   ├── data/               # Agent 2 - Data
│   ├── charts/             # Agent 3 - Charts
│   └── design/             # Agent 4 - Design
├── integration/            # Integration tests
│   ├── auth-workspace-workflow.test.js
│   ├── data-chart-workflow.test.js
│   ├── evaluation-circle-complete.test.js
│   ├── theme-switching.test.js
│   └── grid-interactions.test.js
├── e2e/                    # E2E tests
│   ├── support/
│   │   ├── commands.js    # Custom Cypress commands
│   │   └── e2e.js         # Cypress config
│   ├── onboarding-flow.cy.js
│   ├── workspace-management.cy.js
│   ├── data-import-chart.cy.js
│   ├── export-functionality.cy.js
│   ├── save-load-project.cy.js
│   └── theme-switching.cy.js
├── __mocks__/              # Mock files
└── utils/                  # Test utilities
    └── test-helpers.js
```

## Unit Testing

### Writing Unit Tests

Use Jest + React Testing Library:

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import { EvaluationCircle } from './EvaluationCircle';

describe('Evaluation Circle', () => {
  it('renders with sectors', () => {
    const sectors = [
      { name: 'Math', value: 8 },
      { name: 'Science', value: 7 }
    ];

    render(<EvaluationCircle sectors={sectors} />);

    expect(screen.getByText('Math')).toBeInTheDocument();
    expect(screen.getByText('Science')).toBeInTheDocument();
  });

  it('enlarges sector on hover', async () => {
    const sectors = [{ name: 'Math', value: 8 }];

    render(<EvaluationCircle sectors={sectors} />);

    const sector = screen.getByTestId('sector-0');

    fireEvent.mouseEnter(sector);

    await waitFor(() => {
      expect(sector).toHaveStyle('transform: scale(1.1)');
    });
  });
});
```

### Test Utilities

Use helper functions from `test-helpers.js`:

```javascript
import { renderWithProviders, mockUser } from '../utils/test-helpers';

describe('Auth Component', () => {
  it('shows user info when logged in', () => {
    renderWithProviders(
      <UserProfile />,
      { user: mockUser }
    );

    expect(screen.getByText(mockUser.name)).toBeInTheDocument();
  });
});
```

### Mocking

#### Mock External Dependencies

```javascript
// Mock xlsx library
jest.mock('xlsx', () => ({
  read: jest.fn(() => ({ SheetNames: ['Sheet1'] })),
  utils: {
    sheet_to_json: jest.fn(() => [{ name: 'Test', value: 100 }])
  }
}));
```

#### Mock API Calls

```javascript
// Mock fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ data: 'test' })
  })
);
```

#### Mock Canvas/D3

Already set up in `setupTests.js`:

```javascript
HTMLCanvasElement.prototype.getContext = jest.fn(() => ({
  fillRect: jest.fn(),
  arc: jest.fn(),
  // ... other methods
}));
```

## Integration Testing

### Cross-Agent Workflows

Test how components from different agents work together:

```javascript
describe('Data Import to Chart Workflow', () => {
  it('should import Excel and create chart', async () => {
    // 1. Import data (Agent 2)
    const file = createMockFile('test.xlsx', 1000, 'application/vnd.ms-excel');
    await importExcelFile(file);

    // 2. Create chart (Agent 3)
    const chart = createEvaluationCircle({
      dataSource: 'test'
    });

    // 3. Verify on grid (Agent 1)
    expect(screen.getByTestId('evaluation-circle-block')).toBeInTheDocument();

    // 4. Verify theme applied (Agent 4)
    expect(chart).toHaveStyle({ fill: expect.any(String) });
  });
});
```

## E2E Testing

### Cypress Best Practices

#### Use data-testid Attributes

```jsx
<button data-testid="save-button">Save</button>
```

```javascript
cy.get('[data-testid="save-button"]').click();
```

#### Custom Commands

Defined in `support/commands.js`:

```javascript
// Login
cy.login('user@example.com', 'password');

// Create workspace
cy.createWorkspace('Test Workspace');

// Add block
cy.addBlock('evaluation-circle');

// Switch theme
cy.switchTheme('dark');
```

#### Wait for Animations

```javascript
// Wait for animation to complete
cy.waitForAnimation(500);

// Or use Cypress built-in wait
cy.wait(500);
```

### Complete E2E Test Example

```javascript
describe('Complete User Journey', () => {
  it('should create dashboard and export', () => {
    // Register
    cy.visit('/');
    cy.register('Test User', 'test@example.com', 'Pass123!');

    // Create workspace
    cy.createWorkspace('Dashboard');

    // Import data
    cy.get('[data-testid="import-button"]').click();
    cy.get('[data-testid="file-upload"]').attachFile('data.csv');
    cy.contains('Import successful').should('be.visible');

    // Create chart
    cy.createEvaluationCircle({
      sectors: [
        { name: 'Sales' },
        { name: 'Marketing' }
      ]
    });

    // Switch theme
    cy.toggleTheme();

    // Export
    cy.get('[data-testid="export-menu"]').click();
    cy.get('[data-testid="export-pdf"]').click();
    cy.contains('Export successful').should('be.visible');
  });
});
```

## Testing Coverage

### Viewing Coverage

```bash
npm run test:coverage
```

Coverage report generated in:
- `coverage/lcov-report/index.html` (HTML report)
- `coverage/lcov.info` (LCOV format)
- Console summary

### Coverage Requirements

```javascript
// jest.config.js
coverageThreshold: {
  global: {
    branches: 80,
    functions: 80,
    lines: 80,
    statements: 80
  }
}
```

### Critical Paths (100% Coverage)

Must have full coverage:
- Authentication flow
- Data import/export
- Evaluation circle rendering
- Theme switching
- Project save/load

## Testing Checklist

### Per Component

- [ ] Renders correctly
- [ ] Props handled properly
- [ ] State updates work
- [ ] Event handlers called
- [ ] Error states handled
- [ ] Loading states shown
- [ ] Accessibility attributes present
- [ ] Theme responsive
- [ ] Keyboard navigation works

### Evaluation Circles Specific

- [ ] Sectors render correctly
- [ ] Add sector works with animation
- [ ] Remove sector works with animation
- [ ] Hover enlargement works
- [ ] Click opens description
- [ ] Labels not cut off
- [ ] Works in all 5 themes
- [ ] Data binding updates chart
- [ ] Export includes circle
- [ ] Performance >60fps

### Grid System Specific

- [ ] Grid renders with dots
- [ ] Pan works smoothly
- [ ] Zoom works correctly
- [ ] Blocks snap to grid
- [ ] Blocks draggable
- [ ] Blocks resizable
- [ ] Multi-select works
- [ ] Alignment tools work

### Data Import Specific

- [ ] Excel import works
- [ ] CSV import works
- [ ] Database connections work
- [ ] Table creation works
- [ ] Table editing works
- [ ] Data validation works
- [ ] Error handling works

### Theme Specific

- [ ] All 5 themes available
- [ ] Toggle button works
- [ ] Icon changes correctly
- [ ] All components update
- [ ] Charts recolor
- [ ] No blending issues
- [ ] Transitions smooth
- [ ] Preferences persist

### Export Specific

- [ ] PDF export works
- [ ] PNG export works
- [ ] Project save works
- [ ] Project load works
- [ ] Quality maintained
- [ ] All blocks included

## Continuous Integration

### GitHub Actions

`.github/workflows/test.yml`:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'

      - run: npm install
      - run: npm test -- --coverage
      - run: npx cypress run

      - name: Upload coverage
        uses: codecov/codecov-action@v2
```

## Debugging Tests

### Debug Unit Tests

```bash
# Run with --verbose flag
npm test -- --verbose

# Run single test
npm test -- --testNamePattern="renders correctly"

# Debug in VSCode
# Add to launch.json:
{
  "type": "node",
  "request": "launch",
  "name": "Jest Debug",
  "program": "${workspaceFolder}/node_modules/.bin/jest",
  "args": ["--runInBand", "--no-cache"],
  "console": "integratedTerminal"
}
```

### Debug Cypress

```bash
# Open test runner
npx cypress open

# Then use browser DevTools
# Or add cy.debug() in test
```

### Common Issues

**Tests timeout**:
- Increase timeout in jest.config.js
- Use waitFor for async operations

**Can't find element**:
- Check data-testid exists
- Use screen.debug() to see current DOM

**Canvas tests fail**:
- Ensure setupTests.js loaded
- Check canvas mock is working

## Performance Testing

### Measure Render Time

```javascript
import { render } from '@testing-library/react';

it('renders quickly', () => {
  const start = performance.now();
  render(<EvaluationCircle sectors={largeSectorArray} />);
  const end = performance.now();

  expect(end - start).toBeLessThan(100); // <100ms
});
```

### Measure Animation Performance

```javascript
it('maintains 60fps', async () => {
  render(<EvaluationCircle />);

  const fps = await measureFPS(() => {
    // Trigger animation
    fireEvent.mouseEnter(sector);
  });

  expect(fps).toBeGreaterThanOrEqual(55); // ~60fps
});
```

## Best Practices

1. **Test user behavior, not implementation**
2. **Use meaningful test names**
3. **Keep tests independent**
4. **Mock external dependencies**
5. **Test error states**
6. **Test edge cases**
7. **Keep tests fast**
8. **Use snapshots sparingly**
9. **Test accessibility**
10. **Document complex tests**

## Resources

- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Cypress Documentation](https://docs.cypress.io/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
