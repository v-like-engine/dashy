import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import BlockWrapper from './BlockWrapper';
import { useWorkspace } from '../export/WorkspaceContext';

const StatsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const FormulaSelector = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  color: #cccccc;
  font-size: 12px;
  font-weight: 600;
`;

const Select = styled.select`
  background: #3a3a3a;
  border: 1px solid #4a4a4a;
  color: #ffffff;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const Input = styled.input`
  background: #3a3a3a;
  border: 1px solid #4a4a4a;
  color: #ffffff;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const ResultDisplay = styled.div`
  background: rgba(52, 152, 219, 0.1);
  border: 1px solid #3498db;
  border-radius: 6px;
  padding: 15px;
  text-align: center;
`;

const ResultLabel = styled.div`
  color: #999;
  font-size: 12px;
  margin-bottom: 5px;
`;

const ResultValue = styled.div`
  color: #3498db;
  font-size: 24px;
  font-weight: bold;
`;

const ValuesList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
`;

const ValueChip = styled.div`
  background: #3a3a3a;
  border: 1px solid #4a4a4a;
  border-radius: 4px;
  padding: 5px 10px;
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 5px;

  button {
    background: transparent;
    border: none;
    color: #e74c3c;
    cursor: pointer;
    padding: 0;
    font-size: 14px;

    &:hover {
      color: #c0392b;
    }
  }
`;

function StatsBlock({ block }) {
  const { updateBlock } = useWorkspace();
  const [formula, setFormula] = useState(block.data?.formula || 'mean');
  const [values, setValues] = useState(block.data?.values || []);
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    setFormula(block.data?.formula || 'mean');
    setValues(block.data?.values || []);
  }, [block.data]);

  useEffect(() => {
    calculateResult();
  }, [formula, values]);

  const calculateResult = () => {
    if (values.length === 0) {
      setResult(null);
      return;
    }

    const numValues = values.map(v => parseFloat(v)).filter(v => !isNaN(v));

    if (numValues.length === 0) {
      setResult(null);
      return;
    }

    let calculated;
    switch (formula) {
      case 'mean':
        calculated = numValues.reduce((a, b) => a + b, 0) / numValues.length;
        break;
      case 'median':
        const sorted = [...numValues].sort((a, b) => a - b);
        const mid = Math.floor(sorted.length / 2);
        calculated = sorted.length % 2 === 0
          ? (sorted[mid - 1] + sorted[mid]) / 2
          : sorted[mid];
        break;
      case 'sum':
        calculated = numValues.reduce((a, b) => a + b, 0);
        break;
      case 'min':
        calculated = Math.min(...numValues);
        break;
      case 'max':
        calculated = Math.max(...numValues);
        break;
      case 'count':
        calculated = numValues.length;
        break;
      case 'stddev':
        const mean = numValues.reduce((a, b) => a + b, 0) / numValues.length;
        const variance = numValues.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / numValues.length;
        calculated = Math.sqrt(variance);
        break;
      default:
        calculated = 0;
    }

    setResult(calculated.toFixed(2));
  };

  const handleFormulaChange = (e) => {
    const newFormula = e.target.value;
    setFormula(newFormula);
    updateBlock(block.id, {
      data: { ...block.data, formula: newFormula, values }
    });
  };

  const handleAddValue = () => {
    if (inputValue.trim() !== '') {
      const newValues = [...values, inputValue];
      setValues(newValues);
      setInputValue('');
      updateBlock(block.id, {
        data: { ...block.data, formula, values: newValues }
      });
    }
  };

  const handleRemoveValue = (index) => {
    const newValues = values.filter((_, i) => i !== index);
    setValues(newValues);
    updateBlock(block.id, {
      data: { ...block.data, formula, values: newValues }
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddValue();
    }
  };

  return (
    <BlockWrapper block={block} title="Statistics Block">
      <StatsContainer>
        <FormulaSelector>
          <Label>Formula</Label>
          <Select value={formula} onChange={handleFormulaChange}>
            <option value="mean">Mean (Average)</option>
            <option value="median">Median</option>
            <option value="sum">Sum</option>
            <option value="min">Minimum</option>
            <option value="max">Maximum</option>
            <option value="count">Count</option>
            <option value="stddev">Standard Deviation</option>
          </Select>
        </FormulaSelector>

        <div>
          <Label>Add Values</Label>
          <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
            <Input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter a number"
            />
            <button
              onClick={handleAddValue}
              style={{
                background: '#3498db',
                border: 'none',
                color: '#ffffff',
                padding: '8px 16px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Add
            </button>
          </div>
        </div>

        {values.length > 0 && (
          <div>
            <Label>Values ({values.length})</Label>
            <ValuesList>
              {values.map((value, index) => (
                <ValueChip key={index}>
                  {value}
                  <button onClick={() => handleRemoveValue(index)}>×</button>
                </ValueChip>
              ))}
            </ValuesList>
          </div>
        )}

        {result !== null && (
          <ResultDisplay>
            <ResultLabel>{formula.toUpperCase()}</ResultLabel>
            <ResultValue>{result}</ResultValue>
          </ResultDisplay>
        )}
      </StatsContainer>
    </BlockWrapper>
  );
}

export default StatsBlock;
