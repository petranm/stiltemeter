import React, { useEffect, useRef } from 'react';
import aquariumBgUrl from '../assets/images/bg_coral_aquarium_1796989590277.jpg';
import fishClownUrl from '../assets/images/sprite_fish_clown_1796994387507.jpg';
import fishTangUrl from '../assets/images/sprite_fish_tang_1796994387320.jpg';
import fishAngelUrl from '../assets/images/sprite_fish_angel_1796994389047.jpg';
import fishTurtleUrl from '../assets/images/sprite_fish_turtle_1796994388578.jpg';
import fishSeahorseUrl from '../assets/images/sprite_fish_seahorse_1796994454203.jpg';
import fishJellyfishUrl from '../assets/images/sprite_fish_jellyfish_1796994487579.jpg';
import fishPufferUrl from '../assets/images/sprite_fish_puffer_1796994454066.jpg';
import fishRayUrl from '../assets/images/sprite_fish_ray_1796994453273.jpg';
import fishSharkUrl from '../assets/images/sprite_fish_shark_1796994388047.jpg';
import aquariumChestUrl from '../assets/images/sprite_aquarium_chest_1797073924008.jpg';
import {
  AquariumSettings,
  BuiltInSpecies,
  CustomCreature,
  ENVIRONMENT_LIMITS,
  NoiseStatus,
} from '../types/aquarium';
import { loadCartoonSprite, ProcessedSprite } from '../utils/spriteLoader';

const SPECIES_HEIGHT_FRAC: Record<BuiltInSpecies, number> = {
  clownvis: 0.095,
  doktersvis: 0.105,
  maanvis: 0.145,
  zeeschildpad: 0.135,
  zeepaardje: 0.12,
  kwal: 0.145,
  kogelvis: 0.1,
  rog: 0.125,
};

export interface AquariumCanvasHandle {
  feedAt: (normX?: number, normY?: number) => void;
  spawnBonusCreature: () => BuiltInSpecies;
  resetCreatures: (count: number) => void;
}

interface AquariumCanvasProps {
  noiseLevel: number;
  noiseStatus: NoiseStatus;
  settings: AquariumSettings;
  customCreatures: CustomCreature[];
  builtInCount: number;
  pearlsCollected: number;
  isSessionComplete: boolean;
  feedSignal: number;
  spawnSignal: number;
  resetSignal: number;
  onCreatureCountChange?: (builtInCount: number) => void;
  onFoodDropped?: () => void;
  onNewSpeciesSpawned?: (speciesLabel: string) => void;
}

interface SimFish {
  id: string;
  kind: 'builtin' | 'custom';
  species?: BuiltInSpecies;
  customId?: string;
  customName?: string;
  facingLeftAsset?: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  baseSpeed: number;
  size: number;
  phase: number;
  facing: 1 | -1; // 1 = right, -1 = left
  scaredFactor: number; // 0 = calm, 1 = startled/fleeing
  hideSpotX: number;
  hideSpotY: number;
  enteringAlpha: number;
  hueShift: number;
  leaving?: boolean;
}

interface Bubble {
  x: number;
  y: number;
  r: number;
  vy: number;
  wobblePhase: number;
  alpha: number;
}

interface FoodFlake {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  color: string;
  eaten: boolean;
}

interface KelpStalk {
  xFrac: number;
  heightFrac: number;
  segments: number;
  phase: number;
  color: string;
  thickness: number;
}

interface SharkState {
  active: boolean;
  x: number;
  y: number;
  dir: 1 | -1;
  phase: number;
}

const SPECIES_POOL: BuiltInSpecies[] = [
  'clownvis',
  'doktersvis',
  'maanvis',
  'zeeschildpad',
  'zeepaardje',
  'kwal',
  'kogelvis',
  'rog',
];

export const SPECIES_LABELS: Record<BuiltInSpecies, string> = {
  clownvis: 'Clownvis',
  doktersvis: 'Doktersvis',
  maanvis: 'Maanvis',
  zeeschildpad: 'Zeeschildpad',
  zeepaardje: 'Zeepaardje',
  kwal: 'Kwal',
  kogelvis: 'Kogelvis',
  rog: 'Mantarog',
};

const THEME_PALETTES = {
  tropisch: {
    top: '#38BDF8',
    mid: '#0284C7',
    deep: '#075985',
    floorLight: '#F3D6A4',
    floorDark: '#DFB676',
    rayColor: 'rgba(224, 247, 255, 0.14)',
    surfaceGlow: 'rgba(255, 255, 255, 0.38)',
  },
  diepzee: {
    top: '#0EA5E9',
    mid: '#0369A1',
    deep: '#0C2D48',
    floorLight: '#C5B89A',
    floorDark: '#8F8267',
    rayColor: 'rgba(186, 230, 253, 0.1)',
    surfaceGlow: 'rgba(224, 242, 254, 0.28)',
  },
  zonsondergang: {
    top: '#FB923C',
    mid: '#0E7490',
    deep: '#164E63',
    floorLight: '#F2CA9B',
    floorDark: '#CC9968',
    rayColor: 'rgba(254, 215, 170, 0.15)',
    surfaceGlow: 'rgba(255, 237, 213, 0.4)',
  },
};

const KELP_LAYOUT: KelpStalk[] = [
  { xFrac: 0.05, heightFrac: 0.34, segments: 9, phase: 0.2, color: '#0F766E', thickness: 11 },
  { xFrac: 0.09, heightFrac: 0.27, segments: 7, phase: 1.5, color: '#14B8A6', thickness: 9 },
  { xFrac: 0.14, heightFrac: 0.21, segments: 6, phase: 2.8, color: '#0D9488', thickness: 8 },
  { xFrac: 0.85, heightFrac: 0.24, segments: 7, phase: 0.9, color: '#0D9488', thickness: 9 },
  { xFrac: 0.9, heightFrac: 0.36, segments: 9, phase: 2.1, color: '#0F766E', thickness: 12 },
  { xFrac: 0.95, heightFrac: 0.28, segments: 8, phase: 3.4, color: '#14B8A6', thickness: 9 },
  { xFrac: 0.34, heightFrac: 0.16, segments: 5, phase: 1.1, color: '#0F766E', thickness: 7 },
  { xFrac: 0.66, heightFrac: 0.18, segments: 6, phase: 2.4, color: '#0D9488', thickness: 8 },
];

function pickSpacedWaypoint(
  w: number,
  h: number,
  others: SimFish[],
  selfId?: string,
  selfX?: number,
  selfY?: number
): { x: number; y: number } {
  let bestX = w * (0.08 + Math.random() * 0.84);
  let bestY = h * (0.13 + Math.random() * 0.63);
  let bestScore = -Infinity;

  for (let attempt = 0; attempt < 28; attempt++) {
    const cx = w * (0.07 + Math.random() * 0.86);
    const cy = h * (0.12 + Math.random() * 0.65);
    let minDist = Infinity;

    for (let i = 0; i < others.length; i++) {
      const o = others[i];
      if (o.id === selfId) continue;
      const dPos = Math.hypot(cx - o.x, cy - o.y);
      const dTgt = Math.hypot(cx - o.targetX, cy - o.targetY);
      const d = Math.min(dPos, dTgt);
      if (d < minDist) minDist = d;
    }

    // Encourage broad, graceful swims across the tank rather than tight circles
    let travelBonus = 0;
    if (selfX !== undefined && selfY !== undefined) {
      const dSelf = Math.hypot(cx - selfX, cy - selfY);
      travelBonus = Math.min(w * 0.25, dSelf) * 0.22;
    }

    const score = (minDist === Infinity ? w : minDist) + travelBonus;
    if (score > bestScore) {
      bestScore = score;
      bestX = cx;
      bestY = cy;
    }
  }

  return { x: bestX, y: bestY };
}

function createBuiltInFish(
  species: BuiltInSpecies,
  w: number,
  h: number,
  fromEdge = false,
  slotIndex = 0,
  totalSlots = 6,
  existingFish: SimFish[] = []
): SimFish {
  const dir: 1 | -1 = Math.random() > 0.5 ? 1 : -1;

  // Distribute initial spawns evenly across columns & depth bands across the whole tank
  const cols = totalSlots === 1 ? 1 : Math.max(2, Math.ceil(Math.sqrt(totalSlots * 1.8)));
  const rows = totalSlots === 1 ? 1 : Math.max(2, Math.ceil(totalSlots / cols));
  const col = slotIndex % cols;
  const row = Math.floor(slotIndex / cols) % rows;

  const cellW = (w * 0.84) / cols;
  const cellH = (h * 0.62) / rows;
  const gridX =
    totalSlots === 1 ? w * 0.5 : w * 0.08 + cellW * (col + 0.25 + Math.random() * 0.5);
  const gridY =
    totalSlots === 1 ? h * 0.44 : h * 0.13 + cellH * (row + 0.2 + Math.random() * 0.6);

  const startX = fromEdge ? (dir === 1 ? -50 : w + 50) : gridX;
  const startY = fromEdge ? h * (0.16 + Math.random() * 0.56) : gridY;

  const sizeMap: Record<BuiltInSpecies, number> = {
    clownvis: 20,
    doktersvis: 23,
    maanvis: 24,
    zeeschildpad: 33,
    zeepaardje: 19,
    kwal: 22,
    kogelvis: 20,
    rog: 34,
  };

  const speedMap: Record<BuiltInSpecies, number> = {
    clownvis: 0.92,
    doktersvis: 1.1,
    maanvis: 0.76,
    zeeschildpad: 0.64,
    zeepaardje: 0.42,
    kwal: 0.38,
    kogelvis: 0.7,
    rog: 0.8,
  };

  const wp = pickSpacedWaypoint(w, h, existingFish);

  return {
    id: `builtin-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    kind: 'builtin',
    species,
    x: startX,
    y: startY,
    vx: dir * speedMap[species] * 24,
    vy: (Math.random() - 0.5) * 6,
    targetX: wp.x,
    targetY: wp.y,
    baseSpeed: speedMap[species] * (0.85 + Math.random() * 0.3),
    size: sizeMap[species] * (0.9 + Math.random() * 0.18),
    phase: Math.random() * Math.PI * 2,
    facing: dir,
    scaredFactor: 0,
    hideSpotX:
      slotIndex % 2 === 0
        ? w * (0.04 + Math.random() * 0.08)
        : w * (0.88 + Math.random() * 0.08),
    hideSpotY: h * (0.68 + Math.random() * 0.14),
    enteringAlpha: fromEdge ? 0.1 : 1,
    hueShift: (Math.random() - 0.5) * 14,
  };
}

function createCustomSimFish(
  creature: CustomCreature,
  w: number,
  h: number,
  existingFish: SimFish[] = []
): SimFish {
  const dir: 1 | -1 = Math.random() > 0.5 ? 1 : -1;
  const sizePx = creature.size === 'klein' ? 34 : creature.size === 'groot' ? 58 : 46;
  const speedVal = creature.speed === 'rustig' ? 0.62 : creature.speed === 'vlot' ? 1.2 : 0.88;
  const start = pickSpacedWaypoint(w, h, existingFish);
  const target = pickSpacedWaypoint(w, h, existingFish);

  return {
    id: `custom-${creature.id}`,
    kind: 'custom',
    customId: creature.id,
    customName: creature.name,
    facingLeftAsset: creature.facingLeft,
    x: start.x,
    y: start.y,
    vx: dir * speedVal * 24,
    vy: 0,
    targetX: target.x,
    targetY: target.y,
    baseSpeed: speedVal,
    size: sizePx,
    phase: Math.random() * Math.PI * 2,
    facing: dir,
    scaredFactor: 0,
    hideSpotX: Math.random() > 0.5 ? w * 0.07 : w * 0.93,
    hideSpotY: h * (0.68 + Math.random() * 0.14),
    enteringAlpha: 0.15,
    hueShift: 0,
  };
}

export const AquariumCanvas: React.FC<AquariumCanvasProps> = ({
  noiseLevel,
  noiseStatus,
  settings,
  customCreatures,
  builtInCount,
  pearlsCollected,
  isSessionComplete,
  feedSignal,
  spawnSignal,
  resetSignal,
  onCreatureCountChange,
  onFoodDropped,
  onNewSpeciesSpawned,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Mutable simulation refs for smooth 60fps without React re-renders
  const simFishRef = useRef<SimFish[]>([]);
  const bubblesRef = useRef<Bubble[]>([]);
  const foodRef = useRef<FoodFlake[]>([]);
  const sharkRef = useRef<SharkState>({ active: false, x: -200, y: 120, dir: 1, phase: 0 });
  const customImgCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const customAltImgCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const celSpritesRef = useRef<
    Partial<Record<BuiltInSpecies | 'shark' | 'treasureChest', ProcessedSprite>>
  >({});
  const sizeRef = useRef<{ w: number; h: number }>({ w: 1200, h: 620 });

  useEffect(() => {
    const img = new Image();
    img.src = aquariumBgUrl;
    bgImgRef.current = img;

    let cancelled = false;
    const tasks: Promise<
      readonly [BuiltInSpecies | 'shark' | 'treasureChest', ProcessedSprite | null]
    >[] = [
      loadCartoonSprite(fishClownUrl).then((sp) => ['clownvis', sp] as const),
      loadCartoonSprite(fishTangUrl).then((sp) => ['doktersvis', sp] as const),
      loadCartoonSprite(fishAngelUrl).then((sp) => ['maanvis', sp] as const),
      loadCartoonSprite(fishTurtleUrl).then((sp) => ['zeeschildpad', sp] as const),
      loadCartoonSprite(fishSeahorseUrl).then((sp) => ['zeepaardje', sp] as const),
      loadCartoonSprite(fishJellyfishUrl).then((sp) => ['kwal', sp] as const),
      loadCartoonSprite(fishPufferUrl).then((sp) => ['kogelvis', sp] as const),
      loadCartoonSprite(fishRayUrl).then((sp) => ['rog', sp] as const),
      loadCartoonSprite(fishSharkUrl).then((sp) => ['shark', sp] as const),
      loadCartoonSprite(aquariumChestUrl).then((sp) => ['treasureChest', sp] as const),
    ];
    Promise.all(tasks).then((results) => {
      if (cancelled) return;
      const map: Partial<Record<BuiltInSpecies | 'shark' | 'treasureChest', ProcessedSprite>> = {};
      results.forEach(([k, sp]) => {
        if (sp) map[k] = sp;
      });
      celSpritesRef.current = map;
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Latest props stored in refs so RAF loop always reads fresh state
  const propsRef = useRef({
    noiseLevel,
    noiseStatus,
    settings,
    pearlsCollected,
    isSessionComplete,
  });
  propsRef.current = {
    noiseLevel,
    noiseStatus,
    settings,
    pearlsCollected,
    isSessionComplete,
  };

  // Sync custom creature images (pose 1 + optional animated pose 2) into cache & simulation
  useEffect(() => {
    const cache = customImgCacheRef.current;
    const altCache = customAltImgCacheRef.current;
    const validIds = new Set(customCreatures.map((c) => c.id));

    // Remove deleted custom fish & stale image entries
    simFishRef.current = simFishRef.current.filter(
      (f) => f.kind !== 'custom' || (f.customId && validIds.has(f.customId))
    );
    cache.forEach((_, key) => {
      if (!validIds.has(key)) cache.delete(key);
    });
    altCache.forEach((_, key) => {
      if (!validIds.has(key)) altCache.delete(key);
    });

    customCreatures.forEach((creature) => {
      if (!cache.has(creature.id) || cache.get(creature.id)?.src !== creature.imageDataUrl) {
        const img = new Image();
        img.src = creature.imageDataUrl;
        cache.set(creature.id, img);
      }
      if (creature.altImageDataUrl) {
        if (
          !altCache.has(creature.id) ||
          altCache.get(creature.id)?.src !== creature.altImageDataUrl
        ) {
          const altImg = new Image();
          altImg.src = creature.altImageDataUrl;
          altCache.set(creature.id, altImg);
        }
      } else {
        altCache.delete(creature.id);
      }

      const existing = simFishRef.current.find(
        (f) => f.kind === 'custom' && f.customId === creature.id
      );
      if (!existing) {
        const { w, h } = sizeRef.current;
        simFishRef.current.push(createCustomSimFish(creature, w, h, simFishRef.current));
      } else {
        existing.customName = creature.name;
        existing.facingLeftAsset = creature.facingLeft;
        existing.size = creature.size === 'klein' ? 34 : creature.size === 'groot' ? 58 : 46;
        existing.baseSpeed =
          creature.speed === 'rustig' ? 0.62 : creature.speed === 'vlot' ? 1.2 : 0.88;
      }
    });
  }, [customCreatures]);

  // Initialize built-in fish on first mount & reset signal
  useEffect(() => {
    const rect = containerRef.current?.getBoundingClientRect();
    const w = rect && rect.width > 100 ? rect.width : sizeRef.current.w;
    const h = rect && rect.height > 100 ? rect.height : sizeRef.current.h;
    const existingCustom = simFishRef.current.filter((f) => f.kind === 'custom');
    const initialBuiltIn: SimFish[] = [];
    for (let i = 0; i < builtInCount; i++) {
      const species = SPECIES_POOL[i % SPECIES_POOL.length];
      initialBuiltIn.push(
        createBuiltInFish(species, w, h, false, i, builtInCount, initialBuiltIn)
      );
    }
    simFishRef.current = [...initialBuiltIn, ...existingCustom];
    onCreatureCountChange?.(initialBuiltIn.length);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetSignal]);

  // Keep live built-in fish count in sync when adjusted directly from Settings
  useEffect(() => {
    const target = Math.min(ENVIRONMENT_LIMITS.aquarium, Math.max(1, builtInCount));
    const activeBuiltIn = simFishRef.current.filter((f) => f.kind === 'builtin' && !f.leaving);
    if (activeBuiltIn.length === target) return;

    const { w, h } = sizeRef.current;
    if (activeBuiltIn.length < target) {
      const needed = target - activeBuiltIn.length;
      for (let i = 0; i < needed; i++) {
        const idx = activeBuiltIn.length + i;
        const species = SPECIES_POOL[idx % SPECIES_POOL.length];
        simFishRef.current.push(
          createBuiltInFish(species, w, h, true, idx, target, simFishRef.current)
        );
      }
    } else {
      let toRemove = activeBuiltIn.length - target;
      for (let i = activeBuiltIn.length - 1; i >= 0 && toRemove > 0; i--) {
        const outgoing = activeBuiltIn[i];
        outgoing.leaving = true;
        outgoing.targetX = outgoing.facing === 1 ? w + 140 : -140;
        toRemove -= 1;
      }
    }
  }, [builtInCount]);

  // Spawn a new sea creature when spawnSignal increments (and gently rotate oldest out when full)
  const lastSpawnSignalRef = useRef(spawnSignal);
  useEffect(() => {
    if (spawnSignal === lastSpawnSignalRef.current) return;
    lastSpawnSignalRef.current = spawnSignal;

    const { w, h } = sizeRef.current;
    const activeBuiltIn = simFishRef.current.filter((f) => f.kind === 'builtin' && !f.leaving);
    const isFull = activeBuiltIn.length >= ENVIRONMENT_LIMITS.aquarium;
    if (isFull) {
      const outgoing = activeBuiltIn[0];
      if (outgoing) {
        outgoing.leaving = true;
        outgoing.targetX = outgoing.facing === 1 ? w + 140 : -140;
      }
    }

    const nextCount = isFull ? ENVIRONMENT_LIMITS.aquarium : activeBuiltIn.length + 1;
    const species = SPECIES_POOL[spawnSignal % SPECIES_POOL.length];
    const newFish = createBuiltInFish(
      species,
      w,
      h,
      true,
      nextCount,
      nextCount,
      simFishRef.current
    );
    simFishRef.current.push(newFish);

    // Burst of celebratory bubbles near entry
    for (let i = 0; i < 10; i++) {
      bubblesRef.current.push({
        x: newFish.facing === 1 ? 25 + Math.random() * 50 : w - 25 - Math.random() * 50,
        y: newFish.y + (Math.random() - 0.5) * 50,
        r: 2.5 + Math.random() * 4.5,
        vy: 0.7 + Math.random() * 0.9,
        wobblePhase: Math.random() * Math.PI * 2,
        alpha: 0.7,
      });
    }

    onCreatureCountChange?.(nextCount);
    onNewSpeciesSpawned?.(SPECIES_LABELS[species]);
  }, [spawnSignal, onCreatureCountChange, onNewSpeciesSpawned]);

  // Drop food flakes when feedSignal increments
  const lastFeedSignalRef = useRef(feedSignal);
  useEffect(() => {
    if (feedSignal === lastFeedSignalRef.current) return;
    lastFeedSignalRef.current = feedSignal;

    const { w } = sizeRef.current;
    const centerX = w * (0.25 + Math.random() * 0.5);
    const colors = ['#F59E0B', '#D97706', '#FBBF24', '#EA580C', '#84CC16'];
    for (let i = 0; i < 12; i++) {
      foodRef.current.push({
        x: centerX + (Math.random() - 0.5) * 140,
        y: 26 + Math.random() * 24,
        vy: 0.45 + Math.random() * 0.35,
        vx: (Math.random() - 0.5) * 0.35,
        size: 3.5 + Math.random() * 2.5,
        color: colors[i % colors.length],
        eaten: false,
      });
    }
  }, [feedSignal]);

  // Main 60fps animation & canvas resize loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, Math.floor(rect.width));
      const h = Math.max(280, Math.floor(rect.height));
      sizeRef.current = { w, h };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Keep existing fish comfortably inside resized bounds
      simFishRef.current.forEach((f) => {
        f.x = Math.min(Math.max(f.x, 30), w - 30);
        f.y = Math.min(Math.max(f.y, 40), h - 60);
        f.hideSpotX = f.hideSpotX < w / 2 ? w * 0.07 : w * 0.93;
        f.hideSpotY = h * 0.78;
      });
    };

    updateCanvasSize();
    const resizeObserver = new ResizeObserver(updateCanvasSize);
    resizeObserver.observe(container);

    // Seed initial bubbles
    if (bubblesRef.current.length === 0) {
      for (let i = 0; i < 24; i++) {
        bubblesRef.current.push({
          x: Math.random() * sizeRef.current.w,
          y: Math.random() * sizeRef.current.h,
          r: 2 + Math.random() * 4,
          vy: 0.35 + Math.random() * 0.55,
          wobblePhase: Math.random() * Math.PI * 2,
          alpha: 0.25 + Math.random() * 0.35,
        });
      }
    }

    let rafId = 0;
    let lastTime = performance.now();
    let stormBlend = 0; // 0 = calm sunlit, 1 = loud stormy alert
    let warnBlend = 0; // 0 = calm, 1 = rumoerig amber alert
    const shockwaves: { r: number; maxR: number; alpha: number }[] = [];
    let shockwaveCooldown = 0;

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      const { w, h } = sizeRef.current;
      const { noiseStatus: status, settings: cfg, pearlsCollected: pearls, isSessionComplete: done } =
        propsRef.current;
      const palette = THEME_PALETTES[cfg.waterTheme] || THEME_PALETTES.tropisch;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const motionScale = prefersReducedMotion ? 0.25 : 1;

      // Smoothly blend visual atmosphere between Stil / Rumoerig / Te luid
      const targetStorm = status === 'te-luid' ? 1 : 0;
      const targetWarn = status === 'rumoerig' ? 1 : 0;
      stormBlend += (targetStorm - stormBlend) * Math.min(1, dt * (targetStorm > stormBlend ? 5.5 : 2.2));
      warnBlend += (targetWarn - warnBlend) * Math.min(1, dt * 4);

      // 1. Hand-painted Underwater Coral Reef Backdrop (with fallback gradient while loading)
      const bgImg = bgImgRef.current;
      const hasBgImage = Boolean(bgImg && bgImg.complete && bgImg.naturalWidth > 0);
      if (hasBgImage && bgImg) {
        const imgAspect = bgImg.naturalWidth / bgImg.naturalHeight;
        const canvasAspect = w / h;
        let dw = w;
        let dh = h;
        if (canvasAspect > imgAspect) {
          dw = w * 1.03;
          dh = dw / imgAspect;
        } else {
          dh = h * 1.03;
          dw = dh * imgAspect;
        }
        ctx.drawImage(bgImg, (w - dw) / 2, (h - dh) / 2, dw, dh);

        // Distinct theme mood tinting on top of the painted coral reef
        if (cfg.waterTheme === 'diepzee') {
          const deepGrad = ctx.createLinearGradient(0, 0, 0, h);
          deepGrad.addColorStop(0, 'rgba(7, 36, 76, 0.44)');
          deepGrad.addColorStop(0.55, 'rgba(8, 28, 66, 0.54)');
          deepGrad.addColorStop(1, 'rgba(4, 15, 40, 0.68)');
          ctx.fillStyle = deepGrad;
          ctx.fillRect(0, 0, w, h);
        } else if (cfg.waterTheme === 'zonsondergang') {
          const sunsetGrad = ctx.createLinearGradient(0, 0, 0, h);
          sunsetGrad.addColorStop(0, 'rgba(251, 146, 60, 0.42)');
          sunsetGrad.addColorStop(0.45, 'rgba(234, 88, 12, 0.22)');
          sunsetGrad.addColorStop(0.75, 'rgba(14, 116, 144, 0.24)');
          sunsetGrad.addColorStop(1, 'rgba(22, 78, 99, 0.36)');
          ctx.fillStyle = sunsetGrad;
          ctx.fillRect(0, 0, w, h);
        }
      } else {
        const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
        bgGrad.addColorStop(0, palette.top);
        bgGrad.addColorStop(0.55, palette.mid);
        bgGrad.addColorStop(1, palette.deep);
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);
      }

      // Dramatic atmospheric overlay for Rumoerig (amber tint) & Te luid (dark stormy + red alert vignette)
      if (warnBlend > 0.01) {
        ctx.fillStyle = `rgba(217, 119, 6, ${0.15 * warnBlend})`;
        ctx.fillRect(0, 0, w, h);
      }

      if (stormBlend > 0.01) {
        // Darken water noticeably so sunlit calm vs loud storm is unmistakable across the room
        ctx.fillStyle = `rgba(15, 23, 42, ${0.42 * stormBlend})`;
        ctx.fillRect(0, 0, w, h);

        // Pulsing red alert vignette around edges of the aquarium
        const pulse = 0.28 + Math.sin(t * 7.5) * 0.09;
        const vignette = ctx.createRadialGradient(
          w * 0.5,
          h * 0.5,
          Math.min(w, h) * 0.25,
          w * 0.5,
          h * 0.5,
          Math.max(w, h) * 0.68
        );
        vignette.addColorStop(0, `rgba(220, 38, 38, ${0.06 * stormBlend})`);
        vignette.addColorStop(1, `rgba(220, 38, 38, ${pulse * stormBlend})`);
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Shimmering Sunbeams (Bright & clear when Stil, dimmed when Te luid)
      const sunOpacity = Math.max(0.1, (hasBgImage ? 0.52 : 1) * (1 - stormBlend * 0.85 - warnBlend * 0.3));
      ctx.save();
      ctx.globalAlpha = sunOpacity;
      for (let i = 0; i < 6; i++) {
        const rayX = w * (0.1 + i * 0.16) + Math.sin(t * 0.35 * motionScale + i * 1.4) * 28;
        const topWidth = 45 + (i % 3) * 22;
        const bottomWidth = topWidth * 2.8;
        const rayGrad = ctx.createLinearGradient(rayX, 0, rayX + 40, h * 0.85);
        rayGrad.addColorStop(0, palette.rayColor);
        rayGrad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(rayX - topWidth / 2, 0);
        ctx.lineTo(rayX + topWidth / 2, 0);
        ctx.lineTo(rayX + bottomWidth / 2 + 55, h * 0.88);
        ctx.lineTo(rayX - bottomWidth / 2 + 15, h * 0.88);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Acoustic shockwave rings rippling through water when Te luid
      shockwaveCooldown -= dt;
      if (status === 'te-luid' && shockwaveCooldown <= 0) {
        shockwaves.push({ r: 24, maxR: Math.max(w, h) * 0.52, alpha: 0.42 });
        shockwaveCooldown = 0.72;
      }
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.r += 260 * dt * motionScale;
        sw.alpha = Math.max(0, 0.42 * (1 - sw.r / sw.maxR));
        ctx.save();
        ctx.strokeStyle = `rgba(254, 202, 202, ${sw.alpha})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, sw.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        if (sw.r >= sw.maxR) shockwaves.splice(i, 1);
      }

      // 3. Rippling Water Surface at Top (glassy calm when Stil, choppy & turbulent when Te luid)
      const rippleAmp = 2.5 + warnBlend * 4.5 + stormBlend * 11.5;
      const rippleFreq = 1.4 + warnBlend * 1.4 + stormBlend * 5.2;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let x = 0; x <= w; x += 20) {
        const secondaryWave =
          stormBlend > 0.1 ? Math.cos(x * 0.032 - t * 6.5 * motionScale) * (4.5 * stormBlend) : 0;
        const y = 12 + Math.sin(x * 0.016 + t * rippleFreq * motionScale) * rippleAmp + secondaryWave;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, 0);
      ctx.closePath();
      ctx.fillStyle =
        stormBlend > 0.35
          ? `rgba(254, 226, 226, ${0.42 + stormBlend * 0.2})`
          : palette.surfaceGlow;
      ctx.fill();
      ctx.restore();

      const sandTop = h * 0.85;

      // 4-6. Procedural reef fallback when image is still decoding, or subtle live swaying edge kelp on top of painted reef
      if (!hasBgImage) {
        ctx.save();
        ctx.fillStyle = 'rgba(7, 45, 72, 0.28)';
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, h * 0.78);
        ctx.quadraticCurveTo(w * 0.18, h * 0.68, w * 0.36, h * 0.81);
        ctx.quadraticCurveTo(w * 0.56, h * 0.71, w * 0.74, h * 0.8);
        ctx.quadraticCurveTo(w * 0.88, h * 0.69, w, h * 0.77);
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        drawCoralCluster(ctx, w * 0.16, h * 0.86, 1.0, '#F472B6', '#FB7185');
        drawCoralCluster(ctx, w * 0.82, h * 0.85, 1.1, '#FB923C', '#F97316');
        drawCoralCluster(ctx, w * 0.44, h * 0.88, 0.72, '#A78BFA', '#C084FC');

        KELP_LAYOUT.forEach((stalk) => {
          drawKelp(ctx, stalk, w, h, t * motionScale, 1 + warnBlend * 0.8 + stormBlend * 2.8);
        });

        const sandGrad = ctx.createLinearGradient(0, sandTop, 0, h);
        sandGrad.addColorStop(0, palette.floorLight);
        sandGrad.addColorStop(1, palette.floorDark);
        ctx.fillStyle = sandGrad;
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, sandTop + 12);
        ctx.bezierCurveTo(w * 0.25, sandTop - 16, w * 0.52, sandTop + 26, w * 0.76, sandTop - 8);
        ctx.bezierCurveTo(w * 0.88, sandTop - 18, w * 0.95, sandTop + 6, w, sandTop + 4);
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();

        drawSeabedDetails(ctx, w, h, sandTop);
      } else {
        // Gentle swaying side-kelp accents to blend living motion with the hand-painted coral reef
        ctx.save();
        ctx.globalAlpha = 0.55;
        [KELP_LAYOUT[0], KELP_LAYOUT[1], KELP_LAYOUT[4], KELP_LAYOUT[5]].forEach((stalk) => {
          drawKelp(ctx, stalk, w, h, t * motionScale, 1 + warnBlend * 0.8 + stormBlend * 2.8);
        });
        ctx.restore();
      }

      // 7. Hand-painted Hanna-Barbera Treasure Chest (Schatkist) grounded on the sandy ocean floor
      const chestX = w * 0.52;
      const chestY = sandTop + Math.min(34, h * 0.068);
      const chestSprite = celSpritesRef.current.treasureChest;
      const chestOpen = done && status !== 'te-luid';
      const activePearls = status === 'te-luid' ? 0 : pearls;

      if (chestSprite) {
        const chestH = Math.max(58, Math.min(116, h * 0.168));
        const chestW = chestH * chestSprite.aspect;

        ctx.save();
        ctx.translate(chestX, chestY);

        // Soft sandy seabed contact shadow & shallow sand trough so the chest sits nestled into the ocean floor
        ctx.fillStyle =
          cfg.waterTheme === 'diepzee' ? 'rgba(6, 20, 44, 0.42)' : 'rgba(12, 48, 72, 0.34)';
        ctx.beginPath();
        ctx.ellipse(0, -chestH * 0.04, chestW * 0.44, Math.max(5, chestH * 0.095), 0, 0, Math.PI * 2);
        ctx.fill();

        // Warm pulsing golden pearl radiance rising from the painted chest when calm / complete
        if (chestOpen || activePearls > 0) {
          const glowR = chestOpen ? chestW * 0.92 + Math.sin(t * 3) * 7 : chestW * 0.62;
          const glow = ctx.createRadialGradient(0, -chestH * 0.52, 4, 0, -chestH * 0.52, glowR);
          glow.addColorStop(
            0,
            chestOpen ? 'rgba(254, 240, 138, 0.56)' : 'rgba(253, 224, 71, 0.28)'
          );
          glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, -chestH * 0.52, glowR, 0, Math.PI * 2);
          ctx.fill();
        }

        // Subtle underwater wobble when loud
        const chestShake = status === 'te-luid' ? Math.sin(t * 28) * 1.8 : 0;
        ctx.drawImage(chestSprite.canvas, -chestW / 2 + chestShake, -chestH, chestW, chestH);

        // Gentle water-depth tint & dancing caustic light band so the chest sits genuinely underwater
        const waterTint =
          cfg.waterTheme === 'diepzee'
            ? 'rgba(14, 58, 110, 0.24)'
            : cfg.waterTheme === 'zonsondergang'
              ? 'rgba(217, 119, 6, 0.14)'
              : 'rgba(14, 165, 233, 0.13)';
        ctx.fillStyle = waterTint;
        ctx.beginPath();
        ctx.ellipse(chestShake, -chestH * 0.45, chestW * 0.38, chestH * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();

        const causticOffset = Math.sin(t * 1.9) * (chestW * 0.12);
        const causticGrad = ctx.createLinearGradient(
          -chestW * 0.3 + causticOffset,
          -chestH * 0.9,
          chestW * 0.2 + causticOffset,
          -chestH * 0.2
        );
        causticGrad.addColorStop(0, 'rgba(224, 247, 255, 0)');
        causticGrad.addColorStop(0.5, 'rgba(224, 247, 255, 0.16)');
        causticGrad.addColorStop(1, 'rgba(224, 247, 255, 0)');
        ctx.fillStyle = causticGrad;
        ctx.beginPath();
        ctx.ellipse(chestShake, -chestH * 0.54, chestW * 0.34, chestH * 0.3, -0.25, 0, Math.PI * 2);
        ctx.fill();

        // Warm sand bank & small seabed stones cradling the bottom rim of the chest
        const sandRimColor =
          cfg.waterTheme === 'diepzee'
            ? 'rgba(130, 128, 110, 0.85)'
            : cfg.waterTheme === 'zonsondergang'
              ? 'rgba(214, 168, 120, 0.88)'
              : 'rgba(228, 194, 138, 0.9)';
        ctx.fillStyle = sandRimColor;
        ctx.beginPath();
        ctx.ellipse(chestShake, -chestH * 0.03, chestW * 0.41, Math.max(4, chestH * 0.068), 0, 0, Math.PI * 2);
        ctx.fill();

        // Twinkling pearl glints above the painted chest lid
        if (chestOpen || activePearls > 0) {
          const glintCount = chestOpen ? 5 : Math.min(3, activePearls);
          for (let g = 0; g < glintCount; g++) {
            const gx = (-0.24 + g * 0.12) * chestW;
            const gy = -chestH * (0.58 + (g % 2) * 0.14) - Math.sin(t * 2.5 + g * 1.3) * 3;
            const alpha = 0.45 + 0.5 * Math.abs(Math.sin(t * 3.2 + g * 1.7));
            ctx.fillStyle = `rgba(255, 251, 225, ${alpha})`;
            ctx.beginPath();
            ctx.arc(gx, gy, 2.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      } else {
        const chestScale = Math.min(1.12, Math.max(0.74, h / 540));
        ctx.save();
        ctx.translate(chestX, chestY - 12);
        ctx.scale(chestScale, chestScale);
        drawTreasureChest(ctx, 0, 0, activePearls, chestOpen, t);
        ctx.restore();
      }

      // Emit bubbles from treasure chest periodically (or turbulent bubbles everywhere when loud)
      if (Math.random() < (done ? 0.18 : 0.045) * motionScale) {
        bubblesRef.current.push({
          x: chestX + (Math.random() - 0.5) * 28,
          y: chestY - Math.max(28, h * 0.08),
          r: 2 + Math.random() * 3.5,
          vy: 0.65 + Math.random() * 0.55,
          wobblePhase: Math.random() * Math.PI * 2,
          alpha: 0.55,
        });
      }

      // 8. Shark Patrol (patrols clearly across the empty tank whenever Te luid)
      const shark = sharkRef.current;
      if (status === 'te-luid' && cfg.enableSharkWarning && !shark.active) {
        shark.active = true;
        shark.dir = Math.random() > 0.5 ? 1 : -1;
        shark.x = shark.dir === 1 ? -140 : w + 140;
        shark.y = h * (0.28 + Math.random() * 0.22);
        shark.phase = 0;
      }
      if (shark.active) {
        const sharkSpeed = status === 'te-luid' ? 235 : 380; // Bolts away quickly once quiet!
        shark.x += shark.dir * sharkSpeed * dt * motionScale;
        shark.phase += dt * 8.5 * motionScale;
        const sharkSprite = celSpritesRef.current.shark;
        if (sharkSprite) {
          drawSharkCelSprite(ctx, sharkSprite, shark.x, shark.y, shark.dir, shark.phase, h * 0.24);
        } else {
          drawShark(ctx, shark.x, shark.y, shark.dir, shark.phase);
        }
        if ((shark.dir === 1 && shark.x > w + 180) || (shark.dir === -1 && shark.x < -180)) {
          if (status === 'te-luid' && cfg.enableSharkWarning) {
            // Turn around and keep patrolling until the class gets quiet!
            shark.dir = shark.dir === 1 ? -1 : 1;
            shark.y = h * (0.26 + Math.random() * 0.26);
          } else {
            shark.active = false;
          }
        }
      }

      // 9. Update & Draw Food Flakes
      const activeFood = foodRef.current;
      for (let i = activeFood.length - 1; i >= 0; i--) {
        const flake = activeFood[i];
        flake.y += flake.vy * 35 * dt * motionScale;
        flake.x += (flake.vx + Math.sin(t * 2 + i) * 0.25) * 22 * dt;

        ctx.save();
        ctx.fillStyle = flake.color;
        ctx.strokeStyle = '#241108';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(flake.x, flake.y, flake.size * 1.05, flake.size * 0.65, t + i, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.beginPath();
        ctx.arc(flake.x - flake.size * 0.25, flake.y - flake.size * 0.15, flake.size * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (flake.eaten || flake.y > sandTop + 10) {
          activeFood.splice(i, 1);
        }
      }

      // 10. Update & Draw All Sea Creatures (Built-in + Custom Student Fish)
      const fishList = simFishRef.current;
      for (let i = 0; i < fishList.length; i++) {
        const fish = fishList[i];
        fish.phase += dt * (fish.scaredFactor > 0.3 ? 14 : 4.2) * motionScale;
        fish.enteringAlpha = Math.min(1, fish.enteringAlpha + dt * 1.4);

        // Update scared factor based on noiseStatus
        const targetScared = status === 'te-luid' ? 1 : status === 'rumoerig' ? 0.48 : 0;
        fish.scaredFactor +=
          (targetScared - fish.scaredFactor) *
          Math.min(1, dt * (targetScared > fish.scaredFactor ? 6.5 : 1.8));

        // Steering target
        let desiredX = fish.targetX;
        let desiredY = fish.targetY;
        let speedMult = 1;

        if (fish.leaving) {
          desiredX = fish.targetX < w / 2 ? -140 : w + 140;
          desiredY = fish.y;
          speedMult = 1.65;
        } else if (status === 'te-luid') {
          // Flee rapidly OUT of the center — off the side edges / deep into the kelp so the tank visibly empties!
          const fleeEdgeX = fish.hideSpotX < w / 2 ? -95 : w + 95;
          desiredX = fleeEdgeX;
          desiredY = h * 0.78;
          speedMult = 4.6;

          // Emit frightened bubble trail while fleeing
          if (Math.random() < 0.08 * motionScale && fish.x > 0 && fish.x < w) {
            bubblesRef.current.push({
              x: fish.x,
              y: fish.y,
              r: 2.2 + Math.random() * 2.5,
              vy: 1.1 + Math.random() * 0.6,
              wobblePhase: Math.random() * Math.PI * 2,
              alpha: 0.7,
            });
          }
        } else if (status === 'rumoerig') {
          // Nervous jittery hovering spread evenly across distinct lanes so fish never clump
          const count = Math.max(1, fishList.length);
          const laneFrac = (i + 0.5) / count;
          const goLeft = i % 2 === 0;
          desiredX = w * (goLeft ? 0.08 + laneFrac * 0.28 : 0.64 + laneFrac * 0.28);
          desiredY = h * (0.34 + ((i * 0.13) % 0.42));
          speedMult = 0.85;
        } else if (activeFood.length > 0 && fish.species !== 'kwal') {
          // Swim eagerly toward nearest food flake!
          let nearest: FoodFlake | null = null;
          let minDist = 360;
          for (const flake of activeFood) {
            const d = Math.hypot(flake.x - fish.x, flake.y - fish.y);
            if (d < minDist) {
              minDist = d;
              nearest = flake;
            }
          }
          if (nearest) {
            desiredX = nearest.x;
            desiredY = nearest.y;
            speedMult = 1.85;
            if (minDist < fish.size * 0.75) {
              nearest.eaten = true;
              bubblesRef.current.push({
                x: fish.x,
                y: fish.y - 8,
                r: 3,
                vy: 0.9,
                wobblePhase: Math.random() * Math.PI * 2,
                alpha: 0.75,
              });
            }
          }
        }

        const dx = desiredX - fish.x;
        const dy = desiredY - fish.y;
        const dist = Math.hypot(dx, dy);
        const minSpaceBase = Math.max(185, Math.min(w, h) * 0.30);

        if (status === 'stil' && !fish.leaving) {
          let targetCrowded = false;
          for (let j = 0; j < fishList.length; j++) {
            if (i === j) continue;
            const other = fishList[j];
            if (other.leaving) continue;
            if (Math.hypot(fish.targetX - other.x, fish.targetY - other.y) < minSpaceBase * 0.62) {
              targetCrowded = true;
              break;
            }
          }
          if (dist < 48 || targetCrowded) {
            const nextWp = pickSpacedWaypoint(w, h, fishList, fish.id, fish.x, fish.y);
            fish.targetX = nextWp.x;
            fish.targetY = nextWp.y;
          }
        }

        // Strong personal-space separation force + gentle soft collision push so creatures swim well apart
        let sepX = 0;
        let sepY = 0;
        let pushX = 0;
        let pushY = 0;
        if (status !== 'te-luid' && !fish.leaving) {
          for (let j = 0; j < fishList.length; j++) {
            if (i === j) continue;
            const other = fishList[j];
            if (other.leaving) continue;
            const ox = fish.x - other.x;
            const oy = fish.y - other.y;
            const d = Math.hypot(ox, oy);
            const minSpace = Math.max(minSpaceBase, (fish.size + other.size) * 4.5);
            if (d > 0.5 && d < minSpace) {
              const ratio = (minSpace - d) / minSpace;
              const strength = ratio * ratio * 230 + ratio * 95;
              sepX += (ox / d) * strength;
              sepY += (oy / d) * strength;

              // Direct soft positional nudge when fish get too close so sprites don't overlap
              const hardGap = minSpace * 0.52;
              if (d < hardGap && !(activeFood.length > 0 && fish.species !== 'kwal')) {
                const push = ((hardGap - d) / hardGap) * 70 * dt;
                pushX += (ox / d) * push;
                pushY += (oy / d) * push;
              }
            }
          }
        }

        const maxSpeed = fish.baseSpeed * 56 * speedMult * motionScale;
        const desiredVx = (dist > 1 ? (dx / dist) * maxSpeed : 0) + sepX;
        const desiredVy = (dist > 1 ? (dy / dist) * maxSpeed : 0) + sepY;
        const steerRate = status === 'te-luid' ? 8.5 : 2.6;
        fish.vx += (desiredVx - fish.vx) * Math.min(1, dt * steerRate);
        fish.vy += (desiredVy - fish.vy) * Math.min(1, dt * steerRate);

        // Gentle organic vertical bobbing (or nervous shake when rumoerig/loud)
        const jitterY =
          status === 'rumoerig'
            ? Math.sin(t * 22 + i * 3) * 14
            : Math.sin(fish.phase * 0.8) * (fish.species === 'kwal' ? 16 : 5);
        fish.x += fish.vx * dt + pushX;
        fish.y += (fish.vy + jitterY * 0.25) * dt + pushY;

        // Allow fish to flee off-screen past edges during Te luid or rotation; keep inside bounds when Stil
        if (status === 'te-luid' || fish.leaving) {
          fish.x = Math.max(-145, Math.min(w + 145, fish.x));
        } else {
          fish.x = Math.max(28, Math.min(w - 28, fish.x));
        }
        fish.y = Math.max(36, Math.min(sandTop - 16, fish.y));

        if (Math.abs(fish.vx) > 4) {
          fish.facing = fish.vx >= 0 ? 1 : -1;
        }

        // Fade out gently as fish hide off to the edges during Te luid or rotation
        const edgeDistance = Math.min(fish.x, w - fish.x);
        const hideAlpha =
          status === 'te-luid' || fish.leaving
            ? Math.max(0.08, Math.min(1, (edgeDistance + 30) / 110))
            : 1;

        ctx.save();
        ctx.globalAlpha = fish.enteringAlpha * hideAlpha;
        ctx.translate(fish.x, fish.y);

        // Subtle upward/downward pitch matching vertical swim direction
        const pitch = Math.max(-0.26, Math.min(0.26, fish.vy / 150));
        let bangY = -fish.size * 0.72 - 6;
        if (fish.kind === 'custom' && fish.customId) {
          const img = customImgCacheRef.current.get(fish.customId);
          const altImg = customAltImgCacheRef.current.get(fish.customId);
          drawCustomCreature(ctx, img, altImg, fish, pitch, cfg.showStudentNames);
        } else if (fish.species) {
          const celSprite = celSpritesRef.current[fish.species];
          if (celSprite) {
            const drawH = drawBuiltInCelSprite(ctx, celSprite, fish.species, fish, pitch, h);
            bangY = -drawH * 0.56 - 6;
          } else {
            drawBuiltInSpecies(ctx, fish.species, fish, pitch);
          }
        }

        // Startled exclamation indicator above fleeing/nervous fish!
        if (fish.scaredFactor > 0.42 && fish.x > 16 && fish.x < w - 16) {
          ctx.save();
          ctx.font = '700 18px "Outfit", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = status === 'te-luid' ? '#FEF08A' : '#FDE68A';
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.7)';
          ctx.lineWidth = 3;
          const label = status === 'te-luid' ? '!' : '?';
          ctx.strokeText(label, 0, bangY);
          ctx.fillText(label, 0, bangY);
          ctx.restore();
        }
        ctx.restore();
      }

      // Remove leaving fish once they swim cleanly off-screen
      if (fishList.some((f) => f.leaving && (f.x <= -105 || f.x >= w + 105))) {
        simFishRef.current = fishList.filter((f) => !f.leaving || (f.x > -105 && f.x < w + 105));
      }

      // 10b. Theme-unified underwater glaze & subtle dappled caustics unifying fish, chest & coral reef light
      if (stormBlend < 0.65) {
        const calmWeight = 1 - stormBlend * 0.7;
        if (cfg.waterTheme === 'diepzee') {
          ctx.fillStyle = `rgba(12, 45, 92, ${0.18 * calmWeight})`;
          ctx.fillRect(0, 0, w, h);
        } else if (cfg.waterTheme === 'zonsondergang') {
          const sunsetWash = ctx.createLinearGradient(0, 0, 0, h);
          sunsetWash.addColorStop(0, `rgba(251, 146, 60, ${0.16 * calmWeight})`);
          sunsetWash.addColorStop(0.65, `rgba(14, 116, 144, ${0.08 * calmWeight})`);
          sunsetWash.addColorStop(1, `rgba(12, 74, 110, ${0.12 * calmWeight})`);
          ctx.fillStyle = sunsetWash;
          ctx.fillRect(0, 0, w, h);
        } else {
          ctx.fillStyle = `rgba(56, 189, 248, ${0.055 * calmWeight})`;
          ctx.fillRect(0, 0, w, h);
        }
      }

      // 11. Rising Bubbles Foreground Layer (more chaotic bubbling when Te luid)
      const maxBubbles = status === 'te-luid' ? 54 : 28;
      const bubbleSpawnChance = status === 'te-luid' ? 0.35 : 0.08;
      if (bubblesRef.current.length < maxBubbles && Math.random() < bubbleSpawnChance * motionScale) {
        bubblesRef.current.push({
          x: Math.random() * w,
          y: sandTop + 10,
          r: 1.8 + Math.random() * (status === 'te-luid' ? 5.5 : 4.2),
          vy: (status === 'te-luid' ? 0.95 : 0.4) + Math.random() * 0.75,
          wobblePhase: Math.random() * Math.PI * 2,
          alpha: 0.28 + Math.random() * 0.38,
        });
      }

      for (let i = bubblesRef.current.length - 1; i >= 0; i--) {
        const b = bubblesRef.current[i];
        b.y -= b.vy * 42 * dt * motionScale;
        b.x += Math.sin(t * 2.2 + b.wobblePhase) * 0.35;

        ctx.save();
        ctx.strokeStyle = `rgba(36, 17, 8, ${b.alpha * 0.52})`;
        ctx.fillStyle = `rgba(224, 242, 254, ${b.alpha * 0.34})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Crisp cel rim highlight & dot
        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(0.95, b.alpha + 0.38)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(b.x, b.y, Math.max(1, b.r * 0.68), Math.PI * 1.08, Math.PI * 1.48);
        ctx.stroke();
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.95, b.alpha + 0.4)})`;
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.32, b.y - b.r * 0.32, b.r * 0.24, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (b.y < 14) {
          bubblesRef.current.splice(i, 1);
        }
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, []);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Drop a cheerful pinch of fish food right where the teacher or pupil tapped
    const colors = ['#F59E0B', '#FBBF24', '#EA580C', '#84CC16'];
    for (let i = 0; i < 6; i++) {
      foodRef.current.push({
        x: clickX + (Math.random() - 0.5) * 44,
        y: Math.max(20, clickY + (Math.random() - 0.5) * 18),
        vy: 0.45 + Math.random() * 0.3,
        vx: (Math.random() - 0.5) * 0.3,
        size: 3.5 + Math.random() * 2,
        color: colors[i % colors.length],
        eaten: false,
      });
    }
    for (let i = 0; i < 4; i++) {
      bubblesRef.current.push({
        x: clickX + (Math.random() - 0.5) * 26,
        y: clickY,
        r: 2.5 + Math.random() * 3,
        vy: 0.8 + Math.random() * 0.5,
        wobblePhase: Math.random() * Math.PI * 2,
        alpha: 0.65,
      });
    }
    onFoodDropped?.();
  };

  return (
    <div ref={containerRef} className="relative w-full h-full select-none overflow-hidden">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        aria-label="Interactief stil werken aquarium. Klik in het water om de vissen te voeren."
        className="block w-full h-full cursor-pointer"
      />
    </div>
  );
};

/* ============================================================================
 * Procedural Underwater Art & Sea Creature Renderers
 * ============================================================================ */

function drawKelp(
  ctx: CanvasRenderingContext2D,
  stalk: KelpStalk,
  w: number,
  h: number,
  t: number,
  speedBoost: number
) {
  const INK = '#241108';
  const baseX = stalk.xFrac * w;
  const baseY = h * 0.92;
  const segH = (stalk.heightFrac * h) / stalk.segments;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const points: { x: number; y: number; sway: number }[] = [{ x: baseX, y: baseY, sway: 0 }];
  for (let s = 1; s <= stalk.segments; s++) {
    const sway = Math.sin(t * 1.4 * speedBoost + stalk.phase + s * 0.55) * (s * 4.2);
    points.push({ x: baseX + sway, y: baseY - s * segH, sway });
  }

  // Ink-outlined side leaves along the kelp stalk
  for (let s = 2; s < stalk.segments; s++) {
    const pt = points[s];
    const leafDir = s % 2 === 0 ? 1 : -1;
    ctx.save();
    ctx.fillStyle = stalk.color;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.ellipse(
      pt.x + leafDir * 10,
      pt.y,
      11,
      4.5,
      leafDir * 0.35 + pt.sway * 0.01,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.stroke();
    // Cel leaf rib highlight
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(pt.x + leafDir * 4, pt.y);
    ctx.lineTo(pt.x + leafDir * 15, pt.y + leafDir * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Inked outer casing for central stem, then teal fill
  const traceStem = () => {
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let s = 1; s < points.length; s++) {
      const prev = points[s - 1];
      const cur = points[s];
      ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + cur.x) / 2, (prev.y + cur.y) / 2);
    }
    ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
  };

  ctx.strokeStyle = INK;
  ctx.lineWidth = stalk.thickness + 3.6;
  traceStem();
  ctx.stroke();

  ctx.strokeStyle = stalk.color;
  ctx.lineWidth = stalk.thickness;
  traceStem();
  ctx.stroke();
  ctx.restore();
}

function drawCoralCluster(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  colorA: string,
  colorB: string
) {
  const INK = '#241108';
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const branches = [
    { angle: -0.65, len: 46, width: 10, color: colorA },
    { angle: -0.25, len: 58, width: 12, color: colorB },
    { angle: 0.15, len: 52, width: 11, color: colorA },
    { angle: 0.58, len: 40, width: 9, color: colorB },
  ];

  branches.forEach((b) => {
    const ex = Math.sin(b.angle) * b.len;
    const ey = -Math.cos(b.angle) * b.len;
    const tx = ex * 0.55 + Math.sin(b.angle + 0.55) * 20;
    const ty = ey * 0.55 - Math.cos(b.angle + 0.55) * 20;

    // Ink contour pass
    ctx.strokeStyle = INK;
    ctx.lineWidth = b.width + 3.8;
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.quadraticCurveTo(ex * 0.4, ey * 0.65, ex, ey);
    ctx.stroke();
    ctx.lineWidth = b.width * 0.65 + 3.6;
    ctx.beginPath();
    ctx.moveTo(ex * 0.55, ey * 0.55);
    ctx.lineTo(tx, ty);
    ctx.stroke();

    // Colored fill pass
    ctx.strokeStyle = b.color;
    ctx.lineWidth = b.width;
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.quadraticCurveTo(ex * 0.4, ey * 0.65, ex, ey);
    ctx.stroke();
    ctx.lineWidth = b.width * 0.65;
    ctx.beginPath();
    ctx.moveTo(ex * 0.55, ey * 0.55);
    ctx.lineTo(tx, ty);
    ctx.stroke();

    // Crisp cartoon tip highlight dot
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.beginPath();
    ctx.arc(ex - 1, ey + 1, b.width * 0.18, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

function drawSeabedDetails(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  sandTop: number
) {
  ctx.save();
  // Smooth river pebbles
  const pebbles = [
    { x: 0.12, y: 24, rx: 18, ry: 8, c: '#94A3B8' },
    { x: 0.28, y: 34, rx: 14, ry: 6, c: '#64748B' },
    { x: 0.31, y: 38, rx: 9, ry: 4.5, c: '#CBD5E1' },
    { x: 0.72, y: 32, rx: 20, ry: 9, c: '#78716C' },
    { x: 0.88, y: 28, rx: 15, ry: 7, c: '#94A3B8' },
  ];

  pebbles.forEach((p) => {
    ctx.fillStyle = p.c;
    ctx.strokeStyle = '#241108';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(w * p.x, Math.min(h - 10, sandTop + p.y), p.rx, p.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.beginPath();
    ctx.ellipse(w * p.x - p.rx * 0.26, Math.min(h - 10, sandTop + p.y) - p.ry * 0.34, p.rx * 0.36, p.ry * 0.22, -0.2, 0, Math.PI * 2);
    ctx.fill();
  });

  // Expressive Hanna-Barbera coral starfish resting on sand
  const sx = w * 0.24;
  const sy = Math.min(h - 18, sandTop + 26);
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(-0.18);
  ctx.fillStyle = '#FB7185';
  ctx.strokeStyle = '#241108';
  ctx.lineWidth = 2.1;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const outerA = (i * Math.PI * 2) / 5 - Math.PI / 2;
    const innerA = outerA + Math.PI / 5;
    ctx.lineTo(Math.cos(outerA) * 16, Math.sin(outerA) * 10);
    ctx.lineTo(Math.cos(innerA) * 6.5, Math.sin(innerA) * 4.5);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Cute tiny comic eyes on starfish
  ctx.fillStyle = '#241108';
  ctx.beginPath();
  ctx.arc(-2.5, -1.2, 1.3, 0, Math.PI * 2);
  ctx.arc(2.5, -1.2, 1.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

function drawTreasureChest(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pearls: number,
  isOpen: boolean,
  t: number
) {
  const INK = '#241108';
  ctx.save();
  ctx.translate(x, y);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Soft shadow on sand
  ctx.fillStyle = 'rgba(24, 10, 4, 0.26)';
  ctx.beginPath();
  ctx.ellipse(0, 13, 38, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Golden celebration glow when open or pearls collected
  if (isOpen || pearls > 0) {
    const glowRadius = isOpen ? 76 + Math.sin(t * 3) * 7 : 40;
    const glow = ctx.createRadialGradient(0, -10, 4, 0, -10, glowRadius);
    glow.addColorStop(0, isOpen ? 'rgba(253, 224, 71, 0.58)' : 'rgba(253, 224, 71, 0.26)');
    glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -10, glowRadius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Chest base with warm cartoon wood + lower cel shadow
  ctx.fillStyle = '#92400E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.roundRect(-30, -12, 60, 26, 5);
  ctx.fill();

  ctx.fillStyle = '#78350F';
  ctx.fillRect(-29, 3, 58, 10);

  // Horizontal plank ink line
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-29, -1);
  ctx.lineTo(29, -1);
  ctx.stroke();

  // Re-stroke chest base border
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.roundRect(-30, -12, 60, 26, 5);
  ctx.stroke();

  // Gold straps with ink outlines & brass studs on chest base
  ctx.fillStyle = '#FACC15';
  ctx.lineWidth = 2;
  [-21, 15].forEach((sx) => {
    ctx.beginPath();
    ctx.roundRect(sx, -12, 6.5, 26, 1.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.arc(sx + 3.2, -5, 1.3, 0, Math.PI * 2);
    ctx.arc(sx + 3.2, 8, 1.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FACC15';
  });

  // Peeking gleaming pearls & gold coins inside chest
  const visibleGems = Math.min(8, pearls + (isOpen ? 5 : 0));
  for (let i = 0; i < visibleGems; i++) {
    const gx = -18 + (i % 5) * 9;
    const gy = -14 - Math.floor(i / 5) * 5.5;
    ctx.fillStyle = i % 2 === 0 ? '#FFFBEB' : '#FACC15';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(gx, gy, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(gx - 1.3, gy - 1.3, 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Hinged cartoon dome lid
  const lidTilt = isOpen ? -0.56 : pearls > 0 ? -0.16 - Math.min(0.20, pearls * 0.03) : 0;
  ctx.save();
  ctx.translate(-30, -12);
  ctx.rotate(lidTilt);
  ctx.fillStyle = '#B45309';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -9);
  ctx.quadraticCurveTo(30, -23, 60, -9);
  ctx.lineTo(60, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Lid cel top gloss
  ctx.fillStyle = 'rgba(254, 243, 199, 0.25)';
  ctx.beginPath();
  ctx.ellipse(30, -13, 18, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Lid gold bands with ink edges
  ctx.fillStyle = '#FACC15';
  ctx.lineWidth = 2;
  [9, 44.5].forEach((bx) => {
    ctx.fillRect(bx, -13.5, 6.5, 13.5);
    ctx.strokeRect(bx, -13.5, 6.5, 13.5);
  });
  ctx.restore();

  // Center golden lock clasp with keyhole
  ctx.fillStyle = '#FDE047';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-6, -16, 12, 12, 3);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(0, -11.5, 1.7, 0, Math.PI * 2);
  ctx.fill();

  // Twinkling 4-point cartoon sparkles around chest when open or holding pearls
  if (isOpen || pearls > 0) {
    const spPulse = 0.65 + 0.35 * Math.sin(t * 5.2);
    [[-22, -26], [24, -22], [2, -32]].forEach(([sx, sy], idx) => {
      const r = (isOpen ? 5.5 : 3.8) * (idx % 2 === 0 ? spPulse : 1.15 - spPulse * 0.3);
      ctx.fillStyle = '#FFFBEB';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sx, sy - r);
      ctx.quadraticCurveTo(sx, sy, sx + r, sy);
      ctx.quadraticCurveTo(sx, sy, sx, sy + r);
      ctx.quadraticCurveTo(sx, sy, sx - r, sy);
      ctx.quadraticCurveTo(sx, sy, sx, sy - r);
      ctx.fill();
      ctx.stroke();
    });
  }

  ctx.restore();
}

function drawSharkCelSprite(
  ctx: CanvasRenderingContext2D,
  sprite: ProcessedSprite,
  x: number,
  y: number,
  dir: 1 | -1,
  phase: number,
  targetH: number
) {
  const drawH = targetH;
  const drawW = drawH * sprite.aspect;
  const swimStretch = 1 + Math.sin(phase) * 0.04;
  const sway = Math.sin(phase * 0.5) * 0.04;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir * swimStretch, 1 / swimStretch);
  ctx.rotate(sway);
  ctx.drawImage(sprite.canvas, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();
}

function drawBuiltInCelSprite(
  ctx: CanvasRenderingContext2D,
  sprite: ProcessedSprite,
  species: BuiltInSpecies,
  fish: SimFish,
  pitch: number,
  canvasH: number
): number {
  // Subtle organic size variation per individual fish (0.92..1.08) around reef-proportional height
  const individualMult = 0.94 + ((fish.hueShift + 7) / 14) * 0.14;
  const drawH = canvasH * SPECIES_HEIGHT_FRAC[species] * individualMult;
  const drawW = drawH * sprite.aspect;
  const startled = fish.scaredFactor > 0.45;
  const shiver = startled ? Math.sin(fish.phase * 2.4) * 0.06 : 0;

  ctx.save();
  if (species === 'kwal') {
    const pulse = Math.sin(fish.phase * 0.85);
    const sx = 1 - pulse * 0.08;
    const sy = 1 + pulse * 0.09;
    ctx.rotate(fish.vx * 0.002 + shiver);
    ctx.scale(sx, sy);
    ctx.drawImage(sprite.canvas, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
    return drawH;
  }

  if (species === 'zeepaardje') {
    const bobAngle = Math.sin(fish.phase * 0.65) * 0.08 + shiver;
    const stretch = 1 + Math.sin(fish.phase) * 0.03;
    ctx.scale(fish.facing * stretch, 1 / stretch);
    ctx.rotate(bobAngle);
    ctx.drawImage(sprite.canvas, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
    return drawH;
  }

  // Natural swimming undulation: gentle squash-and-stretch + sinusoidal sway + vertical swim pitch
  const undulate = Math.sin(fish.phase * 1.15);
  const swimSquashX = 1 + undulate * (startled ? 0.065 : 0.038);
  const swimSquashY = 1 / swimSquashX;
  const swimRock = Math.cos(fish.phase * 0.85) * 0.045 + shiver;

  ctx.scale(fish.facing, 1);
  ctx.rotate(pitch * fish.facing + swimRock);
  ctx.scale(swimSquashX, swimSquashY);
  ctx.drawImage(sprite.canvas, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();
  return drawH;
}

function drawShark(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dir: 1 | -1,
  phase: number
) {
  const INK = '#241108';
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir, 1);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const wag = Math.sin(phase) * 9;

  // Tail fin
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.moveTo(-48, 0);
  ctx.lineTo(-86, -24 + wag);
  ctx.lineTo(-72, 0 + wag * 0.4);
  ctx.lineTo(-82, 20 + wag);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Pectoral fin
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.moveTo(8, 10);
  ctx.lineTo(-10, 30);
  ctx.lineTo(-14, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Dorsal fin
  ctx.beginPath();
  ctx.moveTo(-6, -16);
  ctx.quadraticCurveTo(4, -46, -22, -40);
  ctx.quadraticCurveTo(-16, -24, -22, -14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Main sleek cartoon body
  ctx.fillStyle = '#64748B';
  ctx.beginPath();
  ctx.moveTo(-54, 0);
  ctx.quadraticCurveTo(-8, -28, 66, -2);
  ctx.quadraticCurveTo(22, 24, -54, 0);
  ctx.closePath();
  ctx.fill();

  // Light belly + cel back gloss
  ctx.fillStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.moveTo(-30, 5);
  ctx.quadraticCurveTo(16, 20, 56, 2);
  ctx.quadraticCurveTo(18, 8, -30, 5);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
  ctx.beginPath();
  ctx.ellipse(-6, -10, 26, 3.5, -0.06, 0, Math.PI * 2);
  ctx.fill();

  // Outer body contour
  ctx.beginPath();
  ctx.moveTo(-54, 0);
  ctx.quadraticCurveTo(-8, -28, 66, -2);
  ctx.quadraticCurveTo(22, 24, -54, 0);
  ctx.closePath();
  ctx.stroke();

  // Gill slits
  ctx.lineWidth = 1.9;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(16 + i * 5.5, -4);
    ctx.lineTo(14 + i * 5.5, 6);
    ctx.stroke();
  }

  // Cheeky toothy Hanna-Barbera smirk
  ctx.beginPath();
  ctx.moveTo(32, 8);
  ctx.quadraticCurveTo(44, 11, 56, 4);
  ctx.stroke();

  // Comic white cartoon eye + furrowed brow
  drawEye(ctx, 42, -6, 5.2, false);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(36, -12);
  ctx.lineTo(47, -9.5);
  ctx.stroke();

  ctx.restore();
}

function drawCustomCreature(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | undefined,
  altImg: HTMLImageElement | undefined,
  fish: SimFish,
  pitch: number,
  showName: boolean
) {
  const wobbleAngle = Math.sin(fish.phase) * 0.06;
  const swimSquash = 1 + Math.sin(fish.phase * 1.4) * 0.035;
  const useAlt =
    Boolean(altImg && altImg.complete && altImg.naturalWidth > 0) &&
    Math.sin(fish.phase * 1.45) > 0;
  const activeImg = useAlt ? altImg : img;

  ctx.save();
  // Flip if swimming opposite to how the drawing faces
  const flipX = fish.facingLeftAsset ? -fish.facing : fish.facing;
  ctx.rotate(pitch * fish.facing + wobbleAngle);
  ctx.scale(flipX * swimSquash, 1 / swimSquash);

  if (activeImg && activeImg.complete && activeImg.naturalWidth > 0) {
    const aspect = activeImg.naturalWidth / activeImg.naturalHeight;
    const drawW = fish.size * 1.85;
    const drawH = drawW / Math.max(0.45, Math.min(2.2, aspect));
    ctx.drawImage(activeImg, -drawW / 2, -drawH / 2, drawW, drawH);
  } else {
    // Graceful fallback while image decodes
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.ellipse(0, 0, fish.size * 0.7, fish.size * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  if (showName && fish.customName) {
    ctx.save();
    ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    const textW = ctx.measureText(fish.customName).width;
    const tagY = fish.size * 0.65 + 10;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.56)';
    ctx.beginPath();
    ctx.roundRect(-textW / 2 - 8, tagY - 11, textW + 16, 19, 6);
    ctx.fill();
    ctx.fillStyle = '#F8FAFC';
    ctx.fillText(fish.customName, 0, tagY + 2);
    ctx.restore();
  }
}

function drawBuiltInSpecies(
  ctx: CanvasRenderingContext2D,
  species: BuiltInSpecies,
  fish: SimFish,
  pitch: number
) {
  const s = fish.size;
  const wag = Math.sin(fish.phase) * (s * 0.22);
  const startled = fish.scaredFactor > 0.45;

  ctx.save();
  if (species === 'kwal') {
    // Jellyfish stays upright and pulses rhythmically
    const pulse = Math.sin(fish.phase * 0.85);
    ctx.rotate(fish.vx * 0.002);
    drawJellyfish(ctx, s, pulse, fish.phase);
    ctx.restore();
    return;
  }

  if (species === 'zeepaardje') {
    ctx.scale(fish.facing, 1);
    ctx.rotate(Math.sin(fish.phase * 0.6) * 0.08);
    drawSeahorse(ctx, s, fish.phase, startled);
    ctx.restore();
    return;
  }

  ctx.scale(fish.facing, 1);
  ctx.rotate(pitch * fish.facing);

  switch (species) {
    case 'clownvis':
      drawClownfish(ctx, s, wag, startled);
      break;
    case 'doktersvis':
      drawBlueTang(ctx, s, wag, startled);
      break;
    case 'maanvis':
      drawAngelfish(ctx, s, wag, startled);
      break;
    case 'zeeschildpad':
      drawSeaTurtle(ctx, s, fish.phase, startled);
      break;
    case 'kogelvis':
      drawPufferfish(ctx, s, wag, startled);
      break;
    case 'rog':
      drawMantaRay(ctx, s, fish.phase);
      break;
  }

  ctx.restore();
}

function drawEye(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, startled: boolean) {
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#241108';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(x, y, startled ? r * 1.32 : r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#241108';
  ctx.beginPath();
  ctx.arc(x + r * 0.2, y, startled ? r * 0.45 : r * 0.56, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(x + r * 0.35, y - r * 0.25, r * 0.24, 0, Math.PI * 2);
  ctx.fill();
}

function drawClownfish(ctx: CanvasRenderingContext2D, s: number, wag: number, startled: boolean) {
  const INK = '#241108';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';

  // Tail
  ctx.fillStyle = '#EA580C';
  ctx.beginPath();
  ctx.moveTo(-s * 0.72, 0);
  ctx.lineTo(-s * 1.22, -s * 0.42 + wag);
  ctx.quadraticCurveTo(-s * 1.05, wag * 0.5, -s * 1.22, s * 0.42 + wag);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Dorsal & ventral fins
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.ellipse(-s * 0.05, -s * 0.48, s * 0.42, s * 0.2, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(-s * 0.15, s * 0.45, s * 0.28, s * 0.14, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Main body
  ctx.fillStyle = '#FB923C';
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.84, s * 0.52, 0, 0, Math.PI * 2);
  ctx.fill();

  // Crisp white clownfish bands with comic ink border
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.84, s * 0.52, 0, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  [-0.36, 0.18].forEach((bx) => {
    ctx.beginPath();
    ctx.roundRect(s * bx - s * 0.11, -s * 0.6, s * 0.22, s * 1.2, 4);
    ctx.fill();
    ctx.stroke();
  });
  ctx.restore();

  // Outer ink contour + cel sheen
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.84, s * 0.52, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Pectoral fin
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.ellipse(s * 0.04, s * 0.14, s * 0.22, s * 0.12, 0.35 + wag * 0.02, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cute smile
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(s * 0.64, s * 0.1, s * 0.12, 0.2, Math.PI * 0.85);
  ctx.stroke();

  drawEye(ctx, s * 0.48, -s * 0.1, s * 0.15, startled);
}

function drawBlueTang(ctx: CanvasRenderingContext2D, s: number, wag: number, startled: boolean) {
  const INK = '#241108';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.3;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Bright yellow tail
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.moveTo(-s * 0.68, 0);
  ctx.lineTo(-s * 1.18, -s * 0.4 + wag);
  ctx.lineTo(-s * 1.18, s * 0.4 + wag);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Dorsal & ventral fins
  ctx.fillStyle = '#1D4ED8';
  ctx.beginPath();
  ctx.ellipse(-s * 0.1, -s * 0.5, s * 0.45, s * 0.15, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Royal blue body
  ctx.fillStyle = '#2563EB';
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.88, s * 0.54, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Signature navy palette stripe
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.moveTo(-s * 0.62, -s * 0.16);
  ctx.quadraticCurveTo(0, -s * 0.52, s * 0.45, -s * 0.16);
  ctx.quadraticCurveTo(0, -s * 0.14, -s * 0.62, 0.06 * s);
  ctx.closePath();
  ctx.fill();

  // Cel back highlight + happy smile
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.ellipse(-s * 0.05, -s * 0.34, s * 0.36, s * 0.08, 0, 0, Math.PI * 2);
  ctx.fill();

  // Yellow pectoral accent
  ctx.fillStyle = '#FDE047';
  ctx.beginPath();
  ctx.ellipse(s * 0.02, s * 0.14, s * 0.24, s * 0.11, 0.4 + wag * 0.02, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(s * 0.68, s * 0.08, s * 0.12, 0.2, Math.PI * 0.85);
  ctx.stroke();

  drawEye(ctx, s * 0.52, -s * 0.12, s * 0.15, startled);
}

function drawAngelfish(ctx: CanvasRenderingContext2D, s: number, wag: number, startled: boolean) {
  const INK = '#241108';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.3;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Sweeping top & bottom fins
  ctx.fillStyle = '#FFFDF7';
  ctx.beginPath();
  ctx.moveTo(s * 0.72, 0);
  ctx.quadraticCurveTo(s * 0.05, -s * 1.05, -s * 0.68, -s * 0.96 + wag * 0.6);
  ctx.quadraticCurveTo(-s * 0.45, -s * 0.25, -s * 0.95, wag);
  ctx.quadraticCurveTo(-s * 0.45, s * 0.25, -s * 0.68, s * 0.96 + wag * 0.6);
  ctx.quadraticCurveTo(s * 0.05, s * 1.05, s * 0.72, 0);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#F59E0B';
  ctx.fillRect(-s * 0.4, -s, s * 0.2, s * 2);
  ctx.fillStyle = '#334155';
  ctx.fillRect(s * 0.02, -s, s * 0.18, s * 2);
  ctx.fillStyle = '#F59E0B';
  ctx.fillRect(s * 0.36, -s, s * 0.14, s * 2);
  ctx.restore();

  ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(s * 0.56, s * 0.08, s * 0.1, 0.2, Math.PI * 0.85);
  ctx.stroke();

  drawEye(ctx, s * 0.42, -s * 0.08, s * 0.13, startled);
}

function drawSeaTurtle(ctx: CanvasRenderingContext2D, s: number, phase: number, startled: boolean) {
  const INK = '#241108';
  const paddle = Math.sin(phase * 0.9) * 0.32;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';

  // Back flipper
  ctx.fillStyle = '#15803D';
  ctx.beginPath();
  ctx.ellipse(-s * 0.58, s * 0.32, s * 0.3, s * 0.13, -0.4 - paddle * 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Head
  ctx.fillStyle = '#22C55E';
  ctx.beginPath();
  ctx.ellipse(s * 0.78, -s * 0.04, s * 0.28, s * 0.2, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Domed shell
  ctx.fillStyle = '#166534';
  ctx.beginPath();
  ctx.ellipse(-s * 0.02, 0, s * 0.66, s * 0.44, 0, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Belly plate
  ctx.fillStyle = '#BEF264';
  ctx.beginPath();
  ctx.ellipse(-s * 0.02, s * 0.06, s * 0.62, s * 0.18, 0, 0, Math.PI);
  ctx.fill();
  ctx.stroke();

  // Hexagonal shell accents
  ctx.fillStyle = '#15803D';
  ctx.beginPath();
  ctx.ellipse(-s * 0.02, -s * 0.18, s * 0.22, s * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Front rowing flipper
  ctx.fillStyle = '#22C55E';
  ctx.save();
  ctx.translate(s * 0.28, s * 0.14);
  ctx.rotate(0.55 + paddle);
  ctx.beginPath();
  ctx.ellipse(s * 0.12, s * 0.22, s * 0.16, s * 0.38, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  drawEye(ctx, s * 0.88, -s * 0.1, s * 0.09, startled);
}

function drawSeahorse(ctx: CanvasRenderingContext2D, s: number, phase: number, startled: boolean) {
  const INK = '#241108';
  const finFlutter = Math.sin(phase * 3) * 0.25;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;
  ctx.lineCap = 'round';

  // Tiny dorsal fin
  ctx.fillStyle = '#FDBA74';
  ctx.beginPath();
  ctx.ellipse(-s * 0.36, s * 0.05, s * 0.2, s * 0.12, finFlutter, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Curved S-shaped body with dark outer stroke + amber fill stroke
  ctx.strokeStyle = INK;
  ctx.lineWidth = s * 0.48;
  ctx.beginPath();
  ctx.moveTo(s * 0.08, -s * 0.55);
  ctx.bezierCurveTo(-s * 0.24, -s * 0.12, s * 0.32, s * 0.35, -s * 0.08, s * 0.85);
  ctx.stroke();

  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = s * 0.36;
  ctx.stroke();

  // Curled tail tip
  ctx.strokeStyle = INK;
  ctx.lineWidth = s * 0.24;
  ctx.beginPath();
  ctx.arc(-s * 0.22, s * 0.86, s * 0.16, 0, Math.PI * 1.4);
  ctx.stroke();
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = s * 0.15;
  ctx.stroke();

  // Snout & head
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;
  ctx.fillStyle = '#FBBF24';
  ctx.beginPath();
  ctx.arc(s * 0.1, -s * 0.58, s * 0.28, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(s * 0.26, -s * 0.64, s * 0.34, s * 0.14, 4);
  ctx.fill();
  ctx.stroke();

  drawEye(ctx, s * 0.16, -s * 0.62, s * 0.095, startled);
}

function drawJellyfish(ctx: CanvasRenderingContext2D, s: number, pulse: number, phase: number) {
  const INK = '#241108';
  const bellW = s * (0.68 + pulse * 0.09);
  const bellH = s * (0.56 - pulse * 0.07);

  ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    const startX = i * (bellW * 0.28);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(startX, 0);
    ctx.bezierCurveTo(
      startX + Math.sin(phase + i) * 10,
      s * 0.45,
      startX - Math.sin(phase + i + 1) * 12,
      s * 0.85,
      startX + Math.sin(phase * 0.8 + i) * 8,
      s * 1.2
    );
    ctx.stroke();
    ctx.strokeStyle = 'rgba(244, 114, 182, 0.88)';
    ctx.lineWidth = 2.1;
    ctx.stroke();
  }

  const bellGrad = ctx.createRadialGradient(0, -bellH * 0.4, 2, 0, -bellH * 0.2, bellW);
  bellGrad.addColorStop(0, 'rgba(253, 242, 248, 0.96)');
  bellGrad.addColorStop(0.65, 'rgba(244, 114, 182, 0.82)');
  bellGrad.addColorStop(1, 'rgba(192, 132, 252, 0.90)');
  ctx.fillStyle = bellGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, bellW, Math.PI, 0);
  ctx.quadraticCurveTo(bellW * 0.5, bellH * 0.22, 0, bellH * 0.08);
  ctx.quadraticCurveTo(-bellW * 0.5, bellH * 0.22, -bellW, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Friendly cartoon eyes on jellyfish dome
  drawEye(ctx, -bellW * 0.28, -bellH * 0.25, s * 0.1, false);
  drawEye(ctx, bellW * 0.28, -bellH * 0.25, s * 0.1, false);
}

function drawPufferfish(ctx: CanvasRenderingContext2D, s: number, wag: number, startled: boolean) {
  const INK = '#241108';
  const puff = startled ? 1.26 : 1;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.3;
  ctx.lineJoin = 'round';

  // Tiny tail
  ctx.fillStyle = '#D97706';
  ctx.beginPath();
  ctx.moveTo(-s * 0.62 * puff, 0);
  ctx.lineTo(-s * 0.98 * puff, -s * 0.28 + wag);
  ctx.lineTo(-s * 0.98 * puff, s * 0.28 + wag);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Round spotted body
  ctx.fillStyle = '#FBBF24';
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.7 * puff, s * 0.62 * puff, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cream belly
  ctx.fillStyle = '#FEF3C7';
  ctx.beginPath();
  ctx.ellipse(s * 0.04, s * 0.22 * puff, s * 0.56 * puff, s * 0.34 * puff, 0, 0, Math.PI);
  ctx.fill();

  // Playful brown spots
  ctx.fillStyle = 'rgba(180, 83, 9, 0.45)';
  [
    [-0.25, -0.25, 0.1],
    [0.05, -0.32, 0.08],
    [-0.36, 0.04, 0.09],
    [0.18, -0.1, 0.07],
  ].forEach(([ox, oy, or]) => {
    ctx.beginPath();
    ctx.arc(s * ox * puff, s * oy * puff, s * or, 0, Math.PI * 2);
    ctx.fill();
  });

  // Little side fin & cheeky cartoon mouth
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.ellipse(-s * 0.05 * puff, s * 0.1 * puff, s * 0.16, s * 0.1, 0.3 + wag * 0.02, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FB7185';
  ctx.beginPath();
  ctx.ellipse(s * 0.64 * puff, s * 0.06 * puff, s * 0.08, s * 0.06, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (startled) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 5) {
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * s * 0.72 * puff, Math.sin(a) * s * 0.64 * puff);
      ctx.lineTo(Math.cos(a) * s * 0.9 * puff, Math.sin(a) * s * 0.82 * puff);
      ctx.stroke();
    }
  }

  drawEye(ctx, s * 0.36 * puff, -s * 0.14 * puff, s * 0.15, startled);
}

function drawMantaRay(ctx: CanvasRenderingContext2D, s: number, phase: number) {
  const INK = '#241108';
  const wingFlap = Math.sin(phase * 0.8) * s * 0.24;

  // Long graceful tail
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-s * 0.55, 0);
  ctx.quadraticCurveTo(-s * 1.1, wingFlap * 0.3, -s * 1.5, -wingFlap * 0.2);
  ctx.stroke();

  // Sweeping wings
  ctx.fillStyle = '#334155';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(s * 0.72, 0);
  ctx.quadraticCurveTo(s * 0.1, -s * 0.65 + wingFlap, -s * 0.55, -s * 0.16);
  ctx.lineTo(-s * 0.62, 0);
  ctx.lineTo(-s * 0.55, s * 0.16);
  ctx.quadraticCurveTo(s * 0.1, s * 0.65 - wingFlap, s * 0.72, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Soft pale underside sheen
  ctx.fillStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.ellipse(s * 0.12, 0, s * 0.42, s * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();

  drawEye(ctx, s * 0.48, -s * 0.08, s * 0.1, false);
}
