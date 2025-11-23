# Integration Guide for Agent 1 Components

This guide helps other agents integrate with the authentication, grid, blocks, and export systems.

## Quick Start

### 1. Adding a New Block Type

```javascript
// Step 1: Create your block component (e.g., src/yourmodule/MyBlock.js)
import React from 'react';
import { BlockWrapper } from '../blocks';
import { useWorkspace } from '../export';

function MyBlock({ block }) {
  const { updateBlock } = useWorkspace();

  const handleDataChange = (newData) => {
    updateBlock(block.id, { data: newData });
  };

  return (
    <BlockWrapper block={block} title="My Block" minWidth={300} minHeight={200}>
      <div>
        {/* Your block content here */}
        <p>Data: {JSON.stringify(block.data)}</p>
      </div>
    </BlockWrapper>
  );
}

export default MyBlock;
```

```javascript
// Step 2: Register in src/grid/BlockRenderer.js
import MyBlock from '../yourmodule/MyBlock';

function BlockRenderer({ block }) {
  const renderBlock = () => {
    switch (block.type) {
      case 'text':
        return <TextBlock block={block} />;
      case 'stats':
        return <StatsBlock block={block} />;
      case 'math':
        return <MathBlock block={block} />;
      case 'myblock':  // Add your case
        return <MyBlock block={block} />;
      default:
        return null;
    }
  };
  return renderBlock();
}
```

```javascript
// Step 3: Add to toolbar (src/Toolbar.js)
// In the "Add Block" dropdown, add:
<DropdownItem onClick={() => handleAddBlock('myblock')}>
  My Block
</DropdownItem>

// In handleAddBlock function, add:
const handleAddBlock = (type) => {
  addBlock({
    type,
    x: 100,
    y: 100,
    width: 300,
    height: 200,
    data: type === 'text' ? { content: 'New text block' } :
          type === 'stats' ? { formula: 'mean', values: [] } :
          type === 'math' ? { expression: '2 + 2' } :
          type === 'myblock' ? { myData: 'initial value' } :  // Add your default
          {}
  });
  setAddBlockMenuOpen(false);
};
```

That's it! Your block now has:
- ✅ Dragging with grid snapping
- ✅ Resizing
- ✅ Selection state
- ✅ Delete functionality
- ✅ Export support (JSON, PDF, PNG)
- ✅ Workspace persistence

### 2. Accessing Workspace State

```javascript
import { useWorkspace } from './export';

function MyComponent() {
  const {
    workspace,         // Full workspace object
    blocks,            // All blocks array
    grid,              // Grid state (zoom, pan, etc)
    selectedBlock,     // Selected block ID
    addBlock,          // Function to add block
    updateBlock,       // Function to update block
    deleteBlock,       // Function to delete block
  } = useWorkspace();

  // Example: Find a specific block
  const myBlock = blocks.find(b => b.type === 'myblock');

  // Example: Update a block
  const handleUpdate = () => {
    updateBlock(myBlock.id, {
      data: { ...myBlock.data, updated: true }
    });
  };

  // Example: Add a new block programmatically
  const handleAdd = () => {
    const newBlockId = addBlock({
      type: 'myblock',
      x: 200,
      y: 200,
      width: 400,
      height: 300,
      data: { value: 'hello' }
    });
    console.log('Created block:', newBlockId);
  };
}
```

### 3. Using Grid Utilities

```javascript
import {
  snapToGrid,
  snapPositionToGrid,
  getMagneticSnapPoint,
  screenToGridPosition,
  gridToScreenPosition
} from './grid';

// Snap a coordinate to grid
const snappedX = snapToGrid(157, 20, 1); // Returns 160

// Snap a position with magnetic range
const { x, y, snapped } = getMagneticSnapPoint(157, 243, 20, 15);
// Returns: { x: 160, y: 240, snapped: true }

// Convert screen to grid coordinates
const gridPos = screenToGridPosition(500, 300, panX, panY, zoom);

// Convert grid to screen coordinates
const screenPos = gridToScreenPosition(100, 100, panX, panY, zoom);
```

### 4. Authentication Access

```javascript
import { useAuth } from './auth';

function MyComponent() {
  const {
    user,              // { id, email, name, createdAt }
    isAuthenticated,   // boolean
    logout             // function
  } = useAuth();

  if (!isAuthenticated) {
    return <div>Please log in</div>;
  }

  return (
    <div>
      <p>Welcome, {user.name}!</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### 5. Exporting Data

```javascript
import { exportToJSON, exportToPDF, exportToPNG } from './export';
import { useWorkspace } from './export';

function ExportButton() {
  const { workspace } = useWorkspace();

  const handleExport = async () => {
    // Export as JSON
    await exportToJSON(workspace);

    // Export as PDF
    await exportToPDF(workspace);

    // Export as PNG
    await exportToPNG(workspace);
  };

  return <button onClick={handleExport}>Export</button>;
}
```

## Common Patterns

### Pattern 1: Block with Live Data Updates

```javascript
function LiveDataBlock({ block }) {
  const { updateBlock } = useWorkspace();
  const [value, setValue] = useState(block.data?.value || 0);

  useEffect(() => {
    const interval = setInterval(() => {
      const newValue = Math.random() * 100;
      setValue(newValue);
      updateBlock(block.id, {
        data: { ...block.data, value: newValue }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <BlockWrapper block={block} title="Live Data">
      <div>Current Value: {value.toFixed(2)}</div>
    </BlockWrapper>
  );
}
```

### Pattern 2: Block with External Data Source

```javascript
function DataSourceBlock({ block }) {
  const { updateBlock } = useWorkspace();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(block.data?.url);
      const json = await response.json();
      setData(json);
      updateBlock(block.id, {
        data: { ...block.data, lastFetch: new Date().toISOString() }
      });
    } catch (error) {
      console.error('Fetch error:', error);
    }
    setLoading(false);
  };

  return (
    <BlockWrapper block={block} title="Data Source">
      <button onClick={fetchData} disabled={loading}>
        {loading ? 'Loading...' : 'Fetch Data'}
      </button>
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </BlockWrapper>
  );
}
```

### Pattern 3: Block with Charts

```javascript
import { Bar } from 'react-chartjs-2';

function ChartBlock({ block }) {
  const { updateBlock } = useWorkspace();

  const chartData = {
    labels: block.data?.labels || [],
    datasets: [{
      label: block.data?.label || 'Dataset',
      data: block.data?.values || [],
      backgroundColor: 'rgba(52, 152, 219, 0.5)'
    }]
  };

  return (
    <BlockWrapper block={block} title="Chart" minHeight={350}>
      <Bar data={chartData} />
    </BlockWrapper>
  );
}
```

### Pattern 4: Configurable Block

```javascript
function ConfigurableBlock({ block }) {
  const { updateBlock } = useWorkspace();
  const [isConfigMode, setIsConfigMode] = useState(false);

  const updateConfig = (key, value) => {
    updateBlock(block.id, {
      data: {
        ...block.data,
        config: {
          ...block.data?.config,
          [key]: value
        }
      }
    });
  };

  return (
    <BlockWrapper block={block} title="Configurable Block">
      <button onClick={() => setIsConfigMode(!isConfigMode)}>
        {isConfigMode ? 'View Mode' : 'Config Mode'}
      </button>

      {isConfigMode ? (
        <div>
          <input
            value={block.data?.config?.title || ''}
            onChange={(e) => updateConfig('title', e.target.value)}
            placeholder="Title"
          />
          {/* More config options */}
        </div>
      ) : (
        <div>
          <h3>{block.data?.config?.title}</h3>
          {/* Display mode */}
        </div>
      )}
    </BlockWrapper>
  );
}
```

## Styling Guide

All components use styled-components. Follow these conventions:

```javascript
import styled from 'styled-components';

// Use these color constants
const COLORS = {
  background: '#1a1a1a',
  surface: '#2a2a2a',
  border: '#3a3a3a',
  borderLight: '#4a4a4a',
  primary: '#3498db',
  primaryDark: '#2980b9',
  text: '#ffffff',
  textSecondary: '#cccccc',
  textMuted: '#999999',
  danger: '#e74c3c',
  success: '#2ecc71',
  warning: '#f39c12'
};

const MyStyledComponent = styled.div`
  background: ${COLORS.surface};
  border: 1px solid ${COLORS.border};
  border-radius: 8px;
  padding: 15px;
  color: ${COLORS.text};
`;
```

## Testing Your Integration

1. **Create a block**:
   - Click "Add Block" in toolbar
   - Your block type should appear in dropdown
   - Click it to add to grid

2. **Test dragging**:
   - Click and drag block header
   - Block should snap to grid dots
   - Position should update in workspace state

3. **Test resizing**:
   - Drag the resize handle (bottom-right corner)
   - Block should maintain minimum width/height
   - Size should update in workspace state

4. **Test data persistence**:
   - Update block data
   - Click "Save Project"
   - Refresh page and load project
   - Data should be restored

5. **Test export**:
   - Add several blocks
   - Export as PDF/PNG
   - Check that all blocks appear in export

## Troubleshooting

### Block not appearing
- Check BlockRenderer.js has your case
- Check block type string matches exactly
- Check for console errors

### Dragging not working
- Ensure BlockWrapper is used
- Check that block has x, y, width, height
- Verify grid context is available

### Data not persisting
- Use updateBlock() to save changes
- Check workspace context is wrapping your component
- Verify block.id is correct

### Export issues
- Ensure grid-canvas-container ID exists
- Check for canvas rendering errors
- Verify html2canvas and jsPDF are imported

## Best Practices

1. **Always use BlockWrapper** for consistency
2. **Update block data** via updateBlock(), not direct state
3. **Use grid utilities** for coordinate calculations
4. **Follow naming conventions**: 'my-block-type' (kebab-case)
5. **Provide default data** when creating blocks
6. **Handle loading states** for async operations
7. **Clean up** useEffect subscriptions and intervals
8. **Test with zoom/pan** to ensure coordinates work correctly
9. **Document your block types** in your module's README
10. **Use TypeScript** (optional) for better type safety

## Questions?

Check these READMEs:
- `/src/auth/README.md` - Authentication
- `/src/blocks/README.md` - Block system
- `/src/grid/README.md` - Grid system
- `/src/export/README.md` - Export and workspace
- `/src/AGENT1_README.md` - Complete overview

Happy integrating! 🚀
