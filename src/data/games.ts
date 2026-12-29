export type GameSlug =
  | '2048'
  | 'arrow-escape'
  | 'happy-glass'
  | 'last-fighter'
  | 'minesweeper'
  | 'snake';

export interface GameSpec {
  slug: GameSlug;
  title: string;
  tagline: string;
  category: string;
  mode: string;
  difficultySummary: string;
  accentColor: string;
  featured: boolean;
  shortDescription: string;
  longDescription: string;
  instructions: string[];
  controls: {
    desktop: string[];
    mobile: string[];
  };
  rules: string[];
  modes: string[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  relatedSlugs: GameSlug[];
}

export const GAMES: GameSpec[] = [
  {
    slug: '2048',
    title: '2048',
    tagline: 'Slide, merge, and chase the 2048 tile.',
    category: 'Number Puzzle',
    mode: 'Single-Player Score Puzzle',
    difficultySummary: 'Classic 4×4 · 3×3 Small · 5×5 Large',
    accentColor: '#75E36A',
    featured: true,
    shortDescription:
      'Slide numbered tiles across a 4×4 grid to combine matching values and reach the 2048 milestone.',
    longDescription:
      'A crisp browser strategy puzzle built around directional tile sliding. Every valid move slides all tiles as far as possible and merges equal neighbours once per move. Reach the 2048 tile to celebrate the milestone, then continue pushing your personal best.',
    instructions: [
      'Move all tiles up, down, left, or right in a single step.',
      'Matching tiles that collide merge into a single tile with their combined sum.',
      'A new tile (2 or 4) spawns in an empty cell after every board-changing move.',
      'Reach 2048 to trigger the milestone overlay—or keep playing for an even higher score.',
    ],
    controls: {
      desktop: ['Arrow Keys or WASD to slide tiles', 'Undo button to restore the previous board and score'],
      mobile: ['Swipe in any direction inside the board', 'Tap Undo or New Game controls below the grid'],
    },
    rules: [
      'The board starts with two tiles (2 or 4).',
      'A tile created by a merge cannot merge again in the same move.',
      'Invalid moves that do not shift or merge any tile do not spawn a new tile.',
      'The run ends when the board is full and no valid merges remain.',
    ],
    modes: ['Classic 4×4', 'Small 3×3 Challenge', 'Large 5×5 Challenge'],
    seo: {
      title: 'Play 2048 Online Free — Classic & 5×5 Modes',
      description:
        'Play 2048 online for free on YODA. Slide and merge numbered tiles with smooth animations, full undo support, 3×3 and 5×5 modes, and local high-score saving.',
      keywords: ['2048 online', 'play 2048 free', 'number puzzle game', 'browser puzzle games', 'YODA 2048'],
    },
    relatedSlugs: ['minesweeper', 'arrow-escape', 'snake'],
  },
  {
    slug: 'arrow-escape',
    title: 'Arrow Escape',
    tagline: 'Clear the board one smart move at a time.',
    category: 'Logic Puzzle',
    mode: 'Single-Player Level-Based',
    difficultySummary: '10 Handcrafted Levels · 2 Worlds',
    accentColor: '#75E36A',
    featured: true,
    shortDescription:
      'Tap arrows whose forward path to the board edge is unobstructed to clear every arrow across two puzzle worlds.',
    longDescription:
      'Arrow Escape is a calm yet increasingly intricate spatial reasoning puzzle. Each arrow points in one of four directions—up, down, left, or right—and can only exit the board when nothing stands in its forward path.',
    instructions: [
      'Inspect the direction each arrow points on the grid.',
      'Select an arrow whose forward path to the edge of the board is completely clear.',
      'If another arrow blocks the way, clear the blocker first.',
      'Remove every arrow from the board to unlock the next level and earn up to 3 stars.',
    ],
    controls: {
      desktop: ['Click an arrow to attempt its exit', 'Tab + Enter/Space for keyboard selection', 'Undo, Hint, and Restart buttons'],
      mobile: ['Tap any unobstructed arrow to launch it off the board', 'Use Undo or Hint at any time'],
    },
    rules: [
      'Every arrow moves only in the direction it points.',
      'Blocked arrows give gentle feedback and stay on the board.',
      'All 10 levels across World 1 (Learn the Rules) and World 2 (Think Ahead) are verified solvable.',
      'Earn bonus stars by completing levels under the target move count.',
    ],
    modes: ['World 1: Learn the Rules (Levels 1–5)', 'World 2: Think Ahead (Levels 6–10)'],
    seo: {
      title: 'Play Arrow Escape Online — Spatial Logic Puzzle',
      description:
        'Play Arrow Escape online on YODA. Solve 10 handcrafted directional logic puzzles across two worlds with hints, undo, and star ratings.',
      keywords: ['arrow puzzle games', 'arrow escape online', 'logic puzzle browser game', 'spatial reasoning game'],
    },
    relatedSlugs: ['minesweeper', '2048', 'happy-glass'],
  },
  {
    slug: 'happy-glass',
    title: 'Happy Glass',
    tagline: 'Draw the path. Fill the glass.',
    category: 'Physics Puzzle',
    mode: 'Single-Player Level-Based',
    difficultySummary: '10 Physics Levels · Ink Budget',
    accentColor: '#60A5FA',
    featured: true,
    shortDescription:
      'Draw ramps, bridges, and barriers with a limited ink budget to guide flowing water into the empty glass.',
    longDescription:
      'Happy Glass is a cheerful 2D physics drawing puzzle powered by Matter.js. Sketch custom lines to route water from the tap around obstacles and into the glass—keeping enough water inside until the fill confirmation completes.',
    instructions: [
      'Observe the tap position, glass target, and any obstacles in the playfield.',
      'Click or touch and drag to draw solid ramps, bridges, or containment walls.',
      'Release to start the water flow under gravity.',
      'Keep the glass filled above the target line until the confirmation bar completes.',
    ],
    controls: {
      desktop: ['Click and drag to draw lines', 'Release mouse button to start water flow', 'Undo Line, Clear, and Restart buttons'],
      mobile: ['Touch and drag to sketch barriers', 'Release finger to pour water'],
    },
    rules: [
      'Drawing is limited by total ink length shown on the ink meter.',
      'Drawn strokes become solid physical barriers once released.',
      'Spilled water does not count toward the glass fill percentage.',
      'Creative solutions are encouraged—every level supports multiple valid drawings.',
    ],
    modes: ['10-Level Campaign (First Drop to The Perfect Pour)'],
    seo: {
      title: 'Play Happy Glass Online — Free Physics Drawing Puzzle',
      description:
        'Play Happy Glass online on YODA. Draw lines with limited ink to guide water into the glass across 10 Matter.js physics puzzle levels.',
      keywords: ['physics puzzle games', 'happy glass online', 'draw line water puzzle', 'html5 physics games'],
    },
    relatedSlugs: ['arrow-escape', '2048', 'minesweeper'],
  },
  {
    slug: 'last-fighter',
    title: 'Last_Fighter',
    tagline: 'HERO vs NVP — 10-Level Arcade Stickman Combat.',
    category: 'Arcade Fighting',
    mode: 'Single-Player 10-Level Campaign',
    difficultySummary: 'HERO (Crimson) vs NVP (Black) · Multi-Phase Boss',
    accentColor: '#EF4444',
    featured: true,
    shortDescription:
      'Control crimson stickman HERO through 10 intense 2D combat levels, unlocking weapons and facing the multi-phase NVP boss.',
    longDescription:
      'Last_Fighter is an original 2D side-view arcade fighting game built with Phaser 3. Master light and heavy punches, kicks, blocking, jumping, crouching, dashes, and six distinct weapons as you fight from The Training Yard to The NVP Fortress.',
    instructions: [
      'Move, jump, crouch, and block to read each NVP enemy’s telegraphed attacks.',
      'Chain light and heavy punches or kicks to build combos and charge your special meter.',
      'Equip unlocked weapons—from the Training Baton to the Energy Blade—for varied reach and impact.',
      'Defeat all 10 campaign stages culminating in the 3-phase NVP boss encounter.',
    ],
    controls: {
      desktop: [
        'A / D: Move left & right · W: Jump · S: Crouch',
        'J / K: Light & Heavy Punch · U / I: Light & Heavy Kick',
        'L: Block · Shift: Dash · O: Special Attack',
      ],
      mobile: ['On-screen directional pad', 'Dedicated Punch, Kick, Block, Dash, and Special buttons'],
    },
    rules: [
      'Attacks feature startup, active, and recovery frames with hit-stun and hit-stop.',
      'Blocking reduces or negates incoming grounded attacks.',
      'Campaign ranks (D through S) reward speed, combos, and minimal damage taken.',
      'Progress and unlocked weapons save locally per level.',
    ],
    modes: ['10-Level Story Campaign', 'Level Select Replay'],
    seo: {
      title: 'Play Last_Fighter Online — Stickman Arcade Fighting Game',
      description:
        'Play Last_Fighter (HERO vs NVP) online on YODA. Battle through 10 arcade fighting levels with combos, weapons, blocking, and a multi-phase boss.',
      keywords: ['stickman fighting games', 'Last_Fighter', 'HERO vs NVP', 'browser fighting game', '2D arcade fighter'],
    },
    relatedSlugs: ['snake', '2048', 'happy-glass'],
  },
  {
    slug: 'minesweeper',
    title: 'Minesweeper',
    tagline: 'Pure deduction. Zero guesswork.',
    category: 'Logic / Deduction',
    mode: 'Single-Player Puzzle',
    difficultySummary: 'Beginner 9×9 · Intermediate 16×16 · Expert 30×16',
    accentColor: '#75E36A',
    featured: false,
    shortDescription:
      'Reveal every safe cell on the grid using numeric mine clues while flagging hidden hazards.',
    longDescription:
      'A responsive, fair Minesweeper built with guaranteed first-click safety and zero-cell flood reveal. Track your best completion times and win rate across Beginner, Intermediate, and Expert boards.',
    instructions: [
      'Click or tap any cell to start—your first reveal is always safe.',
      'Each revealed number shows how many mines touch its eight neighbouring cells.',
      'Place flags on cells you deduce contain mines to track remaining hazards.',
      'Reveal every non-mine cell to win the round.',
    ],
    controls: {
      desktop: ['Left-click to reveal a cell', 'Right-click to place or remove a flag', 'F key or Flag Mode toggle for quick flagging'],
      mobile: ['Use the visible Reveal / Flag mode toggle to avoid accidental reveals', 'Long-press also toggles flags'],
    },
    rules: [
      'First click is guaranteed safe and opens a clean starting area.',
      'Zero-mine cells automatically flood-reveal connected safe regions.',
      'Incorrect flags do not count as revealed cells; final reveal distinguishes correct vs. wrong flags.',
      'Timer pauses when you pause the game.',
    ],
    modes: ['Beginner (9×9, 10 mines)', 'Intermediate (16×16, 40 mines)', 'Expert (30×16, 99 mines)'],
    seo: {
      title: 'Play Minesweeper Online Free — Beginner to Expert',
      description:
        'Play Minesweeper online for free on YODA. Includes Beginner, Intermediate, and Expert boards, first-click safety, mobile Flag Mode, and best time records.',
      keywords: ['minesweeper online', 'play minesweeper free', 'logic deduction game', 'brain games online'],
    },
    relatedSlugs: ['arrow-escape', '2048', 'snake'],
  },
  {
    slug: 'snake',
    title: 'Snake',
    tagline: 'Eat, grow, and survive the accelerating grid.',
    category: 'Arcade / Reflex',
    mode: 'Single-Player Endless Score Attack',
    difficultySummary: 'Beginner · Normal · Expert',
    accentColor: '#75E36A',
    featured: false,
    shortDescription:
      'Guide the snake across a crisp grid, collect food to grow longer, and avoid walls and your own tail.',
    longDescription:
      'A modern browser edition of the timeless arcade classic running on a fixed-tick grid engine. Choose Beginner, Normal, or Expert speed profiles, chase personal bests, and play seamlessly with keyboard arrows or mobile swipe/D-pad controls.',
    instructions: [
      'Steer the snake continuously around the grid toward each glowing food item.',
      'Each food pickup adds +10 points and extends your snake’s length.',
      'Avoid colliding with the arena walls or your own body.',
      'Survive as speed gradually scales within your chosen difficulty cap.',
    ],
    controls: {
      desktop: ['Arrow Keys or WASD to steer', 'Space to pause/resume · Enter to start or restart'],
      mobile: ['Swipe on the game canvas or use the on-screen D-pad'],
    },
    rules: [
      'Instant 180-degree reverse turns into your own neck are prevented.',
      'Food always spawns in an unoccupied grid cell.',
      'Difficulty (Beginner, Normal, Expert) sets starting speed and board size and stays locked during a run.',
      'Best scores and longest snake records persist locally per difficulty.',
    ],
    modes: ['Classic Endless (Beginner, Normal, Expert)'],
    seo: {
      title: 'Play Snake Game Online Free — Classic Arcade',
      description:
        'Play the classic Snake game online on YODA. Responsive grid movement, Beginner/Normal/Expert difficulties, mobile D-pad & swipe controls, and high-score tracking.',
      keywords: ['snake game online', 'play snake free', 'classic arcade browser game', 'html5 snake'],
    },
    relatedSlugs: ['2048', 'last-fighter', 'minesweeper'],
  },
];

export function getGameBySlug(slug: string): GameSpec | undefined {
  return GAMES.find((g) => g.slug === slug);
}

export function getRelatedGames(slugs: GameSlug[]): GameSpec[] {
  return slugs
    .map((s) => GAMES.find((g) => g.slug === s))
    .filter((g): g is GameSpec => Boolean(g));
}
