import styled from 'styled-components';

export const CircleContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 20px;
  box-sizing: border-box;
  min-height: 400px;
`;

export const ChartTitle = styled.h2`
  margin: 0 0 20px 0;
  font-size: 24px;
  font-weight: 600;
  color: ${(props) => props.theme?.text || '#2C3E50'};
  text-align: center;
`;

export const SvgContainer = styled.svg`
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  overflow: visible;
  flex: 1;
`;

export const CircleGroup = styled.g`
  transform-origin: center;
`;

export const CenterText = styled.text`
  font-size: 18px;
  font-weight: 600;
  user-select: none;
  pointer-events: none;
  transition: all 0.3s ease;
`;

export const SectorLabel = styled.text`
  font-size: 14px;
  font-weight: ${(props) => (props.isHovered ? '700' : '500')};
  user-select: none;
  pointer-events: none;
  transition: all 0.3s ease;
  filter: ${(props) => (props.isHovered ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' : 'none')};

  tspan {
    transition: all 0.3s ease;
  }
`;

export const RemoveButton = styled.circle`
  transition: all 0.2s ease;

  &:hover {
    r: 12;
    filter: brightness(0.9);
  }

  &:active {
    transform: scale(0.9);
  }
`;

export const ControlPanelContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 20px;
  justify-content: center;
  align-items: center;
`;

export const AddButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  font-size: 24px;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 16px rgba(102, 126, 234, 0.6);
  }

  &:active {
    transform: scale(0.95);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.3);
  }
`;

export const ControlText = styled.span`
  font-size: 14px;
  color: ${(props) => props.theme?.textSecondary || '#7F8C8D'};
  font-weight: 500;
`;

// Modal Styles
export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
`;

export const ModalContent = styled.div`
  background: ${(props) => props.theme?.surface || '#FFFFFF'};
  border-radius: 16px;
  padding: 32px;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  position: relative;
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

export const ModalTitle = styled.h3`
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  color: ${(props) => props.theme?.text || '#2C3E50'};
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 28px;
  color: ${(props) => props.theme?.textSecondary || '#7F8C8D'};
  cursor: pointer;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  transition: all 0.2s ease;

  &:hover {
    background: ${(props) => props.theme?.border || '#E0E0E0'};
    color: ${(props) => props.theme?.text || '#2C3E50'};
  }
`;

export const FormGroup = styled.div`
  margin-bottom: 20px;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
  color: ${(props) => props.theme?.text || '#2C3E50'};
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 2px solid ${(props) => props.theme?.border || '#E0E0E0'};
  border-radius: 8px;
  font-size: 16px;
  color: ${(props) => props.theme?.text || '#2C3E50'};
  background: ${(props) => props.theme?.background || '#FFFFFF'};
  transition: all 0.2s ease;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 2px solid ${(props) => props.theme?.border || '#E0E0E0'};
  border-radius: 8px;
  font-size: 16px;
  color: ${(props) => props.theme?.text || '#2C3E50'};
  background: ${(props) => props.theme?.background || '#FFFFFF'};
  resize: vertical;
  min-height: 100px;
  font-family: inherit;
  transition: all 0.2s ease;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

export const ColorInput = styled.input`
  width: 60px;
  height: 40px;
  border: 2px solid ${(props) => props.theme?.border || '#E0E0E0'};
  border-radius: 8px;
  cursor: pointer;
  padding: 4px;
  background: ${(props) => props.theme?.background || '#FFFFFF'};

  &::-webkit-color-swatch-wrapper {
    padding: 0;
  }

  &::-webkit-color-swatch {
    border: none;
    border-radius: 4px;
  }
`;

export const SliderContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const Slider = styled.input`
  flex: 1;
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(
    to right,
    ${(props) => props.theme?.border || '#E0E0E0'} 0%,
    ${(props) => props.color || '#667eea'} ${(props) => (props.value / props.max) * 100}%,
    ${(props) => props.theme?.border || '#E0E0E0'} ${(props) => (props.value / props.max) * 100}%
  );
  outline: none;
  -webkit-appearance: none;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: ${(props) => props.color || '#667eea'};
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    transition: all 0.2s ease;
  }

  &::-webkit-slider-thumb:hover {
    transform: scale(1.2);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }

  &::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: ${(props) => props.color || '#667eea'};
    cursor: pointer;
    border: none;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }
`;

export const ValueDisplay = styled.span`
  min-width: 40px;
  font-size: 18px;
  font-weight: 600;
  color: ${(props) => props.color || '#667eea'};
  text-align: center;
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 24px;
  justify-content: flex-end;
`;

export const Button = styled.button`
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  ${(props) =>
    props.variant === 'primary'
      ? `
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
    }
  `
      : `
    background: ${props.theme?.surface || '#F8F9FA'};
    color: ${props.theme?.text || '#2C3E50'};
    border: 2px solid ${props.theme?.border || '#E0E0E0'};

    &:hover {
      background: ${props.theme?.border || '#E0E0E0'};
    }
  `}

  &:active {
    transform: translateY(0);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.3);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
