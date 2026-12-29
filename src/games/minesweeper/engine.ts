export type MinesweeperDifficulty = 'beginner' | 'intermediate' | 'expert';

export interface DifficultyConfig {
  label: string;
  rows: number;
  cols: number;
  mines: number;
}

export const DIFFICULTIES: Record<MinesweeperDifficulty, DifficultyConfig> = {
  beginner: { label: 'Beginner 9×9', rows: 9, cols: 9, mines: 10 },
  intermediate: { label: 'Intermediate 16×16', rows: 16, cols: 16, mines: 40 },
  expert: { label: 'Expert 30×16', rows: 16, cols: 30, mines: 99 },
};

export interface MineCell {
  row: number;
  col: number;
  isMine: boolean;
  adjacentMineCount: number;
  isRevealed: boolean;
  isFlagged: boolean;
}

export function createEmptyGrid(rows: number, cols: number): MineCell[][] {
  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (_, col) => ({
      row,
      col,
      isMine: false,
      adjacentMineCount: 0,
      isRevealed: false,
      isFlagged: false,
    }))
  );
}

export function placeMinesSafely(
  grid: MineCell[][],
  mineCount: number,
  safeRow: number,
  safeCol: number,
  rng: () => number = Math.random
): MineCell[][] {
  const rows = grid.length;
  const cols = grid[0].length;
  const next = grid.map((r) => r.map((c) => ({ ...c })));

  const candidates: Array<[number, number]> = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Keep first-click cell and its immediate neighbors safe when possible
      if (Math.abs(r - safeRow) <= 1 && Math.abs(c - safeCol) <= 1) continue;
      candidates.push([r, c]);
    }
  }

  // Shuffle candidates
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }

  for (let i = 0; i < Math.min(mineCount, candidates.length); i++) {
    const [mr, mc] = candidates[i];
    next[mr][mc].isMine = true;
  }

  // Compute adjacent mine counts
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (next[r][c].isMine) continue;
      let count = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && next[nr][nc].isMine) {
            count++;
          }
        }
      }
      next[r][c].adjacentMineCount = count;
    }
  }

  return next;
}

export function revealCellBFS(
  grid: MineCell[][],
  startRow: number,
  startCol: number
): { grid: MineCell[][]; hitMine: boolean } {
  const rows = grid.length;
  const cols = grid[0].length;
  const next = grid.map((r) => r.map((c) => ({ ...c })));
  const start = next[startRow][startCol];

  if (start.isRevealed || start.isFlagged) {
    return { grid: next, hitMine: false };
  }

  if (start.isMine) {
    start.isRevealed = true;
    return { grid: next, hitMine: true };
  }

  const queue: Array<[number, number]> = [[startRow, startCol]];
  start.isRevealed = true;

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    if (next[r][c].adjacentMineCount !== 0) continue;

    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr;
        const nc = c + dc;
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
        const neighbor = next[nr][nc];
        if (!neighbor.isRevealed && !neighbor.isFlagged && !neighbor.isMine) {
          neighbor.isRevealed = true;
          if (neighbor.adjacentMineCount === 0) {
            queue.push([nr, nc]);
          }
        }
      }
    }
  }

  return { grid: next, hitMine: false };
}

export function checkVictory(grid: MineCell[][], mineCount: number): boolean {
  const totalCells = grid.length * grid[0].length;
  let revealedSafe = 0;
  for (const row of grid) {
    for (const cell of row) {
      if (cell.isRevealed && !cell.isMine) revealedSafe++;
    }
  }
  return revealedSafe === totalCells - mineCount;
}
