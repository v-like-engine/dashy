# Grid System

The Grid System is the foundation of Dashy's workspace, providing a dotted canvas where blocks can be placed, moved, and aligned with precision.

## Overview

The grid system features:
- Dotted grid pattern (dots only at line intersections)
- Magnetic alignment (blocks snap to grid points)
- Smooth pan and zoom
- Block positioning and sizing
- Visual feedback during interactions

## Grid Configuration

### Default Settings

```javascript
const gridConfig = {
  // Spacing
  gridSize: 20,              // Distance between dots (pixels)
  dotSize: 2,                // Size of grid dots
  dotColor: '#cccccc',       // Dot color (theme-aware)

  // Bounds
  width: 4000,               // Virtual grid width
  height: 3000,              // Virtual grid height

  // Zoom
  minZoom: 0.25,             // Minimum zoom level (25%)
  maxZoom: 3.0,              // Maximum zoom level (300%)
  defaultZoom: 1.0,          // Initial zoom

  // Magnetic alignment
  snapToGrid: true,          // Enable snapping
  snapThreshold: 10,         // Snap distance (pixels)

  // Visual
  showGrid: true,            // Show/hide grid
  backgroundColor: '#ffffff' // Theme-aware
};
```

## Features

### Pan and Zoom

**Mouse Controls**:
- Click and drag empty area to pan
- Mouse wheel to zoom
- Ctrl + wheel for fine zoom control

**Keyboard Controls**:
- Arrow keys + Shift to pan
- `+` / `-` to zoom
- `Ctrl/Cmd + 0` to reset view

**Touch Controls**:
- Single finger drag to pan
- Pinch to zoom

### Magnetic Alignment

Blocks automatically snap to the nearest grid point when:
- Dragging and dropping
- Resizing
- Keyboard moving (arrow keys)

```javascript
// Snap calculation
function snapToGrid(position) {
  return {
    x: Math.round(position.x / gridSize) * gridSize,
    y: Math.round(position.y / gridSize) * gridSize
  };
}
```

### Block Positioning

```javascript
// Absolute positioning
block.setPosition({ x: 100, y: 200 });

// Relative positioning
block.moveBy({ dx: 20, dy: 40 });

// Snap to grid
block.snapToGrid();

// Center on grid
block.centerOnGrid();
```

## Visual Feedback

### During Drag
- Block lifts with shadow
- Semi-transparent
- Grid dots near snap points highlight
- Snap preview shows final position

### On Hover
- Grid dots near cursor slightly enlarge
- Cursor changes to indicate action
- Block borders highlight

## Grid States

### Default State
- Grid visible with themed dots
- All interactions enabled
- Standard cursor

### Pan Mode
- Cursor changes to grab/grabbing
- Grid moves smoothly
- No block selection

### Zoom Mode
- Grid scales proportionally
- Blocks scale accordingly
- Dot size remains constant

### Selection Mode
- Draw selection rectangle
- Multiple blocks selected
- Selection box styled

## Block Integration

### Adding Blocks

```javascript
// Add at specific position
grid.addBlock(block, { x: 100, y: 100 });

// Add at cursor position
grid.addBlockAtCursor(block);

// Add centered
grid.addBlockCentered(block);
```

### Moving Blocks

```javascript
// Programmatic move
grid.moveBlock(blockId, newPosition);

// User drag
grid.enableBlockDrag(blockId);

// Constrain to grid
grid.constrainToGrid(blockId);
```

### Block Constraints

```javascript
// Keep within grid bounds
block.constrainToBounds = true;

// Minimum/maximum size
block.minSize = { width: 100, height: 100 };
block.maxSize = { width: 800, height: 600 };

// Aspect ratio
block.maintainAspectRatio = true;
block.aspectRatio = 16/9;
```

## Performance Optimization

### Virtualization
- Only render visible grid dots
- Cull off-screen blocks
- Lazy load block content

### Rendering
```javascript
// Efficient grid rendering
canvas.drawGrid({
  viewport: currentViewport,
  onlyVisible: true,
  useWebGL: true  // For large grids
});
```

### Throttling
- Debounce resize events
- Throttle pan updates
- RequestAnimationFrame for smooth scrolling

## Responsive Behavior

### Window Resize
- Grid adjusts to container size
- Maintains zoom level
- Preserves block positions
- Updates viewport

### Mobile/Tablet
- Larger touch targets
- Simplified interactions
- Touch-optimized controls
- Responsive zoom levels

## Keyboard Shortcuts

- `Space + Drag`: Pan grid
- `Ctrl/Cmd + +`: Zoom in
- `Ctrl/Cmd + -`: Zoom out
- `Ctrl/Cmd + 0`: Reset view
- `G`: Toggle grid visibility
- `H`: Toggle rulers
- `R`: Reset to default zoom/pan

## Advanced Features

### Grid Guides

```javascript
// Show alignment guides
grid.showGuides = true;

// Smart guides (align to other blocks)
grid.smartGuides = true;

// Custom guides
grid.addGuide({ type: 'vertical', position: 500 });
grid.addGuide({ type: 'horizontal', position: 300 });
```

### Rulers

```javascript
// Show rulers
grid.showRulers = true;

// Ruler configuration
grid.rulerConfig = {
  unit: 'px',          // or 'grid', 'in', 'cm'
  tickInterval: 50,
  labelInterval: 100,
  color: '#666'
};
```

### Grid Variations

```javascript
// Different grid styles
grid.gridStyle = 'dots';      // Default
grid.gridStyle = 'lines';     // Crosshatch
grid.gridStyle = 'isometric'; // Isometric grid

// Custom patterns
grid.customPattern = function(ctx, gridSize) {
  // Custom drawing code
};
```

## Theme Integration

Grid adapts to current theme:

```javascript
// Theme-aware colors
const gridColors = {
  light: {
    dots: '#cccccc',
    background: '#ffffff',
    guides: '#3b82f6'
  },
  dark: {
    dots: '#4a5568',
    background: '#1a202c',
    guides: '#60a5fa'
  },
  // ... other themes
};
```

## Export Considerations

When exporting:
- Grid is optionally included
- Scales appropriately for resolution
- Maintains proportions
- Optional: Show/hide grid in export

```javascript
// Export without grid
workspace.export({
  format: 'pdf',
  includeGrid: false
});

// Export with grid
workspace.export({
  format: 'png',
  includeGrid: true,
  gridOpacity: 0.3
});
```

## Troubleshooting

### Performance Issues
- Reduce grid density
- Disable grid during drag
- Use hardware acceleration
- Limit visible area

### Alignment Issues
- Verify snapToGrid enabled
- Check grid size setting
- Ensure block is draggable
- Validate snap threshold

### Visual Issues
- Check theme colors
- Verify dot size
- Update on theme change
- Clear and redraw

## API Reference

### Methods

```javascript
// Pan
grid.pan(dx, dy);
grid.panTo(x, y);

// Zoom
grid.zoom(factor);
grid.zoomTo(level);
grid.zoomToFit(blocks);

// Blocks
grid.addBlock(block, position);
grid.removeBlock(blockId);
grid.getBlockPosition(blockId);
grid.setBlockPosition(blockId, position);

// Selection
grid.selectBlock(blockId);
grid.selectMultiple(blockIds);
grid.clearSelection();

// Utilities
grid.snapToGrid(position);
grid.getGridPoint(screenPosition);
grid.screenToGrid(screenPosition);
grid.gridToScreen(gridPosition);
```

### Events

```javascript
grid.on('pan', ({ dx, dy, position }) => {});
grid.on('zoom', ({ level, center }) => {});
grid.on('blockAdded', ({ blockId, position }) => {});
grid.on('blockMoved', ({ blockId, oldPos, newPos }) => {});
grid.on('selectionChanged', ({ selected }) => {});
```
