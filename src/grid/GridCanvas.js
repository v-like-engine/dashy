import React, { useRef, useEffect } from 'react';

function GridCanvas({ gridSize, zoom, panX, panY }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();

    // Set canvas size to match display size
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Clear canvas
    ctx.clearRect(0, 0, rect.width, rect.height);

    // Calculate grid parameters with zoom and pan
    const effectiveGridSize = gridSize * zoom;
    const startX = (panX % effectiveGridSize);
    const startY = (panY % effectiveGridSize);

    // Draw dots at grid intersections
    ctx.fillStyle = '#3a3a3a';
    const dotRadius = Math.max(1, zoom * 1.5);

    for (let x = startX; x < rect.width; x += effectiveGridSize) {
      for (let y = startY; y < rect.height; y += effectiveGridSize) {
        ctx.beginPath();
        ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Draw origin indicator
    if (panX >= 0 && panX <= rect.width && panY >= 0 && panY <= rect.height) {
      ctx.fillStyle = '#3498db';
      ctx.beginPath();
      ctx.arc(panX, panY, dotRadius * 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [gridSize, zoom, panX, panY]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: '100%',
        display: 'block'
      }}
    />
  );
}

export default GridCanvas;
