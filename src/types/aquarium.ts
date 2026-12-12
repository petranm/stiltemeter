export type EnvironmentId = 'aquarium' | 'pakjeshuis' | 'betoverd-bos' | 'kattencafe';

export type AppTab = 'omgeving' | 'eigen-vis' | 'kleurplaten' | 'uitleg';

export type NoiseStatus = 'stil' | 'rumoerig' | 'te-luid';

export type AppLanguage = 'nl' | 'en' | 'de' | 'fr' | 'es' | 'uk' | 'it';

export type ProgressMode = 'groeien' | 'rustig';

export const ENVIRONMENT_LIMITS: Record<EnvironmentId, number> = {
  aquarium: 14,
  pakjeshuis: 18,
  'betoverd-bos': 12,
  kattencafe: 12,
};

export const ENVIRONMENT_META: Record<
  EnvironmentId,
  {
    label: string;
    shortLabel: string;
    itemSingular: string;
    itemPlural: string;
  }
> = {
  aquarium: {
    label: 'Aquarium',
    shortLabel: 'Aquarium',
    itemSingular: 'zeedier',
    itemPlural: 'zeedieren',
  },
  pakjeshuis: {
    label: 'Kerstman Pakjeshuis',
    shortLabel: 'Pakjeshuis',
    itemSingular: 'versiering',
    itemPlural: 'versieringen',
  },
  'betoverd-bos': {
    label: 'Betoverd Bos',
    shortLabel: 'Betoverd Bos',
    itemSingular: 'bosdier',
    itemPlural: 'bosdieren',
  },
  kattencafe: {
    label: 'Kattencafé',
    shortLabel: 'Kattencafé',
    itemSingular: 'kat',
    itemPlural: 'katten',
  },
};

export type BuiltInSpecies =
  | 'clownvis'
  | 'doktersvis'
  | 'maanvis'
  | 'zeeschildpad'
  | 'zeepaardje'
  | 'kwal'
  | 'kogelvis'
  | 'rog';

export type CustomPlacement = 'swim' | 'tree' | 'floor' | 'air' | 'perch';

export interface CustomCreature {
  id: string;
  name: string;
  imageDataUrl: string;
  /** Optional second pose (walking / flapping / swimming) keeping exact student coloring */
  altImageDataUrl?: string;
  size: 'klein' | 'normaal' | 'groot';
  speed: 'rustig' | 'normaal' | 'vlot';
  facingLeft: boolean;
  createdAt: number;
  /** Target environment (defaults to 'aquarium' for backwards compatibility) */
  environment?: EnvironmentId;
  /** Placement behavior inside the target environment */
  placement?: CustomPlacement;
}

export type WaterTheme = 'tropisch' | 'diepzee' | 'zonsondergang';
export type SantaTheme = 'haardvuur' | 'winternacht' | 'kaarslicht';
export type ForestTheme = 'ochtendzon' | 'herfstgoud' | 'maanlicht';
export type CatCafeTheme = 'ochtendlicht' | 'regenmiddag' | 'avondgloed';
export type EnvironmentTheme = WaterTheme | SantaTheme | ForestTheme | CatCafeTheme;

export interface AquariumSettings {
  /** Interface language */
  language: AppLanguage;
  /** Reward progression mode: 'groeien' adds & cycles items; 'rustig' is calm ambient mode */
  progressMode: ProgressMode;
  /** Noise threshold from 15 to 90 (lower = stricter classroom silence) */
  threshold: number;
  /** Seconds of continuous quiet work before a new reward joins */
  rewardIntervalSeconds: number;
  /** Pause the countdown timer automatically when noise exceeds threshold */
  pauseTimerOnNoise: boolean;
  /** Show a playful warning character when the classroom gets too loud */
  enableSharkWarning: boolean;
  /** Show pupil names beneath custom uploaded/drawn creatures */
  showStudentNames: boolean;
  /** Ambient environment soundscape enabled */
  ambientSound: boolean;
  /** Ambient sound volume 0..1 */
  ambientVolume: number;
  /** Play subtle chime on new reward & session completion */
  soundEffects: boolean;
  /** Initial built-in item count in Aquarium */
  startingFishCount: number;
  /** Initial built-in woodland animal count in Betoverd Bos */
  startingForestCount: number;
  /** Initial built-in cat count in Kattencafé */
  startingCatCount: number;
  /** Whether Christmas elves participate in Pakjeshuis */
  showElves: boolean;
  /** How many elves walk around in Pakjeshuis (1..4) */
  elfCount: number;
  /** Ocean lighting theme */
  waterTheme: WaterTheme;
  /** Santa workshop lighting & winter mood theme */
  santaTheme: SantaTheme;
  /** Enchanted forest time-of-day / season theme */
  forestTheme: ForestTheme;
  /** Cat café lighting & weather theme */
  catCafeTheme: CatCafeTheme;
}

export const DEFAULT_SETTINGS: AquariumSettings = {
  language: 'nl',
  progressMode: 'groeien',
  threshold: 55,
  rewardIntervalSeconds: 20,
  pauseTimerOnNoise: false,
  enableSharkWarning: true,
  showStudentNames: true,
  ambientSound: false,
  ambientVolume: 0.35,
  soundEffects: true,
  startingFishCount: 1,
  startingForestCount: 1,
  startingCatCount: 1,
  showElves: true,
  elfCount: 2,
  waterTheme: 'tropisch',
  santaTheme: 'haardvuur',
  forestTheme: 'ochtendzon',
  catCafeTheme: 'ochtendlicht',
};

export interface SessionStats {
  quietSeconds: number;
  totalElapsedSeconds: number;
  loudWarnings: number;
  creaturesEarned: number;
  pearlsCollected: number;
}
