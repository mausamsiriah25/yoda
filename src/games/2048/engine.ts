export type Direction = 'up' | 'down' | 'left' | 'right';
export type BoardSize = 3 | 4 | 5;

export interface Game2048Snapshot {
  board: number[][];
  score: number;
  maxTile: number;
}

export interface MoveResult {
  board: number[][];
  scoreGained: number;
  moved: boolean;
  mergedValues: number[];
  maxTile: number;
}

export function createEmptyBoard(size: BoardSize): number[][] {
  return Array.from({ length: size }, () => Array<number>(size).fill(0));
}

export function cloneBoard(board: number[][]): number[][] {
  return board.map((row) => [...row]);
}

export function getEmptyCells(board: number[][]): Array<[number, number]> {
  const empty: Array<[number, number]> = [];
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      if (board[r][c] === 0) empty.push([r, c]);
    }
  }
  return empty;
}

export function spawnRandomTile(board: number[][], rng: () => number = Math.random): number[][] {
  const empty = getEmptyCells(board);
  if (empty.length === 0) return board;
  const [r, c] = empty[Math.floor(rng() * empty.length)];
  const next = cloneBoard(board);
  next[r][c] = rng() < 0.9 ? 2 : 4;
  return next;
}

export function initBoard(size: BoardSize = 4, rng: () => number = Math.random): number[][] {
  let b = createEmptyBoard(size);
  b = spawnRandomTile(b, rng);
  b = spawnRandomTile(b, rng);
  return b;
}

function slideLineLeft(line: number[]): { result: number[]; score: number; merged: number[] } {
  const nonZero = line.filter((v) => v !== 0);
  const mergedOut: number[] = [];
  const mergedValues: number[] = [];
  let score = 0;

  let i = 0;
  while (i < nonZero.length) {
    if (i + 1 < nonZero.length && nonZero[i] === nonZero[i + 1]) {
      const sum = nonZero[i] * 2;
      mergedOut.push(sum);
      mergedValues.push(sum);
      score += sum;
      i += 2; // A merged tile cannot merge again in the same move
    } else {
      mergedOut.push(nonZero[i]);
      i += 1;
    }
  }

  while (mergedOut.length < line.length) {
    mergedOut.push(0);
  }

  return { result: mergedOut, score, merged: mergedValues };
}

export function moveBoard(board: number[][], direction: Direction): MoveResult {
  const size = board.length;
  const next = createEmptyBoard(size as BoardSize);
  let totalScore = 0;
  const allMerged: number[] = [];

  for (let i = 0; i < size; i++) {
    let line: number[] = [];
    if (direction === 'left') {
      line = [...board[i]];
    } else if (direction === 'right') {
      line = [...board[i]].reverse();
    } else if (direction === 'up') {
      for (let r = 0; r < size; r++) line.push(board[r][i]);
    } else {
      for (let r = size - 1; r >= 0; r--) line.push(board[r][i]);
    }

    const { result, score, merged } = slideLineLeft(line);
    totalScore += score;
    allMerged.push(...merged);

    if (direction === 'left') {
      next[i] = result;
    } else if (direction === 'right') {
      next[i] = [...result].reverse();
    } else if (direction === 'up') {
      for (let r = 0; r < size; r++) next[r][i] = result[r];
    } else {
      for (let r = 0; r < size; r++) next[size - 1 - r][i] = result[r];
    }
  }

  let moved = false;
  let maxTile = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (next[r][c] !== board[r][c]) moved = true;
      if (next[r][c] > maxTile) maxTile = next[r][c];
    }
  }

  return {
    board: next,
    scoreGained: totalScore,
    moved,
    mergedValues: allMerged,
    maxTile,
  };
}

export function hasValidMoves(board: number[][]): boolean {
  const size = board.length;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const val = board[r][c];
      if (val === 0) return true;
      if (r + 1 < size && board[r + 1][c] === val) return true;
      if (c + 1 < size && board[r][c + 1] === val) return true;
    }
  }
  return false;
}
