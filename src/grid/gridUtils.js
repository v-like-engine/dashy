/**
 * Snap a coordinate to the nearest grid point
 */
export function snapToGrid(value, gridSize, zoom = 1) {
  const effectiveGridSize = gridSize * zoom;
  return Math.round(value / effectiveGridSize) * effectiveGridSize;
}

/**
 * Snap a position (x, y) to the nearest grid point
 */
export function snapPositionToGrid(x, y, gridSize, zoom = 1) {
  return {
    x: snapToGrid(x, gridSize, zoom),
    y: snapToGrid(y, gridSize, zoom)
  };
}

/**
 * Get the grid position from screen coordinates
 */
export function screenToGridPosition(screenX, screenY, panX, panY, zoom) {
  return {
    x: (screenX - panX) / zoom,
    y: (screenY - panY) / zoom
  };
}

/**
 * Get screen position from grid coordinates
 */
export function gridToScreenPosition(gridX, gridY, panX, panY, zoom) {
  return {
    x: gridX * zoom + panX,
    y: gridY * zoom + panY
  };
}

/**
 * Check if two blocks overlap
 */
export function blocksOverlap(block1, block2) {
  return !(
    block1.x + block1.width < block2.x ||
    block2.x + block2.width < block1.x ||
    block1.y + block1.height < block2.y ||
    block2.y + block2.height < block1.y
  );
}

/**
 * Get the nearest grid intersection point for magnetic alignment
 */
export function getMagneticSnapPoint(x, y, gridSize, magneticRange = 10) {
  const snappedX = Math.round(x / gridSize) * gridSize;
  const snappedY = Math.round(y / gridSize) * gridSize;

  const distanceX = Math.abs(x - snappedX);
  const distanceY = Math.abs(y - snappedY);

  return {
    x: distanceX <= magneticRange ? snappedX : x,
    y: distanceY <= magneticRange ? snappedY : y,
    snapped: distanceX <= magneticRange || distanceY <= magneticRange
  };
}

/**
 * Calculate bounds for a collection of blocks
 */
export function getBlocksBounds(blocks) {
  if (blocks.length === 0) {
    return { minX: 0, minY: 0, maxX: 0, maxY: 0 };
  }

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  blocks.forEach(block => {
    minX = Math.min(minX, block.x);
    minY = Math.min(minY, block.y);
    maxX = Math.max(maxX, block.x + block.width);
    maxY = Math.max(maxY, block.y + block.height);
  });

  return { minX, minY, maxX, maxY };
}
