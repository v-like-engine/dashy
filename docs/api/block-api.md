# Block API Documentation

Agent 1's Block API provides functionality for creating, managing, and interacting with dashboard blocks.

## Block Types

### Available Block Types

- `evaluation-circle`: Evaluation circle diagram
- `chart-pie`: Pie/donut chart
- `chart-line`: Line chart
- `chart-bar`: Bar chart
- `text`: Text block
- `statistics`: Statistics calculation block
- `math`: Math formula block
- `data-preview`: Data table preview

## Block Management

### Create Block

```javascript
import { createBlock } from '@/blocks';

// Create block
const block = createBlock(type, options);

// Parameters
interface BlockOptions {
  position?: { x: number, y: number };
  size?: { width: number, height: number };
  data?: any;
  config?: object;
  theme?: string;
}

// Example
const block = createBlock('evaluation-circle', {
  position: { x: 100, y: 100 },
  size: { width: 400, height: 400 },
  data: {
    sectors: [
      { name: 'Math', value: 8 },
      { name: 'Science', value: 7 }
    ]
  },
  config: {
    showLabels: true,
    animationDuration: 600
  }
});
```

### Block Operations

```javascript
// Get block
const block = getBlock(blockId);

// Update block
block.update({ position: { x: 200, y: 200 } });

// Move block
block.moveTo(x, y);
block.moveBy(dx, dy);

// Resize block
block.resize(width, height);
block.setSize({ width: 500, height: 500 });

// Delete block
block.delete();

// Duplicate block
const newBlock = block.duplicate();

// Bring to front / send to back
block.bringToFront();
block.sendToBack();
block.setZIndex(zIndex);
```

### Block State

```javascript
// Get block state
const state = block.getState();

// Save state
block.saveState();

// Restore state
block.restoreState(previousState);

// Check if modified
const isModified = block.isModified();

// Reset to defaults
block.reset();
```

## Block Configuration

### Configure Block

```javascript
// Open configuration panel
block.configure();

// Set configuration programmatically
block.setConfig({
  title: 'My Chart',
  showLegend: true,
  colors: ['#FF6384', '#36A2EB'],
  animations: {
    enabled: true,
    duration: 800
  }
});

// Get configuration
const config = block.getConfig();

// Update specific config
block.updateConfig('title', 'Updated Title');
```

### Block-Specific Configuration

#### Evaluation Circle

```javascript
block.setConfig({
  sectors: [
    {
      name: 'Sector 1',
      color: '#FF6384',
      layers: [
        { value: 8, label: 'High' },
        { value: 5, label: 'Medium' }
      ],
      description: 'Details about sector 1'
    }
  ],
  centerRadius: 30,
  outerRadius: 150,
  showLabels: true,
  labelPosition: 'outside'
});
```

#### Chart Blocks

```javascript
block.setConfig({
  chartType: 'pie',
  data: {
    labels: ['A', 'B', 'C'],
    values: [30, 50, 20]
  },
  options: {
    legend: { display: true, position: 'bottom' },
    animation: { duration: 1000 },
    colors: ['#FF6384', '#36A2EB', '#FFCE56']
  }
});
```

#### Text Block

```javascript
block.setConfig({
  content: 'Hello World',
  fontSize: 16,
  fontFamily: 'Arial',
  fontWeight: 'normal',
  textAlign: 'left',
  color: '#000000',
  backgroundColor: '#FFFFFF'
});
```

## Block Events

### Event Listeners

```javascript
// Block created
block.on('created', ({ blockId, type }) => {
  console.log(`Block ${blockId} created`);
});

// Block updated
block.on('updated', ({ blockId, changes }) => {
  console.log('Block updated:', changes);
});

// Block moved
block.on('moved', ({ blockId, position, previousPosition }) => {
  console.log(`Moved from ${previousPosition} to ${position}`);
});

// Block resized
block.on('resized', ({ blockId, size, previousSize }) => {
  console.log(`Resized from ${previousSize} to ${size}`);
});

// Block selected
block.on('selected', ({ blockId }) => {
  console.log(`Block ${blockId} selected`);
});

// Block deleted
block.on('deleted', ({ blockId }) => {
  console.log(`Block ${blockId} deleted`);
});

// Configuration changed
block.on('configChanged', ({ blockId, config }) => {
  console.log('Config updated:', config);
});
```

### Global Block Events

```javascript
import { blockEvents } from '@/blocks';

// Any block created
blockEvents.on('block:created', ({ blockId, type }) => {});

// Any block updated
blockEvents.on('block:updated', ({ blockId, changes }) => {});

// Any block deleted
blockEvents.on('block:deleted', ({ blockId }) => {});

// Selection changed
blockEvents.on('selection:changed', ({ selected }) => {});
```

## Block Interactions

### Selection

```javascript
// Select block
block.select();

// Deselect block
block.deselect();

// Check if selected
const isSelected = block.isSelected();

// Multi-select
selectBlocks([blockId1, blockId2, blockId3]);

// Clear selection
clearSelection();

// Get selected blocks
const selected = getSelectedBlocks();
```

### Drag and Drop

```javascript
// Enable/disable dragging
block.setDraggable(true);

// Drag handlers
block.on('dragStart', ({ blockId, position }) => {});
block.on('dragging', ({ blockId, position, delta }) => {});
block.on('dragEnd', ({ blockId, position, snapped }) => {});

// Constrain dragging
block.setDragConstraints({
  minX: 0,
  minY: 0,
  maxX: 1000,
  maxY: 800
});
```

### Resize

```javascript
// Enable/disable resizing
block.setResizable(true);

// Resize handlers
block.on('resizeStart', ({ blockId, size }) => {});
block.on('resizing', ({ blockId, size }) => {});
block.on('resizeEnd', ({ blockId, size }) => {});

// Size constraints
block.setConstraints({
  minWidth: 100,
  minHeight: 100,
  maxWidth: 800,
  maxHeight: 600,
  maintainAspectRatio: false
});
```

## Block Alignment

### Alignment Functions

```javascript
import { alignBlocks } from '@/blocks';

// Align selected blocks
alignBlocks('left');     // Align left edges
alignBlocks('right');    // Align right edges
alignBlocks('top');      // Align top edges
alignBlocks('bottom');   // Align bottom edges
alignBlocks('centerH');  // Center horizontally
alignBlocks('centerV');  // Center vertically

// Distribute blocks
distributeBlocks('horizontal'); // Evenly space horizontally
distributeBlocks('vertical');   // Evenly space vertically
```

### Grid Alignment

```javascript
// Snap to grid
block.snapToGrid();

// Align to grid point
block.alignToGrid({ x: 100, y: 100 });

// Get nearest grid point
const gridPoint = block.getNearestGridPoint();
```

## Block Data Binding

### Bind Data Source

```javascript
// Bind block to data table
block.bindData({
  dataSource: 'salesTable',
  mappings: {
    labels: 'category',
    values: 'amount'
  },
  autoUpdate: true
});

// Update data binding
block.updateDataBinding({
  mappings: {
    labels: 'product',
    values: 'revenue'
  }
});

// Unbind data
block.unbindData();

// Refresh from data source
block.refreshData();
```

## Block Export

### Export Block

```javascript
// Export block as image
const image = await block.exportImage({
  format: 'png',
  scale: 2,
  backgroundColor: '#ffffff'
});

// Export block as SVG
const svg = await block.exportSVG();

// Export block configuration
const config = block.exportConfig();

// Export block data
const data = block.exportData();
```

## Block Utilities

### Block Information

```javascript
// Get block info
const info = block.getInfo();
// Returns: { id, type, position, size, created, modified }

// Get block bounds
const bounds = block.getBounds();
// Returns: { x, y, width, height, left, right, top, bottom }

// Check if point inside block
const contains = block.containsPoint(x, y);

// Check if blocks overlap
const overlaps = block.overlaps(otherBlock);

// Get distance to other block
const distance = block.distanceTo(otherBlock);
```

### Block Validation

```javascript
// Validate block configuration
const validation = block.validate();
if (!validation.valid) {
  console.error('Validation errors:', validation.errors);
}

// Validate position (within bounds)
const isValidPosition = block.validatePosition({ x, y });

// Validate size
const isValidSize = block.validateSize({ width, height });
```

## Block Themes

### Apply Theme

```javascript
// Apply theme to block
block.applyTheme('dark');

// Get current theme
const theme = block.getTheme();

// Custom theme for block
block.setCustomTheme({
  backgroundColor: '#1a202c',
  textColor: '#ffffff',
  borderColor: '#4a5568'
});
```

## Best Practices

1. **Always validate block data**
2. **Use appropriate block types**
3. **Handle block events properly**
4. **Clean up event listeners**
5. **Test block interactions**
6. **Provide visual feedback**
7. **Respect grid alignment**
8. **Maintain aspect ratios where needed**
9. **Use meaningful block IDs**
10. **Document custom configurations**

## Error Handling

```javascript
try {
  const block = createBlock('evaluation-circle', config);
} catch (error) {
  if (error.code === 'INVALID_TYPE') {
    // Handle invalid block type
  } else if (error.code === 'INVALID_CONFIG') {
    // Handle invalid configuration
  } else if (error.code === 'POSITION_OUT_OF_BOUNDS') {
    // Handle position error
  }
}
```
