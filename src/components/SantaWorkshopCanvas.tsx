import React, { useEffect, useRef } from 'react';
import { CustomCreature, ENVIRONMENT_LIMITS, NoiseStatus, SantaTheme } from '../types/aquarium';
import {
  getStageRect,
  loadCartoonSprite,
  loadSpriteSheetCell,
  ProcessedSprite,
  StageRect,
} from '../utils/spriteLoader';

import santaBgEmptyUrl from '../assets/images/bg_santa_workshop_empty_1797001381610.jpg';
import santaWalkUrl from '../assets/images/sprite_santa_walk_1796994313220.jpg';
import santaDecorateUrl from '../assets/images/sprite_santa_decorate_1796998860479.jpg';
import santaBumpUrl from '../assets/images/sprite_santa_bump_1796994313449.jpg';
import santaPeekUrl from '../assets/images/sprite_santa_peek_1796994314630.jpg';

import sheetDecorUrl from '../assets/images/sprite_santa_cozy_decor_1797001380567.jpg';
import sheetGiftsUrl from '../assets/images/sprite_santa_gifts_ornaments_1797001385187.jpg';
import sheetNativityUrl from '../assets/images/sprite_santa_nativity_set_1797001385886.jpg';
import sheetExtrasUrl from '../assets/images/sprite_santa_cozy_extras_1797001386906.jpg';

export interface SantaMilestone {
  step: number;
  label: string;
  notice: string;
  u: number;
  v: number;
}

export const SANTA_MILESTONES: SantaMilestone[] = [
  {
    step: 1,
    label: 'Haardvuur & gezellig kerstkleed',
    notice: 'Het haardvuur knispert warm en het kerstkleed ligt op de houten vloer!',
    u: 0.72,
    v: 0.80,
  },
  {
    step: 2,
    label: 'Eerste kerstballen & 1e cadeau',
    notice: 'De eerste glanzende rode kerstballen hangen in de boom en het eerste cadeau ligt klaar!',
    u: 0.25,
    v: 0.63,
  },
  {
    step: 3,
    label: 'Eerste rij kerstlampjes',
    notice: 'De eerste kerstlampjes gaan één voor één warm branden in de kerstboom!',
    u: 0.25,
    v: 0.65,
  },
  {
    step: 4,
    label: 'Inpakpapier & linten op de werkbank',
    notice: 'Op de opgeruimde werkbank staan nu rollen inpakpapier en linten klaar!',
    u: 0.60,
    v: 0.52,
  },
  {
    step: 5,
    label: 'Kerstslinger & sokken bij de haard',
    notice: 'Een groene kerstslinger en vier gebreide kerstsokken sieren de schoorsteenmantel!',
    u: 0.90,
    v: 0.46,
  },
  {
    step: 6,
    label: 'Houten kerststalletje',
    notice: 'Het houten kerststalletje met stro-dak wordt gezellig op de vloer opgebouwd!',
    u: 0.665,
    v: 0.74,
  },
  {
    step: 7,
    label: 'Blauwe kerstballen & groeiende cadeaus',
    notice: 'Blauwe sterrenballen in de boom en nieuwe ingepakte cadeautjes op de stapel!',
    u: 0.25,
    v: 0.54,
  },
  {
    step: 8,
    label: 'Tweede rij lampjes & koperen lantaarn',
    notice: 'Meer kerstlampjes branden en een warme koperen lantaarn met kaarsen verlicht de werkbank!',
    u: 0.52,
    v: 0.51,
  },
  {
    step: 9,
    label: 'Speelgoed op de planken & hobbelpaard',
    notice: 'De lege planken vullen zich met houten speelgoed en een hobbelpaardje staat op de vloer!',
    u: 0.71,
    v: 0.34,
  },
  {
    step: 10,
    label: 'Kribbe met het kindje Jezus',
    notice: 'De kribbe met het kindje Jezus straalt nu warm in het kerststalletje!',
    u: 0.665,
    v: 0.76,
  },
  {
    step: 11,
    label: 'Chocolademelk, koekjes & notenkraker',
    notice: 'Warme chocolademelk met koekjes staat op de werkbank en de notenkraker staat op de schouw!',
    u: 0.43,
    v: 0.52,
  },
  {
    step: 12,
    label: 'Derde rij lampjes, slinger & hoge stapel',
    notice: 'Gouden slingers, extra kerstlampjes en een groeiende stapel cadeaus onder de boom!',
    u: 0.25,
    v: 0.44,
  },
  {
    step: 13,
    label: 'Maria en Jozef in het stalletje',
    notice: 'Maria en Jozef staan nu liefdevol naast de kribbe in het kerststalletje!',
    u: 0.665,
    v: 0.75,
  },
  {
    step: 14,
    label: 'Kerststoel & slapend katje bij de haard',
    notice: 'Een zachte rode leunstoel en een spinnend workshop-katje maken het bij de haard heerlijk knus!',
    u: 0.79,
    v: 0.82,
  },
  {
    step: 15,
    label: 'De os en de ezel bij het stalletje',
    notice: 'De os en de ezel rusten knus mee bij het kerststalletje!',
    u: 0.69,
    v: 0.76,
  },
  {
    step: 16,
    label: 'Zuurstokken, klokjes & alle lampjes aan',
    notice: 'Zuurstokken, gouden klokjes, alle kerstlampjes én een grote stapel cadeaus stralen!',
    u: 0.25,
    v: 0.32,
  },
  {
    step: 17,
    label: 'Herder, schaapjes & Ster van Bethlehem',
    notice: 'De herder met schaapjes en de stralende Ster van Bethlehem maken het stalletje compleet!',
    u: 0.665,
    v: 0.65,
  },
  {
    step: 18,
    label: 'De gouden piek op de kerstboom',
    notice: 'Hoera! De gouden piek staat op de kerstboom — het hele pakhuis is supergezellig!',
    u: 0.25,
    v: 0.12,
  },
];

interface SantaWorkshopCanvasProps {
  noiseStatus: NoiseStatus;
  giftsCount: number;
  isSessionComplete: boolean;
  approachSignal: number;
  peekSignal: number;
  theme?: SantaTheme;
  customCreatures?: CustomCreature[];
  showStudentNames?: boolean;
  onNoseBump?: () => void;
  onSantaAction?: (message: string) => void;
}

type SantaState =
  | 'walking_to_bench'
  | 'picking_gift'
  | 'walking_to_tree'
  | 'decorating_tree'
  | 'carrying_to_pile'
  | 'approaching_screen'
  | 'nose_bump'
  | 'backing_up'
  | 'walking_off_for_peek'
  | 'peeking_corner';

type PeekSide = 'left' | 'right' | 'bottom-left' | 'bottom-right';

interface SnowParticle {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
}

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface WorkshopPropsSprites {
  // Santa character cel sprites
  walk: ProcessedSprite | null;
  decorate: ProcessedSprite | null;
  bump: ProcessedSprite | null;
  peek: ProcessedSprite | null;
  // Sheet 1: Cozy Decor (3x2)
  piek: ProcessedSprite | null;
  garland: ProcessedSprite | null;
  stockings: ProcessedSprite | null;
  rug: ProcessedSprite | null;
  cocoaTray: ProcessedSprite | null;
  woodenToys: ProcessedSprite | null;
  // Sheet 2: Gifts & Ornaments (3x2)
  baubleRed: ProcessedSprite | null;
  baubleBlue: ProcessedSprite | null;
  candyBell: ProcessedSprite | null;
  giftRed: ProcessedSprite | null;
  giftGreen: ProcessedSprite | null;
  giftStack: ProcessedSprite | null;
  // Sheet 3: Progressive Nativity Set (3x2)
  stable: ProcessedSprite | null;
  manger: ProcessedSprite | null;
  maryJoseph: ProcessedSprite | null;
  oxDonkey: ProcessedSprite | null;
  shepherdSheep: ProcessedSprite | null;
  bethlehemStar: ProcessedSprite | null;
  // Sheet 4: Cozy Workshop Extras (3x2)
  armchair: ProcessedSprite | null;
  rockingHorse: ProcessedSprite | null;
  wrappingBucket: ProcessedSprite | null;
  nutcrackerGlobe: ProcessedSprite | null;
  sleepingKitten: ProcessedSprite | null;
  lanternCandles: ProcessedSprite | null;
}

const EMPTY_SPRITES: WorkshopPropsSprites = {
  walk: null,
  decorate: null,
  bump: null,
  peek: null,
  piek: null,
  garland: null,
  stockings: null,
  rug: null,
  cocoaTray: null,
  woodenToys: null,
  baubleRed: null,
  baubleBlue: null,
  candyBell: null,
  giftRed: null,
  giftGreen: null,
  giftStack: null,
  stable: null,
  manger: null,
  maryJoseph: null,
  oxDonkey: null,
  shepherdSheep: null,
  bethlehemStar: null,
  armchair: null,
  rockingHorse: null,
  wrappingBucket: null,
  nutcrackerGlobe: null,
  sleepingKitten: null,
  lanternCandles: null,
};

const INK = '#241108';

export const SantaWorkshopCanvas: React.FC<SantaWorkshopCanvasProps> = ({
  noiseStatus,
  giftsCount,
  isSessionComplete,
  approachSignal,
  peekSignal,
  theme = 'haardvuur',
  customCreatures = [],
  showStudentNames = true,
  onNoseBump,
  onSantaAction,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bgEmptyImgRef = useRef<HTMLImageElement | null>(null);
  const customImgsRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const spritesRef = useRef<WorkshopPropsSprites>({ ...EMPTY_SPRITES });
  const sizeRef = useRef<{ w: number; h: number }>({ w: 1200, h: 620 });

  const propsRef = useRef({
    noiseStatus,
    giftsCount,
    isSessionComplete,
    theme,
    customCreatures,
    showStudentNames,
    onNoseBump,
    onSantaAction,
  });
  propsRef.current = {
    noiseStatus,
    giftsCount,
    isSessionComplete,
    theme,
    customCreatures,
    showStudentNames,
    onNoseBump,
    onSantaAction,
  };

  const santaRef = useRef({
    state: 'walking_to_tree' as SantaState,
    u: 0.50,
    targetU: 0.365,
    facing: -1 as 1 | -1,
    scale: 1,
    stateTimer: 0,
    walkPhase: 0,
    carryingSpriteKey: null as 'giftRed' | 'giftGreen' | 'giftStack' | null,
    nextTripIsDecorate: true,
    decorateSparkleDone: false,
    nextSpecialCooldown: 10.5,
    lastSpecialWasApproach: false,
    peekSide: 'left' as PeekSide,
    peekProgress: 0,
    bumpTriggeredSound: false,
    glassRippleR: 0,
    glassRippleAlpha: 0,
  });

  const snowRef = useRef<SnowParticle[]>([]);
  const sparklesRef = useRef<SparkleParticle[]>([]);
  const prevGiftsCountRef = useRef(giftsCount);
  const stepAnimRef = useRef<number[]>(
    Array.from({ length: ENVIRONMENT_LIMITS.pakjeshuis }, (_, i) => (i < giftsCount ? 1 : 0))
  );

  // Preload custom student drawings for Kerstman Pakjeshuis
  useEffect(() => {
    const map = customImgsRef.current;
    const validIds = new Set(customCreatures.map((c) => c.id));
    map.forEach((_, key) => {
      if (!validIds.has(key)) map.delete(key);
    });
    customCreatures.forEach((c) => {
      if (!map.has(c.id)) {
        const img = new Image();
        img.src = c.imageDataUrl;
        map.set(c.id, img);
      }
    });
  }, [customCreatures]);

  // Preload hand-painted empty workshop background + all Hanna-Barbera character & prop cel sprites
  useEffect(() => {
    const emptyImg = new Image();
    emptyImg.src = santaBgEmptyUrl;
    bgEmptyImgRef.current = emptyImg;

    let cancelled = false;
    Promise.all([
      loadCartoonSprite(santaWalkUrl),
      loadCartoonSprite(santaDecorateUrl),
      loadCartoonSprite(santaBumpUrl),
      loadCartoonSprite(santaPeekUrl),
      // Sheet 1: Cozy Decor (3x2)
      loadSpriteSheetCell(sheetDecorUrl, 0, 0, 3, 2, false), // piek
      loadSpriteSheetCell(sheetDecorUrl, 1, 0, 3, 2, false), // garland
      loadSpriteSheetCell(sheetDecorUrl, 2, 0, 3, 2, false), // stockings
      loadSpriteSheetCell(sheetDecorUrl, 0, 1, 3, 2, false), // rug
      loadSpriteSheetCell(sheetDecorUrl, 1, 1, 3, 2, true),  // cocoaTray (clean tray handles)
      loadSpriteSheetCell(sheetDecorUrl, 2, 1, 3, 2, false), // woodenToys
      // Sheet 2: Gifts & Ornaments (3x2)
      loadSpriteSheetCell(sheetGiftsUrl, 0, 0, 3, 2, false), // baubleRed
      loadSpriteSheetCell(sheetGiftsUrl, 1, 0, 3, 2, false), // baubleBlue
      loadSpriteSheetCell(sheetGiftsUrl, 2, 0, 3, 2, false), // candyBell
      loadSpriteSheetCell(sheetGiftsUrl, 0, 1, 3, 2, false), // giftRed
      loadSpriteSheetCell(sheetGiftsUrl, 1, 1, 3, 2, false), // giftGreen
      loadSpriteSheetCell(sheetGiftsUrl, 2, 1, 3, 2, false), // giftStack
      // Sheet 3: Progressive Nativity Set (3x2)
      loadSpriteSheetCell(sheetNativityUrl, 0, 0, 3, 2, true),  // stable (open wooden posts!)
      loadSpriteSheetCell(sheetNativityUrl, 1, 0, 3, 2, false), // manger
      loadSpriteSheetCell(sheetNativityUrl, 2, 0, 3, 2, false), // maryJoseph
      loadSpriteSheetCell(sheetNativityUrl, 0, 1, 3, 2, false), // oxDonkey
      loadSpriteSheetCell(sheetNativityUrl, 1, 1, 3, 2, false), // shepherdSheep
      loadSpriteSheetCell(sheetNativityUrl, 2, 1, 3, 2, false), // bethlehemStar
      // Sheet 4: Cozy Workshop Extras (3x2)
      loadSpriteSheetCell(sheetExtrasUrl, 0, 0, 3, 2, false), // armchair
      loadSpriteSheetCell(sheetExtrasUrl, 1, 0, 3, 2, true),  // rockingHorse (open legs/rockers!)
      loadSpriteSheetCell(sheetExtrasUrl, 2, 0, 3, 2, false), // wrappingBucket
      loadSpriteSheetCell(sheetExtrasUrl, 0, 1, 3, 2, false), // nutcrackerGlobe
      loadSpriteSheetCell(sheetExtrasUrl, 1, 1, 3, 2, false), // sleepingKitten
      loadSpriteSheetCell(sheetExtrasUrl, 2, 1, 3, 2, true),  // lanternCandles (clean ring handle)
    ]).then(
      ([
        walk,
        decorate,
        bump,
        peek,
        piek,
        garland,
        stockings,
        rug,
        cocoaTray,
        woodenToys,
        baubleRed,
        baubleBlue,
        candyBell,
        giftRed,
        giftGreen,
        giftStack,
        stable,
        manger,
        maryJoseph,
        oxDonkey,
        shepherdSheep,
        bethlehemStar,
        armchair,
        rockingHorse,
        wrappingBucket,
        nutcrackerGlobe,
        sleepingKitten,
        lanternCandles,
      ]) => {
        if (cancelled) return;
        spritesRef.current = {
          walk,
          decorate,
          bump,
          peek,
          piek,
          garland,
          stockings,
          rug,
          cocoaTray,
          woodenToys,
          baubleRed,
          baubleBlue,
          candyBell,
          giftRed,
          giftGreen,
          giftStack,
          stable,
          manger,
          maryJoseph,
          oxDonkey,
          shepherdSheep,
          bethlehemStar,
          armchair,
          rockingHorse,
          wrappingBucket,
          nutcrackerGlobe,
          sleepingKitten,
          lanternCandles,
        };
      }
    );

    return () => {
      cancelled = true;
    };
  }, []);

  // Celebrate with golden sparkles & guide Santa toward the tree whenever a milestone unlocks!
  useEffect(() => {
    const prev = prevGiftsCountRef.current;
    prevGiftsCountRef.current = giftsCount;
    if (giftsCount < prev) {
      for (let i = giftsCount; i < stepAnimRef.current.length; i++) {
        stepAnimRef.current[i] = 0;
      }
      return;
    }
    if (giftsCount <= prev) return;

    const { w, h } = sizeRef.current;
    const milestone =
      SANTA_MILESTONES[Math.max(0, Math.min(SANTA_MILESTONES.length - 1, giftsCount - 1))];
    const refImg = bgEmptyImgRef.current;
    if (milestone && refImg && refImg.complete && refImg.naturalWidth > 0) {
      const rect = getStageRect(refImg, w, h, { zoom: 1.01, maxAspectStretch: 1.24, anchorY: 0.56 });
      const sx = rect.dx + milestone.u * rect.drawW;
      const sy = rect.dy + milestone.v * rect.drawH;
      spawnSparkles(
        sparklesRef.current,
        sx,
        sy,
        giftsCount >= ENVIRONMENT_LIMITS.pakjeshuis ? 28 : 16
      );
    } else {
      spawnSparkles(sparklesRef.current, w * 0.25, h * 0.45, 16);
    }

    const s = santaRef.current;
    const isBusyWithGag =
      s.state === 'approaching_screen' ||
      s.state === 'nose_bump' ||
      s.state === 'backing_up' ||
      s.state === 'peeking_corner';
    if (!isBusyWithGag) {
      s.carryingSpriteKey = null;
      s.decorateSparkleDone = false;
      if (Math.abs(s.u - 0.365) < 0.05) {
        s.state = 'decorating_tree';
        s.facing = -1;
        s.stateTimer = 0;
      } else {
        s.state = 'walking_to_tree';
        s.stateTimer = 0;
      }
    }
  }, [giftsCount]);

  // Trigger walk-to-screen + nose bump via button
  const lastApproachSignalRef = useRef(approachSignal);
  useEffect(() => {
    if (approachSignal === lastApproachSignalRef.current) return;
    lastApproachSignalRef.current = approachSignal;

    const s = santaRef.current;
    s.state = 'approaching_screen';
    s.stateTimer = 0;
    s.carryingSpriteKey = null;
    s.bumpTriggeredSound = false;
    s.peekProgress = 0;
    if (s.u < 0.16 || s.u > 0.84) s.u = 0.5;
    s.scale = Math.max(1, s.scale);
  }, [approachSignal]);

  // Trigger corner peek via button
  const lastPeekSignalRef = useRef(peekSignal);
  useEffect(() => {
    if (peekSignal === lastPeekSignalRef.current) return;
    lastPeekSignalRef.current = peekSignal;

    const s = santaRef.current;
    const sides: PeekSide[] = ['left', 'right', 'bottom-left', 'bottom-right'];
    s.peekSide = sides[Math.floor(Math.random() * sides.length)];
    s.state = 'peeking_corner';
    s.stateTimer = 0;
    s.peekProgress = 0;
    s.scale = 1;
    s.carryingSpriteKey = null;
  }, [peekSignal]);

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
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    if (snowRef.current.length === 0) {
      for (let i = 0; i < 38; i++) {
        snowRef.current.push({
          x: Math.random(),
          y: Math.random(),
          r: 1.4 + Math.random() * 2.1,
          vy: 0.08 + Math.random() * 0.12,
          vx: (Math.random() - 0.5) * 0.035,
          alpha: 0.55 + Math.random() * 0.4,
        });
      }
    }

    let rafId = 0;
    let lastTime = performance.now();
    let stormBlend = 0;
    let warnBlend = 0;
    const shockwaves: { r: number; maxR: number; alpha: number }[] = [];
    let shockwaveCooldown = 0;

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      const { w, h } = sizeRef.current;
      const {
        noiseStatus: status,
        giftsCount: progressSteps,
        isSessionComplete: done,
        theme: activeTheme,
        customCreatures: studentItems,
        showStudentNames: showNames,
        onNoseBump: fireNoseBump,
        onSantaAction: notifyAction,
      } = propsRef.current;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const motionScale = prefersReducedMotion ? 0.3 : 1;

      const targetStorm = status === 'te-luid' ? 1 : 0;
      const targetWarn = status === 'rumoerig' ? 1 : 0;
      stormBlend +=
        (targetStorm - stormBlend) * Math.min(1, dt * (targetStorm > stormBlend ? 5.5 : 2.5));
      warnBlend += (targetWarn - warnBlend) * Math.min(1, dt * 4);

      const stepAnims = stepAnimRef.current;
      let unlockedTotal = 0;
      for (let i = 0; i < stepAnims.length; i++) {
        const unlocked = i < progressSteps;
        if (unlocked) {
          stepAnims[i] = Math.min(1, stepAnims[i] + dt * 2.2);
        } else {
          stepAnims[i] = Math.max(0, stepAnims[i] - dt * 4.5);
        }
        unlockedTotal += stepAnims[i];
      }

      const coziness = Math.min(1, unlockedTotal / ENVIRONMENT_LIMITS.pakjeshuis);
      const fireAnim = stepAnims[0] ?? 0; // Step 1 ignites the fireplace & rolls out the woven rug!

      // 1. Hand-Painted Empty Tidy Twilight Workshop Background (seamless Hanna-Barbera gouache)
      const bgEmpty = bgEmptyImgRef.current;
      let rect: StageRect = { dx: 0, dy: 0, drawW: w, drawH: h };
      if (bgEmpty && bgEmpty.complete && bgEmpty.naturalWidth > 0) {
        rect = getStageRect(bgEmpty, w, h, { zoom: 1.01, maxAspectStretch: 1.24, anchorY: 0.56 });
        ctx.drawImage(bgEmpty, rect.dx, rect.dy, rect.drawW, rect.drawH);
      } else {
        const fallback = ctx.createLinearGradient(0, 0, 0, h);
        fallback.addColorStop(0, '#4B2A14');
        fallback.addColorStop(1, '#3B1F0D');
        ctx.fillStyle = fallback;
        ctx.fillRect(0, 0, w, h);
      }

      // 1b. Subtle background theme mood wash (Winternacht / Kaarslicht)
      if (activeTheme === 'winternacht') {
        const nightGrad = ctx.createLinearGradient(0, 0, 0, h);
        nightGrad.addColorStop(0, 'rgba(15, 29, 68, 0.34)');
        nightGrad.addColorStop(1, 'rgba(12, 22, 52, 0.24)');
        ctx.fillStyle = nightGrad;
        ctx.fillRect(0, 0, w, h);
      } else if (activeTheme === 'kaarslicht') {
        const candleBg = ctx.createLinearGradient(0, 0, 0, h);
        candleBg.addColorStop(0, 'rgba(120, 48, 12, 0.22)');
        candleBg.addColorStop(1, 'rgba(168, 72, 14, 0.16)');
        ctx.fillStyle = candleBg;
        ctx.fillRect(0, 0, w, h);
      }

      const sprites = spritesRef.current;

      // 2. Live Falling Snow outside the Moonlit Window + Progressive Fireplace Flames & Theme Room Glow!
      drawWorkshopAtmosphereAndFire(
        ctx,
        w,
        h,
        rect,
        t,
        snowRef.current,
        dt * motionScale,
        fireAnim,
        coziness,
        stormBlend,
        done,
        activeTheme
      );

      // 3. Background & Wall-Mounted Painted Cozy Additions (Shelves, Mantelpiece, Workbench)
      drawPaintedWallAndBenchDecor(ctx, rect, sprites, stepAnims, t * motionScale, stormBlend, done);

      // 4. Cozy Floor Rug (Step 1 — sits flat beneath Santa & furniture!)
      if (fireAnim > 0.01 && sprites.rug) {
        const sc = easeOutBack(fireAnim);
        const rx = rect.dx + 0.515 * rect.drawW;
        const ry = rect.dy + 0.875 * rect.drawH;
        const rw = rect.drawW * 0.29 * sc;
        const rh = (rw / sprites.rug.aspect) * 0.92;
        ctx.save();
        ctx.globalAlpha = Math.min(1, fireAnim * 1.4);
        ctx.fillStyle = 'rgba(24, 10, 4, 0.22)';
        ctx.beginPath();
        ctx.ellipse(rx, ry + 3, rw * 0.49, rh * 0.44, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.drawImage(sprites.rug.canvas, rx - rw / 2, ry - rh / 2, rw, rh);
        ctx.restore();
      }

      // 5. Progressive Hand-Painted Christmas Tree Ornaments, Lights Turning On 1-by-1, Garlands & Painted Piek!
      drawPaintedChristmasTree(
        ctx,
        rect,
        sprites,
        stepAnims,
        t * motionScale,
        stormBlend,
        warnBlend,
        done
      );

      // 6. Custom Student Tree Ornaments hanging gently on the Christmas tree
      const treeStudentItems = studentItems.filter((item) => item.placement === 'tree');
      if (treeStudentItems.length > 0) {
        drawCustomTreeOrnaments(
          ctx,
          rect,
          treeStudentItems,
          customImgsRef.current,
          showNames,
          t * motionScale,
          stormBlend
        );
      }

      // 7. Progressive 6-Piece Hand-Painted Kerststalletje (Nativity Stable) on the Warm Oak Floor!
      drawPaintedNativityStable(ctx, rect, sprites, stepAnims, t * motionScale, stormBlend, done);

      // 8. Growing Multi-Tier Mountain of Hand-Painted Wrapped Presents under the Tree!
      drawPaintedGiftMountain(ctx, rect, sprites, stepAnims, t * motionScale, done);

      // 9. Cozy Floor Furniture Additions: Plush Armchair (Step 14) & Wooden Rocking Horse (Step 9)
      drawPaintedFloorFurniture(ctx, rect, sprites, stepAnims, t * motionScale, stormBlend, done);

      // 10. Custom Student Floor Drawings standing cheerfully on the floorboards
      const floorStudentItems = studentItems.filter((item) => item.placement !== 'tree');
      if (floorStudentItems.length > 0) {
        drawCustomFloorCreations(
          ctx,
          rect,
          floorStudentItems,
          customImgsRef.current,
          showNames,
          t * motionScale,
          stormBlend,
          done
        );
      }

      // 11. Update Hanna-Barbera Santa Claus State Machine
      const santa = santaRef.current;
      const isQuiet = status === 'stil';
      const floorY = rect.dy + rect.drawH * 0.875;

      if (isQuiet) {
        santa.stateTimer += dt * motionScale;
        santa.nextSpecialCooldown -= dt * motionScale;

        switch (santa.state) {
          case 'walking_to_bench': {
            santa.targetU = 0.54;
            const du = santa.targetU - santa.u;
            santa.facing = du >= 0 ? 1 : -1;
            const speed = 0.125 * dt * motionScale;
            if (Math.abs(du) <= speed + 0.01) {
              santa.u = santa.targetU;
              santa.state = 'picking_gift';
              santa.stateTimer = 0;
            } else {
              santa.u += Math.sign(du) * speed;
              santa.walkPhase += dt * 7.6 * motionScale;
            }
            santa.scale += (1 - santa.scale) * Math.min(1, dt * 4);
            break;
          }

          case 'picking_gift': {
            if (santa.stateTimer > 0.78) {
              if (santa.nextTripIsDecorate) {
                santa.carryingSpriteKey = null;
                santa.decorateSparkleDone = false;
                santa.state = 'walking_to_tree';
              } else {
                const keys: ('giftRed' | 'giftGreen' | 'giftStack')[] = [
                  'giftRed',
                  'giftGreen',
                  'giftStack',
                ];
                santa.carryingSpriteKey = keys[Math.floor(Math.random() * keys.length)];
                santa.state = 'carrying_to_pile';
              }
              santa.nextTripIsDecorate = !santa.nextTripIsDecorate;
              santa.stateTimer = 0;
            }
            break;
          }

          case 'walking_to_tree': {
            santa.targetU = 0.365;
            const du = santa.targetU - santa.u;
            santa.facing = du >= 0 ? 1 : -1;
            const speed = 0.125 * dt * motionScale;
            if (Math.abs(du) <= speed + 0.012) {
              santa.u = santa.targetU;
              santa.facing = -1;
              santa.state = 'decorating_tree';
              santa.stateTimer = 0;
              santa.decorateSparkleDone = false;
            } else {
              santa.u += Math.sign(du) * speed;
              santa.walkPhase += dt * 7.4 * motionScale;
            }
            santa.scale += (1 - santa.scale) * Math.min(1, dt * 4);
            break;
          }

          case 'decorating_tree': {
            santa.facing = -1;
            if (!santa.decorateSparkleDone && santa.stateTimer > 1.25) {
              santa.decorateSparkleDone = true;
              const sx = rect.dx + rect.drawW * 0.285;
              const sy = rect.dy + rect.drawH * 0.48;
              spawnSparkles(sparklesRef.current, sx, sy, 10);
            }
            if (santa.stateTimer > 2.65) {
              if (santa.nextSpecialCooldown <= 0) {
                santa.nextSpecialCooldown = 12 + Math.random() * 6;
                if (!santa.lastSpecialWasApproach) {
                  santa.lastSpecialWasApproach = true;
                  santa.state = 'approaching_screen';
                  santa.stateTimer = 0;
                  santa.bumpTriggeredSound = false;
                } else {
                  santa.lastSpecialWasApproach = false;
                  const sides: PeekSide[] = ['left', 'right', 'bottom-left', 'bottom-right'];
                  santa.peekSide = sides[Math.floor(Math.random() * sides.length)];
                  santa.state = 'walking_off_for_peek';
                  santa.stateTimer = 0;
                }
              } else {
                santa.state = 'walking_to_bench';
                santa.stateTimer = 0;
              }
            }
            break;
          }

          case 'carrying_to_pile': {
            santa.targetU = 0.345;
            const du = santa.targetU - santa.u;
            santa.facing = du >= 0 ? 1 : -1;
            const speed = 0.115 * dt * motionScale;
            if (Math.abs(du) <= speed + 0.01) {
              santa.u = santa.targetU;
              spawnSparkles(sparklesRef.current, rect.dx + rect.drawW * 0.27, floorY - 22, 10);
              santa.carryingSpriteKey = null;

              if (santa.nextSpecialCooldown <= 0) {
                santa.nextSpecialCooldown = 12 + Math.random() * 6;
                if (!santa.lastSpecialWasApproach) {
                  santa.lastSpecialWasApproach = true;
                  santa.state = 'approaching_screen';
                  santa.stateTimer = 0;
                  santa.bumpTriggeredSound = false;
                } else {
                  santa.lastSpecialWasApproach = false;
                  const sides: PeekSide[] = ['left', 'right', 'bottom-left', 'bottom-right'];
                  santa.peekSide = sides[Math.floor(Math.random() * sides.length)];
                  santa.state = 'walking_off_for_peek';
                  santa.stateTimer = 0;
                }
              } else {
                santa.state = 'walking_to_bench';
                santa.stateTimer = 0;
              }
            } else {
              santa.u += Math.sign(du) * speed;
              santa.walkPhase += dt * 7.0 * motionScale;
            }
            break;
          }

          case 'approaching_screen': {
            santa.u += (0.5 - santa.u) * Math.min(1, dt * 2.5);
            santa.walkPhase += dt * 8.4 * motionScale;
            const progress = Math.min(1, santa.stateTimer / 3.0);
            const eased = progress * progress * (3 - 2 * progress);
            santa.scale = 1 + eased * 1.2;

            if (progress >= 1) {
              santa.state = 'nose_bump';
              santa.stateTimer = 0;
              santa.glassRippleR = 14;
              santa.glassRippleAlpha = 0.9;
              if (!santa.bumpTriggeredSound) {
                santa.bumpTriggeredSound = true;
                fireNoseBump?.();
                notifyAction?.('Boink! De kerstman stoot zijn neus tegen het scherm!');
                spawnSparkles(sparklesRef.current, w * 0.5, h * 0.44, 18);
              }
            }
            break;
          }

          case 'nose_bump': {
            santa.scale =
              2.2 + Math.sin(santa.stateTimer * 20) * Math.exp(-santa.stateTimer * 3.8) * 0.12;
            santa.glassRippleR += 165 * dt * motionScale;
            santa.glassRippleAlpha = Math.max(0, 0.9 * (1 - santa.stateTimer / 1.35));

            if (santa.stateTimer > 2.95) {
              santa.state = 'backing_up';
              santa.stateTimer = 0;
            }
            break;
          }

          case 'backing_up': {
            santa.walkPhase += dt * 6.5 * motionScale;
            const progress = Math.min(1, santa.stateTimer / 2.2);
            const eased = 1 - Math.pow(1 - progress, 2);
            santa.scale = 2.2 - eased * 1.2;
            if (progress >= 1) {
              santa.scale = 1;
              santa.state = 'walking_to_bench';
              santa.stateTimer = 0;
            }
            break;
          }

          case 'walking_off_for_peek': {
            const goLeft = santa.peekSide === 'left' || santa.peekSide === 'bottom-left';
            const offU = goLeft ? -0.14 : 1.14;
            const du = offU - santa.u;
            santa.facing = du >= 0 ? 1 : -1;
            const speed = 0.22 * dt * motionScale;
            if (Math.abs(du) <= speed + 0.02) {
              santa.u = offU;
              santa.state = 'peeking_corner';
              santa.stateTimer = 0;
              santa.peekProgress = 0;
              notifyAction?.('Kijk! De kerstman gluurt om het hoekje...');
            } else {
              santa.u += Math.sign(du) * speed;
              santa.walkPhase += dt * 8.4 * motionScale;
            }
            break;
          }

          case 'peeking_corner': {
            if (santa.stateTimer < 0.72) {
              const p = santa.stateTimer / 0.72;
              santa.peekProgress = 1 - Math.pow(1 - p, 3);
            } else if (santa.stateTimer < 4.1) {
              santa.peekProgress = 1;
            } else if (santa.stateTimer < 4.85) {
              const p = (santa.stateTimer - 4.1) / 0.75;
              santa.peekProgress = 1 - p * p;
            } else {
              santa.peekProgress = 0;
              const fromLeft = santa.peekSide === 'left' || santa.peekSide === 'bottom-left';
              santa.u = fromLeft ? -0.08 : 1.08;
              santa.state = 'walking_to_tree';
              santa.stateTimer = 0;
            }
            break;
          }
        }
      } else {
        if (santa.state === 'peeking_corner' || santa.state === 'walking_off_for_peek') {
          santa.peekProgress = Math.min(1, santa.peekProgress + dt * 3);
        } else if (santa.scale > 1.35) {
          santa.scale += (1.15 - santa.scale) * Math.min(1, dt * 4);
        }
      }

      // 12. Render Classic Hanna-Barbera Cel-Painted Santa Claus (proportional to the workshop!)
      const santaBaseH = rect.drawH * 0.43;
      if (santa.state === 'peeking_corner') {
        if (sprites.peek) {
          drawSantaPeekCelSprite(ctx, sprites.peek, w, h, santa.peekSide, santa.peekProgress, t, status);
        }
      } else if (santa.state === 'nose_bump' && sprites.bump) {
        drawSantaBumpCelSprite(ctx, sprites.bump, w, h, santa.stateTimer, t, status);
        drawGlassNoseBumpEffect(
          ctx,
          w * 0.5,
          h * 0.46,
          santa.glassRippleR,
          santa.glassRippleAlpha,
          santa.stateTimer,
          w,
          h
        );
      } else if (santa.state === 'decorating_tree' && sprites.decorate) {
        const treeStandX = rect.dx + rect.drawW * 0.368;
        drawSantaDecorateCelSprite(ctx, sprites.decorate, {
          x: treeStandX,
          y: floorY,
          targetHeight: santaBaseH * 1.05,
          stateTimer: santa.stateTimer,
          noiseStatus: status,
          t,
        });
      } else if (sprites.walk) {
        const santaScreenX = rect.dx + santa.u * rect.drawW;
        const approachFactor = Math.max(0, Math.min(1, (santa.scale - 1) / 1.2));
        const isMoving =
          isQuiet &&
          (santa.state === 'walking_to_bench' ||
            santa.state === 'walking_to_tree' ||
            santa.state === 'carrying_to_pile' ||
            santa.state === 'approaching_screen' ||
            santa.state === 'backing_up' ||
            santa.state === 'walking_off_for_peek');
        const stepBounce = isMoving
          ? Math.abs(Math.sin(santa.walkPhase)) * (rect.drawH * 0.016) * (1 + approachFactor * 0.5)
          : 0;
        const squashY = isMoving
          ? 1 - Math.cos(santa.walkPhase * 2) * 0.03
          : 1 + Math.sin(t * 2.5) * 0.012;
        const squashX = 1 / squashY;
        const santaScreenY = floorY + approachFactor * (h * 0.30) - stepBounce;
        const carriedSprite = santa.carryingSpriteKey ? sprites[santa.carryingSpriteKey] : null;

        drawSantaWalkCelSprite(ctx, sprites.walk, {
          x: santaScreenX,
          y: santaScreenY,
          floorY: floorY + approachFactor * (h * 0.30),
          targetHeight: santaBaseH * santa.scale,
          squashX,
          squashY,
          facing: santa.facing,
          walkPhase: santa.walkPhase,
          isMoving,
          carriedSprite,
          noiseStatus: status,
          t,
        });
      }

      // 13. Foreground Sleeping Workshop Kitten by the Hearth (Step 14 — nestled right in front!)
      const cozySitAnim = stepAnims[13] ?? 0;
      if (cozySitAnim > 0.01 && sprites.sleepingKitten) {
        const sc = easeOutBack(cozySitAnim);
        const kx = rect.dx + 0.775 * rect.drawW;
        const ky = rect.dy + 0.93 * rect.drawH;
        const kh = rect.drawH * 0.115 * sc;
        const kw = kh * sprites.sleepingKitten.aspect;
        const breatheY = 1 + Math.sin(t * 2.2) * 0.025;
        const breatheX = 1 / breatheY;
        ctx.save();
        ctx.fillStyle = 'rgba(24, 10, 4, 0.30)';
        ctx.beginPath();
        ctx.ellipse(kx, ky - 2, kw * 0.44, Math.max(4, kh * 0.09), 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.translate(kx, ky);
        ctx.scale(breatheX, breatheY);
        ctx.drawImage(sprites.sleepingKitten.canvas, -kw / 2, -kh, kw, kh);
        ctx.restore();
      }

      // 14. Theme-Unified Cozy Atmosphere Wash (unifies every painted sprite seamlessly into the room lighting!)
      if (stormBlend < 0.85) {
        if (activeTheme === 'winternacht') {
          const moonTint = ctx.createLinearGradient(0, 0, w, h);
          moonTint.addColorStop(0, `rgba(30, 58, 138, ${0.18 * (1 - stormBlend * 0.7)})`);
          moonTint.addColorStop(0.55, `rgba(191, 219, 254, ${0.07 * (1 - stormBlend * 0.7)})`);
          moonTint.addColorStop(1, `rgba(15, 23, 42, ${0.18 * (1 - stormBlend * 0.7)})`);
          ctx.fillStyle = moonTint;
          ctx.fillRect(0, 0, w, h);
        } else if (activeTheme === 'kaarslicht') {
          const flickerGlow = 0.92 + Math.sin(t * 7.5) * 0.06 + Math.cos(t * 11.3) * 0.04;
          const candleGrad = ctx.createRadialGradient(
            rect.dx + rect.drawW * 0.56,
            rect.dy + rect.drawH * 0.54,
            rect.drawH * 0.06,
            rect.dx + rect.drawW * 0.52,
            rect.dy + rect.drawH * 0.56,
            rect.drawW * 0.78
          );
          candleGrad.addColorStop(0, `rgba(255, 212, 120, ${0.20 * flickerGlow * (1 - stormBlend * 0.7)})`);
          candleGrad.addColorStop(0.5, `rgba(217, 119, 6, ${0.12 * flickerGlow * (1 - stormBlend * 0.7)})`);
          candleGrad.addColorStop(1, `rgba(69, 26, 3, ${0.24 * (1 - stormBlend * 0.7)})`);
          ctx.fillStyle = candleGrad;
          ctx.fillRect(0, 0, w, h);
        } else if (coziness > 0.01) {
          const warmAlpha = (0.04 + coziness * 0.075) * (1 - stormBlend * 0.8);
          const warmGrad = ctx.createRadialGradient(
            rect.dx + rect.drawW * 0.88,
            rect.dy + rect.drawH * 0.72,
            rect.drawH * 0.08,
            rect.dx + rect.drawW * 0.5,
            rect.dy + rect.drawH * 0.55,
            rect.drawW * 0.85
          );
          warmGrad.addColorStop(0, `rgba(255, 196, 110, ${warmAlpha * 1.45})`);
          warmGrad.addColorStop(0.55, `rgba(251, 176, 82, ${warmAlpha * 0.65})`);
          warmGrad.addColorStop(1, `rgba(245, 158, 11, ${warmAlpha * 0.18})`);
          ctx.fillStyle = warmGrad;
          ctx.fillRect(0, 0, w, h);
        }
      }

      // 15. Sparkle Particles
      for (let i = sparklesRef.current.length - 1; i >= 0; i--) {
        const sp = sparklesRef.current[i];
        sp.life += dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vy += 65 * dt;
        const alpha = Math.max(0, 1 - sp.life / sp.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = sp.color;
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1;
        drawFourPointStar(ctx, sp.x, sp.y, sp.size);
        ctx.restore();
        if (sp.life >= sp.maxLife) {
          sparklesRef.current.splice(i, 1);
        }
      }

      // 16. Classroom Noise Warning Overlays
      if (warnBlend > 0.01) {
        ctx.fillStyle = `rgba(217, 119, 6, ${0.15 * warnBlend})`;
        ctx.fillRect(0, 0, w, h);
      }

      if (stormBlend > 0.01) {
        ctx.fillStyle = `rgba(15, 23, 42, ${0.38 * stormBlend})`;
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
    spawnSparkles(sparklesRef.current, e.clientX - rect.left, e.clientY - rect.top, 12);
  };

  return (
    <div ref={containerRef} className="relative w-full h-full select-none overflow-hidden">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        aria-label="Interactief pakjeshuis van de kerstman dat stap voor stap gezelliger wordt."
        className="block w-full h-full cursor-pointer"
      />
    </div>
  );
};

/* ============================================================================
 * Seamless Painted Workshop Props, Progressive Tree, Nativity & Santa Helpers
 * ============================================================================ */

function easeOutBack(x: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const clamped = Math.max(0, Math.min(1, x));
  return 1 + c3 * Math.pow(clamped - 1, 3) + c1 * Math.pow(clamped - 1, 2);
}

/**
 * Draws falling snow in the moonlit window + ignites the stacked fireplace logs at Step 1!
 */
function drawWorkshopAtmosphereAndFire(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rect: StageRect,
  t: number,
  snow: SnowParticle[],
  dt: number,
  fireAnim: number,
  coziness: number,
  stormBlend: number,
  done: boolean,
  theme: SantaTheme
) {
  // 1. Live falling snow clipped cleanly inside the painted window panes
  const winX = rect.dx + rect.drawW * 0.428;
  const winY = rect.dy + rect.drawH * 0.295;
  const winW = rect.drawW * 0.145;
  const winH = rect.drawH * 0.235;
  const snowSpeed = theme === 'winternacht' ? 1.55 : theme === 'kaarslicht' ? 0.75 : 1;

  ctx.save();
  ctx.beginPath();
  ctx.rect(winX, winY, winW, winH);
  ctx.clip();
  if (theme === 'winternacht') {
    ctx.fillStyle = 'rgba(15, 35, 85, 0.36)';
    ctx.fillRect(winX, winY, winW, winH);
  }
  ctx.fillStyle = theme === 'winternacht' ? '#E0F2FE' : '#FFFFFF';
  for (let i = 0; i < snow.length; i++) {
    const fl = snow[i];
    fl.y += fl.vy * snowSpeed * dt;
    fl.x += (fl.vx * snowSpeed + Math.sin(t * 1.4 + i) * 0.025) * dt;
    if (fl.y > 1.05) {
      fl.y = -0.05;
      fl.x = Math.random();
    }
    if (fl.x < 0) fl.x = 1;
    if (fl.x > 1) fl.x = 0;
    ctx.globalAlpha = fl.alpha * (theme === 'winternacht' ? 0.95 : 0.85);
    ctx.beginPath();
    ctx.arc(winX + fl.x * winW, winY + fl.y * winH, fl.r * (theme === 'winternacht' ? 1.15 : 1), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 1b. Silvery-blue moonlight shaft pouring through the snowy window in Winternacht theme
  if (theme === 'winternacht' && stormBlend < 0.8) {
    ctx.save();
    const moonGrad = ctx.createLinearGradient(
      winX + winW * 0.5,
      winY,
      rect.dx + rect.drawW * 0.34,
      rect.dy + rect.drawH * 0.92
    );
    moonGrad.addColorStop(0, `rgba(186, 230, 253, ${0.26 * (1 - stormBlend * 0.8)})`);
    moonGrad.addColorStop(0.55, `rgba(147, 197, 253, ${0.11 * (1 - stormBlend * 0.8)})`);
    moonGrad.addColorStop(1, 'rgba(147, 197, 253, 0)');
    ctx.fillStyle = moonGrad;
    ctx.beginPath();
    ctx.moveTo(winX, winY + winH * 0.15);
    ctx.lineTo(winX + winW, winY + winH * 0.15);
    ctx.lineTo(rect.dx + rect.drawW * 0.56, rect.dy + rect.drawH * 0.94);
    ctx.lineTo(rect.dx + rect.drawW * 0.28, rect.dy + rect.drawH * 0.94);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // 2. When Step 1 unlocks, ignite warm Hanna-Barbera painted cartoon flames right on the stacked hearth logs!
  if (fireAnim > 0.02) {
    const fx = rect.dx + rect.drawW * 0.912;
    const fy = rect.dy + rect.drawH * 0.725;
    const fScale = easeOutBack(fireAnim) * (1 - stormBlend * 0.35);
    const flicker = 1 + Math.sin(t * 11) * 0.08 + Math.cos(t * 17) * 0.05;
    const flameH = rect.drawH * 0.155 * fScale * flicker;
    const flameW = rect.drawW * 0.055 * fScale;

    // Warm hearth cavity glow
    const cavityGlow = ctx.createRadialGradient(fx, fy - flameH * 0.35, 4, fx, fy - flameH * 0.3, rect.drawH * 0.28);
    cavityGlow.addColorStop(0, `rgba(255, 224, 130, ${0.62 * fireAnim * (1 - stormBlend * 0.5)})`);
    cavityGlow.addColorStop(0.45, `rgba(249, 115, 22, ${0.34 * fireAnim * (1 - stormBlend * 0.5)})`);
    cavityGlow.addColorStop(1, 'rgba(249, 115, 22, 0)');
    ctx.fillStyle = cavityGlow;
    ctx.beginPath();
    ctx.arc(fx, fy - flameH * 0.3, rect.drawH * 0.28, 0, Math.PI * 2);
    ctx.fill();

    // Hand-inked layered cartoon flames dancing above the logs
    ctx.save();
    ctx.translate(fx, fy);
    const sway1 = Math.sin(t * 9.2) * flameW * 0.18;
    const sway2 = Math.cos(t * 12.5) * flameW * 0.14;

    // Outer deep orange-red flame tongue
    ctx.fillStyle = '#EA580C';
    ctx.strokeStyle = INK;
    ctx.lineWidth = Math.max(1.6, rect.drawH * 0.003);
    ctx.beginPath();
    ctx.moveTo(-flameW * 0.7, 2);
    ctx.bezierCurveTo(-flameW * 0.95, -flameH * 0.45, -flameW * 0.35 + sway1, -flameH * 0.78, sway1, -flameH);
    ctx.bezierCurveTo(flameW * 0.45 + sway1, -flameH * 0.72, flameW * 0.95, -flameH * 0.35, flameW * 0.65, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Side dancing lick
    ctx.fillStyle = '#F97316';
    ctx.beginPath();
    ctx.moveTo(-flameW * 0.9, 4);
    ctx.quadraticCurveTo(-flameW * 1.05 + sway2, -flameH * 0.48, -flameW * 0.48 + sway2, -flameH * 0.66);
    ctx.quadraticCurveTo(-flameW * 0.15, -flameH * 0.25, -flameW * 0.35, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Mid golden-amber flame core
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.moveTo(-flameW * 0.42, 0);
    ctx.bezierCurveTo(-flameW * 0.55, -flameH * 0.35, -flameW * 0.18 + sway2, -flameH * 0.62, sway2 * 0.7, -flameH * 0.72);
    ctx.bezierCurveTo(flameW * 0.25 + sway2, -flameH * 0.55, flameW * 0.52, -flameH * 0.28, flameW * 0.38, 0);
    ctx.closePath();
    ctx.fill();

    // Bright cream-yellow inner spark core
    ctx.fillStyle = '#FEF9C3';
    ctx.beginPath();
    ctx.ellipse(sway2 * 0.25, -flameH * 0.22, flameW * 0.22, flameH * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Broad warm firelight spill across the oak floor
    const spillStrength = (0.14 + coziness * 0.10) * fireAnim * (1 - stormBlend * 0.7) * (done ? 1.25 : 1);
    const floorGlow = ctx.createRadialGradient(
      fx - rect.drawW * 0.05,
      fy + rect.drawH * 0.05,
      10,
      fx - rect.drawW * 0.12,
      fy + rect.drawH * 0.06,
      rect.drawW * 0.42
    );
    floorGlow.addColorStop(0, `rgba(251, 146, 60, ${spillStrength * 1.45})`);
    floorGlow.addColorStop(0.55, `rgba(245, 158, 11, ${spillStrength * 0.55})`);
    floorGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = floorGlow;
    ctx.fillRect(0, 0, w, h);
  }
}

/**
 * Places painted props seamlessly onto the empty workbench, empty shelves, and bare mantelpiece!
 */
function drawPaintedWallAndBenchDecor(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  sprites: WorkshopPropsSprites,
  stepAnims: number[],
  t: number,
  stormBlend: number,
  done: boolean
) {
  const { dx, dy, drawW, drawH } = rect;
  const calmGlow = Math.max(0.25, 1 - stormBlend * 0.65);

  const drawGroundedProp = (
    sprite: ProcessedSprite | null,
    u: number,
    v: number,
    hFrac: number,
    anim: number,
    opts?: { rotate?: number; flipX?: boolean; shadow?: boolean }
  ) => {
    if (!sprite || anim <= 0.01) return;
    const sc = easeOutBack(anim);
    const px = dx + u * drawW;
    const py = dy + v * drawH;
    const ph = drawH * hFrac * sc;
    const pw = ph * sprite.aspect;

    ctx.save();
    ctx.globalAlpha = Math.min(1, anim * 1.4);
    if (opts?.shadow !== false) {
      ctx.fillStyle = 'rgba(24, 10, 4, 0.26)';
      ctx.beginPath();
      ctx.ellipse(px, py - 1, pw * 0.4, Math.max(2.5, ph * 0.06), 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.translate(px, py);
    if (opts?.rotate) ctx.rotate(opts.rotate);
    if (opts?.flipX) ctx.scale(-1, 1);
    ctx.drawImage(sprite.canvas, -pw / 2, -ph, pw, ph);
    ctx.restore();
  };

  // Step 4 (index 3): Wrapping paper rolls & ribbon bucket on right side of empty workbench!
  drawGroundedProp(sprites.wrappingBucket, 0.602, 0.574, 0.145, stepAnims[3] ?? 0);

  // Step 5 (index 4): Pine garland + 4 knitted stockings on the bare mantelpiece!
  const mantelAnim = stepAnims[4] ?? 0;
  if (mantelAnim > 0.01) {
    // Stockings hanging beneath mantel beam
    if (sprites.stockings) {
      const sc = easeOutBack(mantelAnim);
      const sx = dx + 0.902 * drawW;
      const sy = dy + 0.545 * drawH;
      const sh = drawH * 0.145 * sc;
      const sw = sh * sprites.stockings.aspect;
      ctx.save();
      ctx.globalAlpha = Math.min(1, mantelAnim * 1.35);
      ctx.translate(sx, sy);
      ctx.rotate(-0.08 + Math.sin(t * 1.6) * 0.012);
      ctx.drawImage(sprites.stockings.canvas, -sw / 2, -sh, sw, sh);
      ctx.restore();
    }
    // Lush pine garland draped across the wooden mantel ledge
    drawGroundedProp(sprites.garland, 0.902, 0.448, 0.095, mantelAnim, {
      rotate: -0.09,
      shadow: false,
    });
  }

  // Step 8 (index 7): Glowing vintage brass lantern & red holly candles on center of workbench!
  const lanternAnim = stepAnims[7] ?? 0;
  if (lanternAnim > 0.01) {
    const lx = dx + 0.522 * drawW;
    const ly = dy + 0.525 * drawH;
    const haloR = drawH * 0.14 * (0.94 + Math.sin(t * 7.5) * 0.06);
    const glow = ctx.createRadialGradient(lx, ly, 3, lx, ly, haloR);
    glow.addColorStop(0, `rgba(254, 240, 138, ${0.52 * lanternAnim * calmGlow * (done ? 1.2 : 1)})`);
    glow.addColorStop(0.5, `rgba(251, 191, 36, ${0.18 * lanternAnim * calmGlow})`);
    glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lx, ly, haloR, 0, Math.PI * 2);
    ctx.fill();
    drawGroundedProp(sprites.lanternCandles, 0.522, 0.573, 0.125, lanternAnim);
  }

  // Step 9 (index 8): Painted wooden toys filling the empty wall shelves!
  const toysAnim = stepAnims[8] ?? 0;
  if (toysAnim > 0.01) {
    // Top right wooden shelf
    drawGroundedProp(sprites.woodenToys, 0.712, 0.354, 0.11, toysAnim);
    // Mid right shelf: stacked presents
    drawGroundedProp(sprites.giftStack, 0.695, 0.460, 0.095, toysAnim);
    drawGroundedProp(sprites.giftGreen, 0.752, 0.460, 0.072, toysAnim);
    // Bottom right shelf: extra red present & toys
    drawGroundedProp(sprites.giftRed, 0.715, 0.560, 0.078, toysAnim);
    // Left top shelf peeking past the tree!
    drawGroundedProp(sprites.woodenToys, 0.122, 0.326, 0.095, toysAnim, { flipX: true });
    // Lower workbench shelf: stacked gifts waiting to be delivered
    drawGroundedProp(sprites.giftStack, 0.478, 0.692, 0.095, toysAnim);
  }

  // Step 11 (index 10): Steaming cocoa & gingerbread cookies on left of workbench + Nutcracker & snow globe on mantelpiece!
  const cozyTreatsAnim = stepAnims[10] ?? 0;
  if (cozyTreatsAnim > 0.01) {
    drawGroundedProp(sprites.cocoaTray, 0.422, 0.575, 0.115, cozyTreatsAnim);
    drawGroundedProp(sprites.nutcrackerGlobe, 0.878, 0.408, 0.125, cozyTreatsAnim, {
      rotate: -0.04,
    });
  }
}

interface PaintedTreeOrnament {
  stepIndex: number;
  u: number;
  v: number;
  hFrac: number;
  spriteKey: 'baubleRed' | 'baubleBlue' | 'candyBell';
}

// Mapped accurately to the bare pine tree silhouette in bg_santa_workshop_empty (u: 0.15..0.34, v: 0.18..0.69)
const PAINTED_TREE_ORNAMENTS: PaintedTreeOrnament[] = [
  // Step 2 (index 1): First crimson baubles
  { stepIndex: 1, u: 0.195, v: 0.635, hFrac: 0.056, spriteKey: 'baubleRed' },
  { stepIndex: 1, u: 0.295, v: 0.640, hFrac: 0.055, spriteKey: 'baubleRed' },
  { stepIndex: 1, u: 0.248, v: 0.575, hFrac: 0.054, spriteKey: 'baubleRed' },

  // Step 7 (index 6): Royal blue star baubles
  { stepIndex: 6, u: 0.185, v: 0.535, hFrac: 0.052, spriteKey: 'baubleBlue' },
  { stepIndex: 6, u: 0.305, v: 0.550, hFrac: 0.052, spriteKey: 'baubleBlue' },
  { stepIndex: 6, u: 0.242, v: 0.460, hFrac: 0.050, spriteKey: 'baubleBlue' },
  { stepIndex: 6, u: 0.165, v: 0.675, hFrac: 0.052, spriteKey: 'baubleRed' },

  // Step 12 (index 11): Upper festive baubles along garlands
  { stepIndex: 11, u: 0.215, v: 0.390, hFrac: 0.048, spriteKey: 'baubleRed' },
  { stepIndex: 11, u: 0.282, v: 0.405, hFrac: 0.048, spriteKey: 'baubleBlue' },
  { stepIndex: 11, u: 0.248, v: 0.305, hFrac: 0.045, spriteKey: 'baubleRed' },
  { stepIndex: 11, u: 0.325, v: 0.670, hFrac: 0.052, spriteKey: 'baubleBlue' },

  // Step 16 (index 15): Festive candy canes & golden Christmas bells!
  { stepIndex: 15, u: 0.218, v: 0.595, hFrac: 0.068, spriteKey: 'candyBell' },
  { stepIndex: 15, u: 0.282, v: 0.495, hFrac: 0.064, spriteKey: 'candyBell' },
  { stepIndex: 15, u: 0.228, v: 0.355, hFrac: 0.060, spriteKey: 'candyBell' },
  { stepIndex: 15, u: 0.252, v: 0.235, hFrac: 0.044, spriteKey: 'baubleBlue' },
];

interface FairyBulbDef {
  stepIndex: number;
  subDelay: number;
  u: number;
  v: number;
  color: string;
  glow: string;
}

const FAIRY_BULBS: FairyBulbDef[] = [
  // Tier 1 — Step 3 (index 2)
  { stepIndex: 2, subDelay: 0.0, u: 0.165, v: 0.665, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },
  { stepIndex: 2, subDelay: 0.12, u: 0.205, v: 0.680, color: '#FDBA74', glow: 'rgba(251, 146, 60, 0.8)' },
  { stepIndex: 2, subDelay: 0.24, u: 0.250, v: 0.682, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.85)' },
  { stepIndex: 2, subDelay: 0.36, u: 0.295, v: 0.672, color: '#FCA5A5', glow: 'rgba(248, 113, 113, 0.8)' },
  { stepIndex: 2, subDelay: 0.48, u: 0.335, v: 0.652, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },

  // Tier 2 — Step 8 (index 7)
  { stepIndex: 7, subDelay: 0.0, u: 0.180, v: 0.562, color: '#FDE047', glow: 'rgba(250, 204, 21, 0.85)' },
  { stepIndex: 7, subDelay: 0.12, u: 0.218, v: 0.580, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.85)' },
  { stepIndex: 7, subDelay: 0.24, u: 0.255, v: 0.578, color: '#FDBA74', glow: 'rgba(251, 146, 60, 0.82)' },
  { stepIndex: 7, subDelay: 0.36, u: 0.292, v: 0.564, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },
  { stepIndex: 7, subDelay: 0.48, u: 0.320, v: 0.542, color: '#86EFAC', glow: 'rgba(74, 222, 128, 0.78)' },

  // Tier 3 — Step 12 (index 11)
  { stepIndex: 11, subDelay: 0.0, u: 0.198, v: 0.455, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },
  { stepIndex: 11, subDelay: 0.12, u: 0.232, v: 0.470, color: '#FCA5A5', glow: 'rgba(248, 113, 113, 0.82)' },
  { stepIndex: 11, subDelay: 0.24, u: 0.268, v: 0.464, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.85)' },
  { stepIndex: 11, subDelay: 0.36, u: 0.300, v: 0.442, color: '#FDBA74', glow: 'rgba(251, 146, 60, 0.82)' },

  // Tier 4 & Crown — Step 16 (index 15)
  { stepIndex: 15, subDelay: 0.0, u: 0.214, v: 0.352, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.85)' },
  { stepIndex: 15, subDelay: 0.12, u: 0.248, v: 0.362, color: '#FDE047', glow: 'rgba(250, 204, 21, 0.85)' },
  { stepIndex: 15, subDelay: 0.24, u: 0.280, v: 0.344, color: '#FDBA74', glow: 'rgba(251, 146, 60, 0.82)' },
  { stepIndex: 15, subDelay: 0.36, u: 0.232, v: 0.262, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.88)' },
  { stepIndex: 15, subDelay: 0.46, u: 0.265, v: 0.258, color: '#FCA5A5', glow: 'rgba(248, 113, 113, 0.82)' },
  { stepIndex: 15, subDelay: 0.56, u: 0.250, v: 0.195, color: '#FFFBEB', glow: 'rgba(254, 249, 195, 0.92)' },
];

function drawPaintedChristmasTree(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  sprites: WorkshopPropsSprites,
  stepAnims: number[],
  t: number,
  stormBlend: number,
  warnBlend: number,
  done: boolean
) {
  const { dx, dy, drawW, drawH } = rect;
  const calmGlow = Math.max(0.22, 1 - stormBlend * 0.72 - warnBlend * 0.22);

  let unlockedTotal = 0;
  for (let i = 0; i < stepAnims.length; i++) unlockedTotal += stepAnims[i];

  // Warm ambient holiday radiance emanating from the tree as lights & ornaments accumulate
  if (unlockedTotal > 2) {
    const ratio = Math.min(1, (unlockedTotal - 2) / 14);
    const tx = dx + 0.25 * drawW;
    const ty = dy + 0.47 * drawH;
    const auraR = drawH * 0.40;
    const aura = ctx.createRadialGradient(tx, ty, drawH * 0.04, tx, ty, auraR);
    aura.addColorStop(0, `rgba(254, 240, 138, ${0.16 * ratio * calmGlow * (done ? 1.3 : 1)})`);
    aura.addColorStop(0.6, `rgba(251, 191, 36, ${0.06 * ratio * calmGlow})`);
    aura.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(tx, ty, auraR, 0, Math.PI * 2);
    ctx.fill();
  }

  // Draped golden braided garlands (Step 12 lower/mid, Step 16 upper)
  const gLow = stepAnims[11] ?? 0;
  if (gLow > 0.01) {
    drawGoldenGarland(ctx, rect, 0.162, 0.655, 0.25, 0.708, 0.335, 0.640, gLow);
    drawGoldenGarland(ctx, rect, 0.180, 0.545, 0.25, 0.595, 0.318, 0.530, gLow);
  }
  const gHigh = stepAnims[15] ?? 0;
  if (gHigh > 0.01) {
    drawGoldenGarland(ctx, rect, 0.198, 0.440, 0.25, 0.482, 0.298, 0.428, gHigh);
    drawGoldenGarland(ctx, rect, 0.218, 0.335, 0.25, 0.370, 0.280, 0.328, gHigh);
  }

  // Dark pine fairy-light wire arcs
  const wireTiers = [
    { stepIndex: 2, x0: 0.160, y0: 0.660, cx: 0.250, cy: 0.705, x1: 0.340, y1: 0.648 },
    { stepIndex: 7, x0: 0.176, y0: 0.556, cx: 0.250, cy: 0.600, x1: 0.324, y1: 0.538 },
    { stepIndex: 11, x0: 0.194, y0: 0.448, cx: 0.250, cy: 0.488, x1: 0.304, y1: 0.436 },
    { stepIndex: 15, x0: 0.212, y0: 0.345, cx: 0.250, cy: 0.378, x1: 0.286, y1: 0.336 },
  ];
  ctx.save();
  ctx.strokeStyle = 'rgba(20, 44, 24, 0.75)';
  ctx.lineWidth = Math.max(1.3, drawH * 0.0028);
  for (const wt of wireTiers) {
    const p = stepAnims[wt.stepIndex] ?? 0;
    if (p <= 0.01) continue;
    ctx.globalAlpha = Math.min(1, p * 1.3);
    ctx.beginPath();
    ctx.moveTo(dx + wt.x0 * drawW, dy + wt.y0 * drawH);
    ctx.quadraticCurveTo(
      dx + wt.cx * drawW,
      dy + wt.cy * drawH,
      dx + wt.x1 * drawW,
      dy + wt.y1 * drawH
    );
    ctx.stroke();
  }
  ctx.restore();

  // Hand-painted Hanna-Barbera baubles, candy canes & golden bells hanging on the pine boughs!
  for (let i = 0; i < PAINTED_TREE_ORNAMENTS.length; i++) {
    const orn = PAINTED_TREE_ORNAMENTS[i];
    const anim = stepAnims[orn.stepIndex] ?? 0;
    const sp = sprites[orn.spriteKey];
    if (anim <= 0.01 || !sp) continue;

    const sc = easeOutBack(anim);
    const ox = dx + orn.u * drawW;
    const oy = dy + orn.v * drawH;
    const oh = drawH * orn.hFrac * sc;
    const ow = oh * sp.aspect;
    const sway =
      Math.sin(t * 2.0 + i * 1.3) * 0.055 +
      (stormBlend > 0.15 ? Math.sin(t * 28 + i * 4) * 0.16 * stormBlend : 0);

    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(sway);
    // Tiny golden thread
    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -oh * 0.56);
    ctx.lineTo(0, -oh * 0.44);
    ctx.stroke();
    // Soft branch shadow behind ornament so it sits inside the pine needles!
    ctx.fillStyle = 'rgba(12, 32, 16, 0.30)';
    ctx.beginPath();
    ctx.ellipse(2, 3, ow * 0.42, oh * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(sp.canvas, -ow / 2, -oh / 2, ow, oh);
    ctx.restore();
  }

  // Fairy lights turning on one-by-one with warm glowing halos!
  for (let i = 0; i < FAIRY_BULBS.length; i++) {
    const bulb = FAIRY_BULBS[i];
    const rawP = stepAnims[bulb.stepIndex] ?? 0;
    const bulbP = Math.max(0, Math.min(1, (rawP - bulb.subDelay) / Math.max(0.24, 1 - bulb.subDelay)));
    if (bulbP <= 0.01) continue;

    const bx = dx + bulb.u * drawW;
    const by = dy + bulb.v * drawH;
    const twinkle =
      stormBlend > 0.25
        ? 0.25 + 0.35 * Math.abs(Math.sin(t * 19 + i * 3))
        : 0.78 + 0.22 * Math.sin(t * 3.8 + i * 1.15);
    const haloR = Math.max(9, drawH * 0.029) * bulbP * twinkle * (done ? 1.25 : 1);

    const halo = ctx.createRadialGradient(bx, by, 1, bx, by, haloR);
    halo.addColorStop(0, bulb.glow);
    halo.addColorStop(0.45, `rgba(254, 240, 138, ${0.38 * calmGlow * bulbP})`);
    halo.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(bx, by, haloR, 0, Math.PI * 2);
    ctx.fill();

    const r = Math.max(2.6, drawH * 0.0068) * easeOutBack(bulbP);
    ctx.save();
    ctx.fillStyle = bulb.color;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.ellipse(bx, by, r * 0.85, r * 1.15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(bx - r * 0.2, by - r * 0.25, r * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Step 18 (index 17): Hand-Painted Dutch Golden-and-Red Glass PIEK crowning the treetop!
  const piekAnim = stepAnims[17] ?? 0;
  if (piekAnim > 0.01 && sprites.piek) {
    const px = dx + 0.250 * drawW;
    const py = dy + 0.148 * drawH; // base of piek slips snugly over the green pine tip!
    const sc = easeOutBack(piekAnim);
    const ph = drawH * 0.135 * sc;
    const pw = ph * sprites.piek.aspect;

    // Warm golden crown glow behind the piek
    const glowR = drawH * 0.12 * (0.9 + Math.sin(t * 3.5) * 0.1);
    const halo = ctx.createRadialGradient(px, py - ph * 0.5, 4, px, py - ph * 0.5, glowR);
    halo.addColorStop(0, `rgba(255, 251, 235, ${0.85 * calmGlow * piekAnim})`);
    halo.addColorStop(0.5, `rgba(250, 204, 21, ${0.35 * calmGlow * piekAnim})`);
    halo.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(px, py - ph * 0.5, glowR, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(Math.sin(t * 2.1) * 0.022);
    ctx.drawImage(sprites.piek.canvas, -pw / 2, -ph, pw, ph);
    ctx.restore();
  }
}

function drawGoldenGarland(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  u0: number,
  v0: number,
  cu: number,
  cv: number,
  u1: number,
  v1: number,
  anim: number
) {
  const { dx, dy, drawW, drawH } = rect;
  const x0 = dx + u0 * drawW;
  const y0 = dy + v0 * drawH;
  const cx = dx + cu * drawW;
  const cy = dy + cv * drawH;
  const x1 = dx + u1 * drawW;
  const y1 = dy + v1 * drawH;
  const beads = 14;

  ctx.save();
  ctx.globalAlpha = Math.min(1, anim * 1.25);
  for (let i = 0; i <= beads; i++) {
    const f = i / beads;
    if (f > anim) break;
    const mt = 1 - f;
    const px = mt * mt * x0 + 2 * mt * f * cx + f * f * x1;
    const py = mt * mt * y0 + 2 * mt * f * cy + f * f * y1;
    const br = Math.max(2.6, drawH * 0.0068);
    ctx.fillStyle = i % 2 === 0 ? '#FACC15' : '#FEF08A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(px, py, br, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * 6-stage progressive hand-painted Hanna-Barbera Kerststalletje (Nativity Stable)
 * built seamlessly piece-by-piece on the oak floorboards between workbench and hearth!
 */
function drawPaintedNativityStable(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  sprites: WorkshopPropsSprites,
  stepAnims: number[],
  t: number,
  stormBlend: number,
  done: boolean
) {
  const sStable = stepAnims[5] ?? 0;   // Step 6: wooden stable with straw roof
  const sManger = stepAnims[9] ?? 0;   // Step 10: Baby Jesus glowing manger
  const sMJ = stepAnims[12] ?? 0;      // Step 13: Mary & Joseph
  const sOx = stepAnims[14] ?? 0;      // Step 15: Ox & Donkey
  const sFinal = stepAnims[16] ?? 0;   // Step 17: Shepherd, sheep & Star of Bethlehem

  if (sStable <= 0.01 || !sprites.stable) return;

  const { dx, dy, drawW, drawH } = rect;
  const calmGlow = Math.max(0.22, 1 - stormBlend * 0.68);
  const cx = dx + 0.672 * drawW;
  const baseY = dy + 0.798 * drawH;
  const stableH = drawH * 0.21 * easeOutBack(sStable);
  const stableW = stableH * sprites.stable.aspect;

  ctx.save();
  // Grounded contact shadow on the oak floorboards
  ctx.fillStyle = 'rgba(24, 10, 4, 0.30)';
  ctx.beginPath();
  ctx.ellipse(cx, baseY - 2, stableW * 0.56, Math.max(5, stableH * 0.08), 0, 0, Math.PI * 2);
  ctx.fill();

  // Warm golden manger radiance inside the stable once Baby Jesus arrives
  if (sManger > 0.01) {
    const innerGlow = ctx.createRadialGradient(cx, baseY - stableH * 0.28, 3, cx, baseY - stableH * 0.28, stableW * 0.52);
    innerGlow.addColorStop(0, `rgba(254, 240, 138, ${0.52 * sManger * calmGlow * (done ? 1.25 : 1)})`);
    innerGlow.addColorStop(0.55, `rgba(251, 191, 36, ${0.18 * sManger * calmGlow})`);
    innerGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = innerGlow;
    ctx.beginPath();
    ctx.arc(cx, baseY - stableH * 0.28, stableW * 0.52, 0, Math.PI * 2);
    ctx.fill();
  }

  // 1. Hand-painted empty wooden stable & straw roof
  ctx.drawImage(sprites.stable.canvas, cx - stableW / 2, baseY - stableH, stableW, stableH);

  // 2. Hand-painted Mary & Joseph standing warmly inside behind/beside the manger
  if (sMJ > 0.01 && sprites.maryJoseph) {
    const sc = easeOutBack(sMJ);
    const mh = stableH * 0.54 * sc;
    const mw = mh * sprites.maryJoseph.aspect;
    ctx.drawImage(
      sprites.maryJoseph.canvas,
      cx - mw * 0.52,
      baseY - stableH * 0.07 - mh,
      mw,
      mh
    );
  }

  // 3. Hand-painted Baby Jesus glowing manger cradled in center foreground of the stable
  if (sManger > 0.01 && sprites.manger) {
    const sc = easeOutBack(sManger);
    const bh = stableH * 0.33 * sc;
    const bw = bh * sprites.manger.aspect;
    ctx.drawImage(
      sprites.manger.canvas,
      cx - bw / 2,
      baseY + stableH * 0.01 - bh,
      bw,
      bh
    );
  }

  // 4. Hand-painted gentle Ox & Donkey resting snugly to the right of the stable
  if (sOx > 0.01 && sprites.oxDonkey) {
    const sc = easeOutBack(sOx);
    const oh = stableH * 0.38 * sc;
    const ow = oh * sprites.oxDonkey.aspect;
    const ox = cx + stableW * 0.44;
    const oy = baseY + stableH * 0.03;
    ctx.fillStyle = 'rgba(24, 10, 4, 0.24)';
    ctx.beginPath();
    ctx.ellipse(ox, oy - 2, ow * 0.4, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(sprites.oxDonkey.canvas, ox - ow / 2, oy - oh, ow, oh);
  }

  // 5. Hand-painted Shepherd & Fluffy Sheep on the left-front + Radiant Star of Bethlehem above!
  if (sFinal > 0.01) {
    const sc = easeOutBack(sFinal);
    if (sprites.shepherdSheep) {
      const sh = stableH * 0.48 * sc;
      const sw = sh * sprites.shepherdSheep.aspect;
      const sx = cx - stableW * 0.47;
      const sy = baseY + stableH * 0.04;
      ctx.fillStyle = 'rgba(24, 10, 4, 0.24)';
      ctx.beginPath();
      ctx.ellipse(sx, sy - 2, sw * 0.42, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.drawImage(sprites.shepherdSheep.canvas, sx - sw / 2, sy - sh, sw, sh);
    }

    if (sprites.bethlehemStar) {
      const starY = baseY - stableH * 1.18;
      const twinkle = 0.86 + 0.14 * Math.sin(t * 3.1);
      const stH = stableH * 0.40 * sc * twinkle;
      const stW = stH * sprites.bethlehemStar.aspect;

      // Soft golden beam shining straight down onto the manger
      const beam = ctx.createLinearGradient(cx, starY, cx, baseY - stableH * 0.15);
      beam.addColorStop(0, `rgba(254, 249, 195, ${0.42 * calmGlow * sFinal})`);
      beam.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(cx - 4, starY);
      ctx.lineTo(cx + 4, starY);
      ctx.lineTo(cx + stableW * 0.34, baseY - stableH * 0.12);
      ctx.lineTo(cx - stableW * 0.34, baseY - stableH * 0.12);
      ctx.closePath();
      ctx.fill();

      ctx.drawImage(sprites.bethlehemStar.canvas, cx - stW / 2, starY - stH / 2, stW, stH);
    }
  }

  ctx.restore();
}

interface PaintedGiftSlot {
  stepIndex: number;
  u: number;
  v: number;
  hFrac: number;
  spriteKey: 'giftRed' | 'giftGreen' | 'giftStack';
  flipX?: boolean;
}

// Multi-tier hand-painted gift mountain growing naturally around & in front of the tree stand!
const PAINTED_GIFT_SLOTS: PaintedGiftSlot[] = [
  // Back / outer base row
  { stepIndex: 1, u: 0.195, v: 0.785, hFrac: 0.095, spriteKey: 'giftRed' },
  { stepIndex: 6, u: 0.312, v: 0.785, hFrac: 0.092, spriteKey: 'giftGreen' },
  { stepIndex: 6, u: 0.148, v: 0.798, hFrac: 0.105, spriteKey: 'giftStack' },
  { stepIndex: 11, u: 0.352, v: 0.805, hFrac: 0.105, spriteKey: 'giftStack', flipX: true },

  // Mid row snugly tucked around the wooden cross stand
  { stepIndex: 11, u: 0.252, v: 0.802, hFrac: 0.102, spriteKey: 'giftRed' },
  { stepIndex: 15, u: 0.190, v: 0.822, hFrac: 0.092, spriteKey: 'giftGreen', flipX: true },
  { stepIndex: 15, u: 0.295, v: 0.822, hFrac: 0.112, spriteKey: 'giftStack' },

  // Front crowning row at Step 16 & Step 18
  { stepIndex: 15, u: 0.238, v: 0.838, hFrac: 0.088, spriteKey: 'giftRed', flipX: true },
  { stepIndex: 17, u: 0.155, v: 0.835, hFrac: 0.088, spriteKey: 'giftGreen' },
  { stepIndex: 17, u: 0.338, v: 0.840, hFrac: 0.092, spriteKey: 'giftRed' },
];

function drawPaintedGiftMountain(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  sprites: WorkshopPropsSprites,
  stepAnims: number[],
  t: number,
  done: boolean
) {
  const { dx, dy, drawW, drawH } = rect;
  for (let i = 0; i < PAINTED_GIFT_SLOTS.length; i++) {
    const slot = PAINTED_GIFT_SLOTS[i];
    const anim = stepAnims[slot.stepIndex] ?? 0;
    const sp = sprites[slot.spriteKey];
    if (anim <= 0.01 || !sp) continue;

    const sc = easeOutBack(anim);
    const px = dx + slot.u * drawW;
    const py = dy + slot.v * drawH;
    const gh = drawH * slot.hFrac * sc;
    const gw = gh * sp.aspect;
    const bounce = done ? Math.abs(Math.sin(t * 4.5 + i * 0.9)) * 4 : 0;

    ctx.save();
    ctx.fillStyle = 'rgba(24, 10, 4, 0.28)';
    ctx.beginPath();
    ctx.ellipse(px, py - 1, gw * 0.44, Math.max(3, gh * 0.08), 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(px, py - bounce);
    if (slot.flipX) ctx.scale(-1, 1);
    ctx.drawImage(sp.canvas, -gw / 2, -gh, gw, gh);
    ctx.restore();
  }
}

function drawPaintedFloorFurniture(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  sprites: WorkshopPropsSprites,
  stepAnims: number[],
  t: number,
  stormBlend: number,
  done: boolean
) {
  const { dx, dy, drawW, drawH } = rect;

  // Step 9 (index 8): Painted wooden rocking horse gently rocking near the tree & rug!
  const horseAnim = stepAnims[8] ?? 0;
  if (horseAnim > 0.01 && sprites.rockingHorse) {
    const sc = easeOutBack(horseAnim);
    const hx = dx + 0.392 * drawW;
    const hy = dy + 0.870 * drawH;
    const hh = drawH * 0.145 * sc;
    const hw = hh * sprites.rockingHorse.aspect;
    const rock =
      stormBlend > 0.25
        ? Math.sin(t * 16) * 0.05
        : Math.sin(t * (done ? 3.8 : 1.7)) * (done ? 0.075 : 0.038);

    ctx.save();
    ctx.fillStyle = 'rgba(24, 10, 4, 0.26)';
    ctx.beginPath();
    ctx.ellipse(hx, hy - 1, hw * 0.42, Math.max(3.5, hh * 0.07), 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(hx, hy);
    ctx.rotate(rock);
    ctx.drawImage(sprites.rockingHorse.canvas, -hw / 2, -hh, hw, hh);
    ctx.restore();
  }

  // Step 14 (index 13): Cozy plush red velvet armchair with tartan blanket beside the hearth!
  const chairAnim = stepAnims[13] ?? 0;
  if (chairAnim > 0.01 && sprites.armchair) {
    const sc = easeOutBack(chairAnim);
    const cx = dx + 0.818 * drawW;
    const cy = dy + 0.875 * drawH;
    const ch = drawH * 0.255 * sc;
    const cw = ch * sprites.armchair.aspect;

    ctx.save();
    ctx.fillStyle = 'rgba(24, 10, 4, 0.32)';
    ctx.beginPath();
    ctx.ellipse(cx, cy - 2, cw * 0.44, Math.max(5, ch * 0.075), 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.drawImage(sprites.armchair.canvas, cx - cw / 2, cy - ch, cw, ch);
    ctx.restore();
  }
}

const CUSTOM_TREE_SPOTS: { u: number; v: number }[] = [
  { u: 0.250, v: 0.52 },
  { u: 0.195, v: 0.60 },
  { u: 0.300, v: 0.60 },
  { u: 0.220, v: 0.42 },
  { u: 0.280, v: 0.42 },
  { u: 0.250, v: 0.32 },
  { u: 0.175, v: 0.68 },
  { u: 0.320, v: 0.68 },
];

function drawCustomTreeOrnaments(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  items: CustomCreature[],
  imgMap: Map<string, HTMLImageElement>,
  showNames: boolean,
  t: number,
  stormBlend: number
) {
  const { dx, dy, drawW, drawH } = rect;
  items.forEach((item, idx) => {
    const img = imgMap.get(item.id);
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const spot = CUSTOM_TREE_SPOTS[idx % CUSTOM_TREE_SPOTS.length];
    const ringOffset = Math.floor(idx / CUSTOM_TREE_SPOTS.length) * 0.018;
    const ox = dx + (spot.u + ringOffset) * drawW;
    const oy = dy + spot.v * drawH;
    const sizeMul = item.size === 'klein' ? 0.072 : item.size === 'groot' ? 0.118 : 0.092;
    const maxDim = drawH * sizeMul;
    const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
    const drawImgW = aspect >= 1 ? maxDim : maxDim * aspect;
    const drawImgH = aspect >= 1 ? maxDim / aspect : maxDim;
    const sway =
      Math.sin(t * 2.0 + idx * 1.4) * 0.065 +
      (stormBlend > 0.15 ? Math.sin(t * 26 + idx * 3) * 0.18 * stormBlend : 0);

    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(sway);

    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -drawImgH * 0.5 - 7);
    ctx.lineTo(0, -drawImgH * 0.42);
    ctx.stroke();

    ctx.save();
    if (item.facingLeft) ctx.scale(-1, 1);
    ctx.drawImage(img, -drawImgW / 2, -drawImgH / 2, drawImgW, drawImgH);
    ctx.restore();

    if (showNames && item.name) {
      drawStudentTag(ctx, item.name, 0, drawImgH / 2 + 11);
    }
    ctx.restore();
  });
}

function drawCustomFloorCreations(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  items: CustomCreature[],
  imgMap: Map<string, HTMLImageElement>,
  showNames: boolean,
  t: number,
  stormBlend: number,
  done: boolean
) {
  const { dx, dy, drawW, drawH } = rect;
  const floorSpots = [0.46, 0.56, 0.34, 0.62, 0.11, 0.51, 0.42, 0.59];

  items.forEach((item, idx) => {
    const img = imgMap.get(item.id);
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const u = floorSpots[idx % floorSpots.length] + Math.floor(idx / floorSpots.length) * 0.024;
    const px = dx + u * drawW;
    const py = dy + (0.89 + (idx % 2) * 0.025) * drawH;
    const sizeMul = item.size === 'klein' ? 0.11 : item.size === 'groot' ? 0.185 : 0.145;
    const maxDim = drawH * sizeMul;
    const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
    const drawImgW = aspect >= 1 ? maxDim : maxDim * aspect;
    const drawImgH = aspect >= 1 ? maxDim / aspect : maxDim;
    const bounce = done
      ? Math.abs(Math.sin(t * 5 + idx)) * 6
      : Math.sin(t * 2.2 + idx * 1.1) * 1.8;
    const shakeX = stormBlend > 0.2 ? Math.sin(t * 30 + idx) * 2.5 * stormBlend : 0;

    ctx.save();
    ctx.fillStyle = 'rgba(24, 12, 5, 0.28)';
    ctx.beginPath();
    ctx.ellipse(px, py - 1, drawImgW * 0.38, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(px + shakeX, py - bounce);
    ctx.save();
    if (item.facingLeft) ctx.scale(-1, 1);
    ctx.drawImage(img, -drawImgW / 2, -drawImgH, drawImgW, drawImgH);
    ctx.restore();

    if (showNames && item.name) {
      drawStudentTag(ctx, item.name, 0, 13);
    }
    ctx.restore();
  });
}

function drawStudentTag(ctx: CanvasRenderingContext2D, name: string, x: number, y: number) {
  ctx.save();
  ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  const metrics = ctx.measureText(name);
  const pw = metrics.width + 12;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
  ctx.beginPath();
  ctx.roundRect(x - pw / 2, y - 10, pw, 16, 6);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(name, x, y + 2);
  ctx.restore();
}

function spawnSparkles(list: SparkleParticle[], x: number, y: number, count: number) {
  const colors = ['#FDE047', '#FACC15', '#FFFFFF', '#FCA5A5', '#86EFAC'];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const speed = 45 + Math.random() * 95;
    list.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 35,
      life: 0,
      maxLife: 0.65 + Math.random() * 0.5,
      color: colors[i % colors.length],
      size: 4.5 + Math.random() * 4.5,
    });
  }
}

function drawFourPointStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * 0.35;
    const a = (i * Math.PI) / 4;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function drawSantaDecorateCelSprite(
  ctx: CanvasRenderingContext2D,
  sprite: ProcessedSprite,
  p: {
    x: number;
    y: number;
    targetHeight: number;
    stateTimer: number;
    noiseStatus: NoiseStatus;
    t: number;
  }
) {
  const { x, y, targetHeight, stateTimer, noiseStatus, t } = p;
  const drawH = targetHeight;
  const drawW = drawH * sprite.aspect;
  const isQuiet = noiseStatus === 'stil';

  const reachCycle = isQuiet ? Math.sin(stateTimer * 2.8) : 0;
  const tiptoeLift = isQuiet ? Math.max(0, reachCycle) * (drawH * 0.032) : 0;
  const stretchY = isQuiet ? 1 + reachCycle * 0.024 : 1;
  const stretchX = 1 / stretchY;
  const gentleTilt = isQuiet ? -0.025 + Math.sin(stateTimer * 2.8) * 0.028 : 0;
  const startledJump = noiseStatus === 'te-luid' ? Math.abs(Math.sin(t * 14)) * (drawH * 0.06) : 0;
  const startledShake = noiseStatus === 'te-luid' ? Math.sin(t * 36) * 3.5 : 0;

  ctx.save();
  ctx.fillStyle = 'rgba(28, 12, 4, 0.34)';
  ctx.beginPath();
  ctx.ellipse(x, y - 2, drawW * 0.28, Math.max(6, drawH * 0.04), 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(x + startledShake, y - tiptoeLift - startledJump);
  ctx.scale(stretchX, stretchY);
  ctx.rotate(gentleTilt);
  ctx.drawImage(sprite.canvas, -drawW / 2, -drawH, drawW, drawH);
  ctx.restore();

  if (noiseStatus === 'te-luid' || noiseStatus === 'rumoerig') {
    ctx.save();
    const fontSize = Math.max(22, Math.round(drawH * 0.14));
    ctx.font = `800 ${fontSize}px "Outfit", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillStyle = noiseStatus === 'te-luid' ? '#FEF08A' : '#FDE68A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.5;
    const sym = noiseStatus === 'te-luid' ? '!' : '?';
    ctx.strokeText(sym, x, y - drawH - 12 - startledJump);
    ctx.fillText(sym, x, y - drawH - 12 - startledJump);
    ctx.restore();
  }
}

function drawSantaWalkCelSprite(
  ctx: CanvasRenderingContext2D,
  sprite: ProcessedSprite,
  p: {
    x: number;
    y: number;
    floorY: number;
    targetHeight: number;
    squashX: number;
    squashY: number;
    facing: 1 | -1;
    walkPhase: number;
    isMoving: boolean;
    carriedSprite: ProcessedSprite | null;
    noiseStatus: NoiseStatus;
    t: number;
  }
) {
  const {
    x,
    y,
    floorY,
    targetHeight,
    squashX,
    squashY,
    facing,
    walkPhase,
    isMoving,
    carriedSprite,
    noiseStatus,
    t,
  } = p;
  const drawH = targetHeight;
  const drawW = drawH * sprite.aspect;
  const startledJump = noiseStatus === 'te-luid' ? Math.abs(Math.sin(t * 14)) * (drawH * 0.065) : 0;
  const startledShake = noiseStatus === 'te-luid' ? Math.sin(t * 36) * 3.5 : 0;
  const strideTilt = isMoving
    ? Math.sin(walkPhase) * 0.052
    : noiseStatus === 'rumoerig'
      ? Math.sin(t * 10) * 0.024
      : 0;

  ctx.save();
  ctx.fillStyle = 'rgba(28, 12, 4, 0.34)';
  ctx.beginPath();
  ctx.ellipse(x, floorY - 2, drawW * 0.34, Math.max(6, drawH * 0.042), 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(x + startledShake, y - startledJump);
  ctx.scale(facing * squashX, squashY);
  ctx.rotate(strideTilt);
  ctx.drawImage(sprite.canvas, -drawW / 2, -drawH, drawW, drawH);

  // If Santa is carrying a freshly wrapped painted gift box to the tree, draw it tucked in front!
  if (carriedSprite && noiseStatus === 'stil') {
    const gh = drawH * 0.25;
    const gw = gh * carriedSprite.aspect;
    ctx.drawImage(carriedSprite.canvas, drawW * 0.12, -drawH * 0.56, gw, gh);
  }
  ctx.restore();

  if (noiseStatus === 'te-luid' || noiseStatus === 'rumoerig') {
    ctx.save();
    const fontSize = Math.max(22, Math.round(drawH * 0.14));
    ctx.font = `800 ${fontSize}px "Outfit", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillStyle = noiseStatus === 'te-luid' ? '#FEF08A' : '#FDE68A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.5;
    const sym = noiseStatus === 'te-luid' ? '!' : '?';
    ctx.strokeText(sym, x, y - drawH - 12 - startledJump);
    ctx.fillText(sym, x, y - drawH - 12 - startledJump);
    ctx.restore();
  }
}

function drawSantaBumpCelSprite(
  ctx: CanvasRenderingContext2D,
  sprite: ProcessedSprite,
  w: number,
  h: number,
  stateTimer: number,
  t: number,
  noiseStatus: NoiseStatus
) {
  const recoil = Math.sin(stateTimer * 20) * Math.exp(-stateTimer * 3.6);
  const sx = 1 + recoil * 0.09;
  const sy = 1 - recoil * 0.07;
  const shakeX = Math.sin(t * 32) * Math.exp(-stateTimer * 2.5) * 6;
  const drawH = h * 0.86;
  const drawW = drawH * sprite.aspect;

  ctx.save();
  ctx.translate(w * 0.5 + shakeX, h * 0.55);
  ctx.scale(sx, sy);
  ctx.drawImage(sprite.canvas, -drawW / 2, -drawH / 2, drawW, drawH);

  for (let i = 0; i < 4; i++) {
    const a = stateTimer * 4.8 + (i * Math.PI * 2) / 4;
    const starX = Math.cos(a) * (drawW * 0.28);
    const starY = -drawH * 0.36 + Math.sin(a) * (drawH * 0.045);
    ctx.fillStyle = i % 2 === 0 ? '#FACC15' : '#FEF08A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    drawFourPointStar(ctx, starX, starY, Math.max(7, h * 0.02));
    ctx.stroke();
  }
  ctx.restore();

  if (noiseStatus === 'te-luid') {
    ctx.save();
    ctx.font = `800 ${Math.max(28, Math.round(h * 0.075))}px "Outfit", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FEF08A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.strokeText('!', w * 0.5, h * 0.14);
    ctx.fillText('!', w * 0.5, h * 0.14);
    ctx.restore();
  }
}

function drawSantaPeekCelSprite(
  ctx: CanvasRenderingContext2D,
  sprite: ProcessedSprite,
  w: number,
  h: number,
  side: PeekSide,
  progress: number,
  t: number,
  noiseStatus: NoiseStatus
) {
  if (progress <= 0.01) return;

  const isLeft = side === 'left' || side === 'bottom-left';
  const isBottom = side === 'bottom-left' || side === 'bottom-right';
  const drawH = h * (isBottom ? 0.44 : 0.48);
  const drawW = drawH * sprite.aspect;
  const sway = Math.sin(t * 2.6) * 0.045;
  const tremble = noiseStatus === 'te-luid' ? Math.sin(t * 32) * 4 : 0;

  ctx.save();
  const anchorX = isLeft ? -4 : w + 4;
  const anchorY = isBottom ? h * 0.72 : h * 0.44;
  ctx.translate(anchorX, anchorY + tremble);
  if (!isLeft) ctx.scale(-1, 1);
  ctx.rotate((isBottom ? -0.14 : 0.04) + sway);

  const slideX = -drawW * (1 - progress * 0.94);
  ctx.drawImage(sprite.canvas, slideX, -drawH * 0.5, drawW, drawH);
  ctx.restore();

  if (noiseStatus === 'te-luid' || noiseStatus === 'rumoerig') {
    ctx.save();
    const symX = isLeft ? drawW * 0.55 : w - drawW * 0.55;
    const symY = anchorY - drawH * 0.45;
    ctx.font = `800 ${Math.max(22, Math.round(h * 0.06))}px "Outfit", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FEF08A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    const sym = noiseStatus === 'te-luid' ? '!' : '?';
    ctx.strokeText(sym, symX, Math.max(36, symY));
    ctx.fillText(sym, symX, Math.max(36, symY));
    ctx.restore();
  }
}

function drawGlassNoseBumpEffect(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rippleR: number,
  rippleAlpha: number,
  stateTimer: number,
  w = 1200,
  h = 620
) {
  ctx.save();
  const fogAlpha = Math.max(0, 0.28 * (1 - stateTimer / 3.0));
  const fogGrad = ctx.createRadialGradient(cx, cy + 16, 8, cx, cy + 16, 84);
  fogGrad.addColorStop(0, `rgba(255, 255, 255, ${fogAlpha})`);
  fogGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = fogGrad;
  ctx.beginPath();
  ctx.arc(cx, cy + 16, 84, 0, Math.PI * 2);
  ctx.fill();

  if (rippleAlpha > 0.02) {
    ctx.strokeStyle = `rgba(255, 255, 255, ${rippleAlpha})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, rippleR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = `rgba(254, 240, 138, ${rippleAlpha * 0.8})`;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, rippleR * 0.62, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (stateTimer > 0.12 && stateTimer < 2.8) {
    const uiScale = Math.min(1.05, Math.max(0.7, h / 540));
    const popScale = Math.min(1, (stateTimer - 0.12) * 7) * uiScale;
    const bubbleX = Math.min(w - 115 * uiScale, cx + Math.min(200, w * 0.18));
    const bubbleY = Math.max(54 * uiScale, cy - Math.min(130, h * 0.24));
    ctx.save();
    ctx.translate(bubbleX, bubbleY);
    ctx.scale(popScale, popScale);
    ctx.fillStyle = '#FFFDF7';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-92, -28, 184, 52, 18);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-46, 24);
    ctx.lineTo(-64, 42);
    ctx.lineTo(-24, 24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(-48, 18, 28, 8);

    ctx.fillStyle = INK;
    ctx.font = '700 18px "Outfit", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Oeps! Mijn neus!', 0, 5);
    ctx.restore();
  }
  ctx.restore();
}
