import React, { useRef, useEffect, useState, useCallback } from 'react';
import styled from 'styled-components';
import { useWorkspace } from '../export/WorkspaceContext';
import GridCanvas from './GridCanvas';
import BlockRenderer from './BlockRenderer';

const GridContainer = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  background: #1a1a1a;
  cursor: ${props => props.$isDragging ? 'grabbing' : 'grab'};
  user-select: none;
`;

const CanvasLayer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;

const BlockLayer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  transform: ${props => `translate(${props.$panX}px, ${props.$panY}px) scale(${props.$zoom})`};
  transform-origin: 0 0;
`;

const InfoPanel = styled.div`
  position: absolute;
  top: 10px;
  left: 10px;
  background: rgba(42, 42, 42, 0.9);
  border: 1px solid #3a3a3a;
  border-radius: 8px;
  padding: 10px 15px;
  font-size: 12px;
  color: #cccccc;
  pointer-events: none;
  z-index: 100;

  div {
    margin: 2px 0;
  }
`;

function Grid({ blocks }) {
  const containerRef = useRef(null);
  const { grid, updateGrid } = useWorkspace();
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Handle mouse wheel zoom
  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const delta = e.deltaY * -0.001;
    const newZoom = Math.min(Math.max(0.1, grid.zoom + delta), 3);

    // Zoom towards mouse position
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const zoomFactor = newZoom / grid.zoom;
    const newPanX = mouseX - (mouseX - grid.panX) * zoomFactor;
    const newPanY = mouseY - (mouseY - grid.panY) * zoomFactor;

    updateGrid({
      zoom: newZoom,
      panX: newPanX,
      panY: newPanY
    });
  }, [grid, updateGrid]);

  // Handle mouse down for panning
  const handleMouseDown = useCallback((e) => {
    if (e.target === containerRef.current || e.target.tagName === 'CANVAS') {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - grid.panX,
        y: e.clientY - grid.panY
      });
    }
  }, [grid]);

  // Handle mouse move for panning
  const handleMouseMove = useCallback((e) => {
    if (isDragging) {
      updateGrid({
        panX: e.clientX - dragStart.x,
        panY: e.clientY - dragStart.y
      });
    }
  }, [isDragging, dragStart, updateGrid]);

  // Handle mouse up
  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, [handleWheel]);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  return (
    <GridContainer
      ref={containerRef}
      id="grid-canvas-container"
      $isDragging={isDragging}
      onMouseDown={handleMouseDown}
    >
      <CanvasLayer>
        <GridCanvas
          gridSize={grid.gridSize}
          zoom={grid.zoom}
          panX={grid.panX}
          panY={grid.panY}
        />
      </CanvasLayer>

      <BlockLayer $zoom={grid.zoom} $panX={grid.panX} $panY={grid.panY}>
        {blocks.map(block => (
          <BlockRenderer key={block.id} block={block} />
        ))}
      </BlockLayer>

      <InfoPanel>
        <div>Zoom: {(grid.zoom * 100).toFixed(0)}%</div>
        <div>Blocks: {blocks.length}</div>
        <div>Scroll to zoom, drag to pan</div>
      </InfoPanel>
    </GridContainer>
  );
}

export default Grid;
