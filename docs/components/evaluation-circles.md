# Evaluation Circles - Deep Dive

Evaluation Circles are Dashy's unique selling point (USP) - circular sector diagrams with multi-layer evaluation capabilities perfect for skill assessments, performance metrics, and multi-dimensional analysis.

## Overview

An Evaluation Circle is a radial visualization that divides information into sectors (like a pie chart) but adds multiple evaluation layers within each sector. This creates a powerful multi-dimensional view of complex data.

## Key Features

### Multi-Layer Evaluation System
- **Center Circle**: Core or primary evaluation
- **Arc Layers**: Additional evaluation dimensions
- Each sector can have 2-5 layers
- Each layer represents a different aspect or level

### Interactive Elements
- **Hover Effects**: Sectors enlarge on hover with smooth animation
- **Click Interactions**: Click to view/edit sector descriptions
- **Add/Remove Sectors**: Dynamic sector management with animations
- **Visual Feedback**: Clear indication of current state

### Visual Quality
- Rounded corners between sections (no sharp borders)
- Professional shading and gradients
- Smooth, buttery animations (60fps)
- Labels intelligently positioned (never cut off)
- Theme-aware color schemes

## Technical Implementation

### Structure

```javascript
{
  id: 'eval-circle-1',
  title: 'Skills Assessment',
  sectors: [
    {
      id: 'sector-1',
      name: 'Mathematics',
      description: 'Mathematical skills and problem solving',
      color: '#FF6384',
      angle: {
        start: 0,
        end: 60  // 360 / 6 sectors
      },
      layers: [
        { id: 'layer-1', value: 8, label: 'Advanced', radius: 100 },
        { id: 'layer-2', value: 6, label: 'Intermediate', radius: 70 },
        { id: 'layer-3', value: 4, label: 'Basic', radius: 40 }
      ]
    },
    // ... more sectors
  ],
  centerRadius: 30,
  outerRadius: 150
}
```

### Rendering

Uses **D3.js** for precise SVG rendering:

```javascript
// Simplified rendering logic
const arc = d3.arc()
  .innerRadius(d => d.innerRadius)
  .outerRadius(d => d.outerRadius)
  .startAngle(d => d.startAngle)
  .endAngle(d => d.endAngle)
  .cornerRadius(5); // Rounded corners

sectors.forEach(sector => {
  sector.layers.forEach(layer => {
    svg.append('path')
      .datum(layer)
      .attr('d', arc)
      .attr('fill', getSectorColor(sector, layer))
      .on('mouseenter', handleHover)
      .on('click', handleClick);
  });
});
```

### Animation System

**On Add Sector**:
```javascript
// Smooth grow-in animation
newSector
  .attr('transform', 'scale(0)')
  .transition()
  .duration(600)
  .ease(d3.easeElasticOut)
  .attr('transform', 'scale(1)');
```

**On Remove Sector**:
```javascript
// Fade and shrink out
removingSector
  .transition()
  .duration(400)
  .ease(d3.easeQuadIn)
  .attr('transform', 'scale(0)')
  .style('opacity', 0)
  .remove();
```

**On Hover**:
```javascript
// Enlarge by 10%
hoveredSector
  .transition()
  .duration(200)
  .attr('transform', 'scale(1.1)');
```

## Usage Examples

### Example 1: Skills Assessment

```javascript
const skillsCircle = {
  title: 'Developer Skills',
  sectors: [
    {
      name: 'Frontend',
      color: '#FF6384',
      layers: [
        { value: 9, label: 'React' },
        { value: 8, label: 'CSS' },
        { value: 7, label: 'HTML' }
      ],
      description: 'Frontend development skills including modern frameworks'
    },
    {
      name: 'Backend',
      color: '#36A2EB',
      layers: [
        { value: 8, label: 'Node.js' },
        { value: 7, label: 'APIs' },
        { value: 6, label: 'Databases' }
      ],
      description: 'Server-side development and API design'
    },
    // More skill areas...
  ]
};
```

### Example 2: Performance Metrics

```javascript
const performanceCircle = {
  title: 'Q4 Performance',
  sectors: [
    {
      name: 'Sales',
      color: '#4CAF50',
      layers: [
        { value: 95, label: 'Target Achievement' },
        { value: 88, label: 'Customer Satisfaction' },
        { value: 92, label: 'Growth Rate' }
      ]
    },
    // More departments...
  ]
};
```

### Example 3: Learning Progress

```javascript
const learningCircle = {
  title: 'Course Progress',
  sectors: [
    {
      name: 'Mathematics',
      color: '#FF9800',
      layers: [
        { value: 100, label: 'Completed' },
        { value: 85, label: 'Quiz Score' },
        { value: 90, label: 'Understanding' }
      ]
    },
    // More subjects...
  ]
};
```

## Configuration Options

### Global Options

```javascript
const config = {
  // Size
  outerRadius: 150,          // Maximum radius
  innerRadius: 30,           // Center circle size

  // Spacing
  sectorGap: 2,              // Gap between sectors (degrees)
  layerGap: 5,               // Gap between layers (pixels)

  // Animation
  animationDuration: 600,    // ms
  animationEasing: 'elastic',

  // Interaction
  hoverScale: 1.1,           // Scale factor on hover
  clickZoom: 1.3,            // Zoom on click

  // Labels
  labelPosition: 'outside',  // or 'inside'
  labelOffset: 10,           // Distance from circle
  showLayerLabels: true,

  // Theme
  colorScheme: 'vibrant',    // or 'pastel', 'monochrome'
  applyGradients: true,
  shadowEnabled: true
};
```

### Sector-Specific Options

```javascript
const sectorConfig = {
  name: 'Custom Sector',
  color: '#custom',          // Override default color
  highlighted: false,        // Permanent highlight
  clickable: true,           // Enable click handler
  description: 'Details...',

  // Custom styling
  style: {
    stroke: '#000',
    strokeWidth: 2,
    opacity: 0.9
  },

  // Layer configuration
  layers: [
    {
      value: 8,
      label: 'Expert',
      color: '#custom',        // Layer-specific color
      tooltip: 'Additional info'
    }
  ]
};
```

## Best Practices

### Number of Sectors
- **Minimum**: 3 sectors
- **Optimal**: 4-8 sectors (best visual balance)
- **Maximum**: 12 sectors (beyond this, labels may overlap)

### Number of Layers
- **Recommended**: 2-3 layers per sector
- **Maximum**: 5 layers per sector
- More layers can make visualization cluttered

### Color Selection
- Use distinct, contrasting colors for sectors
- Consider colorblind-friendly palettes
- Test visibility on all 5 themes
- Use color to convey meaning (red = low, green = high)

### Labeling
- Keep sector names short (1-2 words)
- Use clear, descriptive layer labels
- Utilize descriptions for detailed information
- Test label positioning at different sizes

### Data Values
- Use consistent scale across all sectors/layers
- Normalize data to common range (e.g., 0-10 or 0-100)
- Clearly indicate what values represent

## Accessibility

### Keyboard Navigation
- Tab to navigate between sectors
- Enter to select/open description
- Arrow keys to move between sectors
- Esc to close description modal

### Screen Readers
- Each sector has aria-label with name and value
- Descriptions read when sector focused
- Layer information accessible via navigation

### High Contrast Mode
- Borders added in high contrast mode
- Labels remain readable
- Interactive states clearly indicated

## Performance Considerations

### Optimization Tips
1. **Limit Complexity**: Keep total elements (sectors × layers) under 50
2. **Lazy Render**: Only render visible details
3. **Animation Throttling**: Reduce animations on lower-end devices
4. **SVG Optimization**: Simplify paths, reduce nodes

### Rendering Performance
- Uses `requestAnimationFrame` for smooth 60fps
- Hardware-accelerated CSS transforms
- Minimal DOM manipulation
- Efficient D3.js selections

## Troubleshooting

### Labels Cut Off
- Increase container size
- Reduce label font size
- Use 'outside' label position
- Enable label rotation

### Overlapping Sectors
- Reduce number of sectors
- Increase sectorGap setting
- Make circle larger

### Slow Animations
- Reduce animationDuration
- Disable gradients
- Simplify paths
- Use simpler easing functions

### Color Visibility Issues
- Test on all themes
- Use theme-aware color mapping
- Increase contrast
- Enable shadows for depth

## Advanced Features

### Data Binding

Bind to live data source:

```javascript
<EvaluationCircle
  dataSource="skillsTable"
  nameColumn="skillName"
  valueColumns={['expert', 'intermediate', 'beginner']}
  autoUpdate={true}
  updateInterval={1000}
/>
```

### Custom Tooltips

```javascript
const customTooltip = (sector, layer) => {
  return `
    <div class="custom-tooltip">
      <h3>${sector.name}</h3>
      <p>${layer.label}: ${layer.value}/10</p>
      <small>${sector.description}</small>
    </div>
  `;
};
```

### Export Options

```javascript
// Export as SVG
evaluationCircle.exportSVG('skills-chart.svg');

// Export as PNG
evaluationCircle.exportPNG('skills-chart.png', {
  scale: 2,  // 2x resolution
  background: 'white'
});

// Export data
evaluationCircle.exportData('skills-data.json');
```

## Integration with Other Components

### With Data Tables
- Automatically create sectors from table rows
- Update circle when table changes
- Bi-directional editing

### With Standard Charts
- Use same color scheme
- Share data sources
- Coordinate animations

### With Grid System
- Respect grid alignment
- Scale proportionally
- Maintain aspect ratio

## API Reference

### Methods

```javascript
// Add sector
evaluationCircle.addSector(sectorConfig);

// Remove sector
evaluationCircle.removeSector(sectorId);

// Update sector
evaluationCircle.updateSector(sectorId, newConfig);

// Get sector data
const data = evaluationCircle.getSectorData(sectorId);

// Set all data
evaluationCircle.setData(newData);

// Trigger animations
evaluationCircle.animateIn();
evaluationCircle.animateOut();

// Event handlers
evaluationCircle.on('sectorClick', handler);
evaluationCircle.on('sectorHover', handler);
evaluationCircle.on('dataChange', handler);
```

### Events

```javascript
// Sector clicked
'sectorClick': { sectorId, sectorData }

// Sector hovered
'sectorHover': { sectorId, sectorData, entering: boolean }

// Sector added
'sectorAdded': { sectorId, sectorData }

// Sector removed
'sectorRemoved': { sectorId }

// Data updated
'dataChange': { previousData, newData }

// Animation complete
'animationComplete': { type: 'in' | 'out' | 'transition' }
```

## Related Documentation

- [Standard Charts](./standard-charts.md)
- [Data Binding](./data-binding.md)
- [Themes](./themes.md)
- [Grid System](./grid-system.md)
