# Architecture Overview

## System Architecture

Dashy follows a modular, agent-based architecture where each major feature area is owned by a specialized agent. This ensures clear separation of concerns and enables parallel development.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (React)                      │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Auth    │  │   Data   │  │  Charts  │  │  Design  │   │
│  │ (Agent1) │  │(Agent 2) │  │(Agent 3) │  │(Agent 4) │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                 │
│  │   Grid   │  │  Export  │  │  Blocks  │                 │
│  │ (Agent1) │  │(Agent 1) │  │(Agent 1) │                 │
│  └──────────┘  └──────────┘  └──────────┘                 │
├─────────────────────────────────────────────────────────────┤
│                    State Management                          │
├─────────────────────────────────────────────────────────────┤
│  External Services  │  File System  │  Local Storage        │
│  (Databases, APIs)  │  (Import/Export) │  (Persistence)     │
└─────────────────────────────────────────────────────────────┘
```

## Module Breakdown

### Agent 1: Authentication, UI/UX, Grid & Export
**Responsibilities:**
- User authentication and session management
- Grid system with magnetic alignment
- Export functionality (PDF, PNG, Project files)
- Secondary blocks (text, statistics, math)
- Main UI/UX integration

**Key Files:**
- `src/auth/*` - Authentication system
- `src/grid/*` - Grid canvas and interactions
- `src/export/*` - Export functionality
- `src/blocks/*` - Block components

### Agent 2: Data Import & Table Management
**Responsibilities:**
- File import (Excel, CSV, TSV)
- Database connections (MongoDB, MySQL, PostgreSQL)
- Table creator and editor
- Data preview blocks

**Key Files:**
- `src/data/import/*` - Import functionality
- `src/data/tables/*` - Table management
- `src/data/preview/*` - Preview blocks
- `src/data/ui/*` - Data UI components

### Agent 3: Evaluation Circles & Charts (Core USP)
**Responsibilities:**
- Evaluation circles implementation (PRIMARY FOCUS)
- Standard charts (pie, line, bar)
- Chart configuration
- Data binding

**Key Files:**
- `src/charts/evaluation-circles/*` - Evaluation circles
- `src/charts/standard/*` - Standard charts
- `src/charts/config/*` - Configuration

### Agent 4: Design, Themes & Animations
**Responsibilities:**
- Overall design system
- 5 theme variants
- Animations and interactions
- UI components styling
- Visual polish

**Key Files:**
- `src/design/system/*` - Design system
- `src/design/themes/*` - Theme definitions
- `src/design/animations/*` - Animations
- `src/design/components/*` - Styled components

### Agent 5: Testing & Documentation
**Responsibilities:**
- Unit tests for all components
- Integration tests
- E2E tests
- Documentation
- Quality monitoring

**Key Files:**
- `src/tests/unit/*` - Unit tests
- `src/tests/integration/*` - Integration tests
- `src/tests/e2e/*` - E2E tests
- `docs/*` - Documentation

## Data Flow

### 1. Data Import Flow
```
User Upload File
    ↓
Agent 2: Parse File (xlsx/csv)
    ↓
Agent 2: Validate Data
    ↓
Agent 2: Store in Table
    ↓
Agent 3: Bind to Chart
    ↓
Agent 3: Render Visualization
    ↓
Agent 1: Display on Grid
```

### 2. Evaluation Circle Creation Flow
```
User Drags Block from Palette (Agent 4)
    ↓
Agent 1: Create Block on Grid
    ↓
Agent 3: Initialize Evaluation Circle
    ↓
User Configures Sectors (Agent 3)
    ↓
Agent 4: Apply Theme and Animations
    ↓
Agent 3: Render with D3.js/SVG
    ↓
User Interacts (Hover/Click)
    ↓
Agent 4: Trigger Animations
    ↓
Agent 3: Show Descriptions/Details
```

### 3. Theme Switch Flow
```
User Clicks Theme Toggle (Agent 4)
    ↓
Agent 4: Update Theme State
    ↓
Agent 4: Apply CSS Custom Properties
    ↓
Agent 3: Recolor All Charts
    ↓
Agent 1: Update Grid and UI
    ↓
Agent 2: Update Data Blocks
    ↓
Agent 4: Animate Transition
```

### 4. Export Flow
```
User Clicks Export (Agent 1)
    ↓
Agent 1: Capture Current State
    ↓
Agent 1: Render to Canvas (html2canvas)
    ↓
Agent 1: Generate PDF/PNG (jspdf)
    ↓
Agent 1: Trigger Download
```

## State Management

### Workspace State
- Active theme
- Grid configuration (zoom, pan)
- All blocks and their positions
- Data sources
- User preferences

### Block State
Each block maintains:
- Position (x, y)
- Size (width, height)
- Configuration (specific to block type)
- Data binding (if applicable)
- Theme overrides (if any)

### Data State
- Imported datasets
- Table definitions
- Data source connections
- Query results

## Component Communication

### Events
Components communicate via:
1. **Props** - Parent to child data flow
2. **Context** - Global state (theme, user)
3. **Custom Events** - Cross-component notifications
4. **State Management** - Centralized state updates

### Key Contexts
- `ThemeContext` - Theme state and switching
- `AuthContext` - User authentication state
- `WorkspaceContext` - Current workspace state
- `DataContext` - Data sources and tables

## Performance Considerations

### Optimization Strategies
1. **Lazy Loading** - Load chart libraries only when needed
2. **Memoization** - Cache expensive calculations
3. **Virtual Rendering** - Only render visible blocks
4. **Debouncing** - Throttle grid updates during drag
5. **Web Workers** - Offload data processing

### Animation Performance
- Use CSS transforms for 60fps
- Leverage hardware acceleration
- RequestAnimationFrame for JS animations
- Avoid layout thrashing

## Security

### Authentication
- JWT tokens for session management
- Secure password hashing (bcrypt)
- HTTP-only cookies
- CSRF protection

### Data Handling
- Input validation
- SQL injection prevention (parameterized queries)
- XSS prevention (sanitized inputs)
- File upload validation

## Scalability

### Frontend Scalability
- Code splitting by route
- Dynamic imports for chart types
- Lazy loading of heavy libraries
- Service worker for offline support

### Data Scalability
- Pagination for large datasets
- Streaming for file imports
- Chunked data processing
- Database query optimization

## Testing Strategy

### Unit Tests (Jest + React Testing Library)
- Component rendering
- User interactions
- State updates
- Utility functions

### Integration Tests
- Cross-agent workflows
- Data flow end-to-end
- Theme application
- Export functionality

### E2E Tests (Cypress)
- Complete user journeys
- Critical paths
- Real browser interactions
- Visual regression

## Deployment

### Build Process
```bash
npm run build
```

Generates optimized production build:
- Minified JS bundles
- Optimized CSS
- Compressed assets
- Source maps for debugging

### Environment Variables
- `REACT_APP_API_URL` - Backend API URL
- `REACT_APP_ENV` - Environment (dev/staging/prod)

## Future Enhancements

### Planned Features
1. Real-time collaboration
2. Cloud storage integration
3. More chart types
4. Mobile app
5. Plugin system
6. API for external integrations

### Technical Debt
- Migrate to TypeScript
- Add Redux for complex state
- Implement GraphQL
- Progressive Web App features
- Advanced caching strategies
