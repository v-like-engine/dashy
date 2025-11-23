# Dashy - Evaluation Circles Dashboard

## Overview

Dashy is a minimalistic yet juicy dashboard creation application featuring **Evaluation Circles** - our unique circular sector diagrams with multi-layer evaluation capabilities. Perfect for skill assessments, performance metrics, and multi-dimensional data analysis.

## Key Features

### Evaluation Circles (USP)
Our flagship feature that sets Dashy apart:
- Circular diagrams with customizable sectors
- Multi-layer evaluation system (center + arc layers)
- Interactive hover effects and descriptions
- Beautiful animations and professional styling
- Perfect for skill assessments and performance visualization

### Standard Charts
- Pie/Donut charts
- Line graphs
- Bar/Column charts
- All with premium aesthetic matching evaluation circles

### Advanced Grid System
- Dotted grid canvas for precise placement
- Movable and scalable diagrams
- Magnetic alignment to grid dots
- Smooth drag & drop interface

### Data Management
- Import from Excel, CSV, TSV files
- Database connections (MongoDB, MariaDB, PostgreSQL, MySQL)
- Built-in table creator and editor
- Data preview blocks

### Export & Save
- Save workspace as project file
- Export as high-quality PDF
- Export as PNG/image
- Continue work later with full state restoration

### Themes
- Light theme (default)
- Dark theme
- 3 colorful custom themes
- Smooth theme transitions
- All charts remain visible on all themes

### Authentication
- Secure user accounts with JWT
- Session management
- Profile customization

## Quick Links

- [Architecture Overview](./architecture.md)
- [Setup & Installation](./setup.md)
- [User Guide](./user-guide.md)
- [Development Guide](./development.md)
- [Testing Guide](./testing.md)

## Component Documentation

- [Evaluation Circles](./components/evaluation-circles.md) - Deep dive into our USP feature
- [Grid System](./components/grid-system.md)
- [Data Import](./components/data-import.md)
- [Authentication](./components/auth.md)
- [Themes](./components/themes.md)

## API Documentation

- [Data API](./api/data-api.md)
- [Block API](./api/block-api.md)

## Technology Stack

- **Frontend**: React 18.2
- **Data Visualization**: D3.js, Chart.js
- **File Processing**: xlsx, papaparse
- **Database**: mongodb, mysql2, pg
- **Authentication**: JWT, bcryptjs
- **Styling**: styled-components
- **Animations**: framer-motion
- **Grid**: react-grid-layout
- **Export**: jspdf, html2canvas

## Development Team

This project is developed by 5 specialized agents:

1. **Agent 1**: Authentication, UI/UX, Grid System, Export
2. **Agent 2**: Data Import & Table Management
3. **Agent 3**: Evaluation Circles & Charts (Core Feature)
4. **Agent 4**: Design, Themes & Animations
5. **Agent 5**: Testing, Documentation & Quality Assurance

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Build for production
npm run build
```

## Support

For issues, questions, or contributions, please refer to our [Development Guide](./development.md).

## License

MIT License - see LICENSE file for details

---

Built with love using React, D3.js, and modern web technologies
