import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useWorkspace } from '../export/WorkspaceContext';
import { getMagneticSnapPoint } from '../grid/gridUtils';

const BlockContainer = styled(motion.div)`
  position: absolute;
  background: rgba(42, 42, 42, 0.95);
  border: 2px solid ${props => props.$selected ? '#3498db' : '#3a3a3a'};
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  pointer-events: all;
  cursor: ${props => props.$isDragging ? 'grabbing' : 'grab'};
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${props => props.$selected ? '#3498db' : '#4a4a4a'};
  }
`;

const BlockHeader = styled.div`
  background: #2a2a2a;
  padding: 8px 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: grab;
  user-select: none;

  &:active {
    cursor: grabbing;
  }
`;

const BlockTitle = styled.div`
  color: #cccccc;
  font-size: 14px;
  font-weight: 600;
`;

const BlockActions = styled.div`
  display: flex;
  gap: 5px;
`;

const ActionButton = styled.button`
  background: transparent;
  border: none;
  color: #999;
  cursor: pointer;
  padding: 4px 8px;
  font-size: 16px;
  transition: color 0.2s ease;

  &:hover {
    color: ${props => props.$danger ? '#e74c3c' : '#3498db'};
  }
`;

const BlockContent = styled.div`
  padding: 15px;
  color: #ffffff;
  overflow: auto;
  max-height: calc(100% - 40px);
`;

const ResizeHandle = styled.div`
  position: absolute;
  width: 12px;
  height: 12px;
  background: #3498db;
  border-radius: 2px;
  cursor: nwse-resize;
  right: 2px;
  bottom: 2px;
  opacity: 0.6;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 1;
  }
`;

function BlockWrapper({ block, title, children, minWidth = 200, minHeight = 150 }) {
  const { updateBlock, deleteBlock, selectedBlock, setSelectedBlock, grid } = useWorkspace();
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, blockX: 0, blockY: 0 });
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const blockRef = useRef(null);

  const isSelected = selectedBlock === block.id;

  const handleHeaderMouseDown = (e) => {
    if (e.target.tagName === 'BUTTON') return;

    e.preventDefault();
    e.stopPropagation();

    setSelectedBlock(block.id);
    setIsDragging(true);
    setDragStart({
      x: e.clientX,
      y: e.clientY,
      blockX: block.x,
      blockY: block.y
    });
  };

  const handleResizeMouseDown = (e) => {
    e.preventDefault();
    e.stopPropagation();

    setIsResizing(true);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: block.width,
      height: block.height
    });
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      const deltaX = (e.clientX - dragStart.x) / grid.zoom;
      const deltaY = (e.clientY - dragStart.y) / grid.zoom;

      let newX = dragStart.blockX + deltaX;
      let newY = dragStart.blockY + deltaY;

      // Apply magnetic snap to grid
      const snapped = getMagneticSnapPoint(newX, newY, grid.gridSize, 15);
      newX = snapped.x;
      newY = snapped.y;

      updateBlock(block.id, { x: newX, y: newY });
    } else if (isResizing) {
      const deltaX = (e.clientX - resizeStart.x) / grid.zoom;
      const deltaY = (e.clientY - resizeStart.y) / grid.zoom;

      const newWidth = Math.max(minWidth, resizeStart.width + deltaX);
      const newHeight = Math.max(minHeight, resizeStart.height + deltaY);

      updateBlock(block.id, { width: newWidth, height: newHeight });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
  };

  useEffect(() => {
    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, dragStart, resizeStart, grid]);

  const handleDelete = () => {
    deleteBlock(block.id);
  };

  const handleDuplicate = () => {
    // This would be handled by the workspace context
    console.log('Duplicate block:', block.id);
  };

  return (
    <BlockContainer
      ref={blockRef}
      style={{
        left: `${block.x}px`,
        top: `${block.y}px`,
        width: `${block.width}px`,
        height: `${block.height}px`
      }}
      $selected={isSelected}
      $isDragging={isDragging}
      onClick={() => setSelectedBlock(block.id)}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
    >
      <BlockHeader onMouseDown={handleHeaderMouseDown}>
        <BlockTitle>{title}</BlockTitle>
        <BlockActions>
          <ActionButton onClick={handleDelete} $danger>×</ActionButton>
        </BlockActions>
      </BlockHeader>

      <BlockContent>
        {children}
      </BlockContent>

      <ResizeHandle onMouseDown={handleResizeMouseDown} />
    </BlockContainer>
  );
}

export default BlockWrapper;
