# Export & Workspace Management

## Overview
This module provides workspace state management and export functionality (JSON, PDF, PNG).

## WorkspaceContext

Central state management for the entire workspace.

### Usage

```jsx
import { WorkspaceProvider, useWorkspace } from './export';

// Wrap your app
<WorkspaceProvider>
  <App />
</WorkspaceProvider>

// Use in components
function MyComponent() {
  const {
    workspace,
    blocks,
    grid,
    selectedBlock,
    addBlock,
    updateBlock,
    deleteBlock,
    saveWorkspace,
    loadWorkspace
  } = useWorkspace();
}
```

## Workspace State Structure

```javascript
{
  id: "timestamp-string",
  name: "Project Name",
  createdAt: "ISO date string",
  updatedAt: "ISO date string",
  blocks: [
    {
      id: "block-timestamp-random",
      type: "text|stats|math|chart|data",
      x: 100,
      y: 100,
      width: 300,
      height: 200,
      data: {
        // Block-specific data
      }
    }
  ],
  grid: {
    gridSize: 20,
    zoom: 1,
    panX: 0,
    panY: 0
  }
}
```

## API Methods

### addBlock(blockConfig)
Adds a new block to the workspace.

```javascript
const blockId = addBlock({
  type: 'text',
  x: 100,
  y: 100,
  width: 300,
  height: 200,
  data: { content: 'Hello World' }
});
```

Returns the new block ID.

### updateBlock(blockId, updates)
Updates an existing block.

```javascript
updateBlock('block-123', {
  x: 150,
  y: 150,
  data: { content: 'Updated content' }
});
```

### deleteBlock(blockId)
Removes a block from the workspace.

```javascript
deleteBlock('block-123');
```

### updateGrid(gridUpdates)
Updates grid state (zoom, pan, etc.).

```javascript
updateGrid({ zoom: 1.5, panX: 100, panY: 50 });
```

### saveWorkspace()
Downloads workspace as JSON file.

```javascript
saveWorkspace();
// Downloads: Project-Name-timestamp.json
```

### loadWorkspace(data)
Loads a workspace from JSON data.

```javascript
loadWorkspace(jsonData);
```

### updateWorkspaceName(name)
Updates the workspace name.

```javascript
updateWorkspaceName('My Dashboard');
```

### clearWorkspace()
Resets workspace to empty state.

```javascript
clearWorkspace();
```

## Export Functions

### exportToJSON(workspace)
Exports workspace as JSON file.

```javascript
import { exportToJSON } from './export';

await exportToJSON(workspace);
```

### exportToPDF(workspace)
Exports workspace as PDF using html2canvas and jsPDF.

```javascript
import { exportToPDF } from './export';

await exportToPDF(workspace);
```

Captures the grid canvas container and converts to PDF.

### exportToPNG(workspace)
Exports workspace as PNG image.

```javascript
import { exportToPNG } from './export';

await exportToPNG(workspace);
```

### loadFromJSON(file)
Loads workspace from a file.

```javascript
import { loadFromJSON } from './export';

const data = await loadFromJSON(file);
loadWorkspace(data);
```

## Integration with Toolbar

The Toolbar component provides UI for all export functions:
- Save Project (JSON)
- Load Project (JSON)
- Export as PDF
- Export as PNG

## Notes for Other Agents

**Adding New Block Types:**

1. Create your block component
2. Add it to BlockRenderer
3. Use `addBlock()` to create instances:

```javascript
const { addBlock } = useWorkspace();

addBlock({
  type: 'your-block-type',
  x: 100,
  y: 100,
  width: 400,
  height: 300,
  data: {
    // Your block's data
  }
});
```

**Updating Block Data:**

```javascript
const { updateBlock } = useWorkspace();

updateBlock(blockId, {
  data: {
    // Updated data
  }
});
```

**Selection State:**

```javascript
const { selectedBlock, setSelectedBlock } = useWorkspace();

// Check if block is selected
const isSelected = selectedBlock === block.id;

// Select a block
setSelectedBlock(block.id);
```

## Export Container ID

For PDF/PNG export to work, the grid container must have ID:
```
id="grid-canvas-container"
```

This is already set in the Grid component.
