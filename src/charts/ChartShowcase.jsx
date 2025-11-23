import React, { useState } from 'react';
import styled from 'styled-components';
import { EvaluationCircles } from './evaluation-circles';
import { PieChart, LineChart, BarChart } from './standard';
import { ChartEditor } from './config';
import { useChartTheme } from './hooks';

/**
 * ChartShowcase - Demo component showcasing all chart types
 * This demonstrates the full capabilities of the charts system
 */
const ChartShowcase = () => {
  const [themeName, setThemeName] = useState('light');
  const { theme, chartColors } = useChartTheme(themeName);

  // Sample data for Evaluation Circles
  const [evaluationData, setEvaluationData] = useState([
    { id: 1, name: 'Mathematics', value: 4.5, color: '#FF6B6B', description: 'Strong in algebra and calculus' },
    { id: 2, name: 'Physics', value: 3.5, color: '#4ECDC4', description: 'Good understanding of mechanics' },
    { id: 3, name: 'Programming', value: 5, color: '#45B7D1', description: 'Expert in React and JavaScript' },
    { id: 4, name: 'Design', value: 4, color: '#FFA07A', description: 'UI/UX design skills' },
    { id: 5, name: 'Communication', value: 3, color: '#98D8C8', description: 'Clear written and verbal' },
    { id: 6, name: 'Leadership', value: 4, color: '#F7DC6F', description: 'Team management experience' },
  ]);

  // Sample data for Pie Chart
  const pieData = [
    { label: 'Sales', value: 300, color: '#FF6B6B' },
    { label: 'Marketing', value: 200, color: '#4ECDC4' },
    { label: 'Development', value: 250, color: '#45B7D1' },
    { label: 'Operations', value: 150, color: '#FFA07A' },
  ];

  // Sample data for Line Chart
  const lineData = {
    datasets: [
      {
        label: 'Revenue',
        data: [30, 45, 40, 60, 55, 70, 65, 80, 75, 90, 95, 100],
        color: '#45B7D1',
      },
      {
        label: 'Expenses',
        data: [20, 25, 30, 35, 40, 45, 50, 48, 52, 55, 58, 60],
        color: '#FF6B6B',
      },
    ],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  };

  // Sample data for Bar Chart
  const barData = {
    datasets: [
      {
        label: 'Q1 2024',
        data: [65, 59, 80, 81, 56, 55],
        color: '#4ECDC4',
      },
      {
        label: 'Q4 2023',
        data: [48, 52, 70, 75, 50, 48],
        color: '#98D8C8',
      },
    ],
    labels: ['Product A', 'Product B', 'Product C', 'Product D', 'Product E', 'Product F'],
  };

  const themes = ['light', 'dark', 'blue', 'green', 'purple'];

  return (
    <ShowcaseContainer>
      <Header>
        <Title>Charts & Visualization Showcase</Title>
        <ThemeSelector>
          <label>Theme: </label>
          <select value={themeName} onChange={(e) => setThemeName(e.target.value)}>
            {themes.map((t) => (
              <option key={t} value={t}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </option>
            ))}
          </select>
        </ThemeSelector>
      </Header>

      <Section>
        <SectionHeader>
          <SectionTitle>⭐ Evaluation Circles - The Star Feature!</SectionTitle>
          <SectionDescription>
            A beautiful circular sector diagram with customizable sectors and layers.
            Hover over sectors to see effects, click to edit, use the + button to add more.
          </SectionDescription>
        </SectionHeader>
        <ChartCard theme={theme}>
          <EvaluationCircles
            sectors={evaluationData}
            onSectorsChange={setEvaluationData}
            config={{
              centerRadius: 60,
              layerCount: 5,
              maxValue: 5,
              showLabels: true,
              showCenter: true,
              palette: 'vibrant',
              enableInteraction: true,
              enableCustomization: true,
              title: 'Skills Assessment',
            }}
            theme={theme}
          />
        </ChartCard>
      </Section>

      <GridSection>
        <Section>
          <SectionHeader>
            <SectionTitle>📊 Pie Chart</SectionTitle>
            <SectionDescription>Beautiful donut chart with smooth animations</SectionDescription>
          </SectionHeader>
          <ChartCard theme={theme} height="400px">
            <PieChart
              data={pieData}
              config={{
                title: 'Budget Distribution',
                donut: true,
                showLegend: true,
              }}
              theme={theme}
            />
          </ChartCard>
        </Section>

        <Section>
          <SectionHeader>
            <SectionTitle>📈 Line Chart</SectionTitle>
            <SectionDescription>Smooth curves with area fills</SectionDescription>
          </SectionHeader>
          <ChartCard theme={theme} height="400px">
            <LineChart
              datasets={lineData.datasets}
              labels={lineData.labels}
              config={{
                title: 'Financial Overview',
                smooth: true,
                fill: true,
                showGrid: true,
              }}
              theme={theme}
            />
          </ChartCard>
        </Section>
      </GridSection>

      <Section>
        <SectionHeader>
          <SectionTitle>📊 Bar Chart</SectionTitle>
          <SectionDescription>Elegant bar chart with rounded corners</SectionDescription>
        </SectionHeader>
        <ChartCard theme={theme} height="400px">
          <BarChart
            datasets={barData.datasets}
            labels={barData.labels}
            config={{
              title: 'Quarterly Sales Comparison',
              showLegend: true,
              showGrid: true,
            }}
            theme={theme}
          />
        </ChartCard>
      </Section>

      <Footer>
        <p>All charts are responsive, theme-aware, and export-ready!</p>
        <p>Built with React, D3.js, Chart.js, Framer Motion, and Styled Components</p>
      </Footer>
    </ShowcaseContainer>
  );
};

// Styled Components
const ShowcaseContainer = styled.div`
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  flex-wrap: wrap;
  gap: 20px;
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: #2C3E50;
  margin: 0;
`;

const ThemeSelector = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;

  select {
    padding: 8px 16px;
    border-radius: 8px;
    border: 2px solid #E0E0E0;
    font-size: 16px;
    cursor: pointer;
    background: white;

    &:focus {
      outline: none;
      border-color: #667eea;
    }
  }
`;

const Section = styled.div`
  margin-bottom: 60px;
`;

const GridSection = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 40px;
  margin-bottom: 60px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SectionHeader = styled.div`
  margin-bottom: 20px;
`;

const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  color: #2C3E50;
  margin: 0 0 8px 0;
`;

const SectionDescription = styled.p`
  font-size: 14px;
  color: #7F8C8D;
  margin: 0;
`;

const ChartCard = styled.div`
  background: ${(props) => props.theme?.surface || '#FFFFFF'};
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  min-height: ${(props) => props.height || '600px'};
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  }
`;

const Footer = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: #7F8C8D;
  border-top: 2px solid #E0E0E0;
  margin-top: 60px;

  p {
    margin: 8px 0;
    font-size: 14px;
  }
`;

export default ChartShowcase;
