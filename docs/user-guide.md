# Dashy User Guide

Welcome to Dashy! This guide will help you create beautiful, interactive dashboards with our unique Evaluation Circles.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Creating Your First Workspace](#creating-your-first-workspace)
3. [Working with Evaluation Circles](#working-with-evaluation-circles)
4. [Importing Data](#importing-data)
5. [Creating Charts](#creating-charts)
6. [Grid System](#grid-system)
7. [Themes](#themes)
8. [Exporting](#exporting)
9. [Tips & Tricks](#tips-and-tricks)

## Getting Started

### Registration and Login

1. Open Dashy in your browser
2. Click "Get Started" or "Sign Up"
3. Fill in your details:
   - Name
   - Email address
   - Password (minimum 8 characters)
4. Click "Create Account"
5. You'll be automatically logged in

### The Dashboard Interface

The main interface consists of:

- **Grid Canvas**: The dotted grid where you place blocks
- **Toolbar**: Left side panel with tools and blocks
- **Menu Bar**: Top menu with File, Edit, View, Help
- **Theme Toggle**: Sun/moon button for light/dark mode
- **User Menu**: Top right, access profile and settings

## Creating Your First Workspace

1. After login, you'll see an empty grid
2. Click "File" → "New Workspace" or use the default workspace
3. Name your workspace (optional)
4. Start adding blocks!

## Working with Evaluation Circles

Evaluation Circles are Dashy's signature feature - circular sector diagrams perfect for skill assessments, performance metrics, and multi-dimensional analysis.

### Creating an Evaluation Circle

1. **From the Block Palette**:
   - Find "Evaluation Circle" in the toolbar
   - Drag it onto the grid
   - Drop at desired position

2. **Initial Configuration**:
   - The circle appears with default sectors
   - Click on the circle to open configuration panel
   - Set up your sectors:
     - Name each sector (e.g., "Math", "Physics", "Chemistry")
     - Choose colors for each sector
     - Set values for layers

### Adding and Removing Sectors

**To Add a Sector**:
1. Click on the evaluation circle
2. Click the **+** button
3. Watch the smooth animation as the new sector appears
4. Configure the new sector

**To Remove a Sector**:
1. Click on the evaluation circle
2. Click the **-** button
3. Select which sector to remove
4. Watch it animate out smoothly

### Configuring Layers

Each sector can have multiple evaluation layers:

1. **Center Circle**: Core value (e.g., "Expert")
2. **Arc Layers**: Additional evaluation levels (e.g., "Intermediate", "Basic")

To configure:
1. Click on sector
2. Open "Layers" tab
3. Add/edit layer values and labels
4. Set layer positions and colors

### Interactive Features

**Hover Effects**:
- Hover over any sector to see it enlarge
- View the sector name
- See a tooltip with details

**Click for Details**:
- Click any sector to open description modal
- Add detailed notes about that sector
- Save and close

**Visual Customization**:
- Rounded corners between sections
- Professional shading and gradients
- Smooth animations
- Labels positioned clearly (never cut off)

## Importing Data

Dashy supports multiple data sources:

### Excel Files (.xlsx, .xls)

1. Click "Data" tab or "Import" button
2. Select "Excel File"
3. Click "Choose File" or drag and drop
4. File will be parsed automatically
5. Review the data in table view
6. Name your dataset
7. Click "Save"

### CSV/TSV Files

1. Click "Data" tab
2. Select "CSV File"
3. Upload your file
4. Dashy auto-detects delimiter
5. Optionally adjust settings:
   - Column separator
   - First row as headers
   - Data types
6. Click "Import"

### Database Connections

**MongoDB**:
1. Click "Data" → "Connect Database"
2. Select "MongoDB"
3. Enter connection details:
   - Host
   - Port
   - Database name
   - Collection name
   - Username/Password (if required)
4. Test connection
5. Query your data
6. Import to table

**MySQL/MariaDB**:
1. Similar process as MongoDB
2. Enter server details
3. Select database and table
4. Write SQL query (optional)
5. Import results

**PostgreSQL**:
1. Connect to Postgres server
2. Select schema and table
3. Query data
4. Import to workspace

### Manual Table Creation

1. Click "Data" → "New Table"
2. Name your table
3. Add columns:
   - Click "+ Add Column"
   - Set column name
   - Choose data type (text, number, date, etc.)
4. Add rows:
   - Click "+ Add Row"
   - Enter data in cells
5. Edit inline:
   - Double-click any cell
   - Type new value
   - Press Enter to save
6. Save table

## Creating Charts

### Standard Chart Types

**Pie Chart**:
1. Drag "Pie Chart" block to grid
2. Click to configure
3. Select data source
4. Choose label column
5. Choose value column
6. Customize colors and labels
7. Apply

**Line Chart**:
1. Add "Line Chart" block
2. Configure data binding:
   - X-axis: typically time or category
   - Y-axis: value
3. Multiple series supported
4. Customize line style and colors

**Bar Chart**:
1. Add "Bar Chart" block
2. Choose orientation (horizontal/vertical)
3. Bind data
4. Configure styling

### Binding Data to Charts

1. Create or import your data first
2. Add a chart block
3. Click "Configure" or double-click chart
4. In configuration panel:
   - **Data Source**: Select your table
   - **Columns**: Map table columns to chart fields
   - **Labels**: Configure axis labels and title
   - **Colors**: Choose color scheme
   - **Advanced**: Animation settings, grid lines, etc.
5. Preview updates in real-time
6. Click "Apply" to save

### Chart Configuration Options

- **Title**: Chart main title
- **Legend**: Show/hide, position
- **Axes**: Labels, min/max, grid lines
- **Colors**: Preset schemes or custom
- **Animations**: Enable/disable, duration, easing
- **Tooltips**: Format and position
- **Data Labels**: Show values on chart

## Grid System

### Navigation

**Pan**:
- Click and drag on empty grid area
- Or use arrow keys while holding Shift

**Zoom**:
- Mouse wheel to zoom in/out
- Pinch gesture on trackpad
- Zoom controls in toolbar

**Reset View**:
- Click "Reset Grid" button
- Or press `Ctrl/Cmd + 0`

### Block Operations

**Moving Blocks**:
1. Click and drag block
2. Block follows cursor
3. Release to drop
4. Block snaps to nearest grid point (magnetic alignment)

**Resizing Blocks**:
1. Click on block to select
2. Drag resize handles at corners/edges
3. Content scales appropriately
4. Release to set size

**Deleting Blocks**:
1. Select block
2. Press `Delete` or `Backspace`
3. Or right-click → "Delete"
4. Confirm deletion

**Duplicating Blocks**:
1. Select block
2. Press `Ctrl/Cmd + D`
3. Or right-click → "Duplicate"
4. Drag duplicate to new position

**Layering**:
- Right-click block
- "Bring to Front" or "Send to Back"
- Adjust z-index order

### Multi-Select

1. Hold `Shift` and click multiple blocks
2. Or draw selection box by dragging on grid
3. Move all selected blocks together
4. Align, distribute, or delete multiple blocks

### Alignment Tools

- **Align Left/Right/Top/Bottom**: Align selected blocks
- **Distribute Horizontally/Vertically**: Even spacing
- **Center on Grid**: Center selection on visible grid

## Themes

Dashy offers 5 beautiful themes:

### Available Themes

1. **Light** (Default): Clean, bright, professional
2. **Dark**: Easy on eyes, modern
3. **Fancy 1**: Colorful, vibrant
4. **Fancy 2**: Warm, energetic
5. **Fancy 3**: Cool, calming

### Switching Themes

**Quick Toggle (Light/Dark)**:
- Click the sun/moon button in top right
- Icon changes to indicate current theme
- Smooth transition animation

**Full Theme Selector**:
1. Click "View" → "Themes"
2. Or click theme dropdown
3. Preview each theme
4. Click to apply
5. Theme persists across sessions

### Theme Features

- All charts automatically recolor
- Maintains visibility and contrast
- Smooth transitions
- No element blending with background
- Accessible color combinations

## Exporting

### Save Project

Save your workspace to continue later:

1. Click "File" → "Save Project"
2. Enter project name
3. Click "Save"
4. Project saved with all:
   - Block positions and configurations
   - Data sources
   - Theme preference
   - Grid settings

### Load Project

1. Click "File" → "Load Project"
2. Select from your saved projects
3. Click "Load"
4. Workspace restored exactly as saved

### Export as PDF

1. Click "File" → "Export" → "PDF"
2. Configure options:
   - Quality (standard/high)
   - Include all blocks or selected area
   - Page size
   - Orientation
3. Click "Export"
4. PDF downloads automatically

### Export as PNG

1. Click "File" → "Export" → "PNG"
2. Configure:
   - Resolution (1x, 2x, 3x)
   - Transparent background (optional)
   - Custom dimensions
3. Click "Export"
4. PNG downloads automatically

### Export Project File

Share your project with others:

1. Click "File" → "Export Project File"
2. Enter filename
3. Click "Export"
4. `.dashy` file downloads
5. Others can import this file to get exact copy

## Tips and Tricks

### Keyboard Shortcuts

- `Ctrl/Cmd + N`: New workspace
- `Ctrl/Cmd + S`: Save project
- `Ctrl/Cmd + O`: Open project
- `Ctrl/Cmd + Z`: Undo
- `Ctrl/Cmd + Y`: Redo
- `Ctrl/Cmd + D`: Duplicate selected block
- `Delete/Backspace`: Delete selected block
- `Ctrl/Cmd + A`: Select all blocks
- `Ctrl/Cmd + 0`: Reset grid view
- `+/-`: Zoom in/out
- `Space + Drag`: Pan grid

### Best Practices

**For Evaluation Circles**:
- Use 4-8 sectors for best visual balance
- Keep sector names short and clear
- Use contrasting colors
- Add meaningful descriptions
- Test hover interactions

**For Data Import**:
- Clean your data before importing
- Use clear column headers
- Ensure consistent data types
- Remove empty rows/columns

**For Layout**:
- Start with important charts
- Use grid for alignment
- Leave white space
- Group related charts together
- Consider viewing distance

**For Performance**:
- Limit to 10-15 blocks per workspace
- Use data pagination for large datasets
- Export unused projects
- Clear browser cache periodically

### Common Workflows

**Skill Assessment Dashboard**:
1. Create evaluation circle
2. Add sectors for each skill area
3. Configure layers for proficiency levels
4. Add descriptions for each sector
5. Export as PDF for reports

**Data Analysis Dashboard**:
1. Import CSV with time-series data
2. Create line chart for trends
3. Add pie chart for distribution
4. Add bar chart for comparisons
5. Arrange on grid
6. Apply theme
7. Export as PNG

**Performance Metrics**:
1. Connect to database
2. Query metrics data
3. Create evaluation circle for KPIs
4. Add supporting bar charts
5. Add text blocks for context
6. Save as project for updates

## Need Help?

- Press `F1` for in-app help
- Visit [FAQ](./faq.md)
- Check [Component Documentation](./components/)
- Contact support: support@dashy.app
