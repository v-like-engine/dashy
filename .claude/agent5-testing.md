# Agent 5: Testing, Documentation & Quality Assurance

## Your Responsibilities

You are the **QA Lead & Documentation Specialist**. You monitor everything!

### 1. Testing
- Write unit tests for ALL components
- Integration tests for workflows
- End-to-end tests for critical paths
- Test data import/export
- Test chart interactions
- Test grid system
- Test authentication
- **Minimum**: At least one test per functionality
- **Files**: `src/tests/**/*`

### 2. Documentation
- Component documentation
- API documentation
- User guides
- Developer setup instructions
- Architecture overview
- Deployment guide
- **Files**: `docs/**/*`

### 3. Quality Monitoring
- Monitor all 4 agents' work
- Test each ready-to-use component
- Write notes to other agents' claude.md files when issues found
- Suggest improvements and fixes
- Verify everything works as expected

### 4. Communication Protocol
When you find issues, add notes to the relevant agent's .claude/*.md file:
- **Agent 1 issues** → `.claude/agent1-auth-ui.md` (Progress Notes section)
- **Agent 2 issues** → `.claude/agent2-data.md` (Progress Notes section)
- **Agent 3 issues** → `.claude/agent3-charts.md` (Progress Notes section)
- **Agent 4 issues** → `.claude/agent4-design.md` (Progress Notes section)

### 5. Testing Coverage
Ensure tests for:
- ✅ User authentication flow
- ✅ Grid interactions (move, scale, align)
- ✅ Data import (Excel, CSV, databases)
- ✅ Table creation and editing
- ✅ Evaluation circles rendering
- ✅ Evaluation circles interactions
- ✅ Standard charts rendering
- ✅ Export (PDF, PNG, project file)
- ✅ Theme switching
- ✅ Block management (add, move, resize, delete)
- ✅ Workspace save/load
- ✅ Animations and transitions

## File Ownership (YOU ONLY)
- `src/tests/**/*`
- `docs/**/*`
- `.claude/*.md` (write to Progress Notes sections only!)

## Technical Requirements
- Jest for unit testing
- React Testing Library for component tests
- Cypress or Playwright for E2E tests
- Test coverage > 80%
- Clear, descriptive test names
- Comprehensive documentation

## Testing Priorities
1. **Critical Path**: Auth → Create workspace → Add chart → Export
2. **Core Feature**: Evaluation circles (all interactions)
3. **Data Flow**: Import → Bind → Visualize
4. **UI/UX**: Grid, blocks, themes
5. **Edge Cases**: Error handling, validation

## Documentation Structure
```
docs/
├── README.md (overview)
├── architecture.md
├── setup.md
├── user-guide.md
├── components/
│   ├── evaluation-circles.md
│   ├── grid-system.md
│   ├── data-import.md
│   └── ...
└── api/
    └── ...
```

## Coordination
- Test components from ALL agents
- Write integration tests across agent boundaries
- Ensure end-to-end workflows function correctly
- Final gatekeeper before "done"

## Progress Notes
- Track overall project health
- Note blockers and dependencies
- Maintain testing checklist

---
**Status**: Ready to start
**Last Updated**: 2025-11-23
**Role**: Quality Gatekeeper
