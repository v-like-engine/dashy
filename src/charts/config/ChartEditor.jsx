import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  EditorContainer,
  EditorPanel,
  EditorHeader,
  EditorTitle,
  ToggleButton,
  EditorContent,
  Section,
  SectionTitle,
  FormRow,
} from './ChartConfig.styles';
import {
  FormGroup,
  Label,
  Input,
  Button,
  ButtonGroup,
} from '../evaluation-circles/EvaluationCircles.styles';
import ChartTypeSelector from './ChartTypeSelector';
import DataBindingPanel from './DataBindingPanel';
import StylePanel from './StylePanel';

/**
 * ChartEditor - Main chart configuration UI
 * Allows users to customize charts, bind data, and configure appearance
 *
 * @param {Object} props
 * @param {Object} props.chartConfig - Current chart configuration
 * @param {Function} props.onConfigChange - Callback when config changes
 * @param {Array} props.availableData - Available data sources from Agent 2
 * @param {Object} props.theme - Current theme
 */
const ChartEditor = ({
  chartConfig = {},
  onConfigChange,
  availableData = [],
  theme = {},
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('type');

  const defaultConfig = {
    type: 'evaluation-circles',
    title: '',
    dataSource: null,
    style: {
      palette: 'vibrant',
      showLegend: true,
      showLabels: true,
      animation: true,
    },
    ...chartConfig,
  };

  const [config, setConfig] = useState(defaultConfig);

  const handleConfigUpdate = (updates) => {
    const newConfig = { ...config, ...updates };
    setConfig(newConfig);
    if (onConfigChange) {
      onConfigChange(newConfig);
    }
  };

  const handleStyleUpdate = (styleUpdates) => {
    handleConfigUpdate({
      style: { ...config.style, ...styleUpdates },
    });
  };

  const tabs = [
    { id: 'type', label: 'Chart Type' },
    { id: 'data', label: 'Data Binding' },
    { id: 'style', label: 'Style' },
  ];

  return (
    <EditorContainer>
      <ToggleButton
        as={motion.button}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? '✕ Close Editor' : '⚙ Configure Chart'}
      </ToggleButton>

      <AnimatePresence>
        {isOpen && (
          <EditorPanel
            as={motion.div}
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <EditorHeader>
              <EditorTitle>Chart Editor</EditorTitle>
            </EditorHeader>

            {/* Tab Navigation */}
            <div style={{ display: 'flex', gap: '8px', padding: '0 16px', marginBottom: '16px' }}>
              {tabs.map((tab) => (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? 'primary' : 'secondary'}
                  onClick={() => setActiveTab(tab.id)}
                  style={{ flex: 1, padding: '8px 16px', fontSize: '14px' }}
                >
                  {tab.label}
                </Button>
              ))}
            </div>

            <EditorContent>
              {/* Chart Type Tab */}
              {activeTab === 'type' && (
                <Section
                  as={motion.div}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                >
                  <SectionTitle>Select Chart Type</SectionTitle>
                  <ChartTypeSelector
                    selectedType={config.type}
                    onTypeSelect={(type) => handleConfigUpdate({ type })}
                    theme={theme}
                  />

                  <FormGroup style={{ marginTop: '20px' }}>
                    <Label>Chart Title</Label>
                    <Input
                      type="text"
                      value={config.title}
                      onChange={(e) => handleConfigUpdate({ title: e.target.value })}
                      placeholder="Enter chart title..."
                    />
                  </FormGroup>
                </Section>
              )}

              {/* Data Binding Tab */}
              {activeTab === 'data' && (
                <Section
                  as={motion.div}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                >
                  <SectionTitle>Bind Data Source</SectionTitle>
                  <DataBindingPanel
                    chartType={config.type}
                    dataSource={config.dataSource}
                    availableData={availableData}
                    onDataSourceChange={(dataSource) =>
                      handleConfigUpdate({ dataSource })
                    }
                    theme={theme}
                  />
                </Section>
              )}

              {/* Style Tab */}
              {activeTab === 'style' && (
                <Section
                  as={motion.div}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                >
                  <SectionTitle>Customize Appearance</SectionTitle>
                  <StylePanel
                    chartType={config.type}
                    style={config.style}
                    onStyleChange={handleStyleUpdate}
                    theme={theme}
                  />
                </Section>
              )}
            </EditorContent>
          </EditorPanel>
        )}
      </AnimatePresence>
    </EditorContainer>
  );
};

export default ChartEditor;
