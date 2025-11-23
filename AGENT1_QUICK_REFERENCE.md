# Agent 1 - Quick Reference Guide

## Most Common Operations

### Add a New Block Type (3 Steps)

**Step 1: Create Component**
```javascript
// src/yourmodule/MyBlock.js
import { BlockWrapper } from '../blocks';
import { useWorkspace } from '../export';

function MyBlock({ block }) {
  const { updateBlock } = useWorkspace();

  return (
    <BlockWrapper block={block} title="My Block">
      {/* Your content */}
    </BlockWrapper>
  );
}
export default MyBlock;
```

**Step 2: Register in BlockRenderer**
```javascript
// src/grid/BlockRenderer.js
import MyBlock from '../yourmodule/MyBlock';

case 'myblock':
  return <MyBlock block={block} />;
```

**Step 3: Add to Toolbar**
```javascript
// src/Toolbar.js - In "Add Block" dropdown
<DropdownItem onClick={() => handleAddBlock('myblock')}>
  My Block
</DropdownItem>

// In handleAddBlock function
case 'myblock':
  return { myData: 'initial' };
```

---

## Essential Hooks

### useWorkspace
```javascript
import { useWorkspace } from './export';

const {
  blocks,           // All blocks array
  addBlock,         // (config) => blockId
  updateBlock,      // (id, updates) => void
  deleteBlock,      // (id) => void
  selectedBlock,    // Selected block ID
  setSelectedBlock, // (id) => void
  saveWorkspace,    // () => void (downloads JSON)
  loadWorkspace     // (data) => void
} = useWorkspace();
```

### useAuth
```javascript
import { useAuth } from './auth';

const {
  user,             // { id, email, name }
  isAuthenticated,  // boolean
  login,            // (email, password) => Promise<bool>
  logout            // () => void
} = useAuth();
```

---

## Block Data Structure

```javascript
{
  id: "block-12345-abc",     // Auto-generated
  type: "text|stats|math",   // Your block type
  x: 100,                    // Position X (grid coords)
  y: 100,                    // Position Y (grid coords)
  width: 300,                // Width in pixels
  height: 200,               // Height in pixels
  data: {                    // Your custom data
    // Any data your block needs
  }
}
```

---

## Grid Utilities

```javascript
import { snapToGrid, getMagneticSnapPoint } from './grid';

// Snap to nearest grid point
const x = snapToGrid(157, 20, 1); // Returns 160

// Magnetic snap (within range)
const { x, y, snapped } = getMagneticSnapPoint(157, 243, 20, 15);
```

---

## Export Functions

```javascript
import { exportToJSON, exportToPDF, exportToPNG } from './export';

// Export workspace
await exportToJSON(workspace);   // Downloads JSON
await exportToPDF(workspace);    // Downloads PDF
await exportToPNG(workspace);    // Downloads PNG
```

---

## Block Update Pattern

```javascript
function MyBlock({ block }) {
  const { updateBlock } = useWorkspace();

  const handleChange = (value) => {
    updateBlock(block.id, {
      data: { ...block.data, myValue: value }
    });
  };

  return (
    <BlockWrapper block={block} title="My Block">
      <input
        value={block.data?.myValue || ''}
        onChange={e => handleChange(e.target.value)}
      />
    </BlockWrapper>
  );
}
```

---

## Styling Pattern

```javascript
import styled from 'styled-components';

const MyStyled = styled.div`
  background: #2a2a2a;
  border: 1px solid #3a3a3a;
  border-radius: 8px;
  padding: 15px;
  color: #ffffff;
`;
```

---

## Color Palette

```javascript
background:    #1a1a1a
surface:       #2a2a2a
border:        #3a3a3a
borderLight:   #4a4a4a
primary:       #3498db
primaryDark:   #2980b9
text:          #ffffff
textSecondary: #cccccc
textMuted:     #999999
danger:        #e74c3c
success:       #2ecc71
warning:       #f39c12
```

---

## Grid State

```javascript
{
  gridSize: 20,    // Pixels between dots
  zoom: 1,         // 0.1 to 3.0
  panX: 0,         // Pan offset X
  panY: 0          // Pan offset Y
}
```

---

## Demo Account

```
Email: demo@dashy.com
Password: demo123
```

---

## File Locations

**Your files:**
- Your blocks: `src/yourmodule/`

**Files to modify:**
- `src/grid/BlockRenderer.js` - Add block case
- `src/Toolbar.js` - Add to dropdown

**Don't modify:**
- `src/auth/*` - Authentication system
- `src/grid/Grid.js` - Grid component
- `src/export/WorkspaceContext.js` - Workspace state

---

## Common Issues

**Block not appearing?**
- Check BlockRenderer has your case
- Verify block type matches exactly
- Check console for errors

**Dragging not working?**
- Use BlockWrapper
- Verify block has x, y, width, height

**Data not saving?**
- Use updateBlock(), not setState
- Check workspace context wraps component

---

## Testing Your Block

1. Add block via toolbar
2. Drag it around (should snap to grid)
3. Resize it (bottom-right handle)
4. Update data (should persist)
5. Save project (JSON download)
6. Load project (data restored)
7. Export PDF/PNG (block appears)

---

## Full Documentation

- `src/auth/README.md` - Authentication
- `src/blocks/README.md` - Blocks
- `src/grid/README.md` - Grid
- `src/export/README.md` - Export
- `src/INTEGRATION_GUIDE.md` - Integration
- `AGENT1_COMPLETION_REPORT.md` - Complete report

---

**Need Help?**
Check the integration guide or README files!
