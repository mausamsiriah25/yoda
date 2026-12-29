export interface RectObstacle {
  x: number;
  y: number;
  w: number;
  h: number;
  angle?: number;
  moving?: {
    axis: 'x' | 'y';
    range: number;
    speed: number;
  };
}

export interface HappyGlassLevel {
  id: number;
  name: string;
  hint: string;
  tapX: number;
  tapY: number;
  glassX: number;
  glassY: number;
  inkBudget: number;
  targetParticles: number;
  obstacles: RectObstacle[];
}

// Playfield is 640x400 logical units
export const HAPPY_GLASS_LEVELS: HappyGlassLevel[] = [
  {
    id: 1,
    name: 'First Drop',
    hint: 'Draw a gentle ramp under the tap to guide water into the glass.',
    tapX: 160,
    tapY: 50,
    glassX: 430,
    glassY: 310,
    inkBudget: 420,
    targetParticles: 28,
    obstacles: [],
  },
  {
    id: 2,
    name: 'Gentle Slope',
    hint: 'Start high near the tap and angle smoothly toward the glass rim.',
    tapX: 110,
    tapY: 50,
    glassX: 500,
    glassY: 315,
    inkBudget: 500,
    targetParticles: 28,
    obstacles: [{ x: 300, y: 360, w: 120, h: 16 }],
  },
  {
    id: 3,
    name: 'The Gap',
    hint: 'Bridge the gap between the two shelves so water rolls across.',
    tapX: 120,
    tapY: 50,
    glassX: 490,
    glassY: 315,
    inkBudget: 360,
    targetParticles: 26,
    obstacles: [
      { x: 150, y: 185, w: 140, h: 16, angle: 0.12 },
      { x: 420, y: 235, w: 130, h: 16, angle: 0.12 },
    ],
  },
  {
    id: 4,
    name: 'Around the Wall',
    hint: 'Route the stream around the central barrier.',
    tapX: 320,
    tapY: 45,
    glassX: 490,
    glassY: 315,
    inkBudget: 460,
    targetParticles: 26,
    obstacles: [{ x: 320, y: 195, w: 22, h: 140 }],
  },
  {
    id: 5,
    name: 'Save the Splash',
    hint: 'Add a small backboard on the right side of the glass to catch fast drops.',
    tapX: 130,
    tapY: 45,
    glassX: 460,
    glassY: 315,
    inkBudget: 450,
    targetParticles: 28,
    obstacles: [{ x: 250, y: 180, w: 160, h: 16, angle: 0.25 }],
  },
  {
    id: 6,
    name: 'Two-Step Route',
    hint: 'Guide water down two cascading surfaces around the divider.',
    tapX: 500,
    tapY: 45,
    glassX: 150,
    glassY: 315,
    inkBudget: 520,
    targetParticles: 26,
    obstacles: [
      { x: 330, y: 150, w: 180, h: 16, angle: -0.15 },
      { x: 210, y: 250, w: 140, h: 16, angle: 0.15 },
    ],
  },
  {
    id: 7,
    name: 'Narrow Passage',
    hint: 'Funnel the water cleanly through the narrow opening.',
    tapX: 160,
    tapY: 45,
    glassX: 470,
    glassY: 315,
    inkBudget: 420,
    targetParticles: 24,
    obstacles: [
      { x: 340, y: 110, w: 20, h: 110 },
      { x: 340, y: 310, w: 20, h: 110 },
    ],
  },
  {
    id: 8,
    name: 'Moving Obstacle',
    hint: 'Time or angle your ramp above the oscillating block.',
    tapX: 150,
    tapY: 45,
    glassX: 480,
    glassY: 315,
    inkBudget: 460,
    targetParticles: 24,
    obstacles: [
      {
        x: 320,
        y: 220,
        w: 90,
        h: 18,
        moving: { axis: 'y', range: 55, speed: 0.03 },
      },
    ],
  },
  {
    id: 9,
    name: 'Limited Ink',
    hint: 'Use one short, steep, efficient stroke—ink is tight!',
    tapX: 140,
    tapY: 45,
    glassX: 460,
    glassY: 315,
    inkBudget: 260,
    targetParticles: 24,
    obstacles: [{ x: 300, y: 260, w: 20, h: 110 }],
  },
  {
    id: 10,
    name: 'The Perfect Pour',
    hint: 'Combine a funnel, a bridge, and splash containment to fill the glass.',
    tapX: 110,
    tapY: 45,
    glassX: 510,
    glassY: 315,
    inkBudget: 480,
    targetParticles: 28,
    obstacles: [
      { x: 250, y: 165, w: 20, h: 120 },
      { x: 400, y: 250, w: 120, h: 16, angle: 0.1 },
    ],
  },
];
