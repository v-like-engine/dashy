# Development Guide

Guide for developers contributing to or extending Dashy.

## Getting Started

### Development Environment

1. **Clone and Setup**:
   ```bash
   git clone https://github.com/your-org/dashy.git
   cd dashy
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm start
   ```

3. **Open in Browser**:
   Navigate to `http://localhost:3000`

### Project Structure

```
dashy/
├── .claude/                 # Agent instructions
│   ├── agent1-auth-ui.md
│   ├── agent2-data.md
│   ├── agent3-charts.md
│   ├── agent4-design.md
│   └── agent5-testing.md
├── public/                  # Static assets
├── src/
│   ├── auth/               # Agent 1 - Authentication
│   ├── grid/               # Agent 1 - Grid system
│   ├── export/             # Agent 1 - Export
│   ├── blocks/             # Agent 1 - Blocks
│   ├── data/               # Agent 2 - Data management
│   ├── charts/             # Agent 3 - Charts & evaluation circles
│   ├── design/             # Agent 4 - Design & themes
│   ├── tests/              # Agent 5 - Tests
│   └── index.js           # Entry point
├── docs/                   # Documentation
├── cypress/                # E2E test artifacts
└── package.json

```

### Agent Responsibilities

**Agent 1**: Auth, Grid, Export, Blocks
**Agent 2**: Data import, Tables, Preview
**Agent 3**: Evaluation Circles, Charts (USP)
**Agent 4**: Themes, Animations, Design
**Agent 5**: Testing, Documentation, QA

## Development Workflow

### Feature Development

1. **Create Branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Changes**:
   - Follow component ownership rules
   - Write tests alongside code
   - Update documentation

3. **Test**:
   ```bash
   npm test
   npm run test:coverage
   npx cypress run
   ```

4. **Commit**:
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```

5. **Push and PR**:
   ```bash
   git push origin feature/your-feature-name
   ```
   Then create Pull Request on GitHub

### Code Style

**JavaScript/React**:
- Use functional components
- Use hooks for state management
- Follow airbnb style guide
- Use meaningful variable names
- Add comments for complex logic

**Example**:
```javascript
import React, { useState, useEffect } from 'react';

/**
 * Evaluation Circle Component
 * Renders a circular sector diagram with multi-layer evaluation
 */
export const EvaluationCircle = ({ sectors, config }) => {
  const [hoveredSector, setHoveredSector] = useState(null);

  useEffect(() => {
    // Initialize visualization
    renderCircle();
  }, [sectors, config]);

  const handleSectorHover = (sectorId) => {
    setHoveredSector(sectorId);
    // Trigger animation
    animateSectorEnlarge(sectorId);
  };

  return (
    <div className="evaluation-circle">
      {/* Circle rendering */}
    </div>
  );
};
```

### Naming Conventions

**Files**:
- Components: `PascalCase.jsx`
- Utilities: `camelCase.js`
- Tests: `componentName.test.js`
- Styles: `componentName.module.css`

**Variables**:
- camelCase for variables and functions
- PascalCase for components
- UPPER_CASE for constants

**Git Commits**:
- `feat: description` - New feature
- `fix: description` - Bug fix
- `docs: description` - Documentation
- `test: description` - Tests
- `refactor: description` - Code refactoring
- `style: description` - Formatting
- `chore: description` - Maintenance

## Component Development

### Creating a New Component

1. **Create Component File**:
   ```javascript
   // src/charts/NewChart.jsx
   import React from 'react';
   import PropTypes from 'prop-types';

   export const NewChart = ({ data, config }) => {
     // Implementation
     return <div>Chart</div>;
   };

   NewChart.propTypes = {
     data: PropTypes.array.isRequired,
     config: PropTypes.object
   };

   NewChart.defaultProps = {
     config: {}
   };
   ```

2. **Add Tests**:
   ```javascript
   // src/tests/unit/charts/NewChart.test.js
   import { render } from '@testing-library/react';
   import { NewChart } from '../../../charts/NewChart';

   describe('NewChart', () => {
     it('renders correctly', () => {
       const data = [{ label: 'A', value: 10 }];
       render(<NewChart data={data} />);
       // Assertions
     });
   });
   ```

3. **Add Documentation**:
   ```markdown
   <!-- docs/components/new-chart.md -->
   # New Chart

   Description, usage, examples, API
   ```

4. **Export from Index**:
   ```javascript
   // src/charts/index.js
   export { NewChart } from './NewChart';
   ```

### State Management

Use React Context for global state:

```javascript
// src/contexts/WorkspaceContext.jsx
import React, { createContext, useContext, useState } from 'react';

const WorkspaceContext = createContext();

export const WorkspaceProvider = ({ children }) => {
  const [blocks, setBlocks] = useState([]);
  const [theme, setTheme] = useState('light');

  const value = {
    blocks,
    setBlocks,
    theme,
    setTheme
  };

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspace = () => {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error('useWorkspace must be used within WorkspaceProvider');
  }
  return context;
};
```

## Testing

### Writing Tests

**Unit Tests**:
```javascript
describe('Component', () => {
  it('should do something', () => {
    // Arrange
    const props = { value: 10 };

    // Act
    render(<Component {...props} />);

    // Assert
    expect(screen.getByText('10')).toBeInTheDocument();
  });
});
```

**Integration Tests**:
```javascript
describe('Workflow', () => {
  it('should complete workflow', async () => {
    // Test cross-component interaction
  });
});
```

**E2E Tests**:
```javascript
describe('User Journey', () => {
  it('should complete journey', () => {
    cy.visit('/');
    cy.get('[data-testid="button"]').click();
    // ...
  });
});
```

## Debugging

### Browser DevTools

1. **React DevTools**:
   - Inspect component tree
   - View props and state
   - Profile performance

2. **Console Debugging**:
   ```javascript
   console.log('Debug:', value);
   console.table(array);
   debugger; // Breakpoint
   ```

3. **Network Tab**:
   - Monitor API calls
   - Check request/response
   - View timing

### VSCode Debugging

`.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Chrome Debug",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:3000",
      "webRoot": "${workspaceFolder}/src"
    }
  ]
}
```

## Performance Optimization

### React Performance

```javascript
// Use React.memo for expensive components
export const ExpensiveComponent = React.memo(({ data }) => {
  // ...
});

// useMemo for expensive calculations
const result = useMemo(() => {
  return expensiveCalculation(data);
}, [data]);

// useCallback for functions
const handleClick = useCallback(() => {
  // ...
}, [dependencies]);
```

### Code Splitting

```javascript
// Lazy load heavy components
const EvaluationCircle = React.lazy(() =>
  import('./charts/EvaluationCircle')
);

// Use with Suspense
<Suspense fallback={<Loading />}>
  <EvaluationCircle />
</Suspense>
```

### Bundle Analysis

```bash
# Analyze bundle size
npm run build
npx webpack-bundle-analyzer build/static/js/*.js
```

## API Integration

### Creating API Client

```javascript
// src/api/client.js
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirect to login
    }
    return Promise.reject(error);
  }
);

export default apiClient;
```

## Deployment

### Build for Production

```bash
npm run build
```

### Environment Variables

Create `.env.production`:
```env
REACT_APP_API_URL=https://api.production.com
REACT_APP_ENV=production
```

### Deploy to Vercel

```bash
vercel --prod
```

### Deploy to Netlify

```bash
netlify deploy --prod --dir=build
```

## Troubleshooting

### Common Issues

**Module not found**:
```bash
rm -rf node_modules package-lock.json
npm install
```

**Build fails**:
```bash
rm -rf build
npm run build
```

**Tests fail**:
```bash
npm test -- --clearCache
```

## Code Review Checklist

- [ ] Code follows style guide
- [ ] Tests written and passing
- [ ] Documentation updated
- [ ] No console.logs or debuggers
- [ ] PropTypes defined
- [ ] Error handling implemented
- [ ] Accessibility considered
- [ ] Performance optimized
- [ ] No security vulnerabilities
- [ ] Git history clean

## Resources

- [React Documentation](https://react.dev/)
- [Jest Documentation](https://jestjs.io/)
- [Cypress Documentation](https://docs.cypress.io/)
- [D3.js Documentation](https://d3js.org/)
- [MDN Web Docs](https://developer.mozilla.org/)

## Getting Help

- Check existing documentation
- Search GitHub issues
- Ask in team chat
- Create detailed issue with:
  - Steps to reproduce
  - Expected vs actual behavior
  - Screenshots/errors
  - Environment details
