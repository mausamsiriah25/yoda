import { describe, it, expect } from 'vitest';
import { moveBoard, hasValidMoves, initBoard } from '../engine';

describe('2048 engine', () => {
  it('initializes a 4x4 board with exactly two tiles', () => {
    const board = initBoard(4);
    const nonZero = board.flat().filter((v) => v > 0);
    expect(nonZero.length).toBe(2);
  });

  it('merges equal tiles once per move', () => {
    const board = [
      [2, 2, 2, 2],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ];
    const res = moveBoard(board, 'left');
    expect(res.board[0]).toEqual([4, 4, 0, 0]);
    expect(res.scoreGained).toBe(8);
    expect(res.moved).toBe(true);
  });

  it('marks invalid moves as moved=false', () => {
    const board = [
      [2, 4, 8, 16],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ];
    const res = moveBoard(board, 'left');
    expect(res.moved).toBe(false);
  });

  it('detects game over accurately', () => {
    const locked = [
      [2, 4, 2, 4],
      [4, 2, 4, 2],
      [2, 4, 2, 4],
      [4, 2, 4, 2],
    ];
    expect(hasValidMoves(locked)).toBe(false);
  });
});
