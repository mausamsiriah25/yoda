export type ArrowDir = 'up' | 'down' | 'left' | 'right';

export interface ArrowTile {
  id: string;
  row: number;
  col: number;
  dir: ArrowDir;
}

export interface ArrowLevel {
  id: number;
  world: 1 | 2;
  worldName: string;
  name: string;
  rows: number;
  cols: number;
  targetMoves: number;
  arrows: ArrowTile[];
}

export function isPathClear(arrow: ArrowTile, activeArrows: ArrowTile[], rows: number, cols: number): boolean {
  const occupied = new Set(
    activeArrows.filter((a) => a.id !== arrow.id).map((a) => `${a.row},${a.col}`)
  );

  let r = arrow.row;
  let c = arrow.col;

  while (true) {
    if (arrow.dir === 'up') r -= 1;
    else if (arrow.dir === 'down') r += 1;
    else if (arrow.dir === 'left') c -= 1;
    else c += 1;

    if (r < 0 || r >= rows || c < 0 || c >= cols) {
      return true;
    }
    if (occupied.has(`${r},${c}`)) {
      return false;
    }
  }
}

export function findValidHint(arrows: ArrowTile[], rows: number, cols: number): ArrowTile | null {
  for (const a of arrows) {
    if (isPathClear(a, arrows, rows, cols)) {
      return a;
    }
  }
  return null;
}

/**
 * Verifies that a level has at least one complete clearing sequence.
 */
export function isLevelSolvable(level: ArrowLevel): boolean {
  let remaining = [...level.arrows];
  while (remaining.length > 0) {
    const next = findValidHint(remaining, level.rows, level.cols);
    if (!next) return false;
    remaining = remaining.filter((a) => a.id !== next.id);
  }
  return true;
}
