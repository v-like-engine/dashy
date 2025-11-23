import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalTitle,
  CloseButton,
  FormGroup,
  Label,
  Input,
  TextArea,
  ColorInput,
  SliderContainer,
  Slider,
  ValueDisplay,
  ButtonGroup,
  Button,
} from './EvaluationCircles.styles';

/**
 * SectorModal - Modal for editing sector details
 */
const SectorModal = ({ sector, maxValue, onClose, onSave }) => {
  const [name, setName] = useState(sector.name);
  const [value, setValue] = useState(sector.value);
  const [color, setColor] = useState(sector.color);
  const [description, setDescription] = useState(sector.description || '');

  const handleSave = () => {
    onSave({
      name,
      value: parseFloat(value),
      color,
      description,
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'Enter' && e.ctrlKey) {
      handleSave();
    }
  };

  return (
    <ModalOverlay
      as={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <ModalContent
        as={motion.div}
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <ModalHeader>
          <ModalTitle>Edit Sector</ModalTitle>
          <CloseButton onClick={onClose}>&times;</CloseButton>
        </ModalHeader>

        <FormGroup>
          <Label>Name</Label>
          <Input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Mathematics"
            autoFocus
          />
        </FormGroup>

        <FormGroup>
          <Label>Value (0 - {maxValue})</Label>
          <SliderContainer>
            <Slider
              type="range"
              min="0"
              max={maxValue}
              step="0.5"
              value={value}
              color={color}
              onChange={(e) => setValue(parseFloat(e.target.value))}
            />
            <ValueDisplay color={color}>{value}</ValueDisplay>
          </SliderContainer>
        </FormGroup>

        <FormGroup>
          <Label>Color</Label>
          <ColorInput
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </FormGroup>

        <FormGroup>
          <Label>Description (Optional)</Label>
          <TextArea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add notes or details about this sector..."
          />
        </FormGroup>

        <ButtonGroup>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </ButtonGroup>
      </ModalContent>
    </ModalOverlay>
  );
};

export default SectorModal;
