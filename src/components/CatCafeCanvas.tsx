import React, { useEffect, useRef } from 'react';
import catCafeBgUrl from '../assets/images/bg_cat_cafe_1796993026277.jpg';
import catOrangeUrl from '../assets/images/sprite_cat_orange_1796994316383.jpg';
import catLoungeUrl from '../assets/images/sprite_cat_lounge_1796994317061.jpg';
import catCalicoUrl from '../assets/images/sprite_cat_calico_1796994317256.jpg';
import catBlackUrl from '../assets/images/sprite_cat_black_1796994356736.jpg';
import catGreyUrl from '../assets/images/sprite_cat_grey_1796994357729.jpg';
import catBossUrl from '../assets/images/sprite_cat_boss_1796994319338.jpg';
import catOrangeWalkUrl from '../assets/images/sprite_cat_orange_walk_1797075320635.jpg';
import catCalicoWalkUrl from '../assets/images/sprite_cat_calico_walk_1797075321649.jpg';
import { CatCafeTheme, CustomCreature, ENVIRONMENT_LIMITS, NoiseStatus } from '../types/aquarium';
import {
  getStageRect,
  loadCartoonSprite,
  ProcessedSprite,
  StageRect,
} from '../utils/spriteLoader';

const INK = '#26140C';

type CatSpriteKey = 'orange' | 'lounge' | 'calico' | 'black' | 'grey' | 'walkOrange' | 'walkCalico';

const CAT_SPRITE_NATIVE_FACING: Record<CatSpriteKey, 1 | -1> = {
  orange: 1,
  lounge: -1,
  calico: 1,
  black: 1,
  grey: 1,
  walkOrange: 1,
  walkCalico: 1,
};

interface CatCafeCanvasProps {
  noiseStatus: NoiseStatus;
  catsCount: number;
  isSessionComplete: boolean;
  toySignal: number;
  rotateSignal?: number;
  theme?: CatCafeTheme;
  customCreatures?: CustomCreature[];
  showStudentNames?: boolean;
  onToyDropped?: () => void;
}

type CatCoat =
  | 'orange-tabby'
  | 'calico'
  | 'black'
  | 'siamese'
  | 'british-grey'
  | 'white-persian'
  | 'brown-tabby'
  | 'ginger-white'
  | 'tortie'
  | 'russian-blue'
  | 'caramel-tabby'
  | 'tuxedo';

type CatPose = 'sitting' | 'lounging' | 'basket' | 'cubby';

interface CatSlot {
  name: string;
  coat: CatCoat;
  pose: CatPose;
  spriteKey: CatSpriteKey;
  walkSpriteKey?: 'walkOrange' | 'walkCalico';
  heightFrac: number; // true-to-life height relative to stage height (matches furniture perspective)
  walkHeightFrac?: number; // side-profile walking height relative to stage height
  homeX: number; // 0..1 stage u
  homeY: number; // 0..1 stage v (paws/base resting point)
  fleeX: number; // hideout / offscreen when Te luid
  fleeY: number;
  scale: number;
  facing: 1 | -1;
  canRoam: boolean;
  collarColor?: string;
}

/**
 * 12 hand-mapped cozy perches & walkable floor/rug paths aligned directly to the painted
 * woven rug, oak floorboards, terracotta sofa seat cushion, sunlit cream window cushion,
 * cat-tree plush pads, wooden café table, wicker basket, and wall shelves in realistic proportion.
 */
export const CAT_SLOTS: CatSlot[] = [
  { name: 'Milo', coat: 'orange-tabby', pose: 'sitting', spriteKey: 'orange', walkSpriteKey: 'walkOrange', heightFrac: 0.155, walkHeightFrac: 0.136, homeX: 0.45, homeY: 0.895, fleeX: -0.1, fleeY: 0.89, scale: 1.0, facing: 1, canRoam: true, collarColor: '#0EA5E9' },
  { name: 'Pip', coat: 'calico', pose: 'lounging', spriteKey: 'calico', heightFrac: 0.138, homeX: 0.765, homeY: 0.752, fleeX: 1.12, fleeY: 0.75, scale: 0.94, facing: -1, canRoam: false },
  { name: 'Luna', coat: 'siamese', pose: 'lounging', spriteKey: 'lounge', heightFrac: 0.105, homeX: 0.485, homeY: 0.62, fleeX: 0.32, fleeY: 0.59, scale: 0.9, facing: -1, canRoam: false, collarColor: '#8B5CF6' },
  { name: 'Tijger', coat: 'brown-tabby', pose: 'sitting', spriteKey: 'calico', walkSpriteKey: 'walkCalico', heightFrac: 0.148, walkHeightFrac: 0.13, homeX: 0.31, homeY: 0.885, fleeX: -0.1, fleeY: 0.9, scale: 0.9, facing: 1, canRoam: true, collarColor: '#22C55E' },
  { name: 'Dropje', coat: 'black', pose: 'sitting', spriteKey: 'black', heightFrac: 0.132, homeX: 0.145, homeY: 0.708, fleeX: -0.12, fleeY: 0.71, scale: 0.92, facing: 1, canRoam: false, collarColor: '#EF4444' },
  { name: 'Bram', coat: 'british-grey', pose: 'basket', spriteKey: 'grey', heightFrac: 0.125, homeX: 0.902, homeY: 0.895, fleeX: 0.91, fleeY: 0.96, scale: 0.92, facing: -1, canRoam: false },
  { name: 'Kiki', coat: 'tortie', pose: 'sitting', spriteKey: 'orange', heightFrac: 0.125, homeX: 0.578, homeY: 0.648, fleeX: 0.58, fleeY: 0.88, scale: 0.88, facing: 1, canRoam: false },
  { name: 'Sneeuw', coat: 'white-persian', pose: 'sitting', spriteKey: 'calico', heightFrac: 0.108, homeX: 0.192, homeY: 0.282, fleeX: -0.1, fleeY: 0.28, scale: 0.86, facing: 1, canRoam: false, collarColor: '#EC4899' },
  { name: 'Bowie', coat: 'ginger-white', pose: 'lounging', spriteKey: 'lounge', heightFrac: 0.095, homeX: 0.102, homeY: 0.132, fleeX: -0.12, fleeY: 0.13, scale: 0.82, facing: 1, canRoam: false },
  { name: 'Nora', coat: 'tuxedo', pose: 'cubby', spriteKey: 'black', heightFrac: 0.098, homeX: 0.778, homeY: 0.214, fleeX: 0.78, fleeY: 0.21, scale: 0.84, facing: -1, canRoam: false },
  { name: 'Misty', coat: 'russian-blue', pose: 'lounging', spriteKey: 'lounge', heightFrac: 0.095, homeX: 0.835, homeY: 0.262, fleeX: 1.12, fleeY: 0.26, scale: 0.82, facing: -1, canRoam: false },
  { name: 'Simba', coat: 'caramel-tabby', pose: 'lounging', spriteKey: 'grey', heightFrac: 0.095, homeX: 0.902, homeY: 0.118, fleeX: 1.12, fleeY: 0.12, scale: 0.82, facing: -1, canRoam: false },
  { name: 'Puck', coat: 'ginger-white', pose: 'sitting', spriteKey: 'orange', walkSpriteKey: 'walkOrange', heightFrac: 0.142, walkHeightFrac: 0.128, homeX: 0.52, homeY: 0.865, fleeX: 1.12, fleeY: 0.86, scale: 0.92, facing: -1, canRoam: true, collarColor: '#14B8A6' },
  { name: 'Saar', coat: 'calico', pose: 'sitting', spriteKey: 'calico', walkSpriteKey: 'walkCalico', heightFrac: 0.136, walkHeightFrac: 0.124, homeX: 0.36, homeY: 0.92, fleeX: -0.1, fleeY: 0.92, scale: 0.9, facing: 1, canRoam: true, collarColor: '#F59E0B' },
  { name: 'Moos', coat: 'black', pose: 'lounging', spriteKey: 'black', heightFrac: 0.12, homeX: 0.70, homeY: 0.76, fleeX: 1.12, fleeY: 0.76, scale: 0.9, facing: -1, canRoam: false },
  { name: 'Lola', coat: 'british-grey', pose: 'sitting', spriteKey: 'grey', heightFrac: 0.115, homeX: 0.22, homeY: 0.78, fleeX: -0.12, fleeY: 0.78, scale: 0.88, facing: 1, canRoam: false },
];

interface CatSim {
  slotIndex: number;
  x: number; // 0..1 stage u
  y: number; // 0..1 stage v
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  pauseTimer: number; // seconds to sit peacefully before strolling to next floor waypoint
  facing: 1 | -1;
  phase: number;
  blinkTimer: number;
  enterProgress: number;
  scaredFactor: number;
  happyTimer: number;
  leaving?: boolean;
  exitX?: number;
  exitY?: number;
}

interface YarnBall {
  x: number; // pixels
  y: number;
  vx: number;
  vy: number;
  rot: number;
  color: string;
  shade: string;
  r: number;
  life: number;
  trail: { x: number; y: number }[];
}

interface FloatingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  life: number;
  maxLife: number;
  kind: 'zzz' | 'heart' | 'steam';
  size: number;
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

interface WindowRaindrop {
  u: number; // 0..1 within window bounds
  v: number;
  vy: number;
  len: number;
  alpha: number;
}

const YARN_COLORS = [
  { color: '#EF4444', shade: '#B91C1C' },
  { color: '#38BDF8', shade: '#0284C7' },
  { color: '#F59E0B', shade: '#B45309' },
  { color: '#EC4899', shade: '#BE185D' },
  { color: '#10B981', shade: '#047857' },
];

export const CatCafeCanvas: React.FC<CatCafeCanvasProps> = ({
  noiseStatus,
  catsCount,
  isSessionComplete,
  toySignal,
  rotateSignal = 0,
  theme = 'ochtendlicht',
  customCreatures = [],
  showStudentNames = true,
  onToyDropped,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const customImgsRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const customAltImgsRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const spritesRef = useRef<Partial<Record<CatSpriteKey | 'boss', ProcessedSprite>>>({});
  const sizeRef = useRef<{ w: number; h: number }>({ w: 1200, h: 620 });
  const stageRectRef = useRef<StageRect>({ dx: 0, dy: 0, drawW: 1200, drawH: 620 });

  const propsRef = useRef({
    noiseStatus,
    catsCount,
    isSessionComplete,
    theme,
    customCreatures,
    showStudentNames,
    onToyDropped,
  });
  propsRef.current = {
    noiseStatus,
    catsCount,
    isSessionComplete,
    theme,
    customCreatures,
    showStudentNames,
    onToyDropped,
  };

  const catsRef = useRef<CatSim[]>([]);
  const yarnsRef = useRef<YarnBall[]>([]);
  const particlesRef = useRef<FloatingParticle[]>([]);
  const motesRef = useRef<DustMote[]>([]);
  const raindropsRef = useRef<WindowRaindrop[]>([]);

  // Preload custom student drawings (both resting & animated moving pose) for Kattencafé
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

  // Preload hand-painted Cat Café background & all Hanna-Barbera sitting + walking cat cel sprites
  useEffect(() => {
    const img = new Image();
    img.src = catCafeBgUrl;
    bgImgRef.current = img;

    let cancelled = false;
    const tasks: Promise<readonly [CatSpriteKey | 'boss', ProcessedSprite | null]>[] = [
      loadCartoonSprite(catOrangeUrl).then((sp) => ['orange', sp] as const),
      loadCartoonSprite(catLoungeUrl).then((sp) => ['lounge', sp] as const),
      loadCartoonSprite(catCalicoUrl).then((sp) => ['calico', sp] as const),
      loadCartoonSprite(catBlackUrl).then((sp) => ['black', sp] as const),
      loadCartoonSprite(catGreyUrl).then((sp) => ['grey', sp] as const),
      loadCartoonSprite(catOrangeWalkUrl).then((sp) => ['walkOrange', sp] as const),
      loadCartoonSprite(catCalicoWalkUrl).then((sp) => ['walkCalico', sp] as const),
      loadCartoonSprite(catBossUrl).then((sp) => ['boss', sp] as const),
    ];
    Promise.all(tasks).then((results) => {
      if (cancelled) return;
      const map: Partial<Record<CatSpriteKey | 'boss', ProcessedSprite>> = {};
      results.forEach(([k, sp]) => {
        if (sp) map[k] = sp;
      });
      spritesRef.current = map;
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Sync visible cats count (capped at ENVIRONMENT_LIMITS.kattencafe = 12)
  useEffect(() => {
    const targetCount = Math.min(ENVIRONMENT_LIMITS.kattencafe, Math.max(1, catsCount));
    const active = catsRef.current.filter((c) => !c.leaving);

    if (active.length > targetCount) {
      catsRef.current = active.slice(0, targetCount);
    } else if (active.length < targetCount) {
      const usedSlots = new Set(catsRef.current.map((c) => c.slotIndex));
      for (let i = active.length; i < targetCount; i++) {
        let pickSlot = i % CAT_SLOTS.length;
        if (usedSlots.has(pickSlot)) {
          const free = CAT_SLOTS.findIndex((_, idx) => !usedSlots.has(idx));
          if (free >= 0) pickSlot = free;
        }
        usedSlots.add(pickSlot);
        const slot = CAT_SLOTS[pickSlot];
        const enterFromEdge = i > 0;
        catsRef.current.push({
          slotIndex: pickSlot,
          x: enterFromEdge ? (slot.homeX < 0.5 ? -0.09 : 1.09) : slot.homeX,
          y: slot.homeY,
          vx: 0,
          vy: 0,
          targetX: slot.homeX,
          targetY: slot.homeY,
          pauseTimer: slot.canRoam ? (i === 0 ? 0.5 : 1.4 + Math.random() * 1.5) : 0,
          facing: slot.facing,
          phase: Math.random() * Math.PI * 2,
          blinkTimer: 1.5 + Math.random() * 4,
          enterProgress: i === 0 ? 1 : 0.25,
          scaredFactor: 0,
          happyTimer: i === 0 ? 0 : 2.5,
        });
      }
    }
  }, [catsCount]);

  // Rotate cats when the café is full (1 walks out, another strolls in)
  const lastRotateSignalRef = useRef(rotateSignal);
  const rotateCursorRef = useRef(ENVIRONMENT_LIMITS.kattencafe);
  useEffect(() => {
    if (rotateSignal === lastRotateSignalRef.current) return;
    lastRotateSignalRef.current = rotateSignal;

    const active = catsRef.current.filter((c) => !c.leaving);
    if (active.length < ENVIRONMENT_LIMITS.kattencafe) return;

    const outgoing = active[0];
    if (outgoing) {
      const outSlot = CAT_SLOTS[outgoing.slotIndex];
      outgoing.leaving = true;
      outgoing.exitX = outSlot && outSlot.homeX < 0.5 ? -0.14 : 1.14;
      outgoing.exitY = outSlot ? Math.max(0.82, Math.min(0.92, outSlot.homeY)) : 0.89;
    }

    const activeSlotSet = new Set(
      catsRef.current.filter((c) => !c.leaving).map((c) => c.slotIndex)
    );
    let nextSlot = rotateCursorRef.current % CAT_SLOTS.length;
    for (let k = 0; k < CAT_SLOTS.length; k++) {
      const candidate = (rotateCursorRef.current + k) % CAT_SLOTS.length;
      if (!activeSlotSet.has(candidate)) {
        nextSlot = candidate;
        rotateCursorRef.current = candidate + 1;
        break;
      }
    }
    const newSlot = CAT_SLOTS[nextSlot];
    catsRef.current.push({
      slotIndex: nextSlot,
      x: newSlot.homeX < 0.5 ? -0.09 : 1.09,
      y: newSlot.homeY,
      vx: 0,
      vy: 0,
      targetX: newSlot.homeX,
      targetY: newSlot.homeY,
      pauseTimer: newSlot.canRoam ? 1.2 + Math.random() * 1.4 : 0,
      facing: newSlot.homeX < 0.5 ? 1 : -1,
      phase: Math.random() * Math.PI * 2,
      blinkTimer: 1.5 + Math.random() * 4,
      enterProgress: 0.25,
      scaredFactor: 0,
      happyTimer: 2.2,
    });
  }, [rotateSignal]);

  // Spawn a playful rolling yarn ball when toySignal increments
  const lastToySignalRef = useRef(toySignal);
  useEffect(() => {
    if (toySignal === lastToySignalRef.current) return;
    lastToySignalRef.current = toySignal;
    const sr = stageRectRef.current;
    dropYarnBall(sr.dx + sr.drawW * (0.28 + Math.random() * 0.28), sr.dy + sr.drawH * 0.8);
  }, [toySignal]);

  const dropYarnBall = (px: number, py: number) => {
    const sr = stageRectRef.current;
    const palette = YARN_COLORS[Math.floor(Math.random() * YARN_COLORS.length)];
    const dir = Math.random() > 0.5 ? 1 : -1;
    const clampedX = Math.max(sr.dx + sr.drawW * 0.24, Math.min(sr.dx + sr.drawW * 0.62, px));
    const clampedY = Math.max(sr.dy + sr.drawH * 0.72, Math.min(sr.dy + sr.drawH * 0.91, py));
    yarnsRef.current.push({
      x: clampedX,
      y: clampedY,
      vx: dir * (95 + Math.random() * 75),
      vy: -90 - Math.random() * 50,
      rot: 0,
      color: palette.color,
      shade: palette.shade,
      r: Math.max(9, Math.min(14, sr.drawH * 0.022)),
      life: 10,
      trail: [{ x: clampedX, y: clampedY }],
    });
    if (yarnsRef.current.length > 5) {
      yarnsRef.current.shift();
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, Math.floor(rect.width));
      const h = Math.max(280, Math.floor(rect.height));
      sizeRef.current = { w, h };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    // Seed warm floating sunlight dust motes
    if (motesRef.current.length === 0) {
      for (let i = 0; i < 24; i++) {
        motesRef.current.push({
          x: Math.random(),
          y: 0.1 + Math.random() * 0.78,
          r: 1.5 + Math.random() * 2.4,
          vx: 0.004 + Math.random() * 0.008,
          vy: (Math.random() - 0.5) * 0.005,
          alpha: 0.28 + Math.random() * 0.42,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    // Seed subtle raindrops for the Regenmiddag arched window theme
    if (raindropsRef.current.length === 0) {
      for (let i = 0; i < 38; i++) {
        raindropsRef.current.push({
          u: Math.random(),
          v: Math.random(),
          vy: 0.48 + Math.random() * 0.42,
          len: 9 + Math.random() * 11,
          alpha: 0.35 + Math.random() * 0.38,
        });
      }
    }

    let rafId = 0;
    let lastTime = performance.now();
    let stormBlend = 0;
    let warnBlend = 0;
    let bossCatPeek = 0; // Grumpy café boss cat popping up when Te luid!
    let steamTimer = 0;
    let ambientHeartTimer = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      const { w, h } = sizeRef.current;
      const { noiseStatus: status, isSessionComplete: done, theme: activeTheme } = propsRef.current;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const motionScale = prefersReducedMotion ? 0.25 : 1;

      const targetStorm = status === 'te-luid' ? 1 : 0;
      const targetWarn = status === 'rumoerig' ? 1 : 0;
      stormBlend += (targetStorm - stormBlend) * Math.min(1, dt * (targetStorm > stormBlend ? 5.5 : 2.2));
      warnBlend += (targetWarn - warnBlend) * Math.min(1, dt * 4);
      bossCatPeek += (targetStorm - bossCatPeek) * Math.min(1, dt * (targetStorm > bossCatPeek ? 6.5 : 3.2));

      // 1. Hand-painted Cozy Cat Café Backdrop locked to stage coordinates (prevents cushion/floor drift)
      const bg = bgImgRef.current;
      let stageRect: StageRect = { dx: 0, dy: 0, drawW: w, drawH: h };
      if (bg && bg.complete && bg.naturalWidth > 0) {
        stageRect = getStageRect(bg, w, h, { zoom: 1.01, maxAspectStretch: 1.24, anchorY: 0.56 });
        ctx.drawImage(bg, stageRect.dx, stageRect.dy, stageRect.drawW, stageRect.drawH);
      } else {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#FDE68A');
        g.addColorStop(1, '#B45309');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
      stageRectRef.current = stageRect;
      const sx = (u: number) => stageRect.dx + u * stageRect.drawW;
      const sy = (v: number) => stageRect.dy + v * stageRect.drawH;

      // 2. Theme-Adaptive Window Lighting & Weather (Ochtendlicht / Regenmiddag / Avondgloed)
      if (activeTheme === 'regenmiddag') {
        // Cool cozy slate-blue rainy afternoon room wash
        const rainWash = ctx.createLinearGradient(0, 0, 0, h);
        rainWash.addColorStop(0, 'rgba(30, 58, 95, 0.38)');
        rainWash.addColorStop(1, 'rgba(15, 23, 42, 0.30)');
        ctx.fillStyle = rainWash;
        ctx.fillRect(0, 0, w, h);

        // Animated translucent raindrops sliding diagonally across the arched café window
        const wx = sx(0.355);
        const wy = sy(0.085);
        const ww = stageRect.drawW * 0.245;
        const wh = stageRect.drawH * 0.455;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(wx, wy, ww, wh, [ww * 0.46, ww * 0.46, 6, 6]);
        ctx.clip();
        ctx.fillStyle = 'rgba(30, 58, 95, 0.42)';
        ctx.fillRect(wx, wy, ww, wh);
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.84)';
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        raindropsRef.current.forEach((rd) => {
          rd.v += rd.vy * dt * motionScale;
          rd.u -= rd.vy * 0.14 * dt * motionScale;
          if (rd.v > 1.08) {
            rd.v = -0.08;
            rd.u = Math.random();
          }
          if (rd.u < -0.05) rd.u = 1.05;
          const rx = wx + rd.u * ww;
          const ry = wy + rd.v * wh;
          ctx.globalAlpha = rd.alpha * (1 - stormBlend * 0.4);
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - rd.len * 0.18, ry + rd.len);
          ctx.stroke();
        });
        ctx.restore();

        // Soft cool overcast window glow
        const overcastAlpha = Math.max(0.06, (1 - stormBlend * 0.8) * 0.75);
        ctx.save();
        ctx.globalAlpha = overcastAlpha;
        const overcastGrad = ctx.createLinearGradient(sx(0.47), sy(0.12), sx(0.47), sy(0.88));
        overcastGrad.addColorStop(0, 'rgba(186, 230, 253, 0.20)');
        overcastGrad.addColorStop(1, 'rgba(186, 230, 253, 0)');
        ctx.fillStyle = overcastGrad;
        ctx.beginPath();
        ctx.moveTo(sx(0.36), sy(0.14));
        ctx.lineTo(sx(0.58), sy(0.14));
        ctx.lineTo(sx(0.66), sy(0.92));
        ctx.lineTo(sx(0.28), sy(0.92));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else if (activeTheme === 'avondgloed') {
        // Cozy golden-amber twilight interior with deep indigo dusk outside the arched window
        const wx = sx(0.355);
        const wy = sy(0.085);
        const ww = stageRect.drawW * 0.245;
        const wh = stageRect.drawH * 0.455;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(wx, wy, ww, wh, [ww * 0.46, ww * 0.46, 6, 6]);
        ctx.clip();
        ctx.fillStyle = 'rgba(15, 23, 66, 0.68)';
        ctx.fillRect(wx, wy, ww, wh);
        ctx.restore();

        const duskGrad = ctx.createLinearGradient(0, 0, 0, h);
        duskGrad.addColorStop(0, 'rgba(124, 45, 18, 0.34)');
        duskGrad.addColorStop(1, 'rgba(42, 16, 4, 0.36)');
        ctx.fillStyle = duskGrad;
        ctx.fillRect(0, 0, w, h);

        // Warm glowing café lamp halo radiating through the evening room
        const lampHalo = ctx.createRadialGradient(
          sx(0.55),
          sy(0.38),
          stageRect.drawH * 0.04,
          sx(0.52),
          sy(0.52),
          stageRect.drawW * 0.56
        );
        lampHalo.addColorStop(0, `rgba(253, 224, 130, ${0.30 * (1 - stormBlend * 0.7)})`);
        lampHalo.addColorStop(0.5, `rgba(245, 158, 11, ${0.14 * (1 - stormBlend * 0.7)})`);
        lampHalo.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = lampHalo;
        ctx.fillRect(0, 0, w, h);
      } else {
        // Default Ochtendlicht: Warm Morning Sunbeams streaming through the arched window
        const sunAlpha = Math.max(0.08, 1 - stormBlend * 0.85 - warnBlend * 0.3);
        ctx.save();
        ctx.globalAlpha = sunAlpha;
        const beams = [
          { x0: 0.36, x1: 0.44, bx0: 0.28, bx1: 0.50 },
          { x0: 0.47, x1: 0.56, bx0: 0.44, bx1: 0.67 },
        ];
        beams.forEach((b, idx) => {
          const sway = Math.sin(t * 0.35 * motionScale + idx * 1.4) * 14;
          const grad = ctx.createLinearGradient(sx(b.x0), sy(0.1), sx(b.bx1), sy(0.92));
          grad.addColorStop(0, 'rgba(255, 248, 220, 0.22)');
          grad.addColorStop(0.65, 'rgba(254, 240, 199, 0.09)');
          grad.addColorStop(1, 'rgba(254, 240, 199, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(sx(b.x0) + sway * 0.3, sy(0.12));
          ctx.lineTo(sx(b.x1) + sway * 0.3, sy(0.12));
          ctx.lineTo(sx(b.bx1) + sway, sy(0.94));
          ctx.lineTo(sx(b.bx0) + sway, sy(0.94));
          ctx.closePath();
          ctx.fill();
        });
        ctx.restore();
      }

      // 3. Rising Cozy Teacup Steam from the Café Table Cup (u ~ 0.658, v ~ 0.595)
      steamTimer -= dt;
      if (steamTimer <= 0) {
        steamTimer = 0.55;
        particlesRef.current.push({
          x: sx(0.658) + (Math.random() - 0.5) * 6,
          y: sy(0.595),
          vx: (Math.random() - 0.5) * 8,
          vy: -18 - Math.random() * 10,
          alpha: 0.52,
          life: 0,
          maxLife: 2.3,
          kind: 'steam',
          size: 5 + Math.random() * 4,
        });
      }

      // 4. Noise Atmosphere Overlay (Amber for Rumoerig, Dark Red Alert for Te luid)
      if (warnBlend > 0.01) {
        ctx.fillStyle = `rgba(217, 119, 6, ${0.14 * warnBlend})`;
        ctx.fillRect(0, 0, w, h);
      }
      if (stormBlend > 0.01) {
        ctx.fillStyle = `rgba(28, 12, 10, ${0.4 * stormBlend})`;
        ctx.fillRect(0, 0, w, h);
        const pulse = 0.28 + Math.sin(t * 7.5) * 0.09;
        const vig = ctx.createRadialGradient(
          w * 0.5,
          h * 0.5,
          Math.min(w, h) * 0.24,
          w * 0.5,
          h * 0.5,
          Math.max(w, h) * 0.68
        );
        vig.addColorStop(0, `rgba(220, 38, 38, ${0.06 * stormBlend})`);
        vig.addColorStop(1, `rgba(220, 38, 38, ${pulse * stormBlend})`);
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, w, h);
      }

      // 5. Update & Draw Rolling Yarn Balls on the rug & oak floorboards
      const yarns = yarnsRef.current;
      const floorLine = sy(0.91);
      const floorMinX = sx(0.22);
      const floorMaxX = sx(0.64);
      for (let i = yarns.length - 1; i >= 0; i--) {
        const yBall = yarns[i];
        yBall.life -= dt;
        yBall.vy += 460 * dt;
        yBall.x += yBall.vx * dt * motionScale;
        yBall.y += yBall.vy * dt * motionScale;
        yBall.rot += (yBall.vx / Math.max(8, yBall.r)) * dt * motionScale;

        if (yBall.y > floorLine) {
          yBall.y = floorLine;
          yBall.vy = -Math.abs(yBall.vy) * 0.45;
          yBall.vx *= 0.94;
          if (Math.abs(yBall.vy) < 18) yBall.vy = 0;
        }
        if (yBall.x < floorMinX) {
          yBall.x = floorMinX;
          yBall.vx = Math.abs(yBall.vx) * 0.78;
        } else if (yBall.x > floorMaxX) {
          yBall.x = floorMaxX;
          yBall.vx = -Math.abs(yBall.vx) * 0.78;
        }

        // Trailing loose yarn thread
        const lastPt = yBall.trail[yBall.trail.length - 1];
        if (!lastPt || Math.hypot(yBall.x - lastPt.x, yBall.y - lastPt.y) > 9) {
          yBall.trail.push({ x: yBall.x, y: yBall.y + yBall.r * 0.5 });
          if (yBall.trail.length > 14) yBall.trail.shift();
        }

        drawYarnBall(ctx, yBall);

        if (yBall.life <= 0) {
          yarns.splice(i, 1);
        }
      }

      // 6. Update & Draw All Cats (depth-sorted by stage v coordinate)
      const cats = catsRef.current;
      const scaleUnit = Math.min(stageRect.drawW / 1200, stageRect.drawH / 620);
      const sortedCats = [...cats].sort((a, b) => a.y - b.y);

      ambientHeartTimer -= dt;

      for (let idx = 0; idx < sortedCats.length; idx++) {
        const cat = sortedCats[idx];
        const slot = CAT_SLOTS[cat.slotIndex];
        if (!slot) continue;

        cat.enterProgress = Math.min(1, cat.enterProgress + dt * 1.9);
        cat.phase += dt * (status === 'te-luid' ? 12 : status === 'rumoerig' ? 6.5 : 3.2) * motionScale;
        cat.blinkTimer -= dt;
        if (cat.blinkTimer < -0.18) {
          cat.blinkTimer = 2.4 + Math.random() * 4.2;
        }
        if (cat.happyTimer > 0) cat.happyTimer = Math.max(0, cat.happyTimer - dt);

        const targetScared = status === 'te-luid' ? 1 : status === 'rumoerig' ? 0.45 : 0;
        cat.scaredFactor +=
          (targetScared - cat.scaredFactor) *
          Math.min(1, dt * (targetScared > cat.scaredFactor ? 7 : 2.1));

        let destX = slot.homeX;
        let destY = slot.homeY;
        let steadyWalkSpeed = 0; // if > 0, moves at steady constant cat-walk speed instead of exponential ease
        let moveRate = 2.6;

        if (cat.leaving) {
          destX = cat.exitX ?? slot.fleeX;
          destY = cat.exitY ?? slot.fleeY;
          steadyWalkSpeed = 0.11;
        } else if (status === 'te-luid') {
          destX = slot.fleeX;
          destY = slot.fleeY;
          moveRate = 5.4;
        } else if (status === 'stil' && slot.canRoam && yarns.length > 0) {
          // Floor cats trot eagerly across the rug & floorboards to bat the rolling yarn ball!
          const nearest = yarns[yarns.length - 1];
          const nu = Math.max(0.24, Math.min(0.58, (nearest.x - stageRect.dx) / stageRect.drawW));
          const nv = Math.max(0.82, Math.min(0.945, (nearest.y - stageRect.dy) / stageRect.drawH));
          destX = Math.max(0.23, Math.min(0.58, nu + (cat.slotIndex === 0 ? -0.045 : 0.045)));
          destY = nv;
          steadyWalkSpeed = 0.175;
          cat.pauseTimer = 0.6;

          if (Math.hypot(sx(cat.x) - nearest.x, sy(cat.y) - nearest.y) < stageRect.drawH * 0.12) {
            nearest.vx = (cat.facing === 1 ? 1 : -1) * (120 + Math.random() * 80);
            nearest.vy = -85;
            cat.happyTimer = 1.6;
            particlesRef.current.push({
              x: sx(cat.x),
              y: sy(cat.y) - stageRect.drawH * 0.12,
              vx: (Math.random() - 0.5) * 18,
              vy: -32,
              alpha: 1,
              life: 0,
              maxLife: 1.4,
              kind: 'heart',
              size: 13,
            });
          }
        } else if (status === 'stil' && slot.canRoam) {
          // Real floor-walking cycle: stroll steadily across rug & wooden floorboards, pause to sit, then walk again
          const distToTarget = Math.hypot(cat.targetX - cat.x, cat.targetY - cat.y);
          if (distToTarget < 0.012) {
            cat.pauseTimer -= dt;
            if (cat.pauseTimer <= 0) {
              // Pick a new walkable floor/rug destination well separated from current spot & avoiding the table leg (u ~ 0.625)
              let nextU = 0.25 + Math.random() * 0.31;
              let nextV = 0.82 + Math.random() * 0.125;
              for (let tries = 0; tries < 6; tries++) {
                if (Math.hypot(nextU - cat.x, nextV - cat.y) >= 0.12) break;
                nextU = 0.25 + Math.random() * 0.31;
                nextV = 0.82 + Math.random() * 0.125;
              }
              cat.targetX = nextU;
              cat.targetY = nextV;
              cat.pauseTimer = 2.6 + Math.random() * 3.0;
            }
          }
          destX = cat.targetX;
          destY = cat.targetY;
          steadyWalkSpeed = 0.072;
        }

        const dx = destX - cat.x;
        const dy = destY - cat.y;
        const dist = Math.hypot(dx, dy);
        let movedThisFrame = false;

        if (steadyWalkSpeed > 0 && dist > 0.008) {
          const step = Math.min(dist, steadyWalkSpeed * dt * motionScale);
          cat.x += (dx / dist) * step;
          cat.y += (dy / dist) * step;
          movedThisFrame = dist > 0.012;
        } else {
          cat.x += dx * Math.min(1, dt * moveRate * motionScale);
          cat.y += dy * Math.min(1, dt * moveRate * motionScale);
          movedThisFrame = dist > 0.015;
        }

        if (Math.abs(dx) > 0.004) {
          cat.facing = dx > 0 ? 1 : -1;
        } else if (status === 'stil' && !slot.canRoam && !cat.leaving) {
          cat.facing = slot.facing;
        }

        const px = sx(cat.x);
        const py = sy(cat.y);
        const popScale = easeOutBack(cat.enterProgress);
        const isWalking = Boolean((slot.canRoam || cat.leaving) && movedThisFrame && status !== 'rumoerig');

        // Emit peaceful floating Zzz or purring ♥ when Stil
        if (status === 'stil' && !cat.leaving && ambientHeartTimer <= 0 && idx === Math.floor(t) % sortedCats.length) {
          ambientHeartTimer = done ? 0.55 : 1.7;
          const isSnoozer = slot.pose === 'lounging' || slot.pose === 'basket';
          particlesRef.current.push({
            x: px + cat.facing * stageRect.drawH * 0.03,
            y: py - stageRect.drawH * (slot.heightFrac * 0.9),
            vx: 10 + Math.random() * 8,
            vy: -22 - Math.random() * 10,
            alpha: 0.9,
            life: 0,
            maxLife: 2.0,
            kind: done || cat.happyTimer > 0 || !isSnoozer ? 'heart' : 'zzz',
            size: isSnoozer ? 13 : 11,
          });
        }

        // Keep hidden cats faded out at edges when fleeing or leaving
        const edgeFade =
          status === 'te-luid' || cat.leaving
            ? Math.max(0, Math.min(1, Math.min(px + 30, w - px + 30) / 80))
            : 1;

        if (edgeFade > 0.02) {
          const activeSpriteKey: CatSpriteKey =
            isWalking && slot.walkSpriteKey ? slot.walkSpriteKey : slot.spriteKey;
          const celSprite = spritesRef.current[activeSpriteKey];

          ctx.save();
          ctx.globalAlpha = Math.min(1, cat.enterProgress * 1.4) * edgeFade;
          ctx.translate(px, py);

          // Tiny startled hop when Te luid
          const scareJump =
            status === 'te-luid' ? -Math.abs(Math.sin(cat.phase * 1.1)) * (stageRect.drawH * 0.036) : 0;

          if (celSprite) {
            const baseFrac =
              isWalking && slot.walkHeightFrac ? slot.walkHeightFrac : slot.heightFrac;
            const drawH = stageRect.drawH * baseFrac * popScale;
            const drawW = drawH * celSprite.aspect;
            const happyHop = done || cat.happyTimer > 0 ? Math.abs(Math.sin(t * 6 + cat.phase)) * (drawH * 0.045) : 0;
            const strideBob = isWalking ? Math.abs(Math.sin(cat.phase * 2.5)) * (drawH * 0.045) : 0;
            const strideTilt = isWalking ? Math.sin(cat.phase * 2.5) * 0.038 : 0;
            const breatheY = isWalking ? 1 : 1 + Math.sin(cat.phase * 0.85) * 0.018;
            const breatheX = 1 / breatheY;
            const tilt = (status === 'te-luid' ? Math.sin(cat.phase * 3) * 0.07 : 0) + strideTilt;
            const shakeX = status === 'te-luid' ? Math.sin(t * 34 + idx) * 2.5 : 0;

            // Grounded soft contact shadow matching floor / cushion surface
            if (slot.pose !== 'basket' && slot.pose !== 'cubby') {
              ctx.fillStyle = 'rgba(38, 20, 12, 0.28)';
              ctx.beginPath();
              ctx.ellipse(0, -1, drawW * 0.37, Math.max(3, drawH * 0.052), 0, 0, Math.PI * 2);
              ctx.fill();
            }

            ctx.save();
            ctx.translate(shakeX, scareJump - happyHop - strideBob);
            const flipX = cat.facing * CAT_SPRITE_NATIVE_FACING[activeSpriteKey];
            ctx.scale(flipX * breatheX, breatheY);
            ctx.rotate(tilt);
            ctx.drawImage(celSprite.canvas, -drawW / 2, -drawH, drawW, drawH);
            ctx.restore();

            // Startled '?' or '!' comic marker above cat's head
            if (cat.scaredFactor > 0.4 && px > 24 && px < w - 24) {
              ctx.save();
              ctx.font = `800 ${Math.max(18, Math.round(drawH * 0.24))}px "Outfit", sans-serif`;
              ctx.textAlign = 'center';
              ctx.strokeStyle = INK;
              ctx.lineWidth = 4;
              ctx.fillStyle = status === 'te-luid' ? '#FEF08A' : '#FDE68A';
              const badge = status === 'te-luid' ? '!' : '?';
              ctx.strokeText(badge, 0, -drawH - 8 + scareJump);
              ctx.fillText(badge, 0, -drawH - 8 + scareJump);
              ctx.restore();
            }
          } else {
            ctx.translate(0, scareJump);
            const walkHeightScale = isWalking
              ? (stageRect.drawH * (slot.walkHeightFrac ?? 0.132)) / 56
              : slot.scale * scaleUnit;
            const finalScale = walkHeightScale * popScale;
            ctx.scale(finalScale, finalScale);

            drawCartoonCat(
              ctx,
              slot,
              cat.facing,
              cat.phase,
              cat.blinkTimer < 0,
              status,
              isWalking,
              cat.happyTimer > 0 || done
            );

            // Startled '?' or '!' comic marker
            if (cat.scaredFactor > 0.4 && px > 24 && px < w - 24) {
              ctx.save();
              ctx.font = '800 22px "Outfit", sans-serif';
              ctx.textAlign = 'center';
              ctx.strokeStyle = INK;
              ctx.lineWidth = 4;
              ctx.fillStyle = status === 'te-luid' ? '#FEF08A' : '#FDE68A';
              const badge = status === 'te-luid' ? '!' : '?';
              ctx.strokeText(badge, 0, -64);
              ctx.fillText(badge, 0, -64);
              ctx.restore();
            }
          }

          ctx.restore();
        }
      }

      // Remove leaving cats once they have walked cleanly off-screen
      catsRef.current = catsRef.current.filter(
        (c) => !(c.leaving && (c.x < -0.10 || c.x > 1.10 || Math.abs((c.exitX ?? 0) - c.x) < 0.02))
      );

      // 6b. Render Custom Student Drawings in Kattencafé (locked to rug floorboards or painted cushions, with dual-pose animation!)
      const { customCreatures: cafeCustom, showStudentNames: showNames } = propsRef.current;
      if (cafeCustom.length > 0) {
        const floorSpots = [
          { x: 0.39, y: 0.905 },
          { x: 0.52, y: 0.89 },
          { x: 0.27, y: 0.90 },
          { x: 0.44, y: 0.93 },
          { x: 0.34, y: 0.86 },
        ];
        const perchSpots = [
          { x: 0.765, y: 0.752 }, // Terracotta sofa seat cushion
          { x: 0.485, y: 0.62 }, // Sunlit cream window cushion
          { x: 0.578, y: 0.648 }, // Wooden café table
          { x: 0.145, y: 0.708 }, // Cat tree lower cushion
          { x: 0.835, y: 0.262 }, // Right wall shelf
        ];
        cafeCustom.forEach((item, idx) => {
          const baseImg = customImgsRef.current.get(item.id);
          if (!baseImg || !baseImg.complete || baseImg.naturalWidth === 0) return;
          const altImg = item.altImageDataUrl ? customAltImgsRef.current.get(item.id) : undefined;
          const hasAlt = Boolean(altImg && altImg.complete && altImg.naturalWidth > 0);

          const isPerch = item.placement === 'perch';
          const speedMul = item.speed === 'vlot' ? 1.5 : item.speed === 'rustig' ? 0.65 : 1;
          const isMovingPose =
            hasAlt &&
            status === 'stil' &&
            Math.sin(t * (isPerch ? 1.6 : 2.8) * speedMul + idx) > 0;
          const activeImg = isMovingPose && altImg ? altImg : baseImg;

          const sizeMul = item.size === 'klein' ? 0.105 : item.size === 'groot' ? 0.175 : 0.14;
          const maxDim = stageRect.drawH * sizeMul;
          const aspect = activeImg.naturalWidth / Math.max(1, activeImg.naturalHeight);
          const drawW = aspect >= 1 ? maxDim : maxDim * aspect;
          const drawH = aspect >= 1 ? maxDim / aspect : maxDim;

          const sp = isPerch
            ? perchSpots[idx % perchSpots.length]
            : floorSpots[idx % floorSpots.length];
          const wanderPhase = t * 0.45 * speedMul * motionScale + idx * 1.7;
          const wander = !isPerch && status === 'stil' ? Math.sin(wanderPhase) * 0.045 : 0;
          const walkDir = !isPerch && status === 'stil' ? (Math.cos(wanderPhase) >= 0 ? 1 : -1) : 1;
          const fleeOffset = !isPerch ? stormBlend * (sp.x < 0.5 ? -0.16 : 0.16) : 0;
          const px = sx(sp.x + wander + fleeOffset);
          const py = sy(sp.y);
          const breatheY = 1 + Math.sin(t * 2.4 + idx) * 0.02;
          const breatheX = 1 / breatheY;
          const stepHop =
            !isPerch && status === 'stil' && hasAlt
              ? Math.abs(Math.sin(t * 3.8 * speedMul + idx)) * (drawH * 0.04)
              : 0;
          const happyBounce = done ? Math.abs(Math.sin(t * 5.2 + idx)) * 6 : 0;
          const scareJump = status === 'te-luid' ? Math.abs(Math.sin(t * 14 + idx)) * 10 : 0;
          const shakeX = status === 'te-luid' ? Math.sin(t * 32 + idx) * 2.4 : 0;

          ctx.save();
          ctx.fillStyle = 'rgba(38, 20, 12, 0.25)';
          ctx.beginPath();
          ctx.ellipse(px, py - 1, drawW * 0.36, 4, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.translate(px + shakeX, py - stepHop - happyBounce - scareJump);
          ctx.save();
          ctx.scale((item.facingLeft ? -1 : 1) * walkDir * breatheX, breatheY);
          ctx.drawImage(activeImg, -drawW / 2, -drawH, drawW, drawH);
          ctx.restore();

          if (showNames && item.name) {
            ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
            ctx.textAlign = 'center';
            const pw = ctx.measureText(item.name).width + 12;
            ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
            ctx.beginPath();
            ctx.roundRect(-pw / 2, 3, pw, 16, 6);
            ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.fillText(item.name, 0, 15);
          }
          ctx.restore();
        });
      }

      // 6c. Theme-unified café atmosphere glaze so all painted cats blend seamlessly with the room lighting
      if (stormBlend < 0.7) {
        if (activeTheme === 'regenmiddag') {
          ctx.fillStyle = `rgba(30, 58, 95, ${0.18 * (1 - stormBlend * 0.7)})`;
          ctx.fillRect(0, 0, w, h);
        } else if (activeTheme === 'avondgloed') {
          ctx.fillStyle = `rgba(180, 83, 9, ${0.18 * (1 - stormBlend * 0.7)})`;
          ctx.fillRect(0, 0, w, h);
        } else {
          ctx.fillStyle = `rgba(255, 232, 185, ${0.055 * (1 - stormBlend)})`;
          ctx.fillRect(0, 0, w, h);
        }
      }

      // 7. Floating Zzz, Purring Hearts & Teacup Steam
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.life += dt;
        p.x += (p.vx + Math.sin(t * 2.5 + i) * 7) * dt * motionScale;
        p.y += p.vy * dt * motionScale;
        const progress = p.life / p.maxLife;
        const alpha = Math.max(0, p.alpha * (1 - progress));

        ctx.save();
        ctx.globalAlpha = alpha;
        if (p.kind === 'steam') {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.lineWidth = 2.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.quadraticCurveTo(p.x + 6, p.y - 8, p.x - 2, p.y - 16);
          ctx.stroke();
        } else if (p.kind === 'zzz') {
          ctx.font = `800 ${Math.round(p.size + progress * 4)}px "Outfit", sans-serif`;
          ctx.fillStyle = '#FEF3C7';
          ctx.strokeStyle = INK;
          ctx.lineWidth = 3;
          ctx.strokeText('z', p.x, p.y);
          ctx.fillText('z', p.x, p.y);
        } else {
          drawMiniHeart(ctx, p.x, p.y, p.size * (0.7 + progress * 0.35));
        }
        ctx.restore();

        if (p.life >= p.maxLife) {
          particlesRef.current.splice(i, 1);
        }
      }

      // 8. Warm Sunlit Dust Motes
      if (stormBlend < 0.7) {
        ctx.save();
        ctx.globalAlpha = 1 - stormBlend;
        motesRef.current.forEach((m) => {
          m.x += m.vx * dt * motionScale;
          m.y += (m.vy + Math.sin(t * 1.1 + m.phase) * 0.003) * dt * motionScale;
          if (m.x > 0.75) m.x = 0.25;
          if (m.y < 0.1) m.y = 0.82;
          if (m.y > 0.88) m.y = 0.15;

          const twinkle = 0.55 + Math.sin(t * 2.2 + m.phase) * 0.45;
          ctx.fillStyle = `rgba(255, 247, 214, ${m.alpha * twinkle})`;
          ctx.beginPath();
          ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }

      // 9. Grumpy Tuxedo Café Boss Cat ("Chef Snor") popping up at the bottom when Te luid!
      if (bossCatPeek > 0.02) {
        const bossSprite = spritesRef.current.boss;
        if (bossSprite) {
          drawGrumpyBossCatCel(ctx, bossSprite, w, h, bossCatPeek, t);
        } else {
          drawGrumpyBossCat(ctx, w, h, bossCatPeek, t, scaleUnit);
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    dropYarnBall(x, y);
    propsRef.current.onToyDropped?.();
  };

  return (
    <div ref={containerRef} className="relative w-full h-full select-none overflow-hidden">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        aria-label="Interactief Kattencafé. Klik op de vloer om een bolletje wol te gooien voor de katten."
        className="block w-full h-full cursor-pointer"
      />
    </div>
  );
};

/* ============================================================================
 * Helpers & Classic Hanna-Barbera Cartoon Cat Renderers
 * ============================================================================ */

function easeOutBack(x: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

function getCoatColors(coat: CatCoat): {
  base: string;
  shade: string;
  belly: string;
  stripes?: string;
  patchA?: string;
  patchB?: string;
  eyeColor: string;
  nose: string;
  earInner: string;
} {
  switch (coat) {
    case 'orange-tabby':
      return { base: '#F97316', shade: '#C2410C', belly: '#FFEDD5', stripes: '#9A3412', eyeColor: '#16A34A', nose: '#FB7185', earInner: '#FDBA74' };
    case 'calico':
      return { base: '#FFFBEB', shade: '#E5DFC8', belly: '#FFFFFF', patchA: '#EA580C', patchB: '#292524', eyeColor: '#D97706', nose: '#FB7185', earInner: '#FECDD3' };
    case 'black':
      return { base: '#27272A', shade: '#18181B', belly: '#3F3F46', eyeColor: '#FACC15', nose: '#52525B', earInner: '#71717A' };
    case 'siamese':
      return { base: '#F5EFE0', shade: '#DDD3BC', belly: '#FFFDF7', patchA: '#573B26', eyeColor: '#38BDF8', nose: '#452815', earInner: '#78563C' };
    case 'british-grey':
      return { base: '#94A3B8', shade: '#64748B', belly: '#CBD5E1', eyeColor: '#F59E0B', nose: '#475569', earInner: '#FDA4AF' };
    case 'white-persian':
      return { base: '#FFFFFF', shade: '#E2E8F0', belly: '#F8FAFC', eyeColor: '#38BDF8', nose: '#FB7185', earInner: '#FECDD3' };
    case 'brown-tabby':
      return { base: '#A16207', shade: '#713F12', belly: '#FEF3C7', stripes: '#451A03', eyeColor: '#65A30D', nose: '#B45309', earInner: '#FDE68A' };
    case 'ginger-white':
      return { base: '#FB923C', shade: '#C2410C', belly: '#FFFFFF', patchA: '#FFFFFF', eyeColor: '#22C55E', nose: '#FB7185', earInner: '#FECDD3' };
    case 'tortie':
      return { base: '#44403C', shade: '#292524', belly: '#D6D3D1', patchA: '#D97706', patchB: '#F59E0B', eyeColor: '#EAB308', nose: '#78716C', earInner: '#D6D3D1' };
    case 'russian-blue':
      return { base: '#64748B', shade: '#475569', belly: '#94A3B8', eyeColor: '#34D399', nose: '#334155', earInner: '#CBD5E1' };
    case 'caramel-tabby':
      return { base: '#EAB308', shade: '#A16207', belly: '#FEF9C3', stripes: '#854D0E', eyeColor: '#15803D', nose: '#F472B6', earInner: '#FDE68A' };
    case 'tuxedo':
      return { base: '#1F2937', shade: '#111827', belly: '#FFFFFF', patchA: '#FFFFFF', eyeColor: '#22C55E', nose: '#FB7185', earInner: '#FCA5A5' };
  }
}

function drawCartoonCat(
  ctx: CanvasRenderingContext2D,
  slot: CatSlot,
  facing: 1 | -1,
  phase: number,
  isBlinking: boolean,
  status: NoiseStatus,
  isWalking: boolean,
  isHappy: boolean
) {
  const colors = getCoatColors(slot.coat);
  const scared = status === 'te-luid';
  const alert = status === 'rumoerig';
  const breathe = Math.sin(phase) * 1.8;
  const tailWag = Math.sin(phase * (scared ? 2.6 : alert ? 1.8 : 0.9)) * (scared ? 18 : 11);

  ctx.save();
  ctx.scale(facing, 1);

  // Soft contact shadow under the cat (except cubby/basket where cat sits inside)
  if (slot.pose !== 'basket' && slot.pose !== 'cubby') {
    ctx.fillStyle = 'rgba(38, 20, 12, 0.24)';
    ctx.beginPath();
    ctx.ellipse(0, 4, slot.pose === 'lounging' ? 31 : 24, 6.8, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Basket & Cubby peeking poses
  if (slot.pose === 'basket' || slot.pose === 'cubby') {
    ctx.fillStyle = colors.base;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.ellipse(0, -10 + breathe * 0.5, 22, 16, 0, Math.PI, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Little paws resting on rim with toe lines
    [-11, 11].forEach((px) => {
      ctx.fillStyle = colors.belly;
      ctx.beginPath();
      ctx.ellipse(px, -4, 6.8, 4.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(px - 2, -2);
      ctx.lineTo(px - 2, -5.5);
      ctx.moveTo(px + 2, -2);
      ctx.lineTo(px + 2, -5.5);
      ctx.stroke();
    });

    drawCatHead(ctx, 0, -25 + breathe * 0.5, colors, slot.coat, isBlinking, status, isHappy, phase, slot.collarColor);
    ctx.restore();
    return;
  }

  // Expressive curling Hanna-Barbera tail (bushy bottle-brush when startled!)
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = INK;
  ctx.lineWidth = scared ? 18 : 12;
  ctx.beginPath();
  if (slot.pose === 'lounging') {
    ctx.moveTo(-24, -5);
    ctx.bezierCurveTo(-42, -16 + tailWag * 0.5, -44, 10 + tailWag * 0.4, -29, 13 + tailWag * 0.2);
  } else {
    ctx.moveTo(-15, -8);
    ctx.bezierCurveTo(-36, -16, -38 + tailWag * 0.4, -46, -21 + tailWag * 0.85, -51);
  }
  ctx.stroke();

  ctx.strokeStyle = slot.coat === 'siamese' ? '#573B26' : colors.base;
  ctx.lineWidth = scared ? 12.5 : 7;
  ctx.stroke();

  // Classic cartoon pale tail-tip curl
  const tipX = slot.pose === 'lounging' ? -29 : -21 + tailWag * 0.85;
  const tipY = slot.pose === 'lounging' ? 13 + tailWag * 0.2 : -51;
  ctx.fillStyle = colors.belly;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(tipX, tipY, scared ? 5.2 : 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Body (lounging loaf vs sitting upright / trotting)
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;

  if (slot.pose === 'lounging' && !scared) {
    // Cozy sleeping/lounging cat loaf
    ctx.fillStyle = colors.base;
    ctx.beginPath();
    ctx.ellipse(-2, -13 + breathe * 0.4, 28, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cel shadow belly crescent + top rim highlight
    ctx.fillStyle = colors.shade;
    ctx.beginPath();
    ctx.ellipse(-4, -5.5 + breathe * 0.4, 24, 9, 0, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.26)';
    ctx.beginPath();
    ctx.ellipse(-6, -24 + breathe * 0.4, 14, 3.2, -0.08, 0, Math.PI * 2);
    ctx.fill();

    drawCoatMarkings(ctx, slot.coat, colors, -4, -14, true);

    // Tucked front paws with comic toe marks
    ctx.fillStyle = colors.belly;
    ctx.beginPath();
    ctx.ellipse(18, -1, 8.5, 5.2, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(16, 2);
    ctx.lineTo(16, -2);
    ctx.moveTo(20, 2);
    ctx.lineTo(20, -2);
    ctx.stroke();

    drawCatHead(ctx, 18, -24 + breathe * 0.5, colors, slot.coat, isBlinking || (status === 'stil' && Math.sin(phase * 0.3) > 0.15), status, isHappy, phase, slot.collarColor);
  } else {
    // Dynamic Tom & Jerry squash-and-stretch trot / sit / startled arch
    const walkBob = isWalking ? Math.abs(Math.sin(phase * 2.5)) * -5.2 : 0;
    const archY = scared ? -8 : 0;
    const stride = isWalking ? Math.sin(phase * 2.5) * 6.5 : 0;
    ctx.translate(0, walkBob);

    // Back haunch leg (cel shaded)
    ctx.fillStyle = colors.shade;
    ctx.beginPath();
    ctx.ellipse(-10 - stride * 0.35, -8, 12.5, 13.5, -0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Back paw
    ctx.fillStyle = colors.belly;
    ctx.beginPath();
    ctx.ellipse(-12 - stride * 0.4, 2.5, 6, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Main pear-shaped Hanna-Barbera torso
    ctx.fillStyle = colors.base;
    ctx.beginPath();
    ctx.ellipse(0, -18 + archY + breathe * 0.4, scared ? 21.5 : 19.5, scared ? 20.5 : 21.5, scared ? -0.26 : 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 2-tone cel back highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.beginPath();
    ctx.ellipse(-8, -24 + archY + breathe * 0.4, 5.5, 11, -0.22, 0, Math.PI * 2);
    ctx.fill();

    // Soft belly bib with outline accent
    ctx.fillStyle = colors.belly;
    ctx.beginPath();
    ctx.ellipse(6.5, -15 + archY * 0.5, 10.5, 14.5, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Coat markings on torso
    drawCoatMarkings(ctx, slot.coat, colors, -4, -20 + archY, false);

    // Expressive trotting front legs & paws
    ctx.fillStyle = colors.base;
    ctx.beginPath();
    ctx.roundRect(1 - stride * 0.45, -14, 9, 17, 4.5);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.roundRect(9 + stride * 0.45, -14, 9, 17, 4.5);
    ctx.fill();
    ctx.stroke();

    // Crisp little white paws with cartoon toe ticks
    ctx.fillStyle = colors.belly;
    ctx.beginPath();
    ctx.ellipse(6 - stride * 0.45, 2, 6, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(14 + stride * 0.45, 2, 6, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(6 - stride * 0.45, 4);
    ctx.lineTo(6 - stride * 0.45, 1.5);
    ctx.moveTo(14 + stride * 0.45, 4);
    ctx.lineTo(14 + stride * 0.45, 1.5);
    ctx.stroke();

    // Expressive cartoon head
    drawCatHead(ctx, 7, -40 + archY * 0.4 + breathe * 0.6, colors, slot.coat, isBlinking, status, isHappy, phase, slot.collarColor);
  }

  ctx.restore();
  ctx.restore();
}

function drawCoatMarkings(
  ctx: CanvasRenderingContext2D,
  coat: CatCoat,
  colors: ReturnType<typeof getCoatColors>,
  cx: number,
  cy: number,
  horizontal: boolean
) {
  ctx.save();
  if (colors.stripes) {
    ctx.strokeStyle = colors.stripes;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      if (horizontal) {
        ctx.moveTo(cx + i * 9, cy - 12);
        ctx.quadraticCurveTo(cx + i * 9 - 2, cy - 3, cx + i * 9 + 2, cy + 3);
      } else {
        ctx.moveTo(cx - 12, cy + i * 6);
        ctx.quadraticCurveTo(cx - 4, cy + i * 6 - 2, cx + 1, cy + i * 6 + 1);
      }
      ctx.stroke();
    }
  } else if (colors.patchA) {
    ctx.fillStyle = colors.patchA;
    ctx.beginPath();
    ctx.ellipse(cx - 6, cy - 4, 9, 7, 0.3, 0, Math.PI * 2);
    ctx.fill();
    if (colors.patchB) {
      ctx.fillStyle = colors.patchB;
      ctx.beginPath();
      ctx.ellipse(cx + 5, cy + 2, 7, 6, -0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawCatHead(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  colors: ReturnType<typeof getCoatColors>,
  coat: CatCoat,
  isBlinking: boolean,
  status: NoiseStatus,
  isHappy: boolean,
  phase: number,
  collarColor?: string
) {
  const scared = status === 'te-luid';
  const alert = status === 'rumoerig';

  ctx.save();
  ctx.translate(x, y);

  // Cute collar with gleaming golden bell
  if (collarColor) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.fillStyle = collarColor;
    ctx.beginPath();
    ctx.roundRect(-12, 11, 24, 5.8, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(3, 17, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FEF9C3';
    ctx.beginPath();
    ctx.arc(1.8, 15.8, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Expressive pointed Tom-and-Jerry ears
  const earTilt = scared ? 0.58 : alert ? -0.15 : Math.sin(phase * 0.7) * 0.05;
  [-1, 1].forEach((side) => {
    ctx.save();
    ctx.translate(side * 11, -10);
    ctx.rotate(side * earTilt);
    ctx.fillStyle = coat === 'siamese' ? '#573B26' : colors.base;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-6.5, 4.5);
    ctx.quadraticCurveTo(side * 1, -7, side * 3.5, -14.5);
    ctx.quadraticCurveTo(side * 6, -5, 7, 3.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = colors.earInner;
    ctx.beginPath();
    ctx.moveTo(-3.2, 2);
    ctx.lineTo(side * 2.2, -9);
    ctx.lineTo(4.2, 1.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  // Cheek fluff tufts on both sides
  ctx.fillStyle = colors.base;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-16, -2);
  ctx.quadraticCurveTo(-21.5, 1, -18, 5);
  ctx.quadraticCurveTo(-19.5, 8.5, -13, 10.5);
  ctx.quadraticCurveTo(0, 16, 14, 10.5);
  ctx.quadraticCurveTo(20, 8, 18.5, 4.5);
  ctx.quadraticCurveTo(22, 0.5, 16.5, -2.5);
  ctx.bezierCurveTo(15.5, -15, -15, -15, -16, -2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Soft cel head sheen
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.beginPath();
  ctx.ellipse(-4, -9.5, 7, 2.5, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // Siamese dark mask or calico ear patch
  if (coat === 'siamese') {
    ctx.fillStyle = '#573B26';
    ctx.beginPath();
    ctx.ellipse(3, 2, 10.5, 7.8, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (coat === 'calico') {
    ctx.fillStyle = '#EA580C';
    ctx.beginPath();
    ctx.arc(-8, -6, 7.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (coat === 'tuxedo') {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(3, 5, 10, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tom & Jerry classic chubby muzzle cheek puffs!
  ctx.fillStyle = coat === 'siamese' ? '#6D4C34' : colors.belly;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(-1.2, 5.2, 5.4, 4.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(5.8, 5.2, 5.4, 4.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Tabby forehead "M" stripes
  if (colors.stripes) {
    ctx.strokeStyle = colors.stripes;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    [-4, 0, 4].forEach((sx) => {
      ctx.beginPath();
      ctx.moveTo(sx, -13);
      ctx.lineTo(sx, -8);
      ctx.stroke();
    });
  }

  // Expressive Eyes + cartoon eyebrows
  const eyePositions = [-4.5, 7.2];
  if ((isBlinking || isHappy) && !scared && !alert) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    eyePositions.forEach((ex) => {
      ctx.beginPath();
      ctx.arc(ex, -1.5, 4.2, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();
    });
  } else {
    eyePositions.forEach((ex, idx) => {
      const rx = scared ? 4.9 : 4.3;
      const ry = scared ? 5.8 : 5.0;
      ctx.fillStyle = scared ? '#FFFFFF' : colors.eyeColor;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.ellipse(ex, -2, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Pupil
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.ellipse(ex + 0.6, -2, scared ? 1.4 : 2.1, scared ? 2.2 : 3.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Crisp Hanna-Barbera eye gleam
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(ex + 1.5, -3.6, 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Expressive comic eyebrow
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      const browTilt = scared ? (idx === 0 ? -2 : 2) : alert ? (idx === 0 ? 1.6 : -1.6) : 0;
      ctx.moveTo(ex - 3.5, -8.5 + browTilt * 0.5);
      ctx.quadraticCurveTo(ex, -10.5 + browTilt, ex + 3.5, -8.5 - browTilt * 0.5);
      ctx.stroke();
    });
  }

  // Cute outlined pink triangle nose + highlight
  ctx.fillStyle = colors.nose;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-0.5, 1.6);
  ctx.lineTo(4.9, 1.6);
  ctx.lineTo(2.2, 5.0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Expressive ':3' mouth or startled 'O' mouth
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  if (scared) {
    ctx.fillStyle = '#991B1B';
    ctx.beginPath();
    ctx.ellipse(2.2, 8.6, 3.2, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(-0.8, 6.2, 3, 0, Math.PI * 0.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(5.2, 6.2, 3, Math.PI * 0.15, Math.PI);
    ctx.stroke();
  }

  // Crisp long Hanna-Barbera whiskers (3 per cheek)
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.4;
  [-1, 1].forEach((side) => {
    const wx = side === -1 ? -11 : 12.5;
    [-2.2, 0.5, 3].forEach((wy, idx) => {
      ctx.beginPath();
      ctx.moveTo(wx, 4 + wy * 0.4);
      ctx.quadraticCurveTo(wx + side * 6, 3.2 + wy, wx + side * (12.5 - idx * 0.8), 2.8 + wy * 1.8);
      ctx.stroke();
    });
  });

  ctx.restore();
}

function drawYarnBall(ctx: CanvasRenderingContext2D, ball: YarnBall) {
  ctx.save();

  // Trailing loose yarn strand with bold comic ink casing
  if (ball.trail.length > 1) {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5.0;
    ctx.beginPath();
    ctx.moveTo(ball.trail[0].x, ball.trail[0].y);
    for (let i = 1; i < ball.trail.length; i++) {
      ctx.lineTo(ball.trail[i].x, ball.trail[i].y);
    }
    ctx.lineTo(ball.x, ball.y + ball.r * 0.4);
    ctx.stroke();

    ctx.strokeStyle = ball.color;
    ctx.lineWidth = 2.6;
    ctx.stroke();
  }

  // Ground shadow
  ctx.fillStyle = 'rgba(38, 20, 12, 0.25)';
  ctx.beginPath();
  ctx.ellipse(ball.x, ball.y + ball.r + 1, ball.r * 0.94, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Yarn ball body
  ctx.translate(ball.x, ball.y);
  ctx.rotate(ball.rot);

  ctx.fillStyle = ball.color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(0, 0, ball.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 2-tone cel shadow crescent
  ctx.fillStyle = ball.shade;
  ctx.beginPath();
  ctx.arc(0, 0, ball.r - 1.5, 0.35, Math.PI * 1.18);
  ctx.fill();

  // Glossy white cel highlight crescent
  ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
  ctx.beginPath();
  ctx.ellipse(-ball.r * 0.34, -ball.r * 0.34, ball.r * 0.24, ball.r * 0.13, -0.65, 0, Math.PI * 2);
  ctx.fill();

  // Wrapped yarn strand loops (multi-directional comic wraps)
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.75;
  ctx.beginPath();
  ctx.arc(-4, -3, ball.r * 0.82, -0.45, 1.45);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(5, 4, ball.r * 0.78, Math.PI * 0.68, Math.PI * 1.62);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-ball.r * 0.78, 2);
  ctx.quadraticCurveTo(0, -6, ball.r * 0.78, -1);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-ball.r * 0.45, -ball.r * 0.78);
  ctx.quadraticCurveTo(3, 0, -ball.r * 0.3, ball.r * 0.82);
  ctx.stroke();

  // Re-stroke crisp outer rim
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(0, 0, ball.r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

function drawMiniHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save();
  ctx.translate(x, y);
  const s = size * 0.08;
  ctx.scale(s, s);
  ctx.fillStyle = '#FB7185';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.bezierCurveTo(-9, -4, -10, -12, -4, -12);
  ctx.bezierCurveTo(-1, -12, 0, -9, 0, -7);
  ctx.bezierCurveTo(0, -9, 1, -12, 4, -12);
  ctx.bezierCurveTo(10, -12, 9, -4, 0, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.beginPath();
  ctx.arc(-3.5, -7, 1.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawGrumpyBossCatCel(
  ctx: CanvasRenderingContext2D,
  sprite: ProcessedSprite,
  w: number,
  h: number,
  peek: number,
  t: number
) {
  const drawH = h * 0.46;
  const drawW = drawH * sprite.aspect;
  const shake = Math.sin(t * 28) * 3 * peek;
  const cx = w * 0.5 + shake;
  const bottomY = h + drawH * (1 - peek * 0.94);

  ctx.save();
  ctx.translate(cx, bottomY);
  ctx.drawImage(sprite.canvas, -drawW / 2, -drawH, drawW, drawH);

  // Classic Hanna-Barbera comic speech bubble: "Miauw! Ssst!"
  if (peek > 0.45) {
    const uiScale = Math.min(1.05, Math.max(0.7, h / 540));
    ctx.save();
    ctx.translate(drawW * 0.5 + 78 * uiScale, -drawH * 0.72);
    ctx.scale(uiScale, uiScale);
    ctx.fillStyle = '#FFFBEB';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-72, -26, 144, 48, 18);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-58, 14);
    ctx.lineTo(-78, 28);
    ctx.lineTo(-38, 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFBEB';
    ctx.fillRect(-60, 8, 28, 12);

    ctx.font = '800 20px "Outfit", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#B91C1C';
    ctx.fillText('Miauw! Ssst!', 0, 5);
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Grumpy tuxedo Café Boss Cat ("Chef Snor") popping up at the front bottom edge
 * whenever the classroom gets too loud — fallback renderer while cel sprite loads.
 */
function drawGrumpyBossCat(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  peek: number,
  t: number,
  scaleUnit: number
) {
  const s = Math.max(0.72, scaleUnit) * 1.25;
  const shake = Math.sin(t * 28) * 2.5 * peek;
  const cx = w * 0.5 + shake;
  const cy = h + 135 * s - peek * 155 * s;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);

  // Broad tuxedo shoulders
  ctx.fillStyle = '#1F2937';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.ellipse(0, 74, 72, 54, 0, Math.PI, Math.PI * 2);
  ctx.lineTo(72, 110);
  ctx.lineTo(-72, 110);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Crisp white tuxedo chest & red bow tie
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-26, 28);
  ctx.lineTo(26, 28);
  ctx.lineTo(14, 96);
  ctx.lineTo(-14, 96);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Red café bow tie
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.moveTo(0, 36);
  ctx.lineTo(-20, 26);
  ctx.lineTo(-20, 46);
  ctx.closePath();
  ctx.moveTo(0, 36);
  ctx.lineTo(20, 26);
  ctx.lineTo(20, 46);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 36, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Flattened grumpy airplane ears
  [-1, 1].forEach((side) => {
    ctx.save();
    ctx.translate(side * 34, -22);
    ctx.rotate(side * 0.72);
    ctx.fillStyle = '#1F2937';
    ctx.beginPath();
    ctx.moveTo(-14, 12);
    ctx.lineTo(side * 4, -30);
    ctx.lineTo(16, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FCA5A5';
    ctx.beginPath();
    ctx.moveTo(-7, 8);
    ctx.lineTo(side * 3, -18);
    ctx.lineTo(8, 7);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  // Big round grumpy tuxedo head
  ctx.fillStyle = '#1F2937';
  ctx.beginPath();
  ctx.ellipse(0, -4, 52, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 2-tone cel coat highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.beginPath();
  ctx.ellipse(-34, 58, 22, 10, -0.35, 0, Math.PI * 2);
  ctx.fill();

  // White lower cheeks / Tom & Jerry muzzle puffs with crisp ink contour
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.ellipse(0, 17, 22, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(-15, 13, 19, 14, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(15, 13, 19, 14, 0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Seamless cream-white bridge between cheek puffs
  ctx.fillRect(-20, 6, 40, 14);

  // Glowing golden eyes with heavy angry cartoon brows
  [-19, 19].forEach((ex, i) => {
    const dir = i === 0 ? 1 : -1;
    ctx.fillStyle = '#FACC15';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.ellipse(ex, -6, 11.5, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(ex, -5, 4, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(ex + 3, -8, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Heavy furrowed brow
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ex - dir * 13, -18);
    ctx.lineTo(ex + dir * 12, -10);
    ctx.stroke();
  });

  // Pink nose & grumpy frown
  ctx.fillStyle = '#FB7185';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-7, 6);
  ctx.lineTo(7, 6);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 27, 11, Math.PI * 1.18, Math.PI * 1.82);
  ctx.stroke();

  // Cheek whisker dots
  ctx.fillStyle = INK;
  [-1, 1].forEach((side) => {
    ctx.beginPath();
    ctx.arc(side * 16, 15, 1.5, 0, Math.PI * 2);
    ctx.arc(side * 22, 12, 1.5, 0, Math.PI * 2);
    ctx.arc(side * 20, 18, 1.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Long bristling whiskers
  ctx.lineWidth = 2.2;
  [-1, 1].forEach((side) => {
    [-6, 0, 6].forEach((wy) => {
      ctx.beginPath();
      ctx.moveTo(side * 24, 14 + wy * 0.5);
      ctx.lineTo(side * 58, 12 + wy * 1.6);
      ctx.stroke();
    });
  });

  // Classic Hanna-Barbera comic speech bubble: "Miauw! Ssst!"
  if (peek > 0.45) {
    ctx.save();
    ctx.translate(115, -44);
    ctx.fillStyle = '#FFFBEB';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-72, -26, 144, 48, 18);
    ctx.fill();
    ctx.stroke();

    // Tail pointing to boss cat
    ctx.beginPath();
    ctx.moveTo(-58, 14);
    ctx.lineTo(-78, 28);
    ctx.lineTo(-38, 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Seam cover inside bubble
    ctx.fillStyle = '#FFFBEB';
    ctx.fillRect(-60, 8, 28, 12);

    ctx.font = '800 20px "Outfit", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#B91C1C';
    ctx.fillText('Miauw! Ssst!', 0, 5);
    ctx.restore();
  }

  ctx.restore();
}
