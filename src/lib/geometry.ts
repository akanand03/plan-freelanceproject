export interface Point {
  x: number;
  y: number;
}

/**
 * Converts a polar coordinate to a point in a 0-100 percentage space
 * centered at (50, 50). Used to position both HTML nodes (via left/top %)
 * and SVG paths (via a matching 0-100 viewBox) with the same numbers.
 */
export function polarToPercent(radiusPercent: number, angleDeg: number): Point {
  const angleRad = (angleDeg * Math.PI) / 180;
  return {
    x: 50 + radiusPercent * Math.cos(angleRad),
    y: 50 + radiusPercent * Math.sin(angleRad),
  };
}

export function angleForIndex(index: number, total: number): number {
  return -90 + (360 / total) * index;
}
