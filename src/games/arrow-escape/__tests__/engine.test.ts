import { describe, it, expect } from 'vitest';
import { ARROW_LEVELS } from '../levels';
import { isLevelSolvable } from '../engine';

describe('Arrow Escape levels', () => {
  it('contains 10 handcrafted levels', () => {
    expect(ARROW_LEVELS.length).toBe(10);
  });

  it.each(ARROW_LEVELS)('level $id ($name) is solvable', (level) => {
    expect(isLevelSolvable(level)).toBe(true);
  });
});
