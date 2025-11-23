# Block Components

## Overview
This module provides draggable, resizable block components that can be placed on the grid. All blocks use the BlockWrapper component for consistent behavior.

## Available Blocks

### TextBlock
Rich text editing with formatting options.

**Features:**
- Bold, italic, underline formatting
- Font size selection
- Click to edit
- Auto-saves on change

**Data Structure:**
```javascript
{
  type: 'text',
  x: 100,
  y: 100,
  width: 300,
  height: 200,
  data: {
    content: 'Text content',
    bold: false,
    italic: false,
    underline: false,
    fontSize: '14px'
  }
}
```

### StatsBlock
Statistical calculations on a set of values.

**Features:**
- Multiple formulas (mean, median, sum, min, max, count, stddev)
- Add/remove values dynamically
- Real-time calculation
- Value chip display

**Data Structure:**
```javascript
{
  type: 'stats',
  x: 100,
  y: 100,
  width: 300,
  height: 400,
  data: {
    formula: 'mean',
    values: [1, 2, 3, 4, 5]
  }
}
```

### MathBlock
Mathematical expression evaluator.

**Features:**
- Basic operators (+, -, *, /, ^, %)
- Math functions (sqrt, sin, cos, tan, abs, log, pow, etc.)
- Mathematical constants (π, e)
- Real-time evaluation
- Operator buttons for easy input

**Data Structure:**
```javascript
{
  type: 'math',
  x: 100,
  y: 100,
  width: 300,
  height: 350,
  data: {
    expression: '2 + 2 * 3'
  }
}
```

## BlockWrapper

The base component for all blocks. Provides:
- Dragging functionality with magnetic grid snapping
- Resizing with minimum width/height constraints
- Selection state
- Delete functionality
- Consistent styling

### Usage
```jsx
import { BlockWrapper } from './blocks';

<BlockWrapper
  block={block}
  title="My Block"
  minWidth={200}
  minHeight={150}
>
  {/* Your block content */}
</BlockWrapper>
```

## Creating Custom Blocks

To create a new block type:

1. Create a new component in `src/blocks/`
2. Import and use `BlockWrapper`
3. Use `useWorkspace` hook to update block data
4. Add the block type to `BlockRenderer.js`

```jsx
import React from 'react';
import BlockWrapper from './BlockWrapper';
import { useWorkspace } from '../export/WorkspaceContext';

function MyCustomBlock({ block }) {
  const { updateBlock } = useWorkspace();

  const handleDataChange = (newData) => {
    updateBlock(block.id, { data: newData });
  };

  return (
    <BlockWrapper block={block} title="My Custom Block">
      {/* Your custom content */}
    </BlockWrapper>
  );
}

export default MyCustomBlock;
```

## Integration with Other Agents

**For Agent 2 (Data Blocks):**
- Use BlockWrapper for all data visualization blocks
- Follow the same pattern for dragging/resizing
- Update block data using `updateBlock` from workspace context

**For Agent 3 (Charts):**
- Wrap chart components in BlockWrapper
- Store chart configuration in `block.data`
- Charts will automatically get grid snapping and dragging

## Grid Integration

All blocks automatically:
- Snap to grid dots when dragged (magnetic alignment)
- Work with zoom and pan
- Respect the grid coordinate system
- Scale with grid zoom
