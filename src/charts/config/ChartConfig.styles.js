import styled from 'styled-components';

export const EditorContainer = styled.div`
  position: relative;
`;

export const ToggleButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.3);
  }
`;

export const EditorPanel = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 320px;
  height: 100vh;
  background: ${(props) => props.theme?.surface || '#FFFFFF'};
  box-shadow: 4px 0 20px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

export const EditorHeader = styled.div`
  padding: 20px;
  border-bottom: 2px solid ${(props) => props.theme?.border || '#E0E0E0'};
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

export const EditorTitle = styled.h3`
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: white;
`;

export const EditorContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px;
`;

export const Section = styled.div`
  margin-bottom: 24px;
`;

export const SectionTitle = styled.h4`
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: ${(props) => props.theme?.text || '#2C3E50'};
`;

export const FormRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

// Chart Type Selector Styles
export const ChartTypeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
`;

export const ChartTypeCard = styled.div`
  padding: 16px;
  border: 2px solid ${(props) => (props.isSelected ? '#667eea' : props.theme?.border || '#E0E0E0')};
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  background: ${(props) => (props.isSelected ? 'rgba(102, 126, 234, 0.1)' : 'transparent')};

  &:hover {
    border-color: #667eea;
    background: rgba(102, 126, 234, 0.05);
  }
`;

export const ChartIcon = styled.div`
  font-size: 36px;
  margin-bottom: 8px;
`;

export const ChartTypeName = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: ${(props) => props.theme?.text || '#2C3E50'};
`;

// Data Binding Styles
export const DataSourceList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const DataSourceItem = styled.div`
  padding: 12px;
  border: 2px solid ${(props) => (props.isSelected ? '#667eea' : props.theme?.border || '#E0E0E0')};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: ${(props) => (props.isSelected ? 'rgba(102, 126, 234, 0.1)' : 'transparent')};

  &:hover {
    border-color: #667eea;
    background: rgba(102, 126, 234, 0.05);
  }
`;

export const DataSourceName = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: ${(props) => props.theme?.text || '#2C3E50'};
  margin-bottom: 4px;
`;

export const DataSourceType = styled.div`
  display: inline-block;
  padding: 2px 8px;
  background: ${(props) => props.theme?.border || '#E0E0E0'};
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  color: ${(props) => props.theme?.textSecondary || '#7F8C8D'};
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: ${(props) => props.theme?.textSecondary || '#7F8C8D'};
`;

// Style Panel Styles
export const PaletteGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 16px;
`;

export const PaletteOption = styled.div`
  padding: 12px;
  border: 2px solid ${(props) => (props.isSelected ? '#667eea' : props.theme?.border || '#E0E0E0')};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: ${(props) => (props.isSelected ? 'rgba(102, 126, 234, 0.1)' : 'transparent')};

  &:hover {
    border-color: #667eea;
    background: rgba(102, 126, 234, 0.05);
  }
`;

export const ToggleLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  font-size: 14px;
  color: ${(props) => props.theme?.text || '#2C3E50'};
  cursor: pointer;
  user-select: none;

  &:hover {
    color: #667eea;
  }
`;

export const ToggleSwitch = styled.input`
  appearance: none;
  width: 44px;
  height: 24px;
  background: ${(props) => (props.checked ? '#667eea' : props.theme?.border || '#E0E0E0')};
  border-radius: 12px;
  position: relative;
  cursor: pointer;
  transition: all 0.3s ease;

  &::after {
    content: '';
    position: absolute;
    top: 2px;
    left: ${(props) => (props.checked ? '22px' : '2px')};
    width: 20px;
    height: 20px;
    background: white;
    border-radius: 50%;
    transition: all 0.3s ease;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  }

  &:hover {
    background: ${(props) => (props.checked ? '#764ba2' : '#D0D0D0')};
  }
`;
