export type WeaponId =
  | 'fists'
  | 'training-baton'
  | 'wooden-staff'
  | 'dual-blades'
  | 'heavy-hammer'
  | 'energy-blade'
  | 'crimson-nova';

export interface WeaponSpec {
  id: WeaponId;
  name: string;
  range: number;
  damageBonus: number;
  speedMult: number;
  color: number;
}

export const WEAPONS: Record<WeaponId, WeaponSpec> = {
  fists: { id: 'fists', name: 'Fists Only', range: 54, damageBonus: 0, speedMult: 1.0, color: 0xef4444 },
  'training-baton': { id: 'training-baton', name: 'Training Baton', range: 68, damageBonus: 3, speedMult: 1.1, color: 0xfca5a5 },
  'wooden-staff': { id: 'wooden-staff', name: 'Wooden Staff', range: 86, damageBonus: 5, speedMult: 0.95, color: 0xd97706 },
  'dual-blades': { id: 'dual-blades', name: 'Dual Short Blades', range: 64, damageBonus: 7, speedMult: 1.25, color: 0xf87171 },
  'heavy-hammer': { id: 'heavy-hammer', name: 'Heavy Hammer', range: 78, damageBonus: 12, speedMult: 0.78, color: 0x9ca3af },
  'energy-blade': { id: 'energy-blade', name: 'Energy Blade', range: 84, damageBonus: 11, speedMult: 1.15, color: 0xef4444 },
  'crimson-nova': { id: 'crimson-nova', name: 'Crimson Nova Blade', range: 94, damageBonus: 16, speedMult: 1.2, color: 0xfef08a },
};

export interface FighterLevelConfig {
  id: number;
  title: string;
  location: string;
  enemyName: string;
  enemyArchetype: 'trainee' | 'agile' | 'guard' | 'specialist' | 'champion' | 'guardian' | 'boss';
  enemyCount: number;
  enemyHp: number;
  enemyDamage: number;
  enemySpeed: number;
  defaultWeapon: WeaponId;
  unlocksWeapon?: WeaponId;
  arenaAccent: number;
  isBoss?: boolean;
}

export const LAST_FIGHTER_LEVELS: FighterLevelConfig[] = [
  {
    id: 1,
    title: 'The Training Yard',
    location: 'Abandoned Red-Lit Training Ground',
    enemyName: 'NVP Trainee',
    enemyArchetype: 'trainee',
    enemyCount: 1,
    enemyHp: 80,
    enemyDamage: 7,
    enemySpeed: 125,
    defaultWeapon: 'fists',
    unlocksWeapon: 'training-baton',
    arenaAccent: 0x7f1d1d,
  },
  {
    id: 2,
    title: 'Back Alley Brawl',
    location: 'Narrow City Alley',
    enemyName: 'NVP Alley Fighter',
    enemyArchetype: 'trainee',
    enemyCount: 2,
    enemyHp: 75,
    enemyDamage: 8,
    enemySpeed: 140,
    defaultWeapon: 'training-baton',
    unlocksWeapon: 'wooden-staff',
    arenaAccent: 0x991b1b,
  },
  {
    id: 3,
    title: 'The Rooftop',
    location: 'High-Rise Rooftop at Night',
    enemyName: 'NVP Agile Striker',
    enemyArchetype: 'agile',
    enemyCount: 2,
    enemyHp: 80,
    enemyDamage: 9,
    enemySpeed: 185,
    defaultWeapon: 'wooden-staff',
    arenaAccent: 0xb91c1c,
  },
  {
    id: 4,
    title: 'The Iron Dojo',
    location: 'Dark Martial-Arts Hall',
    enemyName: 'NVP Martial Specialist',
    enemyArchetype: 'specialist',
    enemyCount: 1,
    enemyHp: 125,
    enemyDamage: 11,
    enemySpeed: 165,
    defaultWeapon: 'wooden-staff',
    unlocksWeapon: 'dual-blades',
    arenaAccent: 0x7f1d1d,
  },
  {
    id: 5,
    title: 'Factory Zero',
    location: 'Industrial Machinery Floor',
    enemyName: 'Armoured NVP Guard',
    enemyArchetype: 'guard',
    enemyCount: 2,
    enemyHp: 110,
    enemyDamage: 12,
    enemySpeed: 125,
    defaultWeapon: 'dual-blades',
    unlocksWeapon: 'heavy-hammer',
    arenaAccent: 0x991b1b,
  },
  {
    id: 6,
    title: 'The Underground Arena',
    location: 'Subterranean Fight Club',
    enemyName: 'NVP Arena Champion',
    enemyArchetype: 'champion',
    enemyCount: 1,
    enemyHp: 160,
    enemyDamage: 14,
    enemySpeed: 155,
    defaultWeapon: 'heavy-hammer',
    arenaAccent: 0xdc2626,
  },
  {
    id: 7,
    title: 'The Blackout Zone',
    location: 'Emergency-Lit Power Station',
    enemyName: 'NVP Shadow Fighter',
    enemyArchetype: 'agile',
    enemyCount: 2,
    enemyHp: 115,
    enemyDamage: 13,
    enemySpeed: 195,
    defaultWeapon: 'dual-blades',
    unlocksWeapon: 'energy-blade',
    arenaAccent: 0x450a0a,
  },
  {
    id: 8,
    title: 'The Red District',
    location: 'Neon Street Under NVP Control',
    enemyName: 'NVP Street Enforcer',
    enemyArchetype: 'guard',
    enemyCount: 3,
    enemyHp: 105,
    enemyDamage: 13,
    enemySpeed: 165,
    defaultWeapon: 'energy-blade',
    arenaAccent: 0xef4444,
  },
  {
    id: 9,
    title: 'The NVP Fortress',
    location: 'Black-and-Red Combat Chamber',
    enemyName: 'Elite NVP Guardian',
    enemyArchetype: 'guardian',
    enemyCount: 1,
    enemyHp: 210,
    enemyDamage: 16,
    enemySpeed: 175,
    defaultWeapon: 'energy-blade',
    arenaAccent: 0x991b1b,
  },
  {
    id: 10,
    title: 'The Last Fighter',
    location: 'Crimson Core Arena',
    enemyName: 'NVP — Final Boss',
    enemyArchetype: 'boss',
    enemyCount: 1,
    enemyHp: 280,
    enemyDamage: 18,
    enemySpeed: 190,
    defaultWeapon: 'crimson-nova',
    arenaAccent: 0xdc2626,
    isBoss: true,
  },
];
