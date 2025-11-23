import React from 'react';
import TextBlock from '../blocks/TextBlock';
import StatsBlock from '../blocks/StatsBlock';
import MathBlock from '../blocks/MathBlock';

function BlockRenderer({ block }) {
  const renderBlock = () => {
    switch (block.type) {
      case 'text':
        return <TextBlock block={block} />;
      case 'stats':
        return <StatsBlock block={block} />;
      case 'math':
        return <MathBlock block={block} />;
      default:
        return null;
    }
  };

  return renderBlock();
}

export default BlockRenderer;
