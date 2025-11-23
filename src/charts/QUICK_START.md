# Charts System - Quick Start Guide

## Installation & Import

```javascript
// Import the star component
import { EvaluationCircles } from './charts';

// Import standard charts
import { PieChart, LineChart, BarChart } from './charts';

// Import configuration UI
import { ChartEditor } from './charts';

// Import hooks
import { useChartResize, useChartTheme, useChartAnimation } from './charts/hooks';
```

## 1. Evaluation Circles - Basic Usage

```jsx
import { EvaluationCircles } from './charts';

function MyComponent() {
  const [sectors, setSectors] = useState([
    { id: 1, name: 'Math', value: 4, color: '#FF6B6B' },
    { id: 2, name: 'Physics', value: 3, color: '#4ECDC4' },
    { id: 3, name: 'Coding', value: 5, color: '#45B7D1' },
  ]);

  return (
    <div style={{ width: '600px', height: '600px' }}>
      <EvaluationCircles
        sectors={sectors}
        onSectorsChange={setSectors}
        config={{
          centerRadius: 60,
          layerCount: 5,
          maxValue: 5,
          title: 'My Skills',
        }}
      />
    </div>
  );
}
```

## 2. Standard Charts

### Pie Chart
```jsx
<PieChart
  data={[
    { label: 'A', value: 30, color: '#FF6B6B' },
    { label: 'B', value: 50, color: '#4ECDC4' },
    { label: 'C', value: 20, color: '#45B7D1' },
  ]}
  config={{ donut: true, title: 'Distribution' }}
/>
```

### Line Chart
```jsx
<LineChart
  datasets={[
    {
      label: 'Sales',
      data: [10, 20, 15, 30, 25],
      color: '#45B7D1',
    },
  ]}
  labels={['Jan', 'Feb', 'Mar', 'Apr', 'May']}
  config={{ smooth: true, fill: true }}
/>
```

### Bar Chart
```jsx
<BarChart
  datasets={[
    {
      label: 'Revenue',
      data: [65, 59, 80, 81, 56],
      color: '#4ECDC4',
    },
  ]}
  labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri']}
  config={{ title: 'Weekly Revenue' }}
/>
```

## 3. With Theme Integration

```jsx
import { useChartTheme } from './charts/hooks';

function ThemedChart() {
  const { theme, chartColors } = useChartTheme('dark');

  return (
    <EvaluationCircles
      sectors={sectors}
      theme={theme}
    />
  );
}
```

## 4. With Data Binding

```jsx
import { ChartEditor } from './charts';

function ChartWithEditor() {
  const [config, setConfig] = useState({});

  return (
    <div>
      <ChartEditor
        chartConfig={config}
        onConfigChange={setConfig}
        availableData={dataFromAgent2}
      />

      <EvaluationCircles {...config} />
    </div>
  );
}
```

## 5. Responsive Charts

```jsx
import { useChartResize } from './charts/hooks';

function ResponsiveChart() {
  const { containerRef, dimensions } = useChartResize();

  return (
    <div ref={containerRef} style={{ width: '100%', height: '400px' }}>
      <EvaluationCircles
        sectors={sectors}
        config={{ centerRadius: dimensions.width / 10 }}
      />
    </div>
  );
}
```

## Configuration Options

### Evaluation Circles Config
```javascript
{
  centerRadius: 60,           // Radius of center circle
  layerCount: 5,             // Number of arc layers (1-5)
  layerThickness: 30,        // Thickness of each layer
  layerGap: 2,               // Gap between layers
  maxValue: 5,               // Maximum sector value
  showLabels: true,          // Show sector labels
  showCenter: true,          // Show center text
  palette: 'vibrant',        // Color palette
  enableInteraction: true,   // Enable hover/click
  enableCustomization: true, // Show add/remove buttons
  title: '',                 // Chart title
}
```

### Standard Chart Config
```javascript
{
  title: '',                 // Chart title
  showLegend: true,          // Show legend
  showLabels: true,          // Show labels
  donut: false,              // Donut style (pie only)
  smooth: true,              // Smooth curves (line only)
  fill: true,                // Fill area (line only)
  horizontal: false,         // Horizontal bars (bar only)
  stacked: false,            // Stacked mode (bar only)
  showGrid: true,            // Show grid lines
}
```

## Available Color Palettes

- `vibrant` - Bright, energetic
- `professional` - Corporate
- `pastel` - Soft, gentle
- `ocean` - Blues and aquas
- `sunset` - Warm colors

## Available Themes

- `light` - White background
- `dark` - Dark mode
- `blue` - Blue tinted
- `green` - Nature inspired
- `purple` - Royal purple

## Events & Callbacks

```javascript
// Evaluation Circles
onSectorsChange={(sectors) => console.log(sectors)}

// Chart Editor
onConfigChange={(config) => console.log(config)}
```

## Demo Component

See `ChartShowcase.jsx` for a complete working example with all chart types!

```bash
# To run the showcase
import ChartShowcase from './charts/ChartShowcase';

<ChartShowcase />
```

---

For complete documentation, see `README.md`
For implementation details, see `IMPLEMENTATION_SUMMARY.md`
