import { describe, it, expect } from 'vitest';
import { createEmptyGrid, placeMinesSafely, revealCellBFS, checkVictory } from '../engine';

describe('Minesweeper engine', () => {
  it('guarantees first-click safety and places exact mine count', () => {
    const empty = createEmptyGrid(9, 9);
    const board = placeMinesSafely(empty, 10, 4, 4);
    expect(board[4][4].isMine).toBe(false);
    const totalMines = board.flat().filter((c) => c.isMine).length;
    expect(totalMines).toBe(10);
  });

  it('flood-reveals connected zero cells and detects victory', () => {
    const empty = createEmptyGrid(4, 4);
    empty[3][3].isMine = true;
    empty[2][2].adjacentMineCount = 1;
    empty[2][3].adjacentMineCount = 1;
    empty[3][2].adjacentMineCount = 1;

    const { grid, hitMine } = revealCellBFS(empty, 0, 0);
    expect(hitMine).toBe(false);
    expect(checkVictory(grid, 1)).toBe(true);
  });
});
