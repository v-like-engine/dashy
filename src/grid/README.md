# Grid System

## Overview
This module provides a dotted grid canvas with pan, zoom, and magnetic alignment features. All blocks placed on the grid automatically snap to grid dots.

## Components

### Grid
Main grid component that handles all user interactions.

```jsx
import { Grid } from './grid';
import { useWorkspace } from './export';

function Workspace() {
  const { blocks } = useWorkspace();
  return <Grid blocks={blocks} />;
}
```

**Features:**
- Dotted grid (dots at intersections, not full lines)
- Scroll to zoom (0.1x to 3x)
- Click and drag to pan
- Info panel showing zoom level and block count
- Renders all blocks with proper transformations

### GridCanvas
Canvas component that draws the dotted grid.

**Features:**
- High-DPI support (devicePixelRatio)
- Responsive to zoom and pan
- Origin indicator (blue dot at 0,0)
- Efficient rendering

### BlockRenderer
Renders the appropriate block component based on block type.

Currently supports:
- text → TextBlock
- stats → StatsBlock
- math → MathBlock

**To add new block types:** Update the switch statement in BlockRenderer.js

## Utility Functions

### snapToGrid(value, gridSize, zoom)
Snaps a single coordinate to the nearest grid point.

```javascript
import { snapToGrid } from './grid';

const snappedX = snapToGrid(153, 20, 1); // Returns 160
```

### snapPositionToGrid(x, y, gridSize, zoom)
Snaps a position to the nearest grid point.

```javascript
import { snapPositionToGrid } from './grid';

const snapped = snapPositionToGrid(153, 247, 20, 1);
// Returns { x: 160, y: 240 }
```

### getMagneticSnapPoint(x, y, gridSize, magneticRange)
Gets magnetic snap point with range threshold.

```javascript
import { getMagneticSnapPoint } from './grid';

const snap = getMagneticSnapPoint(158, 242, 20, 10);
// Returns { x: 160, y: 240, snapped: true }
```

### screenToGridPosition(screenX, screenY, panX, panY, zoom)
Converts screen coordinates to grid coordinates.

```javascript
import { screenToGridPosition } from './grid';

const gridPos = screenToGridPosition(500, 300, 50, 50, 1.5);
```

### gridToScreenPosition(gridX, gridY, panX, panY, zoom)
Converts grid coordinates to screen coordinates.

### blocksOverlap(block1, block2)
Checks if two blocks overlap.

```javascript
import { blocksOverlap } from './grid';

if (blocksOverlap(block1, block2)) {
  console.log('Blocks overlap!');
}
```

### getBlocksBounds(blocks)
Calculates bounding box for a collection of blocks.

```javascript
import { getBlocksBounds } from './grid';

const bounds = getBlocksBounds(blocks);
// Returns { minX, minY, maxX, maxY }
```

## Grid State Management

Grid state is managed by WorkspaceContext:

```javascript
{
  gridSize: 20,      // Space between dots (pixels)
  zoom: 1,           // Zoom level (0.1 - 3.0)
  panX: 0,          // Pan offset X
  panY: 0           // Pan offset Y
}
```

Update grid state:
```javascript
import { useWorkspace } from './export';

const { updateGrid } = useWorkspace();

updateGrid({ zoom: 1.5, panX: 100, panY: 50 });
```

## Controls

- **Scroll**: Zoom in/out (centered on mouse position)
- **Click + Drag**: Pan the grid
- **Drag Blocks**: Move blocks (snaps to grid)
- **Resize Handles**: Resize blocks

## Configuration

Default grid size: 20px
Default zoom: 1.0 (100%)
Min zoom: 0.1 (10%)
Max zoom: 3.0 (300%)
Magnetic range: 15px (when dragging blocks)

## Integration Notes

**For Agent 2 & 3:**
When creating data or chart blocks, they will automatically:
- Be positioned on the grid
- Snap to grid dots when dragged
- Scale with zoom
- Pan with the canvas

No additional grid integration code needed - just use BlockWrapper!
