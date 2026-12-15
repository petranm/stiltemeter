import React, { useEffect, useRef } from 'react';
import { CustomCreature, ENVIRONMENT_LIMITS, ForestTheme, NoiseStatus } from '../types/aquarium';
import {
  getStageRect,
  loadCartoonSprite,
  ProcessedSprite,
  StageRect,
} from '../utils/spriteLoader';

import forestBgUrl from '../assets/images/bg_enchanted_forest_1796989173882.jpg';
import forestStagUrl from '../assets/images/sprite_forest_stag_1796994503172.jpg';
import forestFoxUrl from '../assets/images/sprite_forest_fox_1796994359400.jpg';
import forestSquirrelUrl from '../assets/images/sprite_forest_squirrel_1796994357487.jpg';
import forestBunnyUrl from '../assets/images/sprite_forest_bunny_1796994362031.jpg';
import forestOwlUrl from '../assets/images/sprite_forest_owl_1796994364937.jpg';
import forestHedgehogUrl from '../assets/images/sprite_forest_hedgehog_1796994452078.jpg';
import forestRobinUrl from '../assets/images/sprite_forest_robin_1796994451267.jpg';
import forestDuckUrl from '../assets/images/sprite_forest_duck_1796994488768.jpg';
import forestBadgerUrl from '../assets/images/sprite_forest_badger_1796994488101.jpg';
import forestBearUrl from '../assets/images/sprite_forest_bear_1796994386415.jpg';
import butterflyBlueUrl from '../assets/images/butterfly_blue_sprite_1797088992060.jpg';
import butterflyGoldUrl from '../assets/images/butterfly_gold_sprite_1797088994177.jpg';

const FOREST_BG_URL = forestBgUrl;
const INK = '#24150B';

type ForestSpriteKey =
  | 'stag'
  | 'fox'
  | 'squirrel'
  | 'bunny'
  | 'owl'
  | 'hedgehog'
  | 'robin'
  | 'duck'
  | 'badger'
  | 'bear'
  | 'butterflyBlue'
  | 'butterflyGold';

const FOREST_SPRITE_NATIVE_FACING: Record<ForestSpriteKey, 1 | -1> = {
  stag: -1,
  fox: -1,
  squirrel: 1,
  bunny: -1,
  owl: 1,
  hedgehog: 1,
  robin: -1,
  duck: -1,
  badger: 1,
  bear: 1,
  butterflyBlue: -1,
  butterflyGold: -1,
};

/**
 * Computes natural depth-perspective scaling based on vertical stage coordinate:
 * animals deeper in the sunlit clearing (smaller y) appear smaller; foreground animals (larger y) appear larger.
 */
function getForestDepthScale(
  normY: number,
  options?: { isTreeAnchored?: boolean; isButterfly?: boolean }
): number {
  if (options?.isTreeAnchored) return 1;
  if (options?.isButterfly) {
    const t = Math.max(0, Math.min(1, (normY - 0.28) / 0.6));
    return 0.66 + t * 0.48;
  }
  const t = Math.max(0, Math.min(1.15, (normY - 0.6) / 0.34));
  return 0.6 + t * 0.62;
}

interface EnchantedForestCanvasProps {
  noiseStatus: NoiseStatus;
  animalsCount: number;
  isSessionComplete: boolean;
  feedSignal: number;
  rotateSignal?: number;
  theme?: ForestTheme;
  customCreatures?: CustomCreature[];
  showStudentNames?: boolean;
  onAnimalFed?: () => void;
}

type WoodlandSpecies =
  | 'eekhoorn'
  | 'roodborstje'
  | 'konijn'
  | 'hertje'
  | 'bosuil'
  | 'vos'
  | 'egel'
  | 'vlinder-blauw'
  | 'das'
  | 'specht'
  | 'eendje'
  | 'vlinder-goud';

interface WoodlandSlot {
  species: WoodlandSpecies;
  label: string;
  spriteKey?: ForestSpriteKey;
  heightFrac: number; // base height relative to forest clearing canvas height (multiplied by depth perspective)
  homeX: number; // 0..1
  homeY: number; // 0..1 (grounded foot/perch baseline)
  fleeX: number; // 0..1 offscreen / bush hideout
  fleeY: number;
  scale: number;
  facing: 1 | -1;
  canRoam: boolean;
  isAerial?: boolean;
}

/**
 * 16 hand-placed natural spots tailored directly to the painted oak tree hollow,
 * oak branch & trunk, mossy boulder, red toadstools, forest brook, and sunlit clearing
 * with spread-out foreground/mid-ground/background perspective proportions.
 */
export const WOODLAND_SLOTS: WoodlandSlot[] = [
  { species: 'eekhoorn', label: 'Eekhoorn', spriteKey: 'squirrel', heightFrac: 0.115, homeX: 0.305, homeY: 0.755, fleeX: 0.22, fleeY: 0.48, scale: 0.96, facing: 1, canRoam: true },
  { species: 'roodborstje', label: 'Roodborstje', spriteKey: 'robin', heightFrac: 0.084, homeX: 0.345, homeY: 0.255, fleeX: 0.45, fleeY: -0.14, scale: 0.92, facing: -1, canRoam: false, isAerial: true },
  { species: 'konijn', label: 'Konijntje', spriteKey: 'bunny', heightFrac: 0.116, homeX: 0.38, homeY: 0.895, fleeX: -0.1, fleeY: 0.89, scale: 0.95, facing: -1, canRoam: true },
  { species: 'bosuil', label: 'Bosuil', spriteKey: 'owl', heightFrac: 0.112, homeX: 0.233, homeY: 0.433, fleeX: 0.233, fleeY: 0.433, scale: 0.96, facing: 1, canRoam: false },
  { species: 'hertje', label: 'Hertje', spriteKey: 'stag', heightFrac: 0.265, homeX: 0.56, homeY: 0.655, fleeX: 1.12, fleeY: 0.64, scale: 1.04, facing: -1, canRoam: true },
  { species: 'vlinder-blauw', label: 'Blauwe Vlinder', spriteKey: 'butterflyBlue', heightFrac: 0.074, homeX: 0.31, homeY: 0.78, fleeX: 0.36, fleeY: -0.15, scale: 0.95, facing: -1, canRoam: true, isAerial: true },
  { species: 'egel', label: 'Egeltje', spriteKey: 'hedgehog', heightFrac: 0.088, homeX: 0.535, homeY: 0.915, fleeX: 1.12, fleeY: 0.92, scale: 0.92, facing: -1, canRoam: true },
  { species: 'vos', label: 'Vosje', spriteKey: 'fox', heightFrac: 0.168, homeX: 0.665, homeY: 0.745, fleeX: 1.14, fleeY: 0.74, scale: 0.96, facing: -1, canRoam: false },
  { species: 'eendje', label: 'Eendje', spriteKey: 'duck', heightFrac: 0.098, homeX: 0.768, homeY: 0.845, fleeX: 1.14, fleeY: 0.86, scale: 0.92, facing: -1, canRoam: true },
  { species: 'specht', label: 'Specht', spriteKey: 'robin', heightFrac: 0.084, homeX: 0.862, homeY: 0.37, fleeX: 1.14, fleeY: 0.12, scale: 0.92, facing: 1, canRoam: false, isAerial: true },
  { species: 'das', label: 'Dasje', spriteKey: 'badger', heightFrac: 0.142, homeX: 0.425, homeY: 0.665, fleeX: -0.12, fleeY: 0.67, scale: 0.94, facing: 1, canRoam: false },
  { species: 'vlinder-goud', label: 'Gouden Vlinder', spriteKey: 'butterflyGold', heightFrac: 0.072, homeX: 0.57, homeY: 0.66, fleeX: 0.62, fleeY: -0.14, scale: 0.95, facing: -1, canRoam: true, isAerial: true },
  { species: 'konijn', label: 'Wit Konijntje', spriteKey: 'bunny', heightFrac: 0.112, homeX: 0.18, homeY: 0.875, fleeX: -0.1, fleeY: 0.87, scale: 0.92, facing: 1, canRoam: true },
  { species: 'eekhoorn', label: 'Rode Eekhoorn', spriteKey: 'squirrel', heightFrac: 0.112, homeX: 0.895, homeY: 0.685, fleeX: 1.12, fleeY: 0.56, scale: 0.92, facing: -1, canRoam: true },
  { species: 'egel', label: 'Klein Egeltje', spriteKey: 'hedgehog', heightFrac: 0.085, homeX: 0.615, homeY: 0.895, fleeX: 1.12, fleeY: 0.9, scale: 0.9, facing: -1, canRoam: true },
  { species: 'vlinder-blauw', label: 'Bosvlinder', spriteKey: 'butterflyBlue', heightFrac: 0.068, homeX: 0.67, homeY: 0.56, fleeX: 0.78, fleeY: -0.14, scale: 0.9, facing: -1, canRoam: true, isAerial: true },
];

interface ForestAnimalSim {
  slotIndex: number;
  x: number; // normalized 0..1
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  facing: 1 | -1;
  phase: number;
  enterProgress: number; // 0..1
  scaredFactor: number;
  leaving?: boolean;
}

interface DustMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

interface FallingLeaf {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  color: string;
  size: number;
}

interface ForestTreat {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  kind: 'acorn' | 'berry';
  eaten: boolean;
  life: number;
}

export const EnchantedForestCanvas: React.FC<EnchantedForestCanvasProps> = ({
  noiseStatus,
  animalsCount,
  isSessionComplete,
  feedSignal,
  rotateSignal = 0,
  theme = 'ochtendzon',
  customCreatures = [],
  showStudentNames = true,
  onAnimalFed,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const customImgsRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const customAltImgsRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const spritesRef = useRef<Partial<Record<ForestSpriteKey, ProcessedSprite>>>({});
  const sizeRef = useRef<{ w: number; h: number }>({ w: 1200, h: 620 });

  const propsRef = useRef({
    noiseStatus,
    animalsCount,
    isSessionComplete,
    theme,
    customCreatures,
    showStudentNames,
    onAnimalFed,
  });
  propsRef.current = {
    noiseStatus,
    animalsCount,
    isSessionComplete,
    theme,
    customCreatures,
    showStudentNames,
    onAnimalFed,
  };

  const animalsRef = useRef<ForestAnimalSim[]>([]);
  const motesRef = useRef<DustMote[]>([]);
  const leavesRef = useRef<FallingLeaf[]>([]);
  const treatsRef = useRef<ForestTreat[]>([]);

  // Preload custom student drawings (both resting & animated moving pose) for Betoverd Bos
  useEffect(() => {
    const map = customImgsRef.current;
    const altMap = customAltImgsRef.current;
    const validIds = new Set(customCreatures.map((c) => c.id));
    map.forEach((_, key) => {
      if (!validIds.has(key)) map.delete(key);
    });
    altMap.forEach((_, key) => {
      if (!validIds.has(key)) altMap.delete(key);
    });
    customCreatures.forEach((c) => {
      if (!map.has(c.id) || map.get(c.id)?.src !== c.imageDataUrl) {
        const img = new Image();
        img.src = c.imageDataUrl;
        map.set(c.id, img);
      }
      if (c.altImageDataUrl) {
        if (!altMap.has(c.id) || altMap.get(c.id)?.src !== c.altImageDataUrl) {
          const altImg = new Image();
          altImg.src = c.altImageDataUrl;
          altMap.set(c.id, altImg);
        }
      } else {
        altMap.delete(c.id);
      }
    });
  }, [customCreatures]);

  // Preload hand-painted Hanna-Barbera enchanted forest background & cel-art woodland sprites
  useEffect(() => {
    const img = new Image();
    img.src = FOREST_BG_URL;
    bgImgRef.current = img;

    let cancelled = false;
    const tasks: Promise<readonly [ForestSpriteKey, ProcessedSprite | null]>[] = [
      loadCartoonSprite(forestStagUrl).then((sp) => ['stag', sp] as const),
      loadCartoonSprite(forestFoxUrl).then((sp) => ['fox', sp] as const),
      loadCartoonSprite(forestSquirrelUrl).then((sp) => ['squirrel', sp] as const),
      loadCartoonSprite(forestBunnyUrl).then((sp) => ['bunny', sp] as const),
      loadCartoonSprite(forestOwlUrl).then((sp) => ['owl', sp] as const),
      loadCartoonSprite(forestHedgehogUrl).then((sp) => ['hedgehog', sp] as const),
      loadCartoonSprite(forestRobinUrl).then((sp) => ['robin', sp] as const),
      loadCartoonSprite(forestDuckUrl).then((sp) => ['duck', sp] as const),
      loadCartoonSprite(forestBadgerUrl).then((sp) => ['badger', sp] as const),
      loadCartoonSprite(forestBearUrl).then((sp) => ['bear', sp] as const),
      loadCartoonSprite(butterflyBlueUrl).then((sp) => ['butterflyBlue', sp] as const),
      loadCartoonSprite(butterflyGoldUrl).then((sp) => ['butterflyGold', sp] as const),
    ];
    Promise.all(tasks).then((results) => {
      if (cancelled) return;
      const map: Partial<Record<ForestSpriteKey, ProcessedSprite>> = {};
      results.forEach(([k, sp]) => {
        if (sp) map[k] = sp;
      });
      spritesRef.current = map;
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Synchronize visible woodland animal count (capped at ENVIRONMENT_LIMITS['betoverd-bos'] = 12)
  useEffect(() => {
    const targetCount = Math.min(ENVIRONMENT_LIMITS['betoverd-bos'], Math.max(1, animalsCount));
    const current = animalsRef.current;
    const active = current.filter((a) => !a.leaving);

    if (active.length > targetCount) {
      animalsRef.current = active.slice(0, targetCount);
    } else if (active.length < targetCount) {
      const usedSlots = new Set(current.map((a) => a.slotIndex));
      let needed = targetCount - active.length;
      for (let i = 0; i < WOODLAND_SLOTS.length && needed > 0; i++) {
        if (usedSlots.has(i)) continue;
        const slot = WOODLAND_SLOTS[i];
        current.push({
          slotIndex: i,
          x: active.length === 0 && i === 0 ? slot.homeX : slot.fleeX,
          y: active.length === 0 && i === 0 ? slot.homeY : slot.fleeY,
          vx: 0,
          vy: 0,
          targetX: slot.homeX,
          targetY: slot.homeY,
          facing: slot.facing,
          phase: Math.random() * Math.PI * 2,
          enterProgress: active.length === 0 && i === 0 ? 1 : 0,
          scaredFactor: 0,
        });
        usedSlots.add(i);
        needed -= 1;
      }
    }
  }, [animalsCount]);

  // Rotate an older forest animal out and invite a fresh visitor in when the clearing is full
  const lastRotateSignalRef = useRef(rotateSignal);
  useEffect(() => {
    if (rotateSignal === lastRotateSignalRef.current) return;
    lastRotateSignalRef.current = rotateSignal;

    const current = animalsRef.current;
    const active = current.filter((a) => !a.leaving);
    if (active.length === 0) return;

    const outgoing = active[0];
    outgoing.leaving = true;

    const usedSlots = new Set(current.map((a) => a.slotIndex));
    let nextSlot = -1;
    for (let i = 0; i < WOODLAND_SLOTS.length; i++) {
      if (!usedSlots.has(i)) {
        nextSlot = i;
        break;
      }
    }
    if (nextSlot === -1) {
      nextSlot = (outgoing.slotIndex + ENVIRONMENT_LIMITS['betoverd-bos']) % WOODLAND_SLOTS.length;
    }

    const slot = WOODLAND_SLOTS[nextSlot];
    current.push({
      slotIndex: nextSlot,
      x: slot.fleeX,
      y: slot.fleeY,
      vx: 0,
      vy: 0,
      targetX: slot.homeX,
      targetY: slot.homeY,
      facing: slot.facing,
      phase: Math.random() * Math.PI * 2,
      enterProgress: 0,
      scaredFactor: 0,
    });
  }, [rotateSignal]);

  // Drop acorns & berries when feedSignal triggers
  const lastFeedSignalRef = useRef(feedSignal);
  useEffect(() => {
    if (feedSignal === lastFeedSignalRef.current) return;
    lastFeedSignalRef.current = feedSignal;

    const { w, h } = sizeRef.current;
    const centerX = w * (0.34 + Math.random() * 0.34);
    for (let i = 0; i < 9; i++) {
      treatsRef.current.push({
        x: centerX + (Math.random() - 0.5) * 160,
        y: h * 0.12 + Math.random() * 40,
        vy: 140 + Math.random() * 60,
        targetY: h * (0.76 + Math.random() * 0.14),
        kind: i % 2 === 0 ? 'acorn' : 'berry',
        eaten: false,
        life: 0,
      });
    }
  }, [feedSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(200, Math.floor(rect.width));
      const h = Math.max(150, Math.floor(rect.height));
      sizeRef.current = { w, h };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    // Seed golden sunlit dust motes
    if (motesRef.current.length === 0) {
      for (let i = 0; i < 34; i++) {
        motesRef.current.push({
          x: Math.random(),
          y: Math.random() * 0.85,
          r: 1.5 + Math.random() * 2.5,
          vx: (Math.random() - 0.5) * 0.014,
          vy: -0.006 - Math.random() * 0.012,
          alpha: 0.3 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    let rafId = 0;
    let lastTime = performance.now();
    let stormBlend = 0;
    let warnBlend = 0;
    let bearPeekProgress = 0;
    const shockwaves: { r: number; maxR: number; alpha: number }[] = [];
    let shockwaveCooldown = 0;

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      const { w, h } = sizeRef.current;
      const { noiseStatus: status, isSessionComplete: done, theme: activeTheme } = propsRef.current;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const motionScale = prefersReducedMotion ? 0.3 : 1;

      const targetStorm = status === 'te-luid' ? 1 : 0;
      const targetWarn = status === 'rumoerig' ? 1 : 0;
      stormBlend += (targetStorm - stormBlend) * Math.min(1, dt * (targetStorm > stormBlend ? 5.5 : 2.3));
      warnBlend += (targetWarn - warnBlend) * Math.min(1, dt * 4);

      // Sleepy Grumpy Forest Bear peeks from behind the giant oak tree when classroom is too loud!
      const targetBear = status === 'te-luid' ? 1 : 0;
      bearPeekProgress +=
        (targetBear - bearPeekProgress) * Math.min(1, dt * (targetBear > bearPeekProgress ? 4.5 : 3.2));

      // 1. Hand-Painted Gouache Forest Clearing locked to stage coordinates (keeps owl in hollow, duck on brook!)
      const bgImg = bgImgRef.current;
      let stageRect: StageRect = { dx: 0, dy: 0, drawW: w, drawH: h };
      if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
        stageRect = getStageRect(bgImg, w, h, { zoom: 1.04, maxAspectStretch: 1.24, anchorY: 0.54 });
        ctx.drawImage(bgImg, stageRect.dx, stageRect.dy, stageRect.drawW, stageRect.drawH);
      } else {
        const fb = ctx.createLinearGradient(0, 0, 0, h);
        fb.addColorStop(0, '#FEF3C7');
        fb.addColorStop(0.5, '#65A30D');
        fb.addColorStop(1, '#14532D');
        ctx.fillStyle = fb;
        ctx.fillRect(0, 0, w, h);
      }
      const sx = (u: number) => stageRect.dx + u * stageRect.drawW;
      const sy = (v: number) => stageRect.dy + v * stageRect.drawH;

      // 1b. Forest Theme Backdrop Mood Wash (Herfstgoud / Maanlicht)
      if (activeTheme === 'herfstgoud') {
        const autumnGrad = ctx.createLinearGradient(0, 0, 0, h);
        autumnGrad.addColorStop(0, 'rgba(234, 88, 12, 0.30)');
        autumnGrad.addColorStop(0.5, 'rgba(217, 119, 6, 0.24)');
        autumnGrad.addColorStop(1, 'rgba(146, 64, 14, 0.22)');
        ctx.fillStyle = autumnGrad;
        ctx.fillRect(0, 0, w, h);
      } else if (activeTheme === 'maanlicht') {
        const nightGrad = ctx.createLinearGradient(0, 0, 0, h);
        nightGrad.addColorStop(0, 'rgba(12, 20, 62, 0.56)');
        nightGrad.addColorStop(0.55, 'rgba(23, 37, 84, 0.48)');
        nightGrad.addColorStop(1, 'rgba(10, 18, 42, 0.52)');
        ctx.fillStyle = nightGrad;
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Live Sunbeams / Moonbeams, Sparkling Brook Glints & Fireflies
      drawForestAtmosphere(
        ctx,
        w,
        h,
        stageRect,
        t * motionScale,
        motesRef.current,
        dt * motionScale,
        stormBlend,
        done,
        activeTheme
      );

      // 3. Sleepy Grumpy Bear peeking from behind the giant oak trunk on Te luid!
      if (bearPeekProgress > 0.02) {
        const bearSprite = spritesRef.current.bear;
        if (bearSprite) {
          drawGrumpyOakBearCel(ctx, bearSprite, stageRect, bearPeekProgress, t);
        } else {
          drawGrumpyOakBear(ctx, w, h, bearPeekProgress, t);
        }
      }

      // 4. Update & Draw Scattered Acorns & Berries
      const activeTreats = treatsRef.current;
      for (let i = activeTreats.length - 1; i >= 0; i--) {
        const tr = activeTreats[i];
        tr.life += dt;
        if (tr.y < tr.targetY) {
          tr.y = Math.min(tr.targetY, tr.y + tr.vy * dt * motionScale);
        }
        drawForestTreat(ctx, tr);
        if (tr.eaten || tr.life > 14) {
          activeTreats.splice(i, 1);
        }
      }

      // 5. Update & Draw All Active Woodland Creatures (sorted by stage y for natural depth!)
      const animals = animalsRef.current;
      const sorted = [...animals].sort((a, b) => a.y - b.y);
      const baseScale = Math.min(1.12, Math.max(0.72, stageRect.drawH / 540));

      for (let idx = 0; idx < sorted.length; idx++) {
        const a = sorted[idx];
        const slot = WOODLAND_SLOTS[a.slotIndex];
        a.phase += dt * (status === 'te-luid' ? 12 : 4.2) * motionScale;
        a.enterProgress = Math.min(1, a.enterProgress + dt * 1.2);

        const targetScared = status === 'te-luid' ? 1 : status === 'rumoerig' ? 0.5 : 0;
        a.scaredFactor +=
          (targetScared - a.scaredFactor) *
          Math.min(1, dt * (targetScared > a.scaredFactor ? 6 : 2));

        let destX = slot.homeX;
        let destY = slot.homeY;
        let moveRate = 1.6;

        if (a.leaving) {
          destX = slot.fleeX;
          destY = slot.fleeY;
          moveRate = 1.9;
        } else if (status === 'te-luid') {
          // Shy woodland animals bolt away into the hollow/bushes/sky!
          destX = slot.fleeX;
          destY = slot.fleeY;
          moveRate = 4.6;
        } else if (status === 'stil') {
          // Check for nearby acorns/berries for ground roamers
          let chasedTreat: ForestTreat | null = null;
          if (slot.canRoam && !slot.isAerial && activeTreats.length > 0 && slot.species !== 'eendje') {
            let bestDist = 260;
            for (const tr of activeTreats) {
              if (tr.y < tr.targetY - 12) continue;
              const d = Math.hypot(tr.x - sx(a.x), tr.y - sy(a.y));
              if (d < bestDist) {
                bestDist = d;
                chasedTreat = tr;
              }
            }
          }

          if (chasedTreat) {
            destX = (chasedTreat.x - stageRect.dx) / stageRect.drawW;
            destY = (chasedTreat.y - stageRect.dy) / stageRect.drawH;
            moveRate = 2.8;
            if (Math.hypot(chasedTreat.x - sx(a.x), chasedTreat.y - sy(a.y)) < 28) {
              chasedTreat.eaten = true;
            }
          } else if (slot.species === 'roodborstje') {
            // Robin hops gently along the sturdy oak branch
            destX = slot.homeX + Math.sin(a.phase * 0.32) * 0.018;
            destY = slot.homeY + Math.abs(Math.sin(a.phase * 0.64)) * -0.006;
            moveRate = 2.0;
          } else if (slot.species === 'specht') {
            // Woodpecker stays perched right against the right oak tree bark
            destX = slot.homeX;
            destY = slot.homeY + Math.sin(a.phase * 0.3) * 0.004;
            moveRate = 2.0;
          } else if (slot.isAerial) {
            // Butterflies flutter gracefully in a gentle figure-eight over flowers & sunbeams
            destX = slot.homeX + Math.sin(a.phase * 0.36 + a.slotIndex) * 0.075;
            destY = slot.homeY + Math.sin(a.phase * 0.72 + a.slotIndex) * 0.045;
            moveRate = 2.4;
          } else if (slot.canRoam) {
            // Gentle unhurried grazing wander near their own home territory (duck stays inside the brook!)
            const roamRangeX = slot.species === 'eendje' ? 0.028 : 0.05;
            const roamRangeY = slot.species === 'eendje' ? 0.015 : 0.016;
            destX = slot.homeX + Math.sin(a.phase * 0.22 + a.slotIndex) * roamRangeX;
            destY = slot.homeY + Math.cos(a.phase * 0.18 + a.slotIndex) * roamRangeY;
            moveRate = 1.6;
          }
        } else {
          // Rumoerig: freeze alertly right where they are
          destX = a.x;
          destY = a.y;
        }

        const dx = destX - a.x;
        const dy = destY - a.y;
        a.x += dx * Math.min(1, dt * moveRate * motionScale);
        a.y += dy * Math.min(1, dt * moveRate * motionScale);

        if (slot.species === 'specht' && status === 'stil') {
          a.facing = slot.facing;
        } else if (Math.abs(dx) > 0.004) {
          a.facing = dx >= 0 ? 1 : -1;
        } else if (status === 'stil' && !slot.canRoam) {
          a.facing = slot.facing;
        }

        // Owl ducks completely inside the dark oak hollow when Te luid!
        const owlHideAlpha =
          slot.species === 'bosuil' && status === 'te-luid' ? Math.max(0, 1 - a.scaredFactor * 1.4) : 1;
        const edgeFade =
          status === 'te-luid' || a.leaving
            ? Math.max(0, Math.min(1, Math.min(a.x + 0.05, 1.05 - a.x) * 8))
            : 1;

        ctx.save();
        ctx.globalAlpha = a.enterProgress * owlHideAlpha * edgeFade;
        const px = sx(a.x);
        const py = sy(a.y);
        const hopOffset =
          !slot.isAerial && slot.species !== 'eendje' && Math.abs(dx) > 0.008 && status !== 'rumoerig'
            ? Math.abs(Math.sin(a.phase * 2.2)) * (stageRect.drawH * 0.012)
            : 0;

        const isButterfly =
          slot.spriteKey === 'butterflyBlue' || slot.spriteKey === 'butterflyGold';
        const isTreeAnchored =
          slot.species === 'bosuil' || slot.species === 'roodborstje' || slot.species === 'specht';
        const depthScale = getForestDepthScale(a.y, { isTreeAnchored, isButterfly });

        const celSprite = slot.spriteKey ? spritesRef.current[slot.spriteKey] : undefined;
        let badgeY = py - 42 * baseScale * depthScale;

        if (celSprite && slot.spriteKey) {
          const drawH = stageRect.drawH * slot.heightFrac * depthScale;
          const drawW = drawH * celSprite.aspect;
          const happyBounce = done ? Math.abs(Math.sin(t * 5 + a.phase)) * (drawH * 0.08) : 0;
          const waterBob = slot.species === 'eendje' ? Math.sin(a.phase * 1.4) * (drawH * 0.04) : 0;
          const flapWave = isButterfly ? Math.sin(a.phase * 4.4) : 0;
          const flutterY = isButterfly ? Math.sin(a.phase * 4.4 + 0.8) * (drawH * 0.14) : 0;
          const breatheY = isButterfly
            ? 0.94 + Math.abs(flapWave) * 0.08
            : 1 + Math.sin(a.phase * 0.85) * 0.02;
          const breatheX = isButterfly
            ? 0.38 + Math.abs(flapWave) * 0.68
            : 1 / breatheY;
          const moveTilt = isButterfly
            ? Math.sin(a.phase * 1.4) * 0.14
            : !slot.isAerial && Math.abs(dx) > 0.008 && status !== 'rumoerig'
              ? Math.sin(a.phase * 2.2) * 0.055
              : slot.species === 'specht'
                ? Math.max(0, Math.sin(a.phase * 5.2)) * 0.13
                : 0;
          const shakeX = status === 'te-luid' ? Math.sin(t * 32 + idx) * 2.5 : 0;

          // Subtle concentric brook ripples beneath the swimming duck
          if (slot.species === 'eendje') {
            ctx.save();
            const ripplePulse = (t * 0.75 + a.slotIndex * 0.3) % 1;
            ctx.strokeStyle = `rgba(240, 249, 255, ${0.58 * (1 - ripplePulse * 0.75)})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.ellipse(
              px,
              py - drawH * 0.06,
              drawW * (0.38 + ripplePulse * 0.28),
              Math.max(3, drawH * (0.09 + ripplePulse * 0.06)),
              0,
              0,
              Math.PI * 2
            );
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(px, py - drawH * 0.06, drawW * 0.34, Math.max(2.5, drawH * 0.08), 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          } else if (!slot.isAerial && slot.species !== 'bosuil') {
            // Grounded contact shadow on mossy clearing
            ctx.fillStyle = 'rgba(20, 28, 12, 0.24)';
            ctx.beginPath();
            ctx.ellipse(px, py - 1, drawW * 0.34, Math.max(3.5, drawH * 0.045), 0, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.save();
          ctx.translate(px + shakeX, py - hopOffset - happyBounce + waterBob + flutterY);

          // Soft sunlit shimmer aura & tiny sparkles behind butterflies
          if (isButterfly) {
            const auraColor =
              slot.species === 'vlinder-goud'
                ? 'rgba(254, 240, 138, 0.42)'
                : 'rgba(186, 230, 253, 0.38)';
            const aura = ctx.createRadialGradient(0, -drawH * 0.5, 2, 0, -drawH * 0.5, drawH * 0.85);
            aura.addColorStop(0, auraColor);
            aura.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = aura;
            ctx.beginPath();
            ctx.arc(0, -drawH * 0.5, drawH * 0.85, 0, Math.PI * 2);
            ctx.fill();

            if (status === 'stil') {
              for (let s = 0; s < 2; s++) {
                const spPhase = a.phase * 1.8 + s * 2.4;
                const spAlpha = 0.25 + 0.45 * Math.abs(Math.sin(spPhase));
                ctx.fillStyle =
                  slot.species === 'vlinder-goud'
                    ? `rgba(254, 240, 138, ${spAlpha})`
                    : `rgba(224, 242, 254, ${spAlpha})`;
                ctx.beginPath();
                ctx.arc(
                  -a.facing * (drawW * 0.42 + s * 8),
                  -drawH * 0.45 + Math.sin(spPhase) * 6,
                  1.8,
                  0,
                  Math.PI * 2
                );
                ctx.fill();
              }
            }
          }

          const flipX =
            slot.species === 'bosuil' ? 1 : a.facing * FOREST_SPRITE_NATIVE_FACING[slot.spriteKey];
          ctx.scale(flipX * breatheX, breatheY);
          ctx.rotate(moveTilt);
          ctx.drawImage(celSprite.canvas, -drawW / 2, -drawH, drawW, drawH);
          ctx.restore();

          badgeY = py - drawH - 8 - hopOffset;
        } else {
          drawWoodlandAnimal(ctx, {
            species: slot.species,
            x: px,
            y: py - hopOffset,
            scale: slot.scale * baseScale * depthScale,
            facing: a.facing,
            phase: a.phase,
            status,
            t,
            done,
          });
        }

        // Alert icon (? or !) above startled woodland creatures
        if ((status === 'rumoerig' || status === 'te-luid') && px > 24 && px < w - 24 && py > 30) {
          ctx.save();
          ctx.font = '800 20px "Outfit", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#FEF08A';
          ctx.strokeStyle = INK;
          ctx.lineWidth = 3.5;
          const sym = status === 'te-luid' ? '!' : '?';
          ctx.strokeText(sym, px, Math.max(26, badgeY));
          ctx.fillText(sym, px, Math.max(26, badgeY));
          ctx.restore();
        }
        ctx.restore();
      }

      // Remove leaving woodland animals once they reach the clearing edge / hollow
      if (animals.some((a) => a.leaving)) {
        animalsRef.current = animals.filter((a) => {
          if (!a.leaving) return true;
          const sl = WOODLAND_SLOTS[a.slotIndex];
          return Math.hypot(a.x - sl.fleeX, a.y - sl.fleeY) >= 0.04;
        });
      }

      // 5b. Render Custom Student Drawings in Betoverd Bos (animated two-pose hopping/fluttering!)
      const { customCreatures: forestCustom, showStudentNames: showNames } = propsRef.current;
      if (forestCustom.length > 0) {
        const floorSpots = [
          { x: 0.44, y: 0.88 },
          { x: 0.60, y: 0.71 },
          { x: 0.28, y: 0.86 },
          { x: 0.50, y: 0.72 },
          { x: 0.65, y: 0.86 },
          { x: 0.36, y: 0.70 },
        ];
        const airSpots = [
          { x: 0.48, y: 0.34 },
          { x: 0.66, y: 0.40 },
          { x: 0.36, y: 0.44 },
          { x: 0.76, y: 0.32 },
          { x: 0.56, y: 0.52 },
        ];
        forestCustom.forEach((item, idx) => {
          const restImg = customImgsRef.current.get(item.id);
          const altImg = customAltImgsRef.current.get(item.id);
          const hasAlt = Boolean(altImg && altImg.complete && altImg.naturalWidth > 0);
          const isAir = item.placement === 'air';
          const spotY = isAir
            ? airSpots[idx % airSpots.length].y
            : floorSpots[idx % floorSpots.length].y;
          const customDepthScale = getForestDepthScale(spotY, { isButterfly: isAir });
          const speedMul = item.speed === 'vlot' ? 1.55 : item.speed === 'rustig' ? 0.65 : 1;
          const useAlt =
            hasAlt &&
            status === 'stil' &&
            Math.sin(t * (isAir ? 4.4 : 3.2) * speedMul * motionScale + idx) > 0;
          const img = useAlt ? altImg : restImg;
          if (!img || !img.complete || img.naturalWidth === 0) return;

          const sizeMul = item.size === 'klein' ? 0.105 : item.size === 'groot' ? 0.18 : 0.14;
          const maxDim = stageRect.drawH * sizeMul * customDepthScale;
          const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
          const drawW = aspect >= 1 ? maxDim : maxDim * aspect;
          const drawH = aspect >= 1 ? maxDim / aspect : maxDim;

          let px = 0;
          let py = 0;
          let flip = item.facingLeft ? -1 : 1;
          let hop = 0;

          if (isAir) {
            const sp = airSpots[idx % airSpots.length];
            const driftX = Math.sin(t * 0.7 * speedMul * motionScale + idx * 1.9) * 0.09;
            const driftY = Math.sin(t * 1.4 * speedMul * motionScale + idx * 1.3) * 0.04;
            const fleeLift = stormBlend * -0.26;
            px = sx(sp.x + driftX);
            py = sy(sp.y + driftY + fleeLift);
            if (Math.cos(t * 0.7 * speedMul * motionScale + idx * 1.9) < 0) flip *= -1;
          } else {
            const sp = floorSpots[idx % floorSpots.length];
            const wander =
              status === 'stil'
                ? Math.sin(t * 0.5 * speedMul * motionScale + idx * 2.1) * 0.045
                : 0;
            const fleeOffset = stormBlend * (sp.x < 0.5 ? -0.18 : 0.18);
            px = sx(sp.x + wander + fleeOffset);
            py = sy(sp.y);
            if (status === 'stil' && Math.cos(t * 0.5 * speedMul * motionScale + idx * 2.1) < 0) {
              flip *= -1;
            }
            hop =
              status === 'stil'
                ? Math.abs(Math.sin(t * 3.1 * speedMul * motionScale + idx)) * (stageRect.drawH * 0.012)
                : 0;
          }

          const happyBounce = done ? Math.abs(Math.sin(t * 5 + idx)) * 8 : 0;
          const shakeX = status === 'te-luid' ? Math.sin(t * 30 + idx) * 2.5 : 0;
          const alpha = Math.max(0.15, 1 - stormBlend * 0.7);

          ctx.save();
          ctx.globalAlpha = alpha;
          if (!isAir) {
            ctx.fillStyle = 'rgba(20, 28, 12, 0.25)';
            ctx.beginPath();
            ctx.ellipse(px, py - 1, drawW * 0.34, 4.5, 0, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.translate(px + shakeX, py - hop - happyBounce);
          ctx.save();
          ctx.scale(flip, 1);
          if (isAir) {
            ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
          } else {
            ctx.drawImage(img, -drawW / 2, -drawH, drawW, drawH);
          }
          ctx.restore();

          if (showNames && item.name) {
            const labelY = isAir ? drawH / 2 + 12 : 13;
            ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
            ctx.textAlign = 'center';
            const pw = ctx.measureText(item.name).width + 12;
            ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
            ctx.beginPath();
            ctx.roundRect(-pw / 2, labelY - 10, pw, 16, 6);
            ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.fillText(item.name, 0, labelY + 2);
          }
          ctx.restore();
        });
      }

      // 5c. Theme-aware forest clearing glaze uniting all painted animals seamlessly with the canopy lighting
      if (stormBlend < 0.7) {
        if (activeTheme === 'herfstgoud') {
          ctx.fillStyle = `rgba(234, 88, 12, ${0.15 * (1 - stormBlend * 0.7)})`;
          ctx.fillRect(0, 0, w, h);
        } else if (activeTheme === 'maanlicht') {
          ctx.fillStyle = `rgba(23, 42, 108, ${0.24 * (1 - stormBlend * 0.6)})`;
          ctx.fillRect(0, 0, w, h);
        } else {
          ctx.fillStyle = `rgba(254, 243, 199, ${0.045 * (1 - stormBlend)})`;
          ctx.fillRect(0, 0, w, h);
        }
      }

      // 6. Rustling Wind-Blown Leaves (extra golden autumn leaves in Herfstgoud, sudden gust when Te luid!)
      const isAutumn = activeTheme === 'herfstgoud';
      const leafChance = status === 'te-luid' ? 0.35 : isAutumn ? 0.065 : 0.015;
      const maxLeaves = status === 'te-luid' ? 32 : isAutumn ? 18 : 8;
      if (leavesRef.current.length < maxLeaves && Math.random() < leafChance * motionScale) {
        const leafColors = isAutumn
          ? ['#EA580C', '#D97706', '#F59E0B', '#B91C1C', '#CA8A04']
          : activeTheme === 'maanlicht'
            ? ['#1E3A8A', '#0F766E', '#334155', '#166534']
            : ['#65A30D', '#CA8A04', '#EA580C', '#16A34A', '#D97706'];
        leavesRef.current.push({
          x: status === 'te-luid' ? -20 : Math.random() * w,
          y: status === 'te-luid' ? Math.random() * h * 0.55 : -12,
          vx: status === 'te-luid' ? 240 + Math.random() * 140 : 18 + Math.random() * 24,
          vy: status === 'te-luid' ? 35 + Math.random() * 45 : 22 + Math.random() * 24,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 6,
          color: leafColors[Math.floor(Math.random() * leafColors.length)],
          size: 7 + Math.random() * 5,
        });
      }
      for (let i = leavesRef.current.length - 1; i >= 0; i--) {
        const lf = leavesRef.current[i];
        lf.x += lf.vx * dt * motionScale;
        lf.y += (lf.vy + Math.sin(t * 4 + i) * 18) * dt * motionScale;
        lf.rot += lf.vrot * dt * motionScale;
        ctx.save();
        ctx.translate(lf.x, lf.y);
        ctx.rotate(lf.rot);
        ctx.fillStyle = lf.color;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-lf.size, 0);
        ctx.quadraticCurveTo(0, -lf.size * 0.72, lf.size, 0);
        ctx.quadraticCurveTo(0, lf.size * 0.72, -lf.size, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Central leaf vein & tiny stem
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(-lf.size * 1.25, 0);
        ctx.lineTo(lf.size * 0.75, 0);
        ctx.stroke();
        ctx.restore();
        if (lf.x > w + 40 || lf.y > h + 40) leavesRef.current.splice(i, 1);
      }

      // 7. Dramatic Classroom Noise Overlays
      if (warnBlend > 0.01) {
        ctx.fillStyle = `rgba(217, 119, 6, ${0.14 * warnBlend})`;
        ctx.fillRect(0, 0, w, h);
      }

      if (stormBlend > 0.01) {
        ctx.fillStyle = `rgba(15, 23, 42, ${0.34 * stormBlend})`;
        ctx.fillRect(0, 0, w, h);

        const pulse = 0.28 + Math.sin(t * 7.5) * 0.09;
        const vignette = ctx.createRadialGradient(
          w * 0.5,
          h * 0.5,
          Math.min(w, h) * 0.24,
          w * 0.5,
          h * 0.5,
          Math.max(w, h) * 0.68
        );
        vignette.addColorStop(0, `rgba(220, 38, 38, ${0.05 * stormBlend})`);
        vignette.addColorStop(1, `rgba(220, 38, 38, ${pulse * stormBlend})`);
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, w, h);
      }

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
        ctx.arc(w * 0.5, h * 0.46, sw.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        if (sw.r >= sw.maxR) shockwaves.splice(i, 1);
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
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    const { h } = sizeRef.current;

    for (let i = 0; i < 5; i++) {
      treatsRef.current.push({
        x: cx + (Math.random() - 0.5) * 60,
        y: Math.min(cy, h * 0.74),
        vy: 150 + Math.random() * 50,
        targetY: Math.max(h * 0.74, Math.min(h * 0.9, cy + 40 + Math.random() * 35)),
        kind: i % 2 === 0 ? 'acorn' : 'berry',
        eaten: false,
        life: 0,
      });
    }
    onAnimalFed?.();
  };

  return (
    <div ref={containerRef} className="relative w-full h-full select-none overflow-hidden">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        aria-label="Interactief betoverd bos. Wanneer het stil is in de klas komen er steeds meer bosdieren tevoorschijn."
        className="block w-full h-full cursor-pointer"
      />
    </div>
  );
};

/* ============================================================================
 * Enchanted Forest Atmosphere & Classic Cel-Animated Woodland Creatures
 * ============================================================================ */

function drawForestAtmosphere(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  stageRect: StageRect,
  t: number,
  motes: DustMote[],
  dt: number,
  stormBlend: number,
  done: boolean,
  theme: ForestTheme
) {
  // Light shafts slanting from upper-right canopy (golden sun, rich autumn sun, or cool moonlight)
  const sunAlpha = Math.max(0.08, (done ? 1.25 : 1) * (1 - stormBlend * 0.85));
  const beamColor =
    theme === 'maanlicht'
      ? 'rgba(186, 230, 253, 0.17)'
      : theme === 'herfstgoud'
        ? 'rgba(253, 186, 116, 0.25)'
        : 'rgba(254, 243, 199, 0.22)';
  const beamFade =
    theme === 'maanlicht'
      ? 'rgba(186, 230, 253, 0)'
      : theme === 'herfstgoud'
        ? 'rgba(253, 186, 116, 0)'
        : 'rgba(254, 243, 199, 0)';

  ctx.save();
  ctx.globalAlpha = sunAlpha;
  for (let i = 0; i < 4; i++) {
    const startX = w * (0.52 + i * 0.1) + Math.sin(t * 0.4 + i) * 18;
    const beamGrad = ctx.createLinearGradient(startX, 0, startX - 180, h * 0.85);
    beamGrad.addColorStop(0, beamColor);
    beamGrad.addColorStop(1, beamFade);
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(startX - 24, 0);
    ctx.lineTo(startX + 34, 0);
    ctx.lineTo(startX - 110, h * 0.88);
    ctx.lineTo(startX - 210, h * 0.88);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Gentle sparkling water glints along the painted forest brook on lower-right
  ctx.save();
  ctx.strokeStyle =
    theme === 'maanlicht'
      ? `rgba(191, 219, 254, ${0.58 * (1 - stormBlend * 0.6)})`
      : theme === 'herfstgoud'
        ? `rgba(254, 215, 170, ${0.52 * (1 - stormBlend * 0.6)})`
        : `rgba(255, 255, 255, ${0.5 * (1 - stormBlend * 0.6)})`;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  const brookPoints = [
    [0.64, 0.74],
    [0.69, 0.8],
    [0.74, 0.85],
    [0.68, 0.9],
    [0.78, 0.92],
  ];
  brookPoints.forEach(([bx, by], i) => {
    const shimmer = Math.sin(t * 3 + i * 1.6) * 8;
    const gx = stageRect.dx + stageRect.drawW * bx;
    const gy = stageRect.dy + stageRect.drawH * by;
    ctx.beginPath();
    ctx.moveTo(gx - 10 + shimmer, gy);
    ctx.lineTo(gx + 12 + shimmer, gy);
    ctx.stroke();
  });
  ctx.restore();

  // Floating sunlit pollen or glowing twilight fireflies in Maanlicht!
  ctx.save();
  for (let i = 0; i < motes.length; i++) {
    const m = motes[i];
    m.x += (m.vx + Math.sin(t + m.phase) * 0.005) * dt;
    m.y += m.vy * dt;
    if (m.y < -0.05) {
      m.y = 0.88;
      m.x = Math.random();
    }
    if (m.x < 0) m.x = 1;
    if (m.x > 1) m.x = 0;
    const pulse = 0.45 + 0.55 * Math.sin(t * (theme === 'maanlicht' ? 3.2 : 2.5) + m.phase);
    const glow = m.alpha * pulse * (1 - stormBlend * 0.8);
    const mx = m.x * w;
    const my = m.y * h;

    if (theme === 'maanlicht') {
      const halo = ctx.createRadialGradient(mx, my, 0, mx, my, m.r * 4.5);
      halo.addColorStop(0, `rgba(217, 249, 157, ${Math.min(0.95, glow * 1.45)})`);
      halo.addColorStop(0.45, `rgba(163, 230, 53, ${glow * 0.55})`);
      halo.addColorStop(1, 'rgba(163, 230, 53, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(mx, my, m.r * 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(254, 249, 195, ${Math.min(1, glow * 1.6)})`;
      ctx.beginPath();
      ctx.arc(mx, my, m.r * 1.15, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle =
        theme === 'herfstgoud'
          ? `rgba(253, 186, 116, ${glow})`
          : `rgba(254, 240, 138, ${glow})`;
      ctx.beginPath();
      ctx.arc(mx, my, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawForestTreat(ctx: CanvasRenderingContext2D, tr: ForestTreat) {
  ctx.save();
  ctx.translate(tr.x, tr.y);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  if (tr.kind === 'acorn') {
    // Ground shadow
    ctx.fillStyle = 'rgba(20, 28, 12, 0.24)';
    ctx.beginPath();
    ctx.ellipse(0, 8.5, 5.5, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Acorn stem
    ctx.beginPath();
    ctx.moveTo(0, -6.5);
    ctx.lineTo(1.8, -10.5);
    ctx.stroke();

    // Warm golden-brown acorn nut + cel gloss
    ctx.fillStyle = '#D97706';
    ctx.beginPath();
    ctx.ellipse(0, 2.2, 5.2, 6.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.ellipse(-1.8, 2, 1.3, 2.6, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Oak cap with cartoon hatching
    ctx.fillStyle = '#78350F';
    ctx.beginPath();
    ctx.arc(0, -1, 6.0, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-3, -4);
    ctx.lineTo(1, -1);
    ctx.moveTo(1, -4.5);
    ctx.lineTo(4, -1.5);
    ctx.stroke();
  } else {
    // Tiny green leaf beside berry
    ctx.fillStyle = '#22C55E';
    ctx.beginPath();
    ctx.ellipse(3.5, -4, 3.8, 2, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#E11D48';
    ctx.beginPath();
    ctx.arc(0, 0, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath();
    ctx.arc(-1.8, -1.8, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawGrumpyOakBearCel(
  ctx: CanvasRenderingContext2D,
  sprite: ProcessedSprite,
  stageRect: StageRect,
  progress: number,
  t: number
) {
  const drawH = stageRect.drawH * 0.42;
  const drawW = drawH * sprite.aspect;
  const shake = Math.sin(t * 14) * 2.2 * progress;
  const bx = stageRect.dx + stageRect.drawW * (0.16 + progress * 0.145) + shake;
  const by = stageRect.dy + stageRect.drawH * 0.78;

  ctx.save();
  ctx.translate(bx, by);
  ctx.drawImage(sprite.canvas, -drawW / 2, -drawH, drawW, drawH);

  // Classic Hanna-Barbera speech bubble "Ssst!"
  if (progress > 0.45) {
    const uiScale = Math.min(1.05, Math.max(0.7, stageRect.drawH / 540));
    ctx.save();
    ctx.translate(drawW * 0.44, -drawH * 0.84);
    ctx.scale(uiScale, uiScale);
    ctx.fillStyle = '#FFFDF7';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.roundRect(-34, -22, 74, 34, 14);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-22, 10);
    ctx.lineTo(-36, 22);
    ctx.lineTo(-8, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(-24, 4, 20, 9);

    ctx.fillStyle = '#991B1B';
    ctx.font = '800 17px "Outfit", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Ssst!', 3, 1);
    ctx.restore();
  }
  ctx.restore();
}

/** Lovable Hanna-Barbera Sleepy Grumpy Bear peeking from behind the oak trunk when Te luid! */
function drawGrumpyOakBear(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  progress: number,
  t: number
) {
  const bx = w * 0.27 + progress * (w * 0.085);
  const by = h * 0.62;
  const s = Math.min(1.25, Math.max(0.8, h / 480));

  ctx.save();
  ctx.translate(bx, by);
  ctx.scale(s, s);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;

  // Big furry bear body edge
  ctx.fillStyle = '#78350F';
  ctx.beginPath();
  ctx.ellipse(-8, 42, 36, 46, 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Ears
  ctx.beginPath();
  ctx.arc(-20, -24, 11, 0, Math.PI * 2);
  ctx.arc(18, -22, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#D97706';
  ctx.beginPath();
  ctx.arc(-20, -24, 5.5, 0, Math.PI * 2);
  ctx.arc(18, -22, 5.5, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = '#92400E';
  ctx.beginPath();
  ctx.ellipse(0, 0, 28, 25, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Tan muzzle
  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.ellipse(6, 7, 14, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Nose & grumpy frown
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.ellipse(8, 2, 6, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(8, 14, 5.5, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();

  // Heavy sleepy half-lidded cartoon eyes
  [-6, 12].forEach((ex) => {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(ex, -7, 5.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(ex + 1, -6, 2.4, 0, Math.PI * 2);
    ctx.fill();
    // Grumpy furrowed eyelid
    ctx.fillStyle = '#78350F';
    ctx.beginPath();
    ctx.rect(ex - 7, -15, 14, 7.5);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(ex - 6, -8);
    ctx.lineTo(ex + 6, -8);
    ctx.stroke();
  });

  // Raised paw waving "Ssst!"
  const wag = Math.sin(t * 9) * 4;
  ctx.fillStyle = '#78350F';
  ctx.beginPath();
  ctx.ellipse(34 + wag * 0.4, 14, 11, 14, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Speech bubble "Ssst!"
  ctx.fillStyle = '#FFFDF7';
  ctx.beginPath();
  ctx.roundRect(22, -52, 64, 30, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = '700 15px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Ssst!', 54, -32);

  ctx.restore();
}

function drawWoodlandAnimal(
  ctx: CanvasRenderingContext2D,
  p: {
    species: WoodlandSpecies;
    x: number;
    y: number;
    scale: number;
    facing: 1 | -1;
    phase: number;
    status: NoiseStatus;
    t: number;
    done: boolean;
  }
) {
  const { species, x, y, scale, facing, phase, status, t, done } = p;
  const blink = status === 'stil' && Math.sin(t * 1.2 + phase) > 0.965;
  const happyBounce = done ? Math.abs(Math.sin(t * 5 + phase)) * 5 : 0;

  ctx.save();
  ctx.translate(x, y - happyBounce);
  ctx.scale(scale * facing, scale);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Soft ground shadow for non-aerial creatures
  if (species !== 'vlinder-blauw' && species !== 'vlinder-goud' && species !== 'bosuil' && species !== 'specht') {
    ctx.fillStyle = 'rgba(20, 28, 12, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 16, 19, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  switch (species) {
    case 'eekhoorn': {
      // Fluffy curled tail + cel stripe
      const tailWag = Math.sin(phase * 1.2) * 0.14;
      ctx.save();
      ctx.rotate(tailWag);
      ctx.fillStyle = '#C2410C';
      ctx.beginPath();
      ctx.moveTo(-6, 8);
      ctx.bezierCurveTo(-30, 6, -34, -28, -12, -26);
      ctx.bezierCurveTo(-4, -24, -10, -10, -14, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.24)';
      ctx.beginPath();
      ctx.ellipse(-20, -14, 4, 8, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // Body & cream tummy
      ctx.fillStyle = '#EA580C';
      ctx.beginPath();
      ctx.ellipse(2, 4, 12, 14, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FEF3C7';
      ctx.beginPath();
      ctx.ellipse(7, 6, 6, 9, 0.1, 0, Math.PI * 2);
      ctx.fill();
      // Head, cheek puff & pointed ears
      ctx.fillStyle = '#EA580C';
      ctx.beginPath();
      ctx.arc(8, -12, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(2, -20);
      ctx.lineTo(0, -29);
      ctx.lineTo(8, -22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FED7AA';
      ctx.beginPath();
      ctx.ellipse(14, -9, 5, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(18, -10, 2.2, 0, Math.PI * 2);
      ctx.fill();
      drawCartoonAnimalEye(ctx, 11, -14, 3.4, blink, status !== 'stil');
      // Acorn in paws
      ctx.fillStyle = '#92400E';
      ctx.beginPath();
      ctx.arc(16, 1, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'roodborstje': {
      const wingFlap = Math.sin(phase * 3) * 0.25;
      ctx.fillStyle = '#78350F';
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 10, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Iconic bright red-orange breast
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.ellipse(6, 2, 8.5, 7, 0.2, 0, Math.PI * 2);
      ctx.fill();
      // Tail & wing
      ctx.fillStyle = '#573218';
      ctx.beginPath();
      ctx.moveTo(-12, 0);
      ctx.lineTo(-24, -6);
      ctx.lineTo(-22, 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.save();
      ctx.rotate(wingFlap);
      ctx.beginPath();
      ctx.ellipse(-2, -1, 9, 5, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      // Beak & eye
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.moveTo(13, -3);
      ctx.lineTo(20, -1);
      ctx.lineTo(13, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawCartoonAnimalEye(ctx, 8, -4, 3.0, blink, status !== 'stil');
      break;
    }

    case 'konijn': {
      const earTwitch = status === 'rumoerig' ? -0.35 : Math.sin(phase) * 0.1;
      // Fluffy cotton tail
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-15, 7, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Round bunny body
      ctx.fillStyle = '#D6D3D1';
      ctx.beginPath();
      ctx.ellipse(-1, 5, 15, 12, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Cute front paw
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(9, 14, 5.5, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Long ears
      ctx.save();
      ctx.translate(6, -16);
      ctx.rotate(earTwitch);
      ctx.fillStyle = '#D6D3D1';
      ctx.beginPath();
      ctx.ellipse(-3, -12, 4.2, 13, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(4, -12, 4.2, 13, 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FDA4AF';
      ctx.beginPath();
      ctx.ellipse(4, -12, 2, 8.5, 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // Head, puffy cheek muzzle, pink nose & whiskers
      ctx.fillStyle = '#E7E5E4';
      ctx.beginPath();
      ctx.arc(10, -8, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(16, -4.5, 5.2, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FB7185';
      ctx.beginPath();
      ctx.arc(20.5, -6, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(19, -4);
      ctx.lineTo(27, -6);
      ctx.moveTo(19, -2.5);
      ctx.lineTo(27, -2);
      ctx.stroke();
      ctx.lineWidth = 2.2;
      drawCartoonAnimalEye(ctx, 13, -10.5, 3.4, blink, status !== 'stil');
      break;
    }

    case 'hertje': {
      // Slender legs
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(-12, 6);
      ctx.lineTo(-14, 28);
      ctx.moveTo(-4, 8);
      ctx.lineTo(-3, 28);
      ctx.moveTo(10, 8);
      ctx.lineTo(12, 28);
      ctx.moveTo(16, 6);
      ctx.lineTo(20, 28);
      ctx.stroke();
      ctx.strokeStyle = '#B45309';
      ctx.lineWidth = 2.4;
      ctx.stroke();
      // Warm fawn body with cel spots
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.ellipse(2, 0, 22, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FEF3C7';
      [[-8, -3], [0, -5], [6, -2], [-2, 2]].forEach(([sx, sy]) => {
        ctx.beginPath();
        ctx.arc(sx, sy, 2.3, 0, Math.PI * 2);
        ctx.fill();
      });
      // Neck & graceful head + cream muzzle
      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.roundRect(12, -26, 10, 24, 5);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(21, -26, 11, 8.5, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FEF3C7';
      ctx.beginPath();
      ctx.ellipse(28, -23, 5.5, 4, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Big fawn ears + inner pink
      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.ellipse(13, -35, 4, 9, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(32, -24, 2.8, 0, Math.PI * 2);
      ctx.fill();
      drawCartoonAnimalEye(ctx, 21, -27.5, 3.8, blink, status !== 'stil');
      break;
    }

    case 'bosuil': {
      // Plump classic owl perched in the mossy tree hollow
      ctx.fillStyle = '#92400E';
      ctx.beginPath();
      ctx.ellipse(0, 2, 17, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Speckled cream belly
      ctx.fillStyle = '#FEF3C7';
      ctx.beginPath();
      ctx.ellipse(0, 7, 11, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      // Ear tufts
      ctx.fillStyle = '#78350F';
      ctx.beginPath();
      ctx.moveTo(-14, -12);
      ctx.lineTo(-18, -24);
      ctx.lineTo(-6, -16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(14, -12);
      ctx.lineTo(18, -24);
      ctx.lineTo(6, -16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Big expressive golden owl eyes
      [-7, 7].forEach((ex) => {
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(ex, -6, 6.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (blink) {
          ctx.beginPath();
          ctx.moveTo(ex - 4, -6);
          ctx.lineTo(ex + 4, -6);
          ctx.stroke();
        } else {
          ctx.fillStyle = INK;
          ctx.beginPath();
          ctx.arc(ex, -6, 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(ex - 1, -7.2, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      // Little beak
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.moveTo(-3.5, -1);
      ctx.lineTo(3.5, -1);
      ctx.lineTo(0, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'vos': {
      // Bushy orange tail with white tip
      ctx.fillStyle = '#EA580C';
      ctx.beginPath();
      ctx.ellipse(-18, 8, 16, 8, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(-28, 4, 6.5, 5, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Seated fox body
      ctx.fillStyle = '#EA580C';
      ctx.beginPath();
      ctx.ellipse(0, 4, 14, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFBEB';
      ctx.beginPath();
      ctx.ellipse(5, 6, 7, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      // Pointed ears & clever snout + white cheek puffs
      ctx.fillStyle = '#EA580C';
      ctx.beginPath();
      ctx.moveTo(-4, -18);
      ctx.lineTo(-8, -32);
      ctx.lineTo(3, -22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(8, -18);
      ctx.lineTo(12, -32);
      ctx.lineTo(16, -18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(6, -13, 13, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFBEB';
      ctx.beginPath();
      ctx.ellipse(12, -9.5, 7, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(19, -11, 2.8, 0, Math.PI * 2);
      ctx.fill();
      drawCartoonAnimalEye(ctx, 9, -15.5, 3.2, blink, status !== 'stil');
      break;
    }

    case 'egel': {
      // Spiky brown shell with scalloped cartoon spikes
      ctx.fillStyle = '#78350F';
      ctx.beginPath();
      ctx.arc(-2, 6, 15, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Cream face & pointy nose + cute smile
      ctx.fillStyle = '#FDE68A';
      ctx.beginPath();
      ctx.moveTo(8, -4);
      ctx.quadraticCurveTo(22, 1, 22, 8);
      ctx.lineTo(6, 11);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(22, 6, 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(16, 7.5, 3, 0.2, Math.PI - 0.2);
      ctx.stroke();
      ctx.lineWidth = 2.2;
      drawCartoonAnimalEye(ctx, 13, 3, 2.8, blink, status !== 'stil');
      break;
    }

    case 'vlinder-blauw':
    case 'vlinder-goud': {
      const flap = 0.35 + Math.abs(Math.sin(phase * 4.5)) * 0.65;
      const wingColor = species === 'vlinder-blauw' ? '#38BDF8' : '#FACC15';
      const lowerColor = species === 'vlinder-blauw' ? '#0284C7' : '#F97316';
      const spotColor = species === 'vlinder-blauw' ? '#FEF08A' : '#FFFBEB';

      ctx.save();
      ctx.lineWidth = 2.1;

      // Curled Hanna-Barbera antennae
      ctx.strokeStyle = INK;
      ctx.beginPath();
      ctx.moveTo(-1, -7);
      ctx.quadraticCurveTo(-5, -15, -8, -13);
      ctx.moveTo(1, -7);
      ctx.quadraticCurveTo(5, -15, 8, -13);
      ctx.stroke();

      // Upper wings (scalloped cartoon silhouette + dual wing spots)
      [-1, 1].forEach((side) => {
        ctx.save();
        ctx.scale(side * flap, 1);

        // Lower wing
        ctx.fillStyle = lowerColor;
        ctx.beginPath();
        ctx.moveTo(1, 2);
        ctx.bezierCurveTo(10, 0, 14, 9, 8, 13);
        ctx.bezierCurveTo(3, 14, 1, 8, 1, 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Upper wing
        ctx.fillStyle = wingColor;
        ctx.beginPath();
        ctx.moveTo(1, -2);
        ctx.bezierCurveTo(10, -14, 19, -8, 15, 1);
        ctx.bezierCurveTo(11, 5, 4, 3, 1, 1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Decorative comic eye-spot & cel highlight
        ctx.fillStyle = spotColor;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(9.5, -4.5, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.beginPath();
        ctx.arc(6.5, -7, 1.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.lineWidth = 2.1;
        ctx.restore();
      });

      // Plump cartoon butterfly thorax & smiling face
      ctx.fillStyle = '#451A03';
      ctx.beginPath();
      ctx.ellipse(0, 1.5, 3, 9.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(0, -6.5, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Cute tiny butterfly eyes
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-1.6, -7.2, 1.5, 0, Math.PI * 2);
      ctx.arc(1.6, -7.2, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(-1.4, -7.2, 0.8, 0, Math.PI * 2);
      ctx.arc(1.4, -7.2, 0.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }

    case 'das': {
      // Classic striped woodland badger
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.ellipse(-2, 4, 18, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.ellipse(14, -1, 11, 8.5, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.ellipse(13, -3, 7, 3.2, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(24, 0, 2.5, 0, Math.PI * 2);
      ctx.fill();
      drawCartoonAnimalEye(ctx, 15, -3, 2.8, blink, status !== 'stil');
      break;
    }

    case 'specht': {
      const peck = status === 'stil' ? Math.sin(phase * 4) * 0.12 : 0;
      ctx.rotate(peck);
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.ellipse(0, 2, 9, 15, 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(3, 4, 5, 9, 0.2, 0, Math.PI * 2);
      ctx.fill();
      // Red woodpecker crest!
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(4, -14, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#64748B';
      ctx.beginPath();
      ctx.moveTo(10, -14);
      ctx.lineTo(22, -13);
      ctx.lineTo(10, -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawCartoonAnimalEye(ctx, 6, -14, 2.6, blink, status !== 'stil');
      break;
    }

    case 'eendje': {
      // Bobbing forest duckling in the brook
      const bob = Math.sin(phase * 1.6) * 2.5;
      ctx.translate(0, bob);
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.ellipse(-2, 4, 14, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.ellipse(-3, 2, 7.5, 4.2, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(9, -6, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.ellipse(18, -4, 5.5, 2.8, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawCartoonAnimalEye(ctx, 11, -8, 2.8, blink, status !== 'stil');
      break;
    }
  }

  ctx.restore();
}

function drawCartoonAnimalEye(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  blink: boolean,
  wide: boolean
) {
  if (blink) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - r, y);
    ctx.lineTo(x + r, y);
    ctx.stroke();
    return;
  }
  const rad = wide ? r * 1.25 : r;
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y, rad, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(x + rad * 0.2, y, rad * 0.52, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(x + rad * 0.35, y - rad * 0.3, rad * 0.24, 0, Math.PI * 2);
  ctx.fill();

  // Comic brow arch above cartoon eye
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(x, y - rad * 0.45, rad * 0.95, Math.PI * 1.2, Math.PI * 1.8);
  ctx.stroke();
}
