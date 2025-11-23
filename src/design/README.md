# Dashy Design System

A comprehensive, premium design system for the Dashy evaluation circles dashboard application.

## Overview

This design system provides everything you need to build beautiful, consistent, and accessible user interfaces:

- **5 Premium Themes**: Light, Dark, Cosmic, Sunset, and Ocean
- **Complete Component Library**: Buttons, inputs, modals, dropdowns, tooltips, cards, and panels
- **Rich Animation Library**: Smooth 60fps animations for all interactions
- **Visual Effects**: Gradients, glassmorphism, micro-interactions
- **Design Tokens**: Consistent spacing, colors, typography, shadows, and borders
- **Accessibility**: WCAG 2.1 AA compliant

## Quick Start

### 1. Wrap your app with ThemeProvider

```jsx
import { ThemeProvider } from './design';

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <YourApp />
    </ThemeProvider>
  );
}
```

### 2. Use components

```jsx
import { Button, Card, ThemeSwitcher } from './design';

function MyComponent() {
  return (
    <Card title="Welcome">
      <p>Hello, world!</p>
      <Button variant="primary">Click me</Button>
      <ThemeSwitcher />
    </Card>
  );
}
```

### 3. Access theme in styled components

```jsx
import styled from 'styled-components';
import { spacing, borderRadius } from './design';

const MyStyledComponent = styled.div`
  padding: ${spacing[4]};
  border-radius: ${borderRadius.lg};
  background: ${props => props.theme.background.primary};
  color: ${props => props.theme.text.primary};
`;
```

## Design System Structure

```
src/design/
├── system/          # Design tokens and foundations
│   ├── tokens.js    # Base design tokens
│   ├── colors.js    # Color palettes for all themes
│   ├── typography.js # Font system
│   ├── spacing.js   # Spacing and sizing scales
│   ├── shadows.js   # Shadow system
│   └── borders.js   # Border radius standards
│
├── themes/          # Theme management
│   ├── ThemeProvider.js  # Theme context provider
│   ├── ThemeSwitcher.js  # Theme switcher component
│   └── index.js
│
├── animations/      # Animation library
│   ├── sectorAnimations.js      # Evaluation circle animations
│   ├── hoverEffects.js           # Hover effects
│   ├── buttonAnimations.js      # Button animations
│   ├── dragDropAnimations.js    # Drag & drop feedback
│   ├── loadingAnimations.js     # Loading states
│   ├── pageTransitions.js       # Page transitions
│   └── index.js
│
├── components/      # UI component library
│   ├── Button.js    # Button component
│   ├── Input.js     # Input and ColorPicker
│   ├── Modal.js     # Modal and ConfirmModal
│   ├── Dropdown.js  # Dropdown and Select
│   ├── Tooltip.js   # Tooltip and InfoTooltip
│   ├── Card.js      # Card, StatCard, DashboardCard
│   ├── ToolPanel.js # ToolPanel and Sidebar
│   └── index.js
│
├── effects/         # Visual effects
│   ├── gradients.js          # Gradient utilities
│   ├── glassmorphism.js      # Frosted glass effects
│   ├── microInteractions.js  # Micro-interactions
│   ├── states.js             # Focus/disabled states
│   └── index.js
│
└── index.js         # Main export file
```

## Themes

### Available Themes

1. **Light Theme** - Clean, bright, professional
2. **Dark Theme** - Elegant dark mode, easy on the eyes
3. **Cosmic Theme** - Vibrant gradient purple-blue
4. **Sunset Theme** - Warm gradient orange-pink
5. **Ocean Theme** - Cool gradient teal-green

### Using Themes

```jsx
import { useTheme, THEME_KEYS } from './design';

function MyComponent() {
  const { currentTheme, setTheme, isDark, isFancy } = useTheme();

  return (
    <div>
      <p>Current theme: {currentTheme}</p>
      <button onClick={() => setTheme(THEME_KEYS.COSMIC)}>
        Switch to Cosmic
      </button>
    </div>
  );
}
```

### Theme Structure

Each theme provides:
- `primary` - Primary brand colors (50-900 scale)
- `accent` - Accent colors (50-900 scale)
- `success`, `warning`, `error` - Semantic colors
- `background` - Background colors (primary, secondary, tertiary, hover, elevated)
- `text` - Text colors (primary, secondary, tertiary, disabled, inverse)
- `border` - Border colors (light, medium, dark, focus)
- `surface` - Surface colors (white, light, medium, dark)

## Components

### Button

```jsx
import { Button } from './design';

// Variants: primary, secondary, outline, ghost, icon, fab
<Button variant="primary" size="medium">Click me</Button>
<Button variant="secondary" leftIcon={<Icon />}>With Icon</Button>
<Button variant="fab">+</Button>
```

### Input

```jsx
import { Input, ColorPicker } from './design';

<Input
  label="Email"
  type="email"
  placeholder="Enter your email"
  error="Invalid email"
  helperText="We'll never share your email"
/>

<ColorPicker
  label="Choose a color"
  value="#6366F1"
  onChange={(color) => console.log(color)}
/>
```

### Modal

```jsx
import { Modal, ConfirmModal } from './design';

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="My Modal"
  size="medium"
>
  Modal content goes here
</Modal>

<ConfirmModal
  isOpen={isConfirmOpen}
  onClose={() => setIsConfirmOpen(false)}
  onConfirm={handleConfirm}
  title="Delete Item"
  message="Are you sure you want to delete this item?"
/>
```

### Dropdown

```jsx
import { Dropdown } from './design';

<Dropdown
  options={[
    { label: 'Option 1', value: '1' },
    { label: 'Option 2', value: '2' },
    { divider: true },
    { label: 'Option 3', value: '3', icon: <Icon /> }
  ]}
  value={selectedValue}
  onChange={(option) => setSelectedValue(option.value)}
/>
```

### Tooltip

```jsx
import { Tooltip, InfoTooltip } from './design';

<Tooltip content="This is a helpful tooltip" position="top">
  <button>Hover me</button>
</Tooltip>

<InfoTooltip content="Additional information" />
```

### Card

```jsx
import { Card, StatCard, DashboardCard } from './design';

<Card
  title="Card Title"
  subtitle="Card subtitle"
  image="/image.jpg"
  footer={<Button>Action</Button>}
>
  Card content
</Card>

<StatCard
  label="Total Users"
  value="1,234"
  change={12.5}
  changeLabel="vs last month"
/>
```

### ToolPanel

```jsx
import { ToolPanel, Sidebar } from './design';

<ToolPanel
  title="Settings"
  collapsible
  closable
  onClose={() => console.log('closed')}
>
  Panel content
</ToolPanel>

<Sidebar
  title="Navigation"
  side="left"
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
>
  Sidebar content
</Sidebar>
```

## Animations

### Using Framer Motion Variants

```jsx
import { motion } from 'framer-motion';
import { sectorVariants, buttonHover } from './design';

<motion.div
  variants={sectorVariants}
  initial="initial"
  animate="enter"
  exit="exit"
>
  Animated content
</motion.div>

<motion.button
  variants={buttonHover}
  initial="rest"
  whileHover="hover"
  whileTap="tap"
>
  Animated button
</motion.button>
```

## Typography

### Font Families

- **Primary**: Inter (body text)
- **Heading**: Poppins (headings)
- **Mono**: JetBrains Mono (code/data)
- **Display**: Space Grotesk (hero sections)
- **UI**: Inter (buttons/controls)

### Using Type Styles

```jsx
import styled from 'styled-components';
import { typeStyles } from './design';

const Heading = styled.h1`
  ${typeStyles.h1};
`;

const Body = styled.p`
  ${typeStyles.bodyMedium};
`;
```

## Spacing

```jsx
import { spacing, semanticSpacing } from './design';

const Container = styled.div`
  padding: ${spacing[4]};           // 16px
  margin-bottom: ${spacing[6]};     // 24px
  gap: ${semanticSpacing.stack.md}; // 16px
`;
```

## Shadows

```jsx
import { shadows, elevatedShadows } from './design';

const Card = styled.div`
  box-shadow: ${shadows.md};

  &:hover {
    box-shadow: ${elevatedShadows.card.hover};
  }
`;
```

## Effects

### Gradients

```jsx
import { linearGradients, textGradients, applyTextGradient } from './design';

const GradientBackground = styled.div`
  background: ${linearGradients.cosmic};
`;

const GradientText = styled.h1`
  ${applyTextGradient(textGradients.rainbow)};
`;
```

### Glassmorphism

```jsx
import { glassEffect, frostedCard } from './design';

const GlassCard = styled.div`
  background: ${glassEffect.medium.background};
  backdrop-filter: ${glassEffect.medium.backdropFilter};
  border: ${glassEffect.medium.border};
  box-shadow: ${glassEffect.medium.boxShadow};
`;
```

### States

```jsx
import { interactiveStates } from './design';

const InteractiveButton = styled.button`
  ${interactiveStates()}
`;
```

## Design Principles

### 1. Minimalistic
- Remove clutter, focus on content
- Clean layouts with proper whitespace
- Simple, clear visual hierarchy

### 2. Juicy
- Delightful micro-interactions everywhere
- Smooth 60fps animations
- Satisfying feedback for all actions

### 3. Expensive
- Premium materials and effects
- Proper depth and elevation
- Professional, polished appearance

### 4. Cohesive
- Consistent visual language throughout
- Unified color palette
- Harmonious typography scale

### 5. Accessible
- WCAG 2.1 AA compliance
- Keyboard navigable
- Screen reader friendly
- Sufficient contrast ratios

## Color Contrast

All color combinations meet WCAG AA standards:
- Normal text: 4.5:1 contrast ratio
- Large text: 3:1 contrast ratio
- UI components: 3:1 contrast ratio

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Dependencies

- React 18.2.0+
- styled-components 6.1.8+
- framer-motion 10.16.16+

## Contributing

When adding to the design system:

1. **Follow naming conventions**: Use semantic, descriptive names
2. **Maintain consistency**: Use existing tokens and patterns
3. **Document everything**: Add JSDoc comments and examples
4. **Test accessibility**: Ensure WCAG compliance
5. **Test all themes**: Verify appearance in all 5 themes
6. **Optimize performance**: Keep animations at 60fps

## Examples

See the examples directory for complete usage examples:
- Basic dashboard layout
- Form with validation
- Data visualization
- Modal workflows
- Theme switching

## Support

For questions or issues with the design system:
1. Check this README
2. Review component source code
3. Contact Agent 4 (Design & Visual Experience Specialist)

---

**Made with ❤️ by Agent 4**
*Making everything look EXPENSIVE!*
