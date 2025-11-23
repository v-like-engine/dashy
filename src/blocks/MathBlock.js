import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import BlockWrapper from './BlockWrapper';
import { useWorkspace } from '../export/WorkspaceContext';

const MathContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const Label = styled.label`
  color: #cccccc;
  font-size: 12px;
  font-weight: 600;
`;

const Input = styled.input`
  background: #3a3a3a;
  border: 1px solid #4a4a4a;
  color: #ffffff;
  padding: 12px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-family: 'Courier New', monospace;

  &:focus {
    outline: none;
    border-color: #3498db;
  }

  &::placeholder {
    color: #666;
  }
`;

const ResultDisplay = styled.div`
  background: rgba(52, 152, 219, 0.1);
  border: 1px solid #3498db;
  border-radius: 6px;
  padding: 20px;
  text-align: center;
`;

const ResultLabel = styled.div`
  color: #999;
  font-size: 12px;
  margin-bottom: 8px;
`;

const ResultValue = styled.div`
  color: #3498db;
  font-size: 28px;
  font-weight: bold;
  font-family: 'Courier New', monospace;
`;

const ErrorDisplay = styled.div`
  background: rgba(231, 76, 60, 0.1);
  border: 1px solid #e74c3c;
  border-radius: 6px;
  padding: 12px;
  color: #e74c3c;
  font-size: 12px;
`;

const ButtonGroup = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-top: 10px;
`;

const OperatorButton = styled.button`
  background: #3a3a3a;
  border: 1px solid #4a4a4a;
  color: #ffffff;
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  transition: all 0.2s ease;

  &:hover {
    background: #4a4a4a;
    border-color: #3498db;
  }

  &:active {
    transform: scale(0.95);
  }
`;

const ExamplesList = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
  padding: 10px;
  font-size: 11px;
  color: #999;

  div {
    margin: 4px 0;
    font-family: 'Courier New', monospace;
  }
`;

function MathBlock({ block }) {
  const { updateBlock } = useWorkspace();
  const [expression, setExpression] = useState(block.data?.expression || '');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setExpression(block.data?.expression || '');
  }, [block.data]);

  useEffect(() => {
    evaluateExpression(expression);
  }, [expression]);

  const evaluateExpression = (expr) => {
    if (!expr.trim()) {
      setResult(null);
      setError(null);
      return;
    }

    try {
      // Create a safe evaluation context
      // In a production app, you'd want a more robust math parser
      const safeExpr = expr
        .replace(/\^/g, '**') // Convert ^ to **
        .replace(/×/g, '*')   // Convert × to *
        .replace(/÷/g, '/')   // Convert ÷ to /
        .replace(/π/g, Math.PI.toString())
        .replace(/e(?![0-9])/g, Math.E.toString());

      // Validate that the expression only contains safe characters
      if (!/^[\d\s+\-*/.()^%]+$/.test(safeExpr)) {
        // Check for math functions
        const mathExpr = safeExpr
          .replace(/sqrt\(/g, 'Math.sqrt(')
          .replace(/sin\(/g, 'Math.sin(')
          .replace(/cos\(/g, 'Math.cos(')
          .replace(/tan\(/g, 'Math.tan(')
          .replace(/abs\(/g, 'Math.abs(')
          .replace(/log\(/g, 'Math.log(')
          .replace(/pow\(/g, 'Math.pow(')
          .replace(/floor\(/g, 'Math.floor(')
          .replace(/ceil\(/g, 'Math.ceil(')
          .replace(/round\(/g, 'Math.round(');

        const calculated = Function(`"use strict"; return (${mathExpr})`)();
        setResult(calculated);
        setError(null);
      } else {
        const calculated = Function(`"use strict"; return (${safeExpr})`)();
        setResult(calculated);
        setError(null);
      }
    } catch (e) {
      setResult(null);
      setError('Invalid expression');
    }
  };

  const handleExpressionChange = (e) => {
    const newExpression = e.target.value;
    setExpression(newExpression);
    updateBlock(block.id, {
      data: { ...block.data, expression: newExpression }
    });
  };

  const insertOperator = (operator) => {
    const newExpression = expression + operator;
    setExpression(newExpression);
    updateBlock(block.id, {
      data: { ...block.data, expression: newExpression }
    });
  };

  const clearExpression = () => {
    setExpression('');
    updateBlock(block.id, {
      data: { ...block.data, expression: '' }
    });
  };

  return (
    <BlockWrapper block={block} title="Math Block" minHeight={350}>
      <MathContainer>
        <div>
          <Label>Expression</Label>
          <Input
            type="text"
            value={expression}
            onChange={handleExpressionChange}
            placeholder="e.g., 2 + 2 * 3"
          />
        </div>

        <ButtonGroup>
          <OperatorButton onClick={() => insertOperator('+')}>+</OperatorButton>
          <OperatorButton onClick={() => insertOperator('-')}>-</OperatorButton>
          <OperatorButton onClick={() => insertOperator('*')}>×</OperatorButton>
          <OperatorButton onClick={() => insertOperator('/')}>÷</OperatorButton>
          <OperatorButton onClick={() => insertOperator('(')}>(</OperatorButton>
          <OperatorButton onClick={() => insertOperator(')')}>)</OperatorButton>
          <OperatorButton onClick={() => insertOperator('^')}>^</OperatorButton>
          <OperatorButton onClick={() => insertOperator('%')}>%</OperatorButton>
          <OperatorButton onClick={() => insertOperator('sqrt(')}>√</OperatorButton>
          <OperatorButton onClick={() => insertOperator('π')}>π</OperatorButton>
          <OperatorButton onClick={() => insertOperator('e')}>e</OperatorButton>
          <OperatorButton onClick={clearExpression}>C</OperatorButton>
        </ButtonGroup>

        {error && <ErrorDisplay>{error}</ErrorDisplay>}

        {result !== null && !error && (
          <ResultDisplay>
            <ResultLabel>RESULT</ResultLabel>
            <ResultValue>
              {typeof result === 'number' ? result.toFixed(6).replace(/\.?0+$/, '') : result}
            </ResultValue>
          </ResultDisplay>
        )}

        <ExamplesList>
          <strong>Examples:</strong>
          <div>• 2 + 2 * 3 = 8</div>
          <div>• sqrt(16) = 4</div>
          <div>• sin(π/2) = 1</div>
          <div>• pow(2, 3) = 8</div>
        </ExamplesList>
      </MathContainer>
    </BlockWrapper>
  );
}

export default MathBlock;
