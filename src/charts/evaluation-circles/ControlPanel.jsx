import React from 'react';
import { motion } from 'framer-motion';
import {
  ControlPanelContainer,
  AddButton,
  ControlText,
} from './EvaluationCircles.styles';

/**
 * ControlPanel - Controls for adding/removing sectors
 */
const ControlPanel = ({ onAddSector, canRemove }) => {
  return (
    <ControlPanelContainer
      as={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <ControlText>
        {canRemove ? 'Click sectors to edit • Hover to remove' : 'Click sectors to edit'}
      </ControlText>

      <AddButton
        as={motion.button}
        onClick={onAddSector}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Add sector"
      >
        +
      </AddButton>
    </ControlPanelContainer>
  );
};

export default ControlPanel;
