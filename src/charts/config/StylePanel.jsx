import React from 'react';
import { motion } from 'framer-motion';
import {
  FormGroup,
  Label,
  ColorInput,
} from '../evaluation-circles/EvaluationCircles.styles';
import { PaletteGrid, PaletteOption, ToggleSwitch, ToggleLabel } from './ChartConfig.styles';
import { defaultPalettes } from '../utils/colorUtils';

/**
 * StylePanel - Configure chart appearance and styling
 */
const StylePanel = ({ chartType, style, onStyleChange, theme }) => {
  const palettes = Object.keys(defaultPalettes);

  const handleToggle = (key, value) => {
    onStyleChange({ [key]: value });
  };

  return (
    <div>
      {/* Color Palette Selection */}
      <FormGroup>
        <Label>Color Palette</Label>
        <PaletteGrid>
          {palettes.map((palette) => (
            <PaletteOption
              key={palette}
              as={motion.div}
              isSelected={style.palette === palette}
              onClick={() => onStyleChange({ palette })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div style={{ display: 'flex', gap: '2px', marginBottom: '8px' }}>
                {defaultPalettes[palette].slice(0, 5).map((color, i) => (
                  <div
                    key={i}
                    style={{
                      width: '20px',
                      height: '20px',
                      background: color,
                      borderRadius: '4px',
                    }}
                  />
                ))}
              </div>
              <div style={{ fontSize: '12px', textTransform: 'capitalize' }}>
                {palette}
              </div>
            </PaletteOption>
          ))}
        </PaletteGrid>
      </FormGroup>

      {/* Display Options */}
      <FormGroup>
        <Label>Display Options</Label>

        <ToggleLabel>
          <ToggleSwitch
            type="checkbox"
            checked={style.showLegend !== false}
            onChange={(e) => handleToggle('showLegend', e.target.checked)}
          />
          <span>Show Legend</span>
        </ToggleLabel>

        <ToggleLabel>
          <ToggleSwitch
            type="checkbox"
            checked={style.showLabels !== false}
            onChange={(e) => handleToggle('showLabels', e.target.checked)}
          />
          <span>Show Labels</span>
        </ToggleLabel>

        <ToggleLabel>
          <ToggleSwitch
            type="checkbox"
            checked={style.animation !== false}
            onChange={(e) => handleToggle('animation', e.target.checked)}
          />
          <span>Enable Animations</span>
        </ToggleLabel>
      </FormGroup>

      {/* Chart-specific options */}
      {chartType === 'line' && (
        <FormGroup>
          <Label>Line Chart Options</Label>

          <ToggleLabel>
            <ToggleSwitch
              type="checkbox"
              checked={style.smooth !== false}
              onChange={(e) => handleToggle('smooth', e.target.checked)}
            />
            <span>Smooth Curves</span>
          </ToggleLabel>

          <ToggleLabel>
            <ToggleSwitch
              type="checkbox"
              checked={style.fill !== false}
              onChange={(e) => handleToggle('fill', e.target.checked)}
            />
            <span>Fill Area</span>
          </ToggleLabel>

          <ToggleLabel>
            <ToggleSwitch
              type="checkbox"
              checked={style.showPoints !== false}
              onChange={(e) => handleToggle('showPoints', e.target.checked)}
            />
            <span>Show Data Points</span>
          </ToggleLabel>
        </FormGroup>
      )}

      {chartType === 'bar' && (
        <FormGroup>
          <Label>Bar Chart Options</Label>

          <ToggleLabel>
            <ToggleSwitch
              type="checkbox"
              checked={style.horizontal === true}
              onChange={(e) => handleToggle('horizontal', e.target.checked)}
            />
            <span>Horizontal Bars</span>
          </ToggleLabel>

          <ToggleLabel>
            <ToggleSwitch
              type="checkbox"
              checked={style.stacked === true}
              onChange={(e) => handleToggle('stacked', e.target.checked)}
            />
            <span>Stacked Bars</span>
          </ToggleLabel>
        </FormGroup>
      )}

      {(chartType === 'pie' || chartType === 'donut') && (
        <FormGroup>
          <Label>Pie Chart Options</Label>

          <ToggleLabel>
            <ToggleSwitch
              type="checkbox"
              checked={style.donut === true || chartType === 'donut'}
              onChange={(e) => handleToggle('donut', e.target.checked)}
            />
            <span>Donut Style</span>
          </ToggleLabel>
        </FormGroup>
      )}

      {chartType === 'evaluation-circles' && (
        <FormGroup>
          <Label>Evaluation Circles Options</Label>

          <ToggleLabel>
            <ToggleSwitch
              type="checkbox"
              checked={style.showCenter !== false}
              onChange={(e) => handleToggle('showCenter', e.target.checked)}
            />
            <span>Show Center Text</span>
          </ToggleLabel>

          <ToggleLabel>
            <ToggleSwitch
              type="checkbox"
              checked={style.enableCustomization !== false}
              onChange={(e) => handleToggle('enableCustomization', e.target.checked)}
            />
            <span>Allow Customization</span>
          </ToggleLabel>
        </FormGroup>
      )}

      {/* Grid Options (for line/bar charts) */}
      {(chartType === 'line' || chartType === 'bar' || chartType === 'column') && (
        <FormGroup>
          <Label>Grid Options</Label>

          <ToggleLabel>
            <ToggleSwitch
              type="checkbox"
              checked={style.showGrid !== false}
              onChange={(e) => handleToggle('showGrid', e.target.checked)}
            />
            <span>Show Grid Lines</span>
          </ToggleLabel>
        </FormGroup>
      )}
    </div>
  );
};

export default StylePanel;
