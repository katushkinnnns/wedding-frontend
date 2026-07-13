type Point = { x: number; y: number };

const CONTROL_RATIO = 0.48;
const WAVE_ENTRY_OFFSET = 18;

export const buildSerpentinePath = (points: Point[]): string => {
  if (points.length < 2) return '';

  let path = `M ${points[0].x} ${points[0].y}`;

  for (let index = 0; index < points.length - 1; index += 1) {
    const current = points[index];
    const next = points[index + 1];
    const deltaY = next.y - current.y;
    const controlOffset = deltaY * CONTROL_RATIO;

    path += ` C ${current.x} ${current.y + controlOffset}, ${next.x} ${next.y - controlOffset}, ${next.x} ${next.y}`;
  }

  return path;
};

export const createProgramWavePoints = (
  centerX: number,
  itemPoints: Point[],
): Point[] => {
  if (itemPoints.length === 0) return [];

  return [{ x: centerX, y: -WAVE_ENTRY_OFFSET }, ...itemPoints];
};
