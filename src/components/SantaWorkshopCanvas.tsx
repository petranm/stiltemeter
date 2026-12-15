import React, { useEffect, useRef, useState } from 'react';
import { CustomCreature, ENVIRONMENT_LIMITS, NoiseStatus, SantaTheme } from '../types/aquarium';
import {
  getStageRect,
  loadCartoonSprite,
  loadSpriteSheetCell,
  ProcessedSprite,
  StageRect,
} from '../utils/spriteLoader';

import santaBgBareUrl from '../assets/images/bg_santa_workshop_bare_1796998852185.jpg';
import cozyHearthBgUrl from '../assets/images/bg_cozy_hearth_closeup_1797071213653.jpg';
import santaWalkUrl from '../assets/images/sprite_santa_walk_1796994313220.jpg';
import santaDecorateUrl from '../assets/images/sprite_santa_decorate_1796998860479.jpg';
import santaBumpUrl from '../assets/images/sprite_santa_bump_1796994313449.jpg';
import santaPeekUrl from '../assets/images/sprite_santa_peek_1796994314630.jpg';
import elfPeekUrl from '../assets/images/sprite_elf_peek_1797071210759.jpg';
import elfWalkUrl from '../assets/images/sprite_elf_walk_1797071213016.jpg';
import rudolphWalkUrl from '../assets/images/sprite_rudolph_walk_1797073923200.jpg';
import santaSleighUrl from '../assets/images/sprite_santa_sleigh_1797073924056.jpg';
import santaPropsSheetUrl from '../assets/images/sprite_santa_props_sheet_1797073924430.jpg';
import santaGiftsSheetUrl from '../assets/images/sprite_santa_gifts_sheet_1797073925678.jpg';
import santaTableSheetUrl from '../assets/images/sprite_santa_table_sheet_1797073926533.jpg';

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
    label: 'Warm haardlicht & gezellig kerstkleed',
    notice: 'Het haardvuur knispert extra warm en een gezellig kerstkleed ligt op de vloer!',
    u: 0.515,
    v: 0.87,
  },
  {
    step: 2,
    label: 'Eerste rode kerstballen & 1e cadeau',
    notice: 'De eerste glanzende rode kerstballen hangen in de boom en het eerste cadeau ligt klaar!',
    u: 0.203,
    v: 0.64,
  },
  {
    step: 3,
    label: 'Eerste rij kerstlampjes',
    notice: 'De eerste kerstlampjes gaan één voor één warm branden in de kerstboom!',
    u: 0.203,
    v: 0.68,
  },
  {
    step: 4,
    label: 'Koperen lantaarn op de werkbank',
    notice: 'Een warme koperen lantaarn met kaarslicht verlicht nu de werkbank!',
    u: 0.525,
    v: 0.53,
  },
  {
    step: 5,
    label: 'Gouden slinger & extra cadeaus',
    notice: 'Een gouden slinger siert de boom en nieuwe cadeautjes schuiven onder de takken!',
    u: 0.203,
    v: 0.58,
  },
  {
    step: 6,
    label: 'Houten kerststalletje',
    notice: 'Het houten kerststalletje met stro-dak wordt gezellig op de vloer opgebouwd!',
    u: 0.665,
    v: 0.78,
  },
  {
    step: 7,
    label: 'Blauwe sterrenballen & groeiende stapel',
    notice: 'Blauwe sterrenballen in de boom en nieuwe ingepakte cadeautjes op de stapel!',
    u: 0.203,
    v: 0.52,
  },
  {
    step: 8,
    label: 'Tweede rij lampjes & warme chocolademelk',
    notice: 'Meer kerstlampjes branden en warme chocolademelk met koekjes staat op de werkbank!',
    u: 0.485,
    v: 0.54,
  },
  {
    step: 9,
    label: 'Houten hobbelpaardje op de vloer',
    notice: 'Een prachtig beschilderd houten hobbelpaardje schommelt gezellig naast de boom!',
    u: 0.392,
    v: 0.85,
  },
  {
    step: 10,
    label: 'Kribbe met het kindje Jezus',
    notice: 'De kribbe met het kindje Jezus straalt nu warm in het kerststalletje!',
    u: 0.665,
    v: 0.80,
  },
  {
    step: 11,
    label: 'Notenkraker & magische sneeuwbol',
    notice: 'Een vrolijke notenkraker en glinsterende sneeuwbol geven het pakhuis extra sfeer!',
    u: 0.562,
    v: 0.80,
  },
  {
    step: 12,
    label: 'Derde rij lampjes, slingers & hoge stapel',
    notice: 'Extra gouden slingers, kerstlampjes en een groeiende stapel cadeaus onder de boom!',
    u: 0.203,
    v: 0.42,
  },
  {
    step: 13,
    label: 'Maria en Jozef in het stalletje',
    notice: 'Maria en Jozef staan nu liefdevol naast de kribbe in het kerststalletje!',
    u: 0.665,
    v: 0.78,
  },
  {
    step: 14,
    label: 'Fluwelen kussen & slapend katje bij de haard',
    notice: 'Op een zacht rood kussen ligt een spinnend workshop-katje heerlijk bij het haardvuur!',
    u: 0.785,
    v: 0.89,
  },
  {
    step: 15,
    label: 'De os en de ezel bij het stalletje',
    notice: 'De os en de ezel rusten knus mee bij het kerststalletje!',
    u: 0.705,
    v: 0.80,
  },
  {
    step: 16,
    label: 'Zuurstokken, klokjes & alle lampjes aan',
    notice: 'Zuurstokken, gouden klokjes, alle kerstlampjes én een grote stapel cadeaus stralen!',
    u: 0.203,
    v: 0.30,
  },
  {
    step: 17,
    label: 'Herder, schaapjes & Ster van Bethlehem',
    notice: 'De herder met schaapjes en de stralende Ster van Bethlehem maken het stalletje compleet!',
    u: 0.665,
    v: 0.66,
  },
  {
    step: 18,
    label: 'De gouden piek op de kerstboom',
    notice: 'Hoera! De gouden piek staat op de kerstboom — het hele pakhuis is supergezellig!',
    u: 0.203,
    v: 0.11,
  },
];

interface SantaWorkshopCanvasProps {
  noiseStatus: NoiseStatus;
  giftsCount: number;
  isSessionComplete: boolean;
  peekSignal: number;
  isHearthFullscreen?: boolean;
  theme?: SantaTheme;
  customCreatures?: CustomCreature[];
  showStudentNames?: boolean;
  showElves?: boolean;
  elfCount?: number;
  onNoseBump?: () => void;
  onSantaAction?: (message: string) => void;
  onOpenHearthFullscreen?: () => void;
}

type SantaState =
  | 'walking_to_bench'
  | 'picking_gift'
  | 'walking_to_tree'
  | 'decorating_tree'
  | 'walking_to_stable'
  | 'admiring_stable'
  | 'walking_to_hearth'
  | 'warming_hands'
  | 'carrying_to_pile'
  | 'approaching_screen'
  | 'nose_bump'
  | 'backing_up'
  | 'walking_off_for_peek'
  | 'off_screen_away'
  | 'peeking_corner';

type PeekSide = 'left' | 'right' | 'bottom-left' | 'bottom-right';
type PeekWho = 'santa' | 'elf';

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

interface EmberParticle {
  uOffset: number;
  vOffset: number;
  vy: number;
  vx: number;
  life: number;
  maxLife: number;
  size: number;
  isSnap: boolean;
}

interface ElfAgent {
  id: number;
  u: number;
  v: number;
  targetU: number;
  facing: 1 | -1;
  walkPhase: number;
  pauseTimer: number;
  speed: number;
  waypoints: number[];
  waypointIndex: number;
}

interface SantaSprites {
  walk: ProcessedSprite | null;
  decorate: ProcessedSprite | null;
  bump: ProcessedSprite | null;
  peek: ProcessedSprite | null;
  elfPeek: ProcessedSprite | null;
  elfWalk: ProcessedSprite | null;
  rudolphWalk: ProcessedSprite | null;
  santaSleigh: ProcessedSprite | null;
  stable: ProcessedSprite | null;
  rockingHorse: ProcessedSprite | null;
  nutcrackerGlobe: ProcessedSprite | null;
  kittenCushion: ProcessedSprite | null;
  giftRed: ProcessedSprite | null;
  giftGreen: ProcessedSprite | null;
  giftBlue: ProcessedSprite | null;
  giftStriped: ProcessedSprite | null;
  lantern: ProcessedSprite | null;
  cocoa: ProcessedSprite | null;
  piek: ProcessedSprite | null;
  rug: ProcessedSprite | null;
}

type GiftStyle = 'red' | 'green' | 'blue' | 'gold' | 'striped';

const INK = '#241108';

export const SantaWorkshopCanvas: React.FC<SantaWorkshopCanvasProps> = ({
  noiseStatus,
  giftsCount,
  isSessionComplete,
  peekSignal,
  isHearthFullscreen = false,
  theme = 'haardvuur',
  customCreatures = [],
  showStudentNames = true,
  showElves = true,
  elfCount = 2,
  onNoseBump,
  onSantaAction,
  onOpenHearthFullscreen,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lightCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const bgBareImgRef = useRef<HTMLImageElement | null>(null);
  const bgHearthImgRef = useRef<HTMLImageElement | null>(null);
  const customImgsRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const spritesRef = useRef<SantaSprites>({
    walk: null,
    decorate: null,
    bump: null,
    peek: null,
    elfPeek: null,
    elfWalk: null,
    rudolphWalk: null,
    santaSleigh: null,
    stable: null,
    rockingHorse: null,
    nutcrackerGlobe: null,
    kittenCushion: null,
    giftRed: null,
    giftGreen: null,
    giftBlue: null,
    giftStriped: null,
    lantern: null,
    cocoa: null,
    piek: null,
    rug: null,
  });
  const sizeRef = useRef<{ w: number; h: number }>({ w: 1200, h: 620 });
  const stageRectRef = useRef<StageRect>({ dx: 0, dy: 0, drawW: 1200, drawH: 620 });
  const santaHitboxRef = useRef<{ x: number; y: number; w: number; h: number } | null>(null);
  const [hoveredFireplace, setHoveredFireplace] = useState(false);
  const hoveredFireplaceRef = useRef(false);
  const [hoveredSanta, setHoveredSanta] = useState(false);
  const hoveredSantaRef = useRef(false);

  const propsRef = useRef({
    noiseStatus,
    giftsCount,
    isSessionComplete,
    isHearthFullscreen,
    theme,
    customCreatures,
    showStudentNames,
    showElves,
    elfCount,
    onNoseBump,
    onSantaAction,
    onOpenHearthFullscreen,
  });
  propsRef.current = {
    noiseStatus,
    giftsCount,
    isSessionComplete,
    isHearthFullscreen,
    theme,
    customCreatures,
    showStudentNames,
    showElves,
    elfCount,
    onNoseBump,
    onSantaAction,
    onOpenHearthFullscreen,
  };

  const santaRef = useRef({
    state: 'walking_to_tree' as SantaState,
    u: 0.56,
    targetU: 0.338,
    facing: -1 as 1 | -1,
    scale: 1,
    stateTimer: 0,
    walkPhase: 0,
    carryingGiftStyle: null as GiftStyle | null,
    tripStep: 0,
    decorateSparkleDone: false,
    nextSpecialCooldown: 15.5,
    offScreenDuration: 12,
    willPeekDuringAway: true,
    didPeekThisAway: false,
    peekSide: 'left' as PeekSide,
    peekWho: 'santa' as PeekWho,
    peekProgress: 0,
    bumpTriggeredSound: false,
    glassRippleR: 0,
    glassRippleAlpha: 0,
  });

  // Independent surprise corner peek for Christmas Elf ONLY (Rudolph now strolls outside the window!)
  const visitorPeekRef = useRef({
    active: false,
    who: 'elf' as const,
    side: 'left' as PeekSide,
    timer: 0,
    duration: 4.2,
    progress: 0,
    cooldown: 9.5,
  });

  // Outside-the-window animations: Rudolph walking past the snowy yard & sleigh flying (ONLY when Santa is off-screen!)
  const windowAnimRef = useRef({
    rudolphActive: false,
    rudolphProgress: 0,
    rudolphDir: 1 as 1 | -1,
    rudolphCooldown: 6.5,
    sleighActive: false,
    sleighProgress: 0,
    sleighDir: 1 as 1 | -1,
    sleighCooldown: 3.0,
  });

  // Up to 4 calm Hanna-Barbera elves moving unhurriedly around the workshop floor
  const ELF_PRESETS: Omit<ElfAgent, 'id'>[] = [
    {
      u: -0.08,
      v: 0.888,
      targetU: 0.27,
      facing: 1,
      walkPhase: 0,
      pauseTimer: 1.0,
      speed: 0.095,
      waypoints: [0.27, 0.52, -0.10, 0.44, 0.29],
      waypointIndex: 0,
    },
    {
      u: 1.09,
      v: 0.862,
      targetU: 0.60,
      facing: -1,
      walkPhase: 1.8,
      pauseTimer: 3.4,
      speed: 0.105,
      waypoints: [0.60, 0.37, 0.72, 1.12, 0.55],
      waypointIndex: 0,
    },
    {
      u: -0.11,
      v: 0.896,
      targetU: 0.41,
      facing: 1,
      walkPhase: 3.1,
      pauseTimer: 2.2,
      speed: 0.088,
      waypoints: [0.41, 0.66, 0.48, -0.12, 0.35],
      waypointIndex: 0,
    },
    {
      u: 1.12,
      v: 0.872,
      targetU: 0.48,
      facing: -1,
      walkPhase: 4.5,
      pauseTimer: 4.2,
      speed: 0.098,
      waypoints: [0.48, 0.25, 0.59, 1.11, 0.68],
      waypointIndex: 0,
    },
  ];
  const elvesRef = useRef<ElfAgent[]>(
    ELF_PRESETS.slice(0, showElves ? Math.max(0, Math.min(4, elfCount)) : 0).map((p, idx) => ({
      id: idx,
      ...p,
    }))
  );

  useEffect(() => {
    const desired = showElves ? Math.max(0, Math.min(4, elfCount)) : 0;
    const current = elvesRef.current;
    if (current.length > desired) {
      elvesRef.current = current.slice(0, desired);
    } else if (current.length < desired) {
      for (let i = current.length; i < desired; i++) {
        current.push({ id: i, ...ELF_PRESETS[i % ELF_PRESETS.length] });
      }
    }
    if (desired === 0) {
      visitorPeekRef.current.active = false;
      visitorPeekRef.current.progress = 0;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showElves, elfCount]);

  const snowRef = useRef<SnowParticle[]>([]);
  const sparklesRef = useRef<SparkleParticle[]>([]);
  const embersRef = useRef<EmberParticle[]>([]);
  const hearthBurstTimerRef = useRef(0);
  const prevGiftsCountRef = useRef(giftsCount);
  const stepAnimRef = useRef<number[]>(
    Array.from({ length: ENVIRONMENT_LIMITS.pakjeshuis }, (_, i) => (i < giftsCount ? 1 : 0))
  );

  // Preload custom student drawings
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

  // Preload backgrounds + all Hanna-Barbera cel sprites & sheets
  useEffect(() => {
    const bareImg = new Image();
    bareImg.src = santaBgBareUrl;
    bgBareImgRef.current = bareImg;

    const hearthImg = new Image();
    hearthImg.src = cozyHearthBgUrl;
    bgHearthImgRef.current = hearthImg;

    let cancelled = false;
    Promise.all([
      loadCartoonSprite(santaWalkUrl),
      loadCartoonSprite(santaDecorateUrl),
      loadCartoonSprite(santaBumpUrl),
      loadCartoonSprite(santaPeekUrl),
      // Trim right cream wall strip from elfPeek cleanly along the ink edge
      loadCartoonSprite(elfPeekUrl, { region: { x: 0.04, y: 0.07, w: 0.672, h: 0.87 } }),
      loadCartoonSprite(elfWalkUrl),
      loadCartoonSprite(rudolphWalkUrl),
      loadCartoonSprite(santaSleighUrl),
      loadSpriteSheetCell(santaPropsSheetUrl, 0, 0, 2, 2, false),
      loadSpriteSheetCell(santaPropsSheetUrl, 1, 0, 2, 2, true),
      loadSpriteSheetCell(santaPropsSheetUrl, 0, 1, 2, 2, true),
      loadSpriteSheetCell(santaPropsSheetUrl, 1, 1, 2, 2, false),
      loadSpriteSheetCell(santaGiftsSheetUrl, 0, 0, 2, 2, false),
      loadSpriteSheetCell(santaGiftsSheetUrl, 1, 0, 2, 2, false),
      loadSpriteSheetCell(santaGiftsSheetUrl, 0, 1, 2, 2, false),
      loadSpriteSheetCell(santaGiftsSheetUrl, 1, 1, 2, 2, false),
      loadSpriteSheetCell(santaTableSheetUrl, 0, 0, 2, 2, true),
      loadSpriteSheetCell(santaTableSheetUrl, 1, 0, 2, 2, false),
      loadSpriteSheetCell(santaTableSheetUrl, 0, 1, 2, 2, false),
      loadSpriteSheetCell(santaTableSheetUrl, 1, 1, 2, 2, false),
    ]).then(
      ([
        walk,
        decorate,
        bump,
        peek,
        elfPeek,
        elfWalk,
        rudolphWalk,
        santaSleigh,
        stable,
        rockingHorse,
        nutcrackerGlobe,
        kittenCushion,
        giftRed,
        giftGreen,
        giftBlue,
        giftStriped,
        lantern,
        cocoa,
        piek,
        rug,
      ]) => {
        if (cancelled) return;
        spritesRef.current = {
          walk,
          decorate,
          bump,
          peek,
          elfPeek,
          elfWalk,
          rudolphWalk,
          santaSleigh,
          stable,
          rockingHorse,
          nutcrackerGlobe,
          kittenCushion,
          giftRed,
          giftGreen,
          giftBlue,
          giftStriped,
          lantern,
          cocoa,
          piek,
          rug,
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
    const refImg = bgBareImgRef.current;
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
      spawnSparkles(sparklesRef.current, w * 0.22, h * 0.45, 16);
    }

    const s = santaRef.current;
    const isBusyWithGag =
      s.state === 'approaching_screen' ||
      s.state === 'nose_bump' ||
      s.state === 'backing_up' ||
      s.state === 'peeking_corner' ||
      s.state === 'off_screen_away';
    if (!isBusyWithGag) {
      s.carryingGiftStyle = null;
      s.decorateSparkleDone = false;
      if (Math.abs(s.u - 0.338) < 0.05) {
        s.state = 'decorating_tree';
        s.facing = -1;
        s.stateTimer = 0;
      } else {
        s.state = 'walking_to_tree';
        s.stateTimer = 0;
      }
    }
  }, [giftsCount]);

  // Trigger corner peek via button (alternates Santa & Christmas Elf; Rudolph walks outside the window!)
  const lastPeekSignalRef = useRef(peekSignal);
  const peekCycleRef = useRef<number>(0);
  useEffect(() => {
    if (peekSignal === lastPeekSignalRef.current) return;
    lastPeekSignalRef.current = peekSignal;

    const elvesActive = propsRef.current.showElves && propsRef.current.elfCount > 0;
    const order: PeekWho[] = elvesActive ? ['elf', 'santa'] : ['santa'];
    const who = order[peekCycleRef.current % order.length];
    peekCycleRef.current += 1;

    const sides: PeekSide[] = ['left', 'right', 'bottom-left', 'bottom-right'];
    const side = sides[Math.floor(Math.random() * sides.length)];

    if (who === 'santa') {
      const s = santaRef.current;
      s.peekSide = side;
      s.peekWho = 'santa';
      s.state = 'peeking_corner';
      s.stateTimer = 0;
      s.peekProgress = 0;
      s.scale = 1;
      s.carryingGiftStyle = null;
    } else {
      const vp = visitorPeekRef.current;
      vp.active = true;
      vp.who = 'elf';
      vp.side = side;
      vp.timer = 0;
      vp.duration = 4.2;
      vp.progress = 0;
      propsRef.current.onSantaAction?.('Kijk! Een vrolijke kerstelf gluurt om het hoekje!');
    }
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

    if (snowRef.current.length === 0) {
      for (let i = 0; i < 42; i++) {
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
        isHearthFullscreen: hearthMode,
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
      const step1Anim = stepAnims[0] ?? 0;
      const sprites = spritesRef.current;

      // =========================================================================
      // MODE B: FULL-SCREEN COZY HANNA-BARBERA CRACKLING KERSTHAARDJE CLOSE-UP
      // =========================================================================
      if (hearthMode) {
        const bgHearth = bgHearthImgRef.current;
        let rect: StageRect = { dx: 0, dy: 0, drawW: w, drawH: h };
        if (bgHearth && bgHearth.complete && bgHearth.naturalWidth > 0) {
          rect = getStageRect(bgHearth, w, h, { zoom: 1.01, maxAspectStretch: 1.24, anchorY: 0.56 });
          ctx.drawImage(bgHearth, rect.dx, rect.dy, rect.drawW, rect.drawH);
        } else {
          const fallback = ctx.createLinearGradient(0, 0, 0, h);
          fallback.addColorStop(0, '#431407');
          fallback.addColorStop(1, '#271005');
          ctx.fillStyle = fallback;
          ctx.fillRect(0, 0, w, h);
        }
        stageRectRef.current = rect;

        drawFullScreenCozyHearthEffects(
          ctx,
          w,
          h,
          rect,
          t,
          dt * motionScale,
          snowRef.current,
          embersRef.current,
          hearthBurstTimerRef,
          stormBlend
        );

        // Sparkles when clicking on the fireplace
        updateAndDrawSparkles(ctx, sparklesRef.current, dt);

        if (warnBlend > 0.01) {
          ctx.fillStyle = `rgba(217, 119, 6, ${0.15 * warnBlend})`;
          ctx.fillRect(0, 0, w, h);
        }
        if (stormBlend > 0.01) {
          drawLoudStormOverlay(ctx, w, h, t, stormBlend);
        }

        rafId = requestAnimationFrame(drawFrame);
        return;
      }

      // =========================================================================
      // MODE A: FULL SANTA WORKSHOP STAGE (with lively Santa, Elves & Rudolph!)
      // =========================================================================
      const bgBare = bgBareImgRef.current;
      let rect: StageRect = { dx: 0, dy: 0, drawW: w, drawH: h };
      if (bgBare && bgBare.complete && bgBare.naturalWidth > 0) {
        rect = getStageRect(bgBare, w, h, { zoom: 1.01, maxAspectStretch: 1.24, anchorY: 0.56 });
        ctx.drawImage(bgBare, rect.dx, rect.dy, rect.drawW, rect.drawH);
      } else {
        const fallback = ctx.createLinearGradient(0, 0, 0, h);
        fallback.addColorStop(0, '#4B2A14');
        fallback.addColorStop(1, '#3B1F0D');
        ctx.fillStyle = fallback;
        ctx.fillRect(0, 0, w, h);
      }
      stageRectRef.current = rect;

      // Subtle background theme mood wash (Winternacht / Kaarslicht)
      if (activeTheme === 'winternacht') {
        const nightGrad = ctx.createLinearGradient(0, 0, 0, h);
        nightGrad.addColorStop(0, 'rgba(10, 22, 58, 0.44)');
        nightGrad.addColorStop(1, 'rgba(8, 16, 44, 0.32)');
        ctx.fillStyle = nightGrad;
        ctx.fillRect(0, 0, w, h);
      } else if (activeTheme === 'kaarslicht') {
        const candleBg = ctx.createLinearGradient(0, 0, 0, h);
        candleBg.addColorStop(0, 'rgba(28, 12, 4, 0.34)');
        candleBg.addColorStop(1, 'rgba(38, 16, 5, 0.26)');
        ctx.fillStyle = candleBg;
        ctx.fillRect(0, 0, w, h);
      }

      const santa = santaRef.current;
      const isSantaOffScreen =
        santa.state === 'off_screen_away' ||
        (santa.state === 'peeking_corner' && santa.u < -0.05) ||
        (santa.state === 'peeking_corner' && santa.u > 1.05);

      // 2. Live Falling Snow + Outside Window Rudolph & Sleigh + Hearth Flames & Sparks
      drawWorkshopAtmosphereAndFire(
        ctx,
        w,
        h,
        rect,
        t,
        snowRef.current,
        embersRef.current,
        dt * motionScale,
        step1Anim,
        coziness,
        stormBlend,
        done,
        activeTheme,
        hoveredFireplaceRef.current,
        sprites.rudolphWalk,
        sprites.santaSleigh,
        windowAnimRef.current,
        status === 'stil',
        isSantaOffScreen
      );

      // 3. Woven Cozy Floor Rug (Step 1)
      if (step1Anim > 0.01) {
        drawWovenHolidayRug(ctx, rect, step1Anim, sprites.rug);
      }

      // 4. Workbench Additions
      drawWorkbenchCozyProps(ctx, rect, stepAnims, t * motionScale, stormBlend, done, sprites);

      // 5. Progressive Christmas Tree Ornaments, Lights Turning On 1-by-1, Garlands & Piek!
      drawProgressiveChristmasTree(
        ctx,
        rect,
        stepAnims,
        t * motionScale,
        stormBlend,
        warnBlend,
        done,
        sprites.piek
      );

      // 6. Custom Student Tree Ornaments
      const treeStudentItems = studentItems.filter((item) => item.placement === 'tree');
      if (treeStudentItems.length > 0) {
        drawCustomTreeOrnaments(
          ctx,
          rect,
          treeStudentItems,
          customImgsRef.current,
          showNames,
          t * motionScale,
          stormBlend,
          activeTheme
        );
      }

      // 7. Progressive 6-Stage Kerststalletje
      drawProgressiveNativityStable(
        ctx,
        rect,
        stepAnims,
        t * motionScale,
        stormBlend,
        done,
        sprites.stable
      );

      // 8. Growing Gift Mountain
      drawProgressiveGiftMountain(ctx, rect, stepAnims, t * motionScale, done, sprites);

      // 9. Cozy Floor Extras
      drawWorkshopFloorExtras(ctx, rect, stepAnims, t * motionScale, stormBlend, done, sprites);

      // 10. Custom Student Floor Drawings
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
          done,
          activeTheme
        );
      }

      // 11. Update & Draw Bustling Hanna-Barbera Workshop Elves (when enabled in settings!)
      const isQuiet = status === 'stil';
      const floorY = rect.dy + rect.drawH * 0.875;
      const { showElves: elvesOn, elfCount: desiredElves } = propsRef.current;

      if (elvesOn && desiredElves > 0) {
        updateAndDrawWorkshopElves(
          ctx,
          elvesRef.current,
          sprites.elfWalk,
          rect,
          dt * motionScale,
          t,
          isQuiet,
          status
        );
      }

      // 12. Update Calm Hanna-Barbera Santa Claus State Machine
      santaHitboxRef.current = null;

      if (isQuiet) {
        santa.stateTimer += dt * motionScale;
        santa.nextSpecialCooldown -= dt * motionScale;

        switch (santa.state) {
          case 'walking_to_bench': {
            santa.targetU = 0.535;
            const du = santa.targetU - santa.u;
            santa.facing = du >= 0 ? 1 : -1;
            const speed = 0.102 * dt * motionScale;
            if (Math.abs(du) <= speed + 0.01) {
              santa.u = santa.targetU;
              santa.state = 'picking_gift';
              santa.stateTimer = 0;
            } else {
              santa.u += Math.sign(du) * speed;
              santa.walkPhase += dt * 5.8 * motionScale;
            }
            santa.scale += (1 - santa.scale) * Math.min(1, dt * 5);
            break;
          }

          case 'picking_gift': {
            if (santa.stateTimer > 1.25) {
              const step = santa.tripStep % 4;
              santa.tripStep += 1;
              if (step === 0) {
                santa.carryingGiftStyle = null;
                santa.decorateSparkleDone = false;
                santa.state = 'walking_to_tree';
              } else if (step === 1) {
                const styles: GiftStyle[] = ['red', 'green', 'blue', 'gold', 'striped'];
                santa.carryingGiftStyle = styles[Math.floor(Math.random() * styles.length)];
                santa.state = 'carrying_to_pile';
              } else if (step === 2) {
                santa.carryingGiftStyle = null;
                santa.state = 'walking_to_hearth';
              } else {
                santa.carryingGiftStyle = null;
                santa.state = 'walking_to_stable';
              }
              santa.stateTimer = 0;
            }
            break;
          }

          case 'walking_to_tree': {
            santa.targetU = 0.338;
            const du = santa.targetU - santa.u;
            santa.facing = du >= 0 ? 1 : -1;
            const speed = 0.102 * dt * motionScale;
            if (Math.abs(du) <= speed + 0.012) {
              santa.u = santa.targetU;
              santa.facing = -1;
              santa.state = 'decorating_tree';
              santa.stateTimer = 0;
              santa.decorateSparkleDone = false;
            } else {
              santa.u += Math.sign(du) * speed;
              santa.walkPhase += dt * 5.8 * motionScale;
            }
            santa.scale += (1 - santa.scale) * Math.min(1, dt * 5);
            break;
          }

          case 'decorating_tree': {
            santa.facing = -1;
            if (!santa.decorateSparkleDone && santa.stateTimer > 1.1) {
              santa.decorateSparkleDone = true;
              const sx = rect.dx + rect.drawW * 0.24;
              const sy = rect.dy + rect.drawH * 0.46;
              spawnSparkles(sparklesRef.current, sx, sy, 10);
            }
            if (santa.stateTimer > 2.6) {
              triggerNextSantaRoute(santa);
            }
            break;
          }

          case 'walking_to_hearth': {
            santa.targetU = 0.745;
            const du = santa.targetU - santa.u;
            santa.facing = du >= 0 ? 1 : -1;
            const speed = 0.10 * dt * motionScale;
            if (Math.abs(du) <= speed + 0.012) {
              santa.u = santa.targetU;
              santa.facing = 1;
              santa.state = 'warming_hands';
              santa.stateTimer = 0;
            } else {
              santa.u += Math.sign(du) * speed;
              santa.walkPhase += dt * 5.8 * motionScale;
            }
            santa.scale += (1 - santa.scale) * Math.min(1, dt * 5);
            break;
          }

          case 'warming_hands': {
            santa.facing = 1;
            if (santa.stateTimer > 2.3) {
              triggerNextSantaRoute(santa);
            }
            break;
          }

          case 'walking_to_stable': {
            santa.targetU = 0.585;
            const du = santa.targetU - santa.u;
            santa.facing = du >= 0 ? 1 : -1;
            const speed = 0.098 * dt * motionScale;
            if (Math.abs(du) <= speed + 0.012) {
              santa.u = santa.targetU;
              santa.facing = 1;
              santa.state = 'admiring_stable';
              santa.stateTimer = 0;
            } else {
              santa.u += Math.sign(du) * speed;
              santa.walkPhase += dt * 5.6 * motionScale;
            }
            santa.scale += (1 - santa.scale) * Math.min(1, dt * 5);
            break;
          }

          case 'admiring_stable': {
            santa.facing = 1;
            if (santa.stateTimer > 2.0) {
              triggerNextSantaRoute(santa);
            }
            break;
          }

          case 'carrying_to_pile': {
            santa.targetU = 0.318;
            const du = santa.targetU - santa.u;
            santa.facing = du >= 0 ? 1 : -1;
            const speed = 0.095 * dt * motionScale;
            if (Math.abs(du) <= speed + 0.01) {
              santa.u = santa.targetU;
              spawnSparkles(sparklesRef.current, rect.dx + rect.drawW * 0.23, floorY - 22, 10);
              santa.carryingGiftStyle = null;
              triggerNextSantaRoute(santa);
            } else {
              santa.u += Math.sign(du) * speed;
              santa.walkPhase += dt * 5.6 * motionScale;
            }
            break;
          }

          case 'approaching_screen': {
            santa.u += (0.5 - santa.u) * Math.min(1, dt * 2.2);
            santa.walkPhase += dt * 7.2 * motionScale;
            const progress = Math.min(1, santa.stateTimer / 2.2);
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

            if (santa.stateTimer > 2.75) {
              santa.state = 'backing_up';
              santa.stateTimer = 0;
            }
            break;
          }

          case 'backing_up': {
            santa.walkPhase += dt * 6.0 * motionScale;
            const progress = Math.min(1, santa.stateTimer / 2.0);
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
            const speed = 0.115 * dt * motionScale;
            if (Math.abs(du) <= speed + 0.02) {
              santa.u = offU;
              santa.state = 'off_screen_away';
              santa.stateTimer = 0;
              santa.offScreenDuration = 10 + Math.random() * 5;
              santa.willPeekDuringAway = Math.random() < 0.72;
              santa.didPeekThisAway = false;
            } else {
              santa.u += Math.sign(du) * speed;
              santa.walkPhase += dt * 6.0 * motionScale;
            }
            break;
          }

          case 'off_screen_away': {
            if (
              santa.willPeekDuringAway &&
              !santa.didPeekThisAway &&
              santa.stateTimer > santa.offScreenDuration * 0.42 &&
              !visitorPeekRef.current.active
            ) {
              santa.didPeekThisAway = true;
              santa.state = 'peeking_corner';
              santa.stateTimer = 0;
              santa.peekProgress = 0;
              notifyAction?.('Kijk! De kerstman gluurt om het hoekje...');
            } else if (
              santa.stateTimer >= santa.offScreenDuration &&
              !windowAnimRef.current.sleighActive
            ) {
              const fromLeft = santa.peekSide === 'left' || santa.peekSide === 'bottom-left';
              santa.u = fromLeft ? -0.10 : 1.10;
              santa.state = 'walking_to_tree';
              santa.stateTimer = 0;
            }
            break;
          }

          case 'peeking_corner': {
            if (santa.stateTimer < 0.75) {
              const p = santa.stateTimer / 0.75;
              santa.peekProgress = 1 - Math.pow(1 - p, 3);
            } else if (santa.stateTimer < 3.4) {
              santa.peekProgress = 1;
            } else if (santa.stateTimer < 4.15) {
              const p = (santa.stateTimer - 3.4) / 0.75;
              santa.peekProgress = 1 - p * p;
            } else {
              santa.peekProgress = 0;
              if (santa.didPeekThisAway && windowAnimRef.current.sleighActive) {
                santa.state = 'off_screen_away';
                santa.stateTimer = santa.offScreenDuration - 1;
              } else {
                const fromLeft = santa.peekSide === 'left' || santa.peekSide === 'bottom-left';
                santa.u = fromLeft ? -0.10 : 1.10;
                santa.state = 'walking_to_tree';
                santa.stateTimer = 0;
              }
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

      // 13. Render Classic Hanna-Barbera Cel-Painted Santa Claus
      const santaBaseH = rect.drawH * 0.43;
      if (santa.state === 'off_screen_away') {
        // Santa is currently away from the workshop (ready for reindeer sleigh fly-by outside!)
      } else if (santa.state === 'peeking_corner') {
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
        const treeStandX = rect.dx + rect.drawW * 0.338;
        const drawH = santaBaseH * 1.05;
        const drawW = drawH * sprites.decorate.aspect;
        santaHitboxRef.current = {
          x: treeStandX - drawW * 0.46,
          y: floorY - drawH,
          w: drawW * 0.92,
          h: drawH,
        };
        drawSantaDecorateCelSprite(ctx, sprites.decorate, {
          x: treeStandX,
          y: floorY,
          targetHeight: drawH,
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
            santa.state === 'walking_to_hearth' ||
            santa.state === 'walking_to_stable' ||
            santa.state === 'carrying_to_pile' ||
            santa.state === 'approaching_screen' ||
            santa.state === 'backing_up' ||
            santa.state === 'walking_off_for_peek');
        const happyBounce =
          isQuiet && (santa.state === 'warming_hands' || santa.state === 'admiring_stable')
            ? Math.abs(Math.sin(t * 2.8)) * (rect.drawH * 0.008)
            : 0;
        const stepBounce = isMoving
          ? Math.abs(Math.sin(santa.walkPhase)) * (rect.drawH * 0.016) * (1 + approachFactor * 0.4)
          : happyBounce;
        const squashY = isMoving
          ? 1 - Math.cos(santa.walkPhase * 2) * 0.032
          : 1 + Math.sin(t * 2.4) * 0.012;
        const squashX = 1 / squashY;
        const santaScreenY = floorY + approachFactor * (h * 0.30) - stepBounce;
        const drawH = santaBaseH * santa.scale;
        const drawW = drawH * sprites.walk.aspect;

        if (santa.u >= -0.02 && santa.u <= 1.02 && santa.state !== 'approaching_screen') {
          santaHitboxRef.current = {
            x: santaScreenX - drawW * 0.44,
            y: santaScreenY - drawH,
            w: drawW * 0.88,
            h: drawH,
          };
        }

        drawSantaWalkCelSprite(ctx, sprites.walk, {
          x: santaScreenX,
          y: santaScreenY,
          floorY: floorY + approachFactor * (h * 0.30),
          targetHeight: drawH,
          squashX,
          squashY,
          facing: santa.facing,
          walkPhase: santa.walkPhase,
          isMoving,
          carriedGiftStyle: santa.carryingGiftStyle,
          carriedGiftSprite: getGiftSprite(sprites, santa.carryingGiftStyle),
          noiseStatus: status,
          t,
        });
      }

      // 14. Surprise Corner Peeks from Kerstelf (when enabled; Rudolph strolls outside the snowy window!)
      const vp = visitorPeekRef.current;
      if (elvesOn && desiredElves > 0 && isQuiet && santa.state !== 'peeking_corner') {
        if (!vp.active) {
          vp.cooldown -= dt * motionScale;
          if (vp.cooldown <= 0) {
            vp.active = true;
            vp.who = 'elf';
            const sides: PeekSide[] = ['left', 'right', 'bottom-left', 'bottom-right'];
            vp.side = sides[Math.floor(Math.random() * sides.length)];
            vp.timer = 0;
            vp.duration = 4.2;
            vp.progress = 0;
            vp.cooldown = 12.0 + Math.random() * 7.0;
          }
        } else {
          vp.timer += dt * motionScale;
          if (vp.timer < 0.7) {
            const p = vp.timer / 0.7;
            vp.progress = 1 - Math.pow(1 - p, 3);
          } else if (vp.timer < vp.duration - 0.7) {
            vp.progress = 1;
          } else if (vp.timer < vp.duration) {
            const p = (vp.timer - (vp.duration - 0.7)) / 0.7;
            vp.progress = 1 - p * p;
          } else {
            vp.active = false;
            vp.progress = 0;
          }
        }
      }

      if (elvesOn && desiredElves > 0 && vp.active && vp.progress > 0.01 && sprites.elfPeek) {
        drawElfPeekCelSprite(ctx, sprites.elfPeek, w, h, vp.side, vp.progress, t, status);
      }

      // 15. Foreground Cozy Velvet Cushion & Sleeping Workshop Kitten by the Hearth (Step 14)
      const kittenAnim = stepAnims[13] ?? 0;
      if (kittenAnim > 0.01) {
        drawHearthCushionAndKitten(
          ctx,
          rect,
          kittenAnim,
          t * motionScale,
          stormBlend,
          sprites.kittenCushion
        );
      }

      // 16. Theme-Unified Cozy Atmosphere & Genuine Candlelit Pools in Kaarslicht
      if (activeTheme === 'kaarslicht') {
        drawKaarslichtCandlesAndLighting(
          ctx,
          lightCanvasRef,
          w,
          h,
          rect,
          t,
          stormBlend,
          stepAnims[3] ?? 0
        );
      } else if (stormBlend < 0.85) {
        if (activeTheme === 'winternacht') {
          const moonTint = ctx.createLinearGradient(0, 0, w, h);
          moonTint.addColorStop(0, `rgba(15, 29, 78, ${0.26 * (1 - stormBlend * 0.7)})`);
          moonTint.addColorStop(0.5, `rgba(147, 197, 253, ${0.09 * (1 - stormBlend * 0.7)})`);
          moonTint.addColorStop(1, `rgba(9, 17, 42, ${0.28 * (1 - stormBlend * 0.7)})`);
          ctx.fillStyle = moonTint;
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

      // 17. Hover invitation tooltips (Fireplace close-up or Click on Santa)
      if (hoveredFireplaceRef.current) {
        drawFireplaceHoverHint(ctx, rect);
      } else if (hoveredSantaRef.current && santaHitboxRef.current) {
        drawSantaHoverHint(ctx, santaHitboxRef.current);
      }

      // 18. Sparkle Particles
      updateAndDrawSparkles(ctx, sparklesRef.current, dt);

      // 19. Classroom Noise Warning Overlays
      if (warnBlend > 0.01) {
        ctx.fillStyle = `rgba(217, 119, 6, ${0.15 * warnBlend})`;
        ctx.fillRect(0, 0, w, h);
      }

      if (stormBlend > 0.01) {
        drawLoudStormOverlay(ctx, w, h, t, stormBlend);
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

  const isPointInFireplace = (clientX: number, clientY: number, rectEl: DOMRect): boolean => {
    const x = clientX - rectEl.left;
    const y = clientY - rectEl.top;
    const sr = stageRectRef.current;
    const u = (x - sr.dx) / Math.max(1, sr.drawW);
    const v = (y - sr.dy) / Math.max(1, sr.drawH);
    return u >= 0.78 && u <= 1.0 && v >= 0.36 && v <= 0.94;
  };

  const isPointInSanta = (clientX: number, clientY: number, rectEl: DOMRect): boolean => {
    const hb = santaHitboxRef.current;
    if (!hb) return false;
    const x = clientX - rectEl.left;
    const y = clientY - rectEl.top;
    return x >= hb.x && x <= hb.x + hb.w && y >= hb.y && y <= hb.y + hb.h;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isHearthFullscreen) {
      if (hoveredFireplaceRef.current) {
        hoveredFireplaceRef.current = false;
        setHoveredFireplace(false);
      }
      if (hoveredSantaRef.current) {
        hoveredSantaRef.current = false;
        setHoveredSanta(false);
      }
      return;
    }
    const bounds = e.currentTarget.getBoundingClientRect();
    const overFire = isPointInFireplace(e.clientX, e.clientY, bounds);
    const overSanta = !overFire && isPointInSanta(e.clientX, e.clientY, bounds);
    if (overFire !== hoveredFireplaceRef.current) {
      hoveredFireplaceRef.current = overFire;
      setHoveredFireplace(overFire);
    }
    if (overSanta !== hoveredSantaRef.current) {
      hoveredSantaRef.current = overSanta;
      setHoveredSanta(overSanta);
    }
  };

  const handleMouseLeave = () => {
    if (hoveredFireplaceRef.current) {
      hoveredFireplaceRef.current = false;
      setHoveredFireplace(false);
    }
    if (hoveredSantaRef.current) {
      hoveredSantaRef.current = false;
      setHoveredSanta(false);
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    if (!isHearthFullscreen && isPointInFireplace(e.clientX, e.clientY, bounds)) {
      hoveredFireplaceRef.current = false;
      setHoveredFireplace(false);
      onOpenHearthFullscreen?.();
      return;
    }
    if (!isHearthFullscreen && isPointInSanta(e.clientX, e.clientY, bounds)) {
      const s = santaRef.current;
      const canTriggerBump =
        s.state !== 'approaching_screen' &&
        s.state !== 'nose_bump' &&
        s.state !== 'backing_up' &&
        s.state !== 'off_screen_away' &&
        s.state !== 'peeking_corner';
      if (canTriggerBump) {
        s.state = 'approaching_screen';
        s.stateTimer = 0;
        s.carryingGiftStyle = null;
        s.bumpTriggeredSound = false;
        s.peekProgress = 0;
        if (s.u < 0.16 || s.u > 0.84) s.u = 0.5;
        s.scale = Math.max(1, s.scale);
      }
      return;
    }
    spawnSparkles(sparklesRef.current, e.clientX - bounds.left, e.clientY - bounds.top, 14);
  };

  return (
    <div ref={containerRef} className="relative w-full h-full select-none overflow-hidden">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={
          isHearthFullscreen
            ? 'Gezellig knisperend kersthaardje met flakkerend vuur.'
            : 'Interactief pakjeshuis van de kerstman dat stap voor stap gezelliger wordt. Klik op de kerstman of op het haardvuur.'
        }
        className={`block w-full h-full ${
          hoveredFireplace ? 'cursor-zoom-in' : hoveredSanta ? 'cursor-pointer' : 'cursor-pointer'
        }`}
      />
    </div>
  );
};

/* ============================================================================
 * Helpers: Santa Routing, Bustling Elves, Window Rudolph/Sleigh & Fires
 * ============================================================================ */

function getGiftSprite(
  sprites: SantaSprites,
  style: GiftStyle | null
): ProcessedSprite | null {
  if (!style) return null;
  if (style === 'red') return sprites.giftRed;
  if (style === 'green') return sprites.giftGreen;
  if (style === 'blue' || style === 'gold') return sprites.giftBlue;
  return sprites.giftStriped;
}

function triggerNextSantaRoute(santa: {
  state: SantaState;
  stateTimer: number;
  nextSpecialCooldown: number;
  peekSide: PeekSide;
}) {
  if (santa.nextSpecialCooldown <= 0) {
    santa.nextSpecialCooldown = 16 + Math.random() * 8;
    const sides: PeekSide[] = ['left', 'right', 'bottom-left', 'bottom-right'];
    santa.peekSide = sides[Math.floor(Math.random() * sides.length)];
    santa.state = 'walking_off_for_peek';
    santa.stateTimer = 0;
  } else {
    santa.state = 'walking_to_bench';
    santa.stateTimer = 0;
  }
}

function easeOutBack(x: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const clamped = Math.max(0, Math.min(1, x));
  return 1 + c3 * Math.pow(clamped - 1, 3) + c1 * Math.pow(clamped - 1, 2);
}

function updateAndDrawSparkles(
  ctx: CanvasRenderingContext2D,
  sparkles: SparkleParticle[],
  dt: number
) {
  for (let i = sparkles.length - 1; i >= 0; i--) {
    const sp = sparkles[i];
    sp.life += dt;
    sp.x += sp.vx * dt;
    sp.y += sp.vy * dt;
    sp.vy += 65 * dt;
    const alpha = Math.max(0, 1 - sp.life / sp.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = sp.color;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    drawFourPointStar(ctx, sp.x, sp.y, sp.size);
    ctx.stroke();
    ctx.restore();
    if (sp.life >= sp.maxLife) {
      sparkles.splice(i, 1);
    }
  }
}

function drawLoudStormOverlay(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  stormBlend: number
) {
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

/**
 * Draws full-screen Hanna-Barbera crackling fireplace flames, popping embers,
 * twinkling garland fairy lights, and snowy window atmosphere.
 */
function drawFullScreenCozyHearthEffects(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rect: StageRect,
  t: number,
  dt: number,
  snow: SnowParticle[],
  embers: EmberParticle[],
  burstTimerRef: { current: number },
  stormBlend: number
) {
  const { dx, dy, drawW, drawH } = rect;
  const calm = Math.max(0.45, 1 - stormBlend * 0.5);

  // 1. Falling snow outside the right-hand winter window (u: 0.87..1.00, v: 0.00..0.44)
  const winX = dx + drawW * 0.875;
  const winY = dy + drawH * 0.005;
  const winW = drawW * 0.125;
  const winH = drawH * 0.435;
  ctx.save();
  ctx.beginPath();
  ctx.rect(winX, winY, winW, winH);
  ctx.clip();
  ctx.fillStyle = '#E0F2FE';
  for (let i = 0; i < snow.length; i++) {
    const fl = snow[i];
    fl.y += fl.vy * 1.1 * dt;
    fl.x += (fl.vx + Math.sin(t * 1.3 + i) * 0.025) * dt;
    if (fl.y > 1.05) {
      fl.y = -0.05;
      fl.x = Math.random();
    }
    if (fl.x < 0) fl.x = 1;
    if (fl.x > 1) fl.x = 0;
    ctx.globalAlpha = fl.alpha * 0.85;
    ctx.beginPath();
    ctx.arc(winX + fl.x * winW, winY + fl.y * winH, fl.r * 1.1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 2. Gentle twinkling garland lights above the mantel (u: 0.22..0.78, v: 0.17..0.24)
  for (let i = 0; i < 12; i++) {
    const bu = 0.22 + (i / 11) * 0.56;
    const bv = 0.178 + Math.sin(i * 1.7) * 0.028;
    const bx = dx + bu * drawW;
    const by = dy + bv * drawH;
    const tw = 0.55 + 0.45 * Math.sin(t * 3.6 + i * 1.2);
    const r = Math.max(8, drawH * 0.024) * tw;
    const halo = ctx.createRadialGradient(bx, by, 1, bx, by, r);
    halo.addColorStop(0, `rgba(254, 240, 138, ${0.58 * tw * calm})`);
    halo.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(bx, by, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Roaring Hearth Fire fitted cleanly on the stacked oak logs & glowing ember bed
  const fx = dx + drawW * 0.502;
  const fy = dy + drawH * 0.708;
  const flicker = 1 + Math.sin(t * 9.5) * 0.085 + Math.cos(t * 15.2) * 0.055;

  // Deep warm hearth glow washing across the bricks & woven rug
  const bigGlow = ctx.createRadialGradient(
    fx,
    fy - drawH * 0.04,
    drawH * 0.03,
    fx,
    fy - drawH * 0.02,
    drawW * 0.44 * flicker
  );
  bigGlow.addColorStop(0, `rgba(254, 240, 138, ${0.44 * calm})`);
  bigGlow.addColorStop(0.35, `rgba(249, 115, 22, ${0.24 * calm})`);
  bigGlow.addColorStop(0.7, `rgba(234, 88, 12, ${0.10 * calm})`);
  bigGlow.addColorStop(1, 'rgba(234, 88, 12, 0)');
  ctx.fillStyle = bigGlow;
  ctx.fillRect(0, 0, w, h);

  // Glowing coal bed underneath the cast-iron grate logs (v ~ 0.752)
  const emberBed = ctx.createRadialGradient(
    fx,
    dy + drawH * 0.750,
    drawW * 0.01,
    fx,
    dy + drawH * 0.750,
    drawW * 0.095 * flicker
  );
  emberBed.addColorStop(0, `rgba(254, 249, 195, ${0.58 * calm})`);
  emberBed.addColorStop(0.55, `rgba(249, 115, 22, ${0.32 * calm})`);
  emberBed.addColorStop(1, 'rgba(249, 115, 22, 0)');
  ctx.fillStyle = emberBed;
  ctx.beginPath();
  ctx.ellipse(fx, dy + drawH * 0.750, drawW * 0.095, drawH * 0.032, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hand-inked Hanna-Barbera flames licking directly out from the log clefts
  ctx.save();
  ctx.globalAlpha = 0.90;
  drawHannaBarberaFlames(
    ctx,
    fx,
    dy + drawH * 0.678,
    drawW * 0.056,
    drawH * 0.145 * flicker,
    t,
    Math.max(1.8, drawH * 0.0036)
  );
  drawHannaBarberaFlames(
    ctx,
    dx + drawW * 0.456,
    dy + drawH * 0.715,
    drawW * 0.038,
    drawH * 0.105 * (1 + Math.cos(t * 11) * 0.09),
    t + 1.4,
    Math.max(1.6, drawH * 0.003)
  );
  drawHannaBarberaFlames(
    ctx,
    dx + drawW * 0.546,
    dy + drawH * 0.718,
    drawW * 0.040,
    drawH * 0.112 * (1 + Math.sin(t * 12.4) * 0.09),
    t + 2.7,
    Math.max(1.6, drawH * 0.003)
  );
  ctx.restore();

  // 4. Crackling Embers & Popping Spark Flashes
  burstTimerRef.current -= dt;
  if (burstTimerRef.current <= 0) {
    burstTimerRef.current = 0.14 + Math.random() * 0.34;
    const count = Math.random() > 0.55 ? 2 : 1;
    for (let k = 0; k < count; k++) {
      embers.push({
        uOffset: (Math.random() - 0.5) * 0.12,
        vOffset: (Math.random() - 0.5) * 0.04,
        vy: 0.14 + Math.random() * 0.22,
        vx: (Math.random() - 0.5) * 0.06,
        life: 0,
        maxLife: 0.55 + Math.random() * 0.75,
        size: Math.max(2.2, drawH * (0.004 + Math.random() * 0.0045)),
        isSnap: Math.random() > 0.55,
      });
    }
  }

  ctx.save();
  for (let i = embers.length - 1; i >= 0; i--) {
    const em = embers[i];
    em.life += dt;
    em.vOffset -= em.vy * dt;
    em.uOffset += (em.vx + Math.sin(t * 6 + i) * 0.015) * dt;
    const alpha = Math.max(0, 1 - em.life / em.maxLife);
    const ex = fx + em.uOffset * drawW;
    const ey = fy + em.vOffset * drawH;
    ctx.globalAlpha = alpha;
    if (em.isSnap) {
      ctx.fillStyle = '#FFFBEB';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      drawFourPointStar(ctx, ex, ey, em.size * 1.45);
    } else {
      ctx.fillStyle = i % 2 === 0 ? '#FEF08A' : '#FB923C';
      ctx.beginPath();
      ctx.arc(ex, ey, em.size, 0, Math.PI * 2);
      ctx.fill();
    }
    if (em.life >= em.maxLife || embers.length > 48) {
      embers.splice(i, 1);
    }
  }
  ctx.restore();
}

/**
 * Draws classic hand-inked cel-shaded Hanna-Barbera flame tongues with bright golden inner cores.
 */
function drawHannaBarberaFlames(
  ctx: CanvasRenderingContext2D,
  cx: number,
  by: number,
  flameW: number,
  flameH: number,
  t: number,
  inkW: number
) {
  const sway1 = Math.sin(t * 9.2) * flameW * 0.18;
  const sway2 = Math.cos(t * 13.4) * flameW * 0.16;

  ctx.save();
  ctx.translate(cx, by);
  ctx.lineJoin = 'round';
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;

  // Outer deep orange-red flame tongue
  ctx.fillStyle = '#EA580C';
  ctx.beginPath();
  ctx.moveTo(-flameW * 0.78, 2);
  ctx.bezierCurveTo(
    -flameW * 1.02,
    -flameH * 0.45,
    -flameW * 0.38 + sway1,
    -flameH * 0.78,
    sway1,
    -flameH
  );
  ctx.bezierCurveTo(
    flameW * 0.48 + sway1,
    -flameH * 0.72,
    flameW * 1.0,
    -flameH * 0.35,
    flameW * 0.72,
    2
  );
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Dancing side orange lick
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.moveTo(-flameW * 0.88, 3);
  ctx.quadraticCurveTo(
    -flameW * 1.08 + sway2,
    -flameH * 0.48,
    -flameW * 0.48 + sway2,
    -flameH * 0.66
  );
  ctx.quadraticCurveTo(-flameW * 0.12, -flameH * 0.25, -flameW * 0.32, 3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Mid golden-amber flame tongue
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.moveTo(-flameW * 0.44, 1);
  ctx.bezierCurveTo(
    -flameW * 0.56,
    -flameH * 0.35,
    -flameW * 0.18 + sway2,
    -flameH * 0.62,
    sway2 * 0.7,
    -flameH * 0.74
  );
  ctx.bezierCurveTo(
    flameW * 0.26 + sway2,
    -flameH * 0.55,
    flameW * 0.54,
    -flameH * 0.28,
    flameW * 0.40,
    1
  );
  ctx.closePath();
  ctx.fill();

  // Bright cream-yellow inner spark core
  ctx.fillStyle = '#FEF9C3';
  ctx.beginPath();
  ctx.ellipse(sway2 * 0.25, -flameH * 0.22, flameW * 0.22, flameH * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Live falling snow + Rudolph walking & Santa's sleigh (only when Santa is off-screen)
 * clipped behind the wooden window muntins + crackling flames fitted onto fireplace logs!
 */
function drawWorkshopAtmosphereAndFire(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rect: StageRect,
  t: number,
  snow: SnowParticle[],
  embers: EmberParticle[],
  dt: number,
  step1Anim: number,
  coziness: number,
  stormBlend: number,
  done: boolean,
  theme: SantaTheme,
  hoveredFireplace: boolean,
  rudolphSprite: ProcessedSprite | null,
  sleighSprite: ProcessedSprite | null,
  winAnim: {
    rudolphActive: boolean;
    rudolphProgress: number;
    rudolphDir: 1 | -1;
    rudolphCooldown: number;
    sleighActive: boolean;
    sleighProgress: number;
    sleighDir: 1 | -1;
    sleighCooldown: number;
  },
  isQuiet: boolean,
  isSantaOffScreen: boolean
) {
  // 1. Window Clip (Rudolph walking outside, Sleigh flying when Santa is away, falling snow, redrawn muntins)
  const winX = rect.dx + rect.drawW * 0.402;
  const winY = rect.dy + rect.drawH * 0.162;
  const winW = rect.drawW * 0.210;
  const winH = rect.drawH * 0.324;
  const snowSpeed = theme === 'winternacht' ? 1.55 : theme === 'kaarslicht' ? 0.75 : 1;

  if (isQuiet) {
    // Rudolph strolling calmly past the snowy yard outside the window
    if (!winAnim.rudolphActive) {
      winAnim.rudolphCooldown -= dt;
      if (winAnim.rudolphCooldown <= 0) {
        winAnim.rudolphActive = true;
        winAnim.rudolphProgress = 0;
        winAnim.rudolphDir = Math.random() > 0.45 ? 1 : -1;
        winAnim.rudolphCooldown = 12 + Math.random() * 9;
      }
    } else {
      winAnim.rudolphProgress += dt * 0.14;
      if (winAnim.rudolphProgress >= 1) {
        winAnim.rudolphActive = false;
        winAnim.rudolphProgress = 0;
      }
    }

    // Santa's sleigh with reindeer flying across the night sky ONLY when Santa is off-screen!
    if (!winAnim.sleighActive) {
      if (isSantaOffScreen) {
        winAnim.sleighCooldown -= dt;
        if (winAnim.sleighCooldown <= 0) {
          winAnim.sleighActive = true;
          winAnim.sleighProgress = 0;
          winAnim.sleighDir = Math.random() > 0.35 ? 1 : -1;
          winAnim.sleighCooldown = 6.5;
        }
      } else {
        winAnim.sleighCooldown = 1.6;
      }
    } else {
      winAnim.sleighProgress += dt * 0.21;
      if (winAnim.sleighProgress >= 1) {
        winAnim.sleighActive = false;
        winAnim.sleighProgress = 0;
      }
    }
  }

  ctx.save();
  ctx.beginPath();
  ctx.rect(winX, winY, winW, winH);
  ctx.clip();

  if (theme === 'winternacht') {
    ctx.fillStyle = 'rgba(15, 35, 85, 0.36)';
    ctx.fillRect(winX, winY, winW, winH);
  } else if (theme === 'kaarslicht') {
    ctx.fillStyle = 'rgba(10, 18, 42, 0.42)';
    ctx.fillRect(winX, winY, winW, winH);
  }

  // Santa's sleigh & reindeer silhouette in the starry sky (upper window panes)
  if (winAnim.sleighActive && sleighSprite) {
    const p = winAnim.sleighProgress;
    const sleighH = rect.drawH * 0.068;
    const sleighW = sleighH * sleighSprite.aspect;
    const startX = winAnim.sleighDir === 1 ? winX - sleighW * 0.7 : winX + winW + sleighW * 0.7;
    const endX = winAnim.sleighDir === 1 ? winX + winW + sleighW * 0.7 : winX - sleighW * 0.7;
    const sx = startX + (endX - startX) * p;
    const arcY = winY + winH * 0.24 - Math.sin(p * Math.PI) * (winH * 0.09);

    ctx.save();
    ctx.translate(sx, arcY);
    ctx.scale(winAnim.sleighDir, 1);
    ctx.rotate(-0.06 * Math.cos(p * Math.PI));
    ctx.drawImage(sleighSprite.canvas, -sleighW / 2, -sleighH / 2, sleighW, sleighH);

    // Twinkling red nose beacon on lead reindeer
    const noseGlow = ctx.createRadialGradient(
      sleighW * 0.42,
      -sleighH * 0.08,
      1,
      sleighW * 0.42,
      -sleighH * 0.08,
      sleighH * 0.22
    );
    noseGlow.addColorStop(0, 'rgba(254, 202, 202, 0.9)');
    noseGlow.addColorStop(0.45, 'rgba(239, 68, 68, 0.5)');
    noseGlow.addColorStop(1, 'rgba(239, 68, 68, 0)');
    ctx.fillStyle = noseGlow;
    ctx.beginPath();
    ctx.arc(sleighW * 0.42, -sleighH * 0.08, sleighH * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Rudolph strolling along the snowy ridge outside the lower window panes
  if (winAnim.rudolphActive && rudolphSprite) {
    const p = winAnim.rudolphProgress;
    const rH = rect.drawH * 0.118;
    const rW = rH * rudolphSprite.aspect;
    const startX = winAnim.rudolphDir === 1 ? winX - rW * 0.7 : winX + winW + rW * 0.7;
    const endX = winAnim.rudolphDir === 1 ? winX + winW + rW * 0.7 : winX - rW * 0.7;
    const rx = startX + (endX - startX) * p;
    const ry = rect.dy + rect.drawH * 0.483;
    const walkBob = Math.abs(Math.sin(t * 5.2)) * (rH * 0.045);

    ctx.save();
    ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
    ctx.beginPath();
    ctx.ellipse(rx, ry - 1, rW * 0.34, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(rx, ry - walkBob);
    ctx.scale(winAnim.rudolphDir, 1);
    ctx.rotate(Math.sin(t * 5.2) * 0.03);
    ctx.drawImage(rudolphSprite.canvas, -rW / 2, -rH, rW, rH);

    // Soft glowing cherry-red nose outside in the snow!
    const pulse = 0.72 + 0.28 * Math.sin(t * 6.5);
    const nx = rW * 0.34;
    const ny = -rH * 0.63;
    const nGlow = ctx.createRadialGradient(nx, ny, 1, nx, ny, rH * 0.16 * pulse);
    nGlow.addColorStop(0, `rgba(254, 202, 202, ${0.85 * pulse})`);
    nGlow.addColorStop(0.5, `rgba(239, 68, 68, ${0.48 * pulse})`);
    nGlow.addColorStop(1, 'rgba(239, 68, 68, 0)');
    ctx.fillStyle = nGlow;
    ctx.beginPath();
    ctx.arc(nx, ny, rH * 0.16 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Falling snowflakes outside the window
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
    ctx.globalAlpha = fl.alpha * (theme === 'winternacht' ? 0.92 : 0.78);
    ctx.beginPath();
    ctx.arc(
      winX + fl.x * winW,
      winY + fl.y * winH,
      fl.r * (theme === 'winternacht' ? 1.15 : 0.95),
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  // Redraw painted wooden window mullions & muntins cleanly on TOP of Rudolph, sleigh & snow!
  ctx.globalAlpha = 1;
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.5, rect.drawH * 0.0028);
  const centerBarW = rect.drawW * 0.017;
  const centerBarX = rect.dx + rect.drawW * 0.507 - centerBarW / 2;
  ctx.fillStyle = '#5C3116';
  ctx.fillRect(centerBarX, winY, centerBarW, winH);
  ctx.strokeRect(centerBarX, winY, centerBarW, winH);

  const muntinH = rect.drawH * 0.011;
  [0.270, 0.378].forEach((mv) => {
    const my = rect.dy + rect.drawH * mv - muntinH / 2;
    ctx.fillStyle = '#6B391A';
    ctx.fillRect(winX, my, winW, muntinH);
    ctx.strokeRect(winX, my, winW, muntinH);
  });

  ctx.restore();

  // 1b. Silvery-blue moonlight shaft pouring through the snowy window in Winternacht theme
  if (theme === 'winternacht' && stormBlend < 0.8) {
    ctx.save();
    const moonGrad = ctx.createLinearGradient(
      winX + winW * 0.5,
      winY,
      rect.dx + rect.drawW * 0.36,
      rect.dy + rect.drawH * 0.92
    );
    moonGrad.addColorStop(0, `rgba(186, 230, 253, ${0.28 * (1 - stormBlend * 0.8)})`);
    moonGrad.addColorStop(0.55, `rgba(147, 197, 253, ${0.12 * (1 - stormBlend * 0.8)})`);
    moonGrad.addColorStop(1, 'rgba(147, 197, 253, 0)');
    ctx.fillStyle = moonGrad;
    ctx.beginPath();
    ctx.moveTo(winX, winY + winH * 0.12);
    ctx.lineTo(winX + winW, winY + winH * 0.12);
    ctx.lineTo(rect.dx + rect.drawW * 0.58, rect.dy + rect.drawH * 0.94);
    ctx.lineTo(rect.dx + rect.drawW * 0.28, rect.dy + rect.drawH * 0.94);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // 2. Animated Hanna-Barbera crackling flames fitted directly onto the firewood logs!
  const fx = rect.dx + rect.drawW * 0.903;
  const fy = rect.dy + rect.drawH * 0.774;
  const hoverBoost = hoveredFireplace ? 1.24 : 1;
  const fireStrength = (0.55 + step1Anim * 0.45) * (1 - stormBlend * 0.45) * hoverBoost;
  const flicker = 1 + Math.sin(t * 10.5) * 0.08 + Math.cos(t * 16.2) * 0.055;

  const hearthGlow = ctx.createRadialGradient(
    fx,
    fy - rect.drawH * 0.05,
    4,
    fx,
    fy - rect.drawH * 0.04,
    rect.drawH * 0.30 * flicker * hoverBoost
  );
  hearthGlow.addColorStop(0, `rgba(254, 240, 138, ${Math.min(0.72, 0.50 * fireStrength)})`);
  hearthGlow.addColorStop(0.45, `rgba(249, 115, 22, ${0.26 * fireStrength})`);
  hearthGlow.addColorStop(1, 'rgba(249, 115, 22, 0)');
  ctx.fillStyle = hearthGlow;
  ctx.beginPath();
  ctx.arc(fx, fy - rect.drawH * 0.04, rect.drawH * 0.30 * flicker * hoverBoost, 0, Math.PI * 2);
  ctx.fill();

  // Glowing ember bed under the logs
  const coalBed = ctx.createRadialGradient(fx, rect.dy + rect.drawH * 0.794, 2, fx, rect.dy + rect.drawH * 0.794, rect.drawW * 0.042);
  coalBed.addColorStop(0, `rgba(254, 240, 138, ${0.55 * fireStrength})`);
  coalBed.addColorStop(1, 'rgba(249, 115, 22, 0)');
  ctx.fillStyle = coalBed;
  ctx.beginPath();
  ctx.ellipse(fx, rect.dy + rect.drawH * 0.794, rect.drawW * 0.042, rect.drawH * 0.016, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.globalAlpha = 0.92;
  drawHannaBarberaFlames(
    ctx,
    fx,
    fy,
    rect.drawW * 0.026,
    rect.drawH * (0.102 + step1Anim * 0.025) * flicker,
    t,
    Math.max(1.3, rect.drawH * 0.0024)
  );
  drawHannaBarberaFlames(
    ctx,
    rect.dx + rect.drawW * 0.886,
    rect.dy + rect.drawH * 0.782,
    rect.drawW * 0.016,
    rect.drawH * 0.068 * (1 + Math.cos(t * 11.4) * 0.09),
    t + 1.5,
    Math.max(1.1, rect.drawH * 0.002)
  );
  drawHannaBarberaFlames(
    ctx,
    rect.dx + rect.drawW * 0.920,
    rect.dy + rect.drawH * 0.782,
    rect.drawW * 0.017,
    rect.drawH * 0.072 * (1 + Math.sin(t * 12.1) * 0.09),
    t + 2.8,
    Math.max(1.1, rect.drawH * 0.002)
  );
  ctx.restore();

  // Crackling popping sparks flying upward in the workshop hearth
  if (Math.random() < dt * 7.5 && embers.length < 24) {
    embers.push({
      uOffset: (Math.random() - 0.5) * 0.042,
      vOffset: -0.02 - Math.random() * 0.02,
      vy: 0.14 + Math.random() * 0.14,
      vx: (Math.random() - 0.5) * 0.032,
      life: 0,
      maxLife: 0.55 + Math.random() * 0.55,
      size: Math.max(1.6, rect.drawH * 0.0034),
      isSnap: Math.random() > 0.6,
    });
  }
  ctx.save();
  for (let i = embers.length - 1; i >= 0; i--) {
    const em = embers[i];
    em.life += dt;
    em.vOffset -= em.vy * dt;
    em.uOffset += (em.vx + Math.sin(t * 5 + i) * 0.008) * dt;
    const ea = Math.max(0, 1 - em.life / em.maxLife) * (1 - stormBlend * 0.65);
    const ex = fx + em.uOffset * rect.drawW;
    const ey = fy + em.vOffset * rect.drawH;
    ctx.globalAlpha = ea;
    if (em.isSnap) {
      ctx.fillStyle = '#FFFBEB';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1;
      drawFourPointStar(ctx, ex, ey, em.size * 1.4);
      ctx.stroke();
    } else {
      ctx.fillStyle = i % 2 === 0 ? '#FEF08A' : '#FB923C';
      ctx.beginPath();
      ctx.arc(ex, ey, em.size, 0, Math.PI * 2);
      ctx.fill();
    }
    if (em.life >= em.maxLife) {
      embers.splice(i, 1);
    }
  }
  ctx.restore();

  // Broad warm firelight spill across the oak floor once Step 1 unlocks
  if (step1Anim > 0.02 || hoveredFireplace) {
    const spillStrength =
      (0.11 + coziness * 0.09 + (hoveredFireplace ? 0.08 : 0)) *
      Math.max(step1Anim, hoveredFireplace ? 0.7 : 0) *
      (1 - stormBlend * 0.7) *
      (done ? 1.25 : 1);
    const floorGlow = ctx.createRadialGradient(
      fx - rect.drawW * 0.05,
      fy + rect.drawH * 0.03,
      10,
      fx - rect.drawW * 0.14,
      fy + rect.drawH * 0.04,
      rect.drawW * 0.44
    );
    floorGlow.addColorStop(0, `rgba(251, 146, 60, ${spillStrength * 1.45})`);
    floorGlow.addColorStop(0.55, `rgba(245, 158, 11, ${spillStrength * 0.55})`);
    floorGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = floorGlow;
    ctx.fillRect(0, 0, w, h);
  }
}

/**
 * Kaarslicht theme: dims the whole room into intimate evening dusk and carves out
 * warm flickering candlelight pools around real wax candles placed across the workshop.
 */
function drawKaarslichtCandlesAndLighting(
  ctx: CanvasRenderingContext2D,
  lightCanvasRef: { current: HTMLCanvasElement | null },
  w: number,
  h: number,
  rect: StageRect,
  t: number,
  stormBlend: number,
  lanternAnim: number
) {
  const { dx, dy, drawW, drawH } = rect;
  const inkW = Math.max(1.2, drawH * 0.0024);

  const candles: { u: number; v: number; hFrac: number; rFrac: number; hasWax: boolean }[] = [
    { u: 0.295, v: 0.256, hFrac: 0.052, rFrac: 0.24, hasWax: true }, // Left shelf
    { u: 0.432, v: 0.496, hFrac: 0.058, rFrac: 0.26, hasWax: true }, // Window sill left
    { u: 0.580, v: 0.496, hFrac: 0.050, rFrac: 0.24, hasWax: true }, // Window sill right
    { u: 0.715, v: 0.354, hFrac: 0.052, rFrac: 0.24, hasWax: true }, // Right shelf
    { u: 0.382, v: 0.562, hFrac: 0.056, rFrac: 0.27, hasWax: true }, // Workbench left
    { u: 0.798, v: 0.355, hFrac: 0.058, rFrac: 0.27, hasWax: true }, // Fireplace mantel left
    { u: 0.848, v: 0.340, hFrac: 0.050, rFrac: 0.23, hasWax: true }, // Fireplace mantel right
    { u: 0.903, v: 0.740, hFrac: 0, rFrac: 0.36, hasWax: false }, // Hearth fire pool
  ];
  if (lanternAnim > 0.1) {
    candles.push({ u: 0.528, v: 0.510, hFrac: 0, rFrac: 0.26, hasWax: false });
  }

  // 1. Offscreen darkness mask with carved destination-out candlelight pools
  if (!lightCanvasRef.current) {
    lightCanvasRef.current = document.createElement('canvas');
  }
  const lc = lightCanvasRef.current;
  if (lc.width !== w || lc.height !== h) {
    lc.width = w;
    lc.height = h;
  }
  const lctx = lc.getContext('2d');
  if (lctx) {
    lctx.clearRect(0, 0, w, h);
    const dimAlpha = 0.76 * (1 - stormBlend * 0.45);
    lctx.fillStyle = `rgba(12, 6, 3, ${dimAlpha})`;
    lctx.fillRect(0, 0, w, h);

    lctx.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < candles.length; i++) {
      const c = candles[i];
      const cx = dx + c.u * drawW;
      const cy = dy + c.v * drawH - (c.hasWax ? drawH * c.hFrac * 0.95 : 0);
      const flick = 0.94 + Math.sin(t * 7.2 + i * 1.9) * 0.05 + Math.cos(t * 11.4 + i) * 0.03;
      const rad = drawH * c.rFrac * flick;
      const hole = lctx.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
      hole.addColorStop(0, 'rgba(0, 0, 0, 1)');
      hole.addColorStop(0.55, 'rgba(0, 0, 0, 0.72)');
      hole.addColorStop(1, 'rgba(0, 0, 0, 0)');
      lctx.fillStyle = hole;
      lctx.beginPath();
      lctx.arc(cx, cy, rad, 0, Math.PI * 2);
      lctx.fill();
    }
    lctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(lc, 0, 0);
  }

  // 2. Render dripping Hanna-Barbera wax candles & warm amber flame halos on top
  for (let i = 0; i < candles.length; i++) {
    const c = candles[i];
    const cx = dx + c.u * drawW;
    const by = dy + c.v * drawH;
    const flick = 0.92 + Math.sin(t * 8.6 + i * 2.1) * 0.08;

    if (c.hasWax) {
      const ch = drawH * c.hFrac;
      const cw = ch * 0.34;
      const fy = by - ch * 1.05;

      // Brass saucer holder
      ctx.save();
      ctx.strokeStyle = INK;
      ctx.lineWidth = inkW;
      ctx.fillStyle = '#B45309';
      ctx.beginPath();
      ctx.ellipse(cx, by, cw * 0.95, cw * 0.32, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Ivory wax pillar with wax drips
      ctx.fillStyle = '#FEF3C7';
      ctx.beginPath();
      ctx.roundRect(cx - cw / 2, by - ch, cw, ch, 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFFBEB';
      ctx.beginPath();
      ctx.ellipse(cx - cw * 0.16, by - ch * 0.75, cw * 0.14, ch * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glowing teardrop flame
      const haloR = drawH * 0.085 * flick;
      const glow = ctx.createRadialGradient(cx, fy, 1, cx, fy, haloR);
      glow.addColorStop(0, `rgba(254, 240, 138, ${0.68 * (1 - stormBlend * 0.5)})`);
      glow.addColorStop(0.45, `rgba(245, 158, 11, ${0.28 * (1 - stormBlend * 0.5)})`);
      glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, fy, haloR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.ellipse(cx, fy, cw * 0.28 * flick, ch * 0.24 * flick, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FEF9C3';
      ctx.beginPath();
      ctx.ellipse(cx, fy + ch * 0.03, cw * 0.14 * flick, ch * 0.13 * flick, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

function drawFireplaceHoverHint(ctx: CanvasRenderingContext2D, rect: StageRect) {
  const hx = rect.dx + rect.drawW * 0.875;
  const hy = rect.dy + rect.drawH * 0.54;
  ctx.save();
  ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
  const label = 'Klik op haardvuur';
  const tw = ctx.measureText(label).width;
  const bw = tw + 22;
  const bh = 28;
  const bx = Math.min(rect.dx + rect.drawW - bw - 8, hx - bw / 2);

  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(bx, hy - bh / 2, bw, bh, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, bx + bw / 2, hy + 0.5);
  ctx.restore();
}

function drawSantaHoverHint(
  ctx: CanvasRenderingContext2D,
  hb: { x: number; y: number; w: number; h: number }
) {
  const hx = hb.x + hb.w * 0.5;
  const hy = Math.max(24, hb.y - 14);
  ctx.save();
  ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
  const label = 'Klik op Kerstman';
  const tw = ctx.measureText(label).width;
  const bw = tw + 22;
  const bh = 26;

  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(hx - bw / 2, hy - bh / 2, bw, bh, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, hx, hy + 0.5);
  ctx.restore();
}

/**
 * Updates & renders 2 calm Hanna-Barbera elves moving unhurriedly across the workshop floor.
 */
function updateAndDrawWorkshopElves(
  ctx: CanvasRenderingContext2D,
  elves: ElfAgent[],
  elfSprite: ProcessedSprite | null,
  rect: StageRect,
  dt: number,
  t: number,
  isQuiet: boolean,
  noiseStatus: NoiseStatus
) {
  if (!elfSprite) return;

  for (let i = 0; i < elves.length; i++) {
    const elf = elves[i];
    let isMoving = false;

    if (isQuiet) {
      if (elf.pauseTimer > 0) {
        elf.pauseTimer -= dt;
      } else {
        const du = elf.targetU - elf.u;
        elf.facing = du >= 0 ? 1 : -1;
        const step = elf.speed * dt;
        if (Math.abs(du) <= step + 0.01) {
          elf.u = elf.targetU;
          elf.waypointIndex = (elf.waypointIndex + 1) % elf.waypoints.length;
          elf.targetU = elf.waypoints[elf.waypointIndex];
          elf.pauseTimer = elf.u < -0.02 || elf.u > 1.02 ? 4.5 + Math.random() * 4.0 : 1.6;
        } else {
          elf.u += Math.sign(du) * step;
          elf.walkPhase += dt * 7.2;
          isMoving = true;
        }
      }
    }

    // Skip drawing while hidden off-screen
    if (elf.u < -0.11 || elf.u > 1.11) continue;

    const ex = rect.dx + elf.u * rect.drawW;
    const ey = rect.dy + elf.v * rect.drawH;
    const targetH = rect.drawH * 0.255;
    const drawW = targetH * elfSprite.aspect;

    const hop = isMoving
      ? Math.abs(Math.sin(elf.walkPhase)) * (rect.drawH * 0.010)
      : isQuiet
        ? Math.abs(Math.sin(t * 2.4 + i)) * (rect.drawH * 0.003)
        : 0;
    const startledJump =
      noiseStatus === 'te-luid' ? Math.abs(Math.sin(t * 15 + i)) * (targetH * 0.08) : 0;
    const startledShake = noiseStatus === 'te-luid' ? Math.sin(t * 36 + i) * 3 : 0;
    const tilt = isMoving ? Math.sin(elf.walkPhase) * 0.042 : 0;

    ctx.save();
    ctx.fillStyle = 'rgba(24, 10, 4, 0.28)';
    ctx.beginPath();
    ctx.ellipse(ex, ey - 1, drawW * 0.34, Math.max(4, targetH * 0.05), 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(ex + startledShake, ey - hop - startledJump);
    ctx.scale(elf.facing, 1);
    ctx.rotate(tilt);
    ctx.drawImage(elfSprite.canvas, -drawW / 2, -targetH, drawW, targetH);
    ctx.restore();

    if (noiseStatus === 'te-luid' || noiseStatus === 'rumoerig') {
      ctx.save();
      const fontSize = Math.max(16, Math.round(targetH * 0.17));
      ctx.font = `800 ${fontSize}px "Outfit", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FEF08A';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.5;
      const sym = noiseStatus === 'te-luid' ? '!' : '?';
      ctx.strokeText(sym, ex, ey - targetH - 8 - startledJump);
      ctx.fillText(sym, ex, ey - targetH - 8 - startledJump);
      ctx.restore();
    }
  }
}

/**
 * Draws a cheerful Hanna-Barbera Christmas Elf peeking playfully around a corner!
 */
function drawElfPeekCelSprite(
  ctx: CanvasRenderingContext2D,
  sprite: ProcessedSprite,
  w: number,
  h: number,
  side: PeekSide,
  progress: number,
  t: number,
  noiseStatus: NoiseStatus
) {
  const isLeft = side === 'left' || side === 'bottom-left';
  const isBottom = side === 'bottom-left' || side === 'bottom-right';
  const drawH = h * (isBottom ? 0.38 : 0.42);
  const drawW = drawH * sprite.aspect;
  const sway = Math.sin(t * 2.6) * 0.038;
  const tremble = noiseStatus === 'te-luid' ? Math.sin(t * 32) * 4 : 0;

  ctx.save();
  // Sprite elf peeks leftward with right edge gripping the wall; flip horizontally when on left edge!
  const anchorX = isLeft ? -2 : w + 2;
  const anchorY = isBottom ? h * 0.74 : h * 0.44;
  ctx.translate(anchorX, anchorY + tremble);
  if (isLeft) ctx.scale(-1, 1);
  ctx.rotate((isBottom ? 0.12 : -0.04) + sway);

  // Draw anchored against x = 0 extending leftward (-drawW), sliding in by progress
  const slideX = -drawW * (progress * 0.94);
  ctx.drawImage(sprite.canvas, slideX, -drawH * 0.5, drawW, drawH);
  ctx.restore();
}

/**
 * Step 1: Painted Hanna-Barbera braided holiday rug lying cleanly on the floorboards.
 */
function drawWovenHolidayRug(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  anim: number,
  rugSprite: ProcessedSprite | null
) {
  const sc = easeOutBack(anim);
  const rx = rect.dx + 0.515 * rect.drawW;
  const ry = rect.dy + 0.922 * rect.drawH;

  if (rugSprite) {
    const rh = rect.drawH * 0.135 * sc;
    const rw = rh * rugSprite.aspect;
    ctx.save();
    ctx.globalAlpha = Math.min(1, anim * 1.3);
    ctx.fillStyle = 'rgba(24, 10, 4, 0.24)';
    ctx.beginPath();
    ctx.ellipse(rx, ry - rh * 0.28, rw * 0.48, rh * 0.32, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(rugSprite.canvas, rx - rw / 2, ry - rh, rw, rh);
    ctx.restore();
    return;
  }

  const rw = rect.drawW * 0.165 * sc;
  const rh = rect.drawH * 0.068 * sc;
  const inkW = Math.max(1.8, rect.drawH * 0.0036);
  ctx.save();
  ctx.globalAlpha = Math.min(1, anim * 1.3);
  ctx.translate(rx, ry - rh);
  ctx.fillStyle = '#B91C1C';
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.beginPath();
  ctx.ellipse(0, 0, rw, rh, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/**
 * Step 4 (Brass lantern) & Step 8 (Cocoa mug & gingerbread cookies) placed cleanly
 * on the open center surface of the wooden workbench using painted Hanna-Barbera cel sprites.
 */
function drawWorkbenchCozyProps(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  stepAnims: number[],
  t: number,
  stormBlend: number,
  done: boolean,
  sprites: SantaSprites
) {
  const { dx, dy, drawW, drawH } = rect;
  const calmGlow = Math.max(0.25, 1 - stormBlend * 0.65);

  // Step 4 (index 3): Vintage Brass Candle Lantern on open workbench spot (u: 0.534, v: 0.562)
  const lanternAnim = stepAnims[3] ?? 0;
  if (lanternAnim > 0.01 && sprites.lantern) {
    const sc = easeOutBack(lanternAnim);
    const lx = dx + 0.534 * drawW;
    const ly = dy + 0.562 * drawH;
    const lh = drawH * 0.105 * sc;
    const lw = lh * sprites.lantern.aspect;
    const flicker = 0.92 + Math.sin(t * 7.8) * 0.08;

    const haloR = drawH * 0.135 * flicker;
    const glow = ctx.createRadialGradient(lx, ly - lh * 0.45, 2, lx, ly - lh * 0.45, haloR);
    glow.addColorStop(0, `rgba(254, 240, 138, ${0.58 * lanternAnim * calmGlow * (done ? 1.2 : 1)})`);
    glow.addColorStop(0.5, `rgba(251, 191, 36, ${0.22 * lanternAnim * calmGlow})`);
    glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lx, ly - lh * 0.45, haloR, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.globalAlpha = Math.min(1, lanternAnim * 1.2);
    ctx.fillStyle = 'rgba(24, 10, 4, 0.30)';
    ctx.beginPath();
    ctx.ellipse(lx, ly, lw * 0.46, Math.max(2.5, lh * 0.07), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(sprites.lantern.canvas, lx - lw / 2, ly - lh, lw, lh);
    ctx.restore();
  }

  // Step 8 (index 7): Wooden Cocoa Tray with whipped-cream mug & gingerbread cookie
  const cocoaAnim = stepAnims[7] ?? 0;
  if (cocoaAnim > 0.01 && sprites.cocoa) {
    const sc = easeOutBack(cocoaAnim);
    const cx = dx + 0.474 * drawW;
    const cy = dy + 0.568 * drawH;
    const ch = drawH * 0.088 * sc;
    const cw = ch * sprites.cocoa.aspect;

    ctx.save();
    ctx.globalAlpha = Math.min(1, cocoaAnim * 1.2);
    ctx.fillStyle = 'rgba(24, 10, 4, 0.28)';
    ctx.beginPath();
    ctx.ellipse(cx, cy, cw * 0.45, Math.max(2.2, ch * 0.08), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(sprites.cocoa.canvas, cx - cw / 2, cy - ch, cw, ch);

    if (stormBlend < 0.6) {
      ctx.strokeStyle = `rgba(255, 251, 235, ${0.65 * cocoaAnim})`;
      ctx.lineWidth = Math.max(1.2, drawH * 0.0022);
      for (let s = 0; s < 2; s++) {
        const phase = (t * 0.9 + s * 0.5) % 1;
        const sx = cx - cw * 0.04 + s * (cw * 0.09) + Math.sin(t * 3 + s * 2) * 2.5;
        const sy = cy - ch * 0.94 - phase * ch * 0.38;
        ctx.globalAlpha = (1 - phase) * 0.68;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.2, 0, Math.PI);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
}

interface TreeOrnamentDef {
  stepIndex: number;
  u: number;
  v: number;
  sizeFrac: number;
  kind: 'bauble-red' | 'bauble-blue' | 'bauble-gold' | 'candy-cane' | 'bell';
}

const TREE_ORNAMENTS: TreeOrnamentDef[] = [
  { stepIndex: 1, u: 0.145, v: 0.640, sizeFrac: 0.040, kind: 'bauble-red' },
  { stepIndex: 1, u: 0.262, v: 0.648, sizeFrac: 0.040, kind: 'bauble-red' },
  { stepIndex: 1, u: 0.203, v: 0.575, sizeFrac: 0.038, kind: 'bauble-red' },

  { stepIndex: 6, u: 0.140, v: 0.525, sizeFrac: 0.038, kind: 'bauble-blue' },
  { stepIndex: 6, u: 0.268, v: 0.538, sizeFrac: 0.038, kind: 'bauble-blue' },
  { stepIndex: 6, u: 0.200, v: 0.455, sizeFrac: 0.037, kind: 'bauble-blue' },
  { stepIndex: 6, u: 0.115, v: 0.690, sizeFrac: 0.038, kind: 'bauble-red' },

  { stepIndex: 11, u: 0.165, v: 0.395, sizeFrac: 0.035, kind: 'bauble-gold' },
  { stepIndex: 11, u: 0.242, v: 0.402, sizeFrac: 0.035, kind: 'bauble-red' },
  { stepIndex: 11, u: 0.203, v: 0.305, sizeFrac: 0.034, kind: 'bauble-blue' },
  { stepIndex: 11, u: 0.294, v: 0.682, sizeFrac: 0.038, kind: 'bauble-gold' },

  { stepIndex: 15, u: 0.172, v: 0.595, sizeFrac: 0.050, kind: 'candy-cane' },
  { stepIndex: 15, u: 0.244, v: 0.495, sizeFrac: 0.048, kind: 'bell' },
  { stepIndex: 15, u: 0.180, v: 0.352, sizeFrac: 0.046, kind: 'candy-cane' },
  { stepIndex: 15, u: 0.228, v: 0.242, sizeFrac: 0.042, kind: 'bell' },
  { stepIndex: 15, u: 0.198, v: 0.205, sizeFrac: 0.032, kind: 'bauble-red' },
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
  { stepIndex: 2, subDelay: 0.0, u: 0.105, v: 0.680, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },
  { stepIndex: 2, subDelay: 0.12, u: 0.152, v: 0.700, color: '#FDBA74', glow: 'rgba(251, 146, 60, 0.82)' },
  { stepIndex: 2, subDelay: 0.24, u: 0.203, v: 0.704, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.85)' },
  { stepIndex: 2, subDelay: 0.36, u: 0.256, v: 0.692, color: '#FCA5A5', glow: 'rgba(248, 113, 113, 0.82)' },
  { stepIndex: 2, subDelay: 0.48, u: 0.304, v: 0.672, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },

  { stepIndex: 7, subDelay: 0.0, u: 0.122, v: 0.562, color: '#FDE047', glow: 'rgba(250, 204, 21, 0.85)' },
  { stepIndex: 7, subDelay: 0.12, u: 0.162, v: 0.582, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.85)' },
  { stepIndex: 7, subDelay: 0.24, u: 0.204, v: 0.584, color: '#FDBA74', glow: 'rgba(251, 146, 60, 0.82)' },
  { stepIndex: 7, subDelay: 0.36, u: 0.246, v: 0.570, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },
  { stepIndex: 7, subDelay: 0.48, u: 0.284, v: 0.548, color: '#86EFAC', glow: 'rgba(74, 222, 128, 0.80)' },

  { stepIndex: 11, subDelay: 0.0, u: 0.144, v: 0.448, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },
  { stepIndex: 11, subDelay: 0.12, u: 0.184, v: 0.464, color: '#FCA5A5', glow: 'rgba(248, 113, 113, 0.82)' },
  { stepIndex: 11, subDelay: 0.24, u: 0.224, v: 0.458, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.85)' },
  { stepIndex: 11, subDelay: 0.36, u: 0.262, v: 0.438, color: '#FDBA74', glow: 'rgba(251, 146, 60, 0.82)' },

  { stepIndex: 15, subDelay: 0.0, u: 0.164, v: 0.338, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.85)' },
  { stepIndex: 15, subDelay: 0.12, u: 0.203, v: 0.348, color: '#FDE047', glow: 'rgba(250, 204, 21, 0.85)' },
  { stepIndex: 15, subDelay: 0.24, u: 0.242, v: 0.332, color: '#FDBA74', glow: 'rgba(251, 146, 60, 0.82)' },
  { stepIndex: 15, subDelay: 0.36, u: 0.184, v: 0.248, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.88)' },
  { stepIndex: 15, subDelay: 0.46, u: 0.224, v: 0.245, color: '#FCA5A5', glow: 'rgba(248, 113, 113, 0.82)' },
  { stepIndex: 15, subDelay: 0.56, u: 0.203, v: 0.175, color: '#FFFBEB', glow: 'rgba(254, 249, 195, 0.92)' },
];

function drawProgressiveChristmasTree(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  stepAnims: number[],
  t: number,
  stormBlend: number,
  warnBlend: number,
  done: boolean,
  piekSprite: ProcessedSprite | null = null
) {
  const { dx, dy, drawW, drawH } = rect;
  const calmGlow = Math.max(0.22, 1 - stormBlend * 0.72 - warnBlend * 0.22);

  let unlockedTotal = 0;
  for (let i = 0; i < stepAnims.length; i++) unlockedTotal += stepAnims[i];

  if (unlockedTotal > 2) {
    const ratio = Math.min(1, (unlockedTotal - 2) / 14);
    const tx = dx + 0.203 * drawW;
    const ty = dy + 0.45 * drawH;
    const auraR = drawH * 0.42;
    const aura = ctx.createRadialGradient(tx, ty, drawH * 0.04, tx, ty, auraR);
    aura.addColorStop(0, `rgba(254, 240, 138, ${0.18 * ratio * calmGlow * (done ? 1.3 : 1)})`);
    aura.addColorStop(0.6, `rgba(251, 191, 36, ${0.07 * ratio * calmGlow})`);
    aura.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(tx, ty, auraR, 0, Math.PI * 2);
    ctx.fill();
  }

  const gLow = stepAnims[4] ?? 0;
  if (gLow > 0.01) {
    drawGoldenGarland(ctx, rect, 0.100, 0.665, 0.203, 0.720, 0.308, 0.652, gLow);
  }
  const gMid = stepAnims[11] ?? 0;
  if (gMid > 0.01) {
    drawGoldenGarland(ctx, rect, 0.120, 0.548, 0.203, 0.600, 0.286, 0.536, gMid);
    drawGoldenGarland(ctx, rect, 0.142, 0.435, 0.203, 0.478, 0.264, 0.425, gMid);
  }
  const gHigh = stepAnims[15] ?? 0;
  if (gHigh > 0.01) {
    drawGoldenGarland(ctx, rect, 0.164, 0.325, 0.203, 0.360, 0.242, 0.318, gHigh);
  }

  const wireTiers = [
    { stepIndex: 2, x0: 0.100, y0: 0.675, cx: 0.203, cy: 0.725, x1: 0.308, y1: 0.666 },
    { stepIndex: 7, x0: 0.118, y0: 0.558, cx: 0.203, cy: 0.604, x1: 0.288, y1: 0.544 },
    { stepIndex: 11, x0: 0.140, y0: 0.444, cx: 0.203, cy: 0.484, x1: 0.266, y1: 0.434 },
    { stepIndex: 15, x0: 0.160, y0: 0.334, cx: 0.203, cy: 0.366, x1: 0.246, y1: 0.328 },
  ];
  ctx.save();
  ctx.strokeStyle = 'rgba(18, 42, 22, 0.78)';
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

  for (let i = 0; i < TREE_ORNAMENTS.length; i++) {
    const orn = TREE_ORNAMENTS[i];
    const anim = stepAnims[orn.stepIndex] ?? 0;
    if (anim <= 0.01) continue;

    const sc = easeOutBack(anim);
    const ox = dx + orn.u * drawW;
    const oy = dy + orn.v * drawH;
    const size = drawH * orn.sizeFrac * sc;
    const sway =
      Math.sin(t * 2.0 + i * 1.3) * 0.055 +
      (stormBlend > 0.15 ? Math.sin(t * 28 + i * 4) * 0.16 * stormBlend : 0);

    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(sway);

    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.72);
    ctx.lineTo(0, -size * 0.44);
    ctx.stroke();

    ctx.fillStyle = 'rgba(12, 32, 16, 0.30)';
    ctx.beginPath();
    ctx.ellipse(2, 3, size * 0.44, size * 0.44, 0, 0, Math.PI * 2);
    ctx.fill();

    if (orn.kind === 'bauble-red') {
      drawCartoonBauble(ctx, size, '#DC2626', '#991B1B', '#FCA5A5', true);
    } else if (orn.kind === 'bauble-blue') {
      drawCartoonBauble(ctx, size, '#2563EB', '#1E3A8A', '#93C5FD', true);
    } else if (orn.kind === 'bauble-gold') {
      drawCartoonBauble(ctx, size, '#F59E0B', '#B45309', '#FEF08A', false);
    } else if (orn.kind === 'candy-cane') {
      drawCartoonCandyCane(ctx, size);
    } else {
      drawCartoonBell(ctx, size);
    }
    ctx.restore();
  }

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
    const haloR = Math.max(9, drawH * 0.030) * bulbP * twinkle * (done ? 1.25 : 1);

    const halo = ctx.createRadialGradient(bx, by, 1, bx, by, haloR);
    halo.addColorStop(0, bulb.glow);
    halo.addColorStop(0.45, `rgba(254, 240, 138, ${0.40 * calmGlow * bulbP})`);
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

  const piekAnim = stepAnims[17] ?? 0;
  if (piekAnim > 0.01) {
    const px = dx + 0.203 * drawW;
    const py = dy + 0.114 * drawH;
    const sc = easeOutBack(piekAnim);
    const ph = drawH * 0.118 * sc;

    const glowR = drawH * 0.135 * (0.9 + Math.sin(t * 3.5) * 0.1);
    const halo = ctx.createRadialGradient(px, py - ph * 0.5, 4, px, py - ph * 0.5, glowR);
    halo.addColorStop(0, `rgba(255, 251, 235, ${0.88 * calmGlow * piekAnim})`);
    halo.addColorStop(0.5, `rgba(250, 204, 21, ${0.38 * calmGlow * piekAnim})`);
    halo.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(px, py - ph * 0.5, glowR, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(Math.sin(t * 2.1) * 0.022);
    if (piekSprite) {
      const pw = ph * piekSprite.aspect;
      ctx.drawImage(piekSprite.canvas, -pw / 2, -ph, pw, ph);
    } else {
      drawDutchGoldenPiek(ctx, ph);
    }
    ctx.restore();
  }
}

function drawCartoonBauble(
  ctx: CanvasRenderingContext2D,
  size: number,
  color: string,
  shade: string,
  highlight: string,
  hasStarBand: boolean
) {
  const r = size * 0.45;
  const inkW = Math.max(1.5, size * 0.085);

  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.beginPath();
  ctx.arc(0, -r * 1.24, r * 0.16, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.roundRect(-r * 0.34, -r * 1.18, r * 0.68, r * 0.32, 2);
  ctx.fill();
  ctx.stroke();

  // Crisp 2-tone cel shaded bauble body
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.clip();

  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.arc(r * 0.28, r * 0.28, r * 0.96, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(-r * 0.16, -r * 0.18, r * 0.88, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = highlight;
  ctx.beginPath();
  ctx.ellipse(-r * 0.32, -r * 0.32, r * 0.32, r * 0.42, -0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  if (hasStarBand) {
    ctx.fillStyle = '#FDE047';
    ctx.strokeStyle = INK;
    ctx.lineWidth = Math.max(1.1, inkW * 0.65);
    drawFourPointStar(ctx, 0, r * 0.04, r * 0.36);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.beginPath();
  ctx.ellipse(-r * 0.34, -r * 0.34, r * 0.15, r * 0.24, -0.5, 0, Math.PI * 2);
  ctx.fill();
}

function drawCartoonCandyCane(ctx: CanvasRenderingContext2D, size: number) {
  const h = size * 0.92;
  const w = h * 0.48;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.strokeStyle = INK;
  ctx.lineWidth = w * 0.46;
  ctx.beginPath();
  ctx.moveTo(w * 0.15, h * 0.42);
  ctx.lineTo(w * 0.15, -h * 0.16);
  ctx.arc(-w * 0.10, -h * 0.16, w * 0.25, 0, Math.PI, true);
  ctx.stroke();

  ctx.strokeStyle = '#FFFDF7';
  ctx.lineWidth = w * 0.30;
  ctx.stroke();

  ctx.strokeStyle = '#DC2626';
  ctx.lineWidth = w * 0.26;
  ctx.setLineDash([h * 0.11, h * 0.11]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Crisp cartoon cel highlight & tiny green bow
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = Math.max(1.2, w * 0.07);
  ctx.beginPath();
  ctx.moveTo(w * 0.08, h * 0.34);
  ctx.lineTo(w * 0.08, -h * 0.14);
  ctx.stroke();

  ctx.fillStyle = '#16A34A';
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.2, size * 0.06);
  ctx.beginPath();
  ctx.ellipse(-w * 0.02, -h * 0.02, w * 0.18, h * 0.07, -0.35, 0, Math.PI * 2);
  ctx.ellipse(w * 0.30, -h * 0.02, w * 0.18, h * 0.07, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawCartoonBell(ctx: CanvasRenderingContext2D, size: number) {
  const h = size * 0.85;
  const w = h * 0.82;
  const inkW = Math.max(1.5, size * 0.08);

  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.lineJoin = 'round';

  ctx.fillStyle = '#B45309';
  ctx.beginPath();
  ctx.arc(0, h * 0.34, w * 0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 2-tone cel golden bell body
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.moveTo(-w * 0.24, -h * 0.34);
  ctx.bezierCurveTo(-w * 0.30, 0, -w * 0.48, h * 0.22, -w * 0.48, h * 0.28);
  ctx.lineTo(w * 0.48, h * 0.28);
  ctx.bezierCurveTo(w * 0.48, h * 0.22, w * 0.30, 0, w * 0.24, -h * 0.34);
  ctx.arc(0, -h * 0.34, w * 0.24, 0, Math.PI, true);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#D97706';
  ctx.fillRect(w * 0.08, -h * 0.6, w * 0.5, h);
  ctx.fillStyle = '#FEF9C3';
  ctx.beginPath();
  ctx.ellipse(-w * 0.18, -h * 0.10, w * 0.09, h * 0.22, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.stroke();

  // Bell lip line
  ctx.beginPath();
  ctx.moveTo(-w * 0.44, h * 0.21);
  ctx.quadraticCurveTo(0, h * 0.27, w * 0.44, h * 0.21);
  ctx.stroke();

  // Red bow & holly berry
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.ellipse(-w * 0.18, -h * 0.42, w * 0.16, h * 0.10, -0.3, 0, Math.PI * 2);
  ctx.ellipse(w * 0.18, -h * 0.42, w * 0.16, h * 0.10, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.arc(0, -h * 0.41, w * 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawDutchGoldenPiek(ctx: CanvasRenderingContext2D, ph: number) {
  const pw = ph * 0.42;
  const inkW = Math.max(1.8, ph * 0.032);

  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.lineJoin = 'round';

  ctx.fillStyle = '#D97706';
  ctx.beginPath();
  ctx.moveTo(-pw * 0.32, 0);
  ctx.lineTo(-pw * 0.20, -ph * 0.22);
  ctx.lineTo(pw * 0.20, -ph * 0.22);
  ctx.lineTo(pw * 0.32, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 2-tone cel golden spire
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.moveTo(-pw * 0.22, -ph * 0.48);
  ctx.quadraticCurveTo(-pw * 0.06, -ph * 0.72, 0, -ph);
  ctx.quadraticCurveTo(pw * 0.06, -ph * 0.72, pw * 0.22, -ph * 0.48);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#D97706';
  ctx.fillRect(0, -ph, pw * 0.25, ph * 0.6);
  ctx.fillStyle = '#FEF9C3';
  ctx.fillRect(-pw * 0.12, -ph * 0.92, pw * 0.07, ph * 0.44);
  ctx.restore();
  ctx.stroke();

  // 2-tone cel orb
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.ellipse(0, -ph * 0.34, pw * 0.46, ph * 0.17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#991B1B';
  ctx.beginPath();
  ctx.ellipse(pw * 0.14, -ph * 0.28, pw * 0.44, ph * 0.16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.beginPath();
  ctx.ellipse(-pw * 0.18, -ph * 0.40, pw * 0.14, ph * 0.06, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.stroke();

  ctx.fillStyle = '#FFFBEB';
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.2, inkW * 0.65);
  drawFourPointStar(ctx, 0, -ph * 0.34, pw * 0.24);
  ctx.stroke();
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

  // Scalloped hand-inked swag cord connecting the beads
  const endT = Math.min(1, anim);
  if (endT > 0.05) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = Math.max(2.2, drawH * 0.0042);
    ctx.beginPath();
    const steps = 16;
    for (let s = 0; s <= steps; s++) {
      const f = (s / steps) * endT;
      const mt = 1 - f;
      const px = mt * mt * x0 + 2 * mt * f * cx + f * f * x1;
      const py = mt * mt * y0 + 2 * mt * f * cy + f * f * y1;
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = Math.max(1.1, drawH * 0.002);
    ctx.stroke();
  }

  for (let i = 0; i <= beads; i++) {
    const f = i / beads;
    if (f > anim) break;
    const mt = 1 - f;
    const px = mt * mt * x0 + 2 * mt * f * cx + f * f * x1;
    const py = mt * mt * y0 + 2 * mt * f * cy + f * f * y1;
    const br = Math.max(2.6, drawH * 0.0068);
    ctx.fillStyle = i % 2 === 0 ? '#FACC15' : '#FEF08A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(px, py, br, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawProgressiveNativityStable(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  stepAnims: number[],
  t: number,
  stormBlend: number,
  done: boolean,
  stableSprite: ProcessedSprite | null = null
) {
  const sStable = stepAnims[5] ?? 0;
  const sManger = stepAnims[9] ?? 0;
  const sMJ = stepAnims[12] ?? 0;
  const sOx = stepAnims[14] ?? 0;
  const sFinal = stepAnims[16] ?? 0;

  if (sStable <= 0.01) return;

  const { dx, dy, drawW, drawH } = rect;
  const calmGlow = Math.max(0.22, 1 - stormBlend * 0.68);
  const cx = dx + 0.665 * drawW;
  const baseY = dy + 0.806 * drawH;
  const stableSc = easeOutBack(sStable);
  const inkW = Math.max(1.8, drawH * 0.0034);

  if (stableSprite) {
    const stableH = drawH * 0.228 * stableSc;
    const stableW = stableH * stableSprite.aspect;

    ctx.save();
    ctx.globalAlpha = Math.min(1, sStable * 1.25);

    ctx.fillStyle = 'rgba(24, 10, 4, 0.30)';
    ctx.beginPath();
    ctx.ellipse(cx, baseY + 2, stableW * 0.46, Math.max(5, stableH * 0.075), 0, 0, Math.PI * 2);
    ctx.fill();

    if (sManger > 0.01) {
      const innerGlow = ctx.createRadialGradient(
        cx,
        baseY - stableH * 0.24,
        3,
        cx,
        baseY - stableH * 0.24,
        stableW * 0.48
      );
      innerGlow.addColorStop(
        0,
        `rgba(254, 240, 138, ${0.56 * sManger * calmGlow * (done ? 1.25 : 1)})`
      );
      innerGlow.addColorStop(0.55, `rgba(251, 191, 36, ${0.20 * sManger * calmGlow})`);
      innerGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = innerGlow;
      ctx.beginPath();
      ctx.arc(cx, baseY - stableH * 0.24, stableW * 0.48, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.drawImage(stableSprite.canvas, cx - stableW / 2, baseY - stableH + 2, stableW, stableH);

    // Before Step 10 (Kribbe met kindje Jezus), veil the inner cradle with a cozy golden hay mound
    if (sManger < 0.99) {
      const hayAlpha = Math.max(0, 1 - sManger);
      ctx.save();
      ctx.globalAlpha *= hayAlpha;
      ctx.fillStyle = '#3F200E';
      ctx.beginPath();
      ctx.ellipse(cx + stableW * 0.02, baseY - stableH * 0.20, stableW * 0.16, stableH * 0.13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#CA8A04';
      ctx.strokeStyle = INK;
      ctx.lineWidth = Math.max(1.4, inkW * 0.8);
      ctx.beginPath();
      ctx.ellipse(cx + stableW * 0.02, baseY - stableH * 0.13, stableW * 0.14, stableH * 0.075, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (sMJ > 0.01) {
      const sc = easeOutBack(sMJ);
      drawNativityMaryAndJoseph(ctx, cx, baseY + stableH * 0.02, stableH * 0.46 * sc, inkW);
    }

    if (sOx > 0.01) {
      const sc = easeOutBack(sOx);
      drawNativityOxAndDonkey(
        ctx,
        cx + stableW * 0.48,
        baseY + stableH * 0.04,
        stableH * 0.39 * sc,
        inkW
      );
    }

    if (sFinal > 0.01) {
      const sc = easeOutBack(sFinal);
      drawNativityShepherdAndSheep(
        ctx,
        cx - stableW * 0.48,
        baseY + stableH * 0.04,
        stableH * 0.46 * sc,
        inkW
      );

      const starY = baseY - stableH * 1.14;
      const twinkle = 0.86 + 0.14 * Math.sin(t * 3.1);
      const starR = stableH * 0.14 * sc * twinkle;

      const beam = ctx.createLinearGradient(cx, starY, cx, baseY - stableH * 0.15);
      beam.addColorStop(0, `rgba(254, 249, 195, ${0.44 * calmGlow * sFinal})`);
      beam.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(cx - 4, starY);
      ctx.lineTo(cx + 4, starY);
      ctx.lineTo(cx + stableW * 0.34, baseY - stableH * 0.12);
      ctx.lineTo(cx - stableW * 0.34, baseY - stableH * 0.12);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#FEF08A';
      ctx.strokeStyle = INK;
      ctx.lineWidth = Math.max(1.4, inkW * 0.8);
      drawFourPointStar(ctx, cx, starY, starR);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      drawFourPointStar(ctx, cx, starY, starR * 0.45);
    }

    ctx.restore();
    return;
  }

  const stableH = drawH * 0.215 * stableSc;
  const stableW = stableH * 1.25;

  ctx.save();
  ctx.fillStyle = 'rgba(24, 10, 4, 0.30)';
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 2, stableW * 0.56, Math.max(5, stableH * 0.08), 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.lineJoin = 'round';

  ctx.fillStyle = '#4A2511';
  ctx.beginPath();
  ctx.moveTo(cx - stableW * 0.44, baseY);
  ctx.lineTo(cx - stableW * 0.44, baseY - stableH * 0.58);
  ctx.lineTo(cx, baseY - stableH * 0.86);
  ctx.lineTo(cx + stableW * 0.44, baseY - stableH * 0.58);
  ctx.lineTo(cx + stableW * 0.44, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(28, 12, 4, 0.55)';
  ctx.lineWidth = 1.2;
  for (let row = 1; row <= 3; row++) {
    const py = baseY - (stableH * 0.55 * row) / 4;
    ctx.beginPath();
    ctx.moveTo(cx - stableW * 0.42, py);
    ctx.lineTo(cx + stableW * 0.42, py);
    ctx.stroke();
  }

  ctx.fillStyle = '#EAB308';
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.beginPath();
  ctx.ellipse(cx, baseY - 2, stableW * 0.44, stableH * 0.065, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (sManger > 0.01) {
    const innerGlow = ctx.createRadialGradient(
      cx,
      baseY - stableH * 0.24,
      3,
      cx,
      baseY - stableH * 0.24,
      stableW * 0.52
    );
    innerGlow.addColorStop(0, `rgba(254, 240, 138, ${0.55 * sManger * calmGlow * (done ? 1.25 : 1)})`);
    innerGlow.addColorStop(0.55, `rgba(251, 191, 36, ${0.20 * sManger * calmGlow})`);
    innerGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = innerGlow;
    ctx.beginPath();
    ctx.arc(cx, baseY - stableH * 0.24, stableW * 0.52, 0, Math.PI * 2);
    ctx.fill();
  }

  if (sMJ > 0.01) {
    const sc = easeOutBack(sMJ);
    drawNativityMaryAndJoseph(ctx, cx, baseY - stableH * 0.04, stableH * 0.52 * sc, inkW);
  }

  if (sManger > 0.01) {
    const sc = easeOutBack(sManger);
    drawNativityManger(ctx, cx, baseY + stableH * 0.01, stableH * 0.30 * sc, inkW);
  }

  ctx.fillStyle = '#78350F';
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  const postW = stableW * 0.07;
  ctx.fillRect(cx - stableW * 0.46, baseY - stableH * 0.62, postW, stableH * 0.62);
  ctx.strokeRect(cx - stableW * 0.46, baseY - stableH * 0.62, postW, stableH * 0.62);
  ctx.fillRect(cx + stableW * 0.39, baseY - stableH * 0.62, postW, stableH * 0.62);
  ctx.strokeRect(cx + stableW * 0.39, baseY - stableH * 0.62, postW, stableH * 0.62);

  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.moveTo(cx - stableW * 0.56, baseY - stableH * 0.56);
  ctx.lineTo(cx, baseY - stableH * 0.98);
  ctx.lineTo(cx + stableW * 0.56, baseY - stableH * 0.56);
  ctx.lineTo(cx + stableW * 0.46, baseY - stableH * 0.51);
  ctx.lineTo(cx, baseY - stableH * 0.85);
  ctx.lineTo(cx - stableW * 0.46, baseY - stableH * 0.51);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#92400E';
  ctx.beginPath();
  ctx.moveTo(cx - stableW * 0.50, baseY - stableH * 0.53);
  ctx.lineTo(cx, baseY - stableH * 0.89);
  ctx.lineTo(cx + stableW * 0.50, baseY - stableH * 0.53);
  ctx.lineTo(cx + stableW * 0.46, baseY - stableH * 0.49);
  ctx.lineTo(cx, baseY - stableH * 0.82);
  ctx.lineTo(cx - stableW * 0.46, baseY - stableH * 0.49);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (sOx > 0.01) {
    const sc = easeOutBack(sOx);
    drawNativityOxAndDonkey(
      ctx,
      cx + stableW * 0.46,
      baseY + stableH * 0.04,
      stableH * 0.40 * sc,
      inkW
    );
  }

  if (sFinal > 0.01) {
    const sc = easeOutBack(sFinal);
    drawNativityShepherdAndSheep(
      ctx,
      cx - stableW * 0.48,
      baseY + stableH * 0.04,
      stableH * 0.48 * sc,
      inkW
    );

    const starY = baseY - stableH * 1.18;
    const twinkle = 0.86 + 0.14 * Math.sin(t * 3.1);
    const starR = stableH * 0.14 * sc * twinkle;

    const beam = ctx.createLinearGradient(cx, starY, cx, baseY - stableH * 0.15);
    beam.addColorStop(0, `rgba(254, 249, 195, ${0.44 * calmGlow * sFinal})`);
    beam.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(cx - 4, starY);
    ctx.lineTo(cx + 4, starY);
    ctx.lineTo(cx + stableW * 0.34, baseY - stableH * 0.12);
    ctx.lineTo(cx - stableW * 0.34, baseY - stableH * 0.12);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#FEF08A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = Math.max(1.4, inkW * 0.8);
    drawFourPointStar(ctx, cx, starY, starR);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    drawFourPointStar(ctx, cx, starY, starR * 0.45);
  }

  ctx.restore();
}

function drawNativityManger(
  ctx: CanvasRenderingContext2D,
  cx: number,
  by: number,
  h: number,
  inkW: number
) {
  const w = h * 1.45;
  ctx.save();
  ctx.translate(cx, by);
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;

  ctx.fillStyle = '#78350F';
  ctx.beginPath();
  ctx.moveTo(-w * 0.38, 0);
  ctx.lineTo(w * 0.25, -h * 0.58);
  ctx.lineTo(w * 0.35, -h * 0.52);
  ctx.lineTo(-w * 0.26, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(w * 0.38, 0);
  ctx.lineTo(-w * 0.25, -h * 0.58);
  ctx.lineTo(-w * 0.35, -h * 0.52);
  ctx.lineTo(w * 0.26, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.ellipse(0, -h * 0.60, w * 0.44, h * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(254, 240, 138, 0.72)';
  ctx.beginPath();
  ctx.arc(-w * 0.16, -h * 0.76, h * 0.26, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFDF7';
  ctx.beginPath();
  ctx.ellipse(w * 0.06, -h * 0.66, w * 0.25, h * 0.16, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Golden cartoon halo & peaceful smiling baby face
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = Math.max(1.4, inkW * 0.75);
  ctx.beginPath();
  ctx.arc(-w * 0.16, -h * 0.80, h * 0.22, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.fillStyle = '#FED7AA';
  ctx.beginPath();
  ctx.arc(-w * 0.16, -h * 0.76, h * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(-w * 0.21, -h * 0.77, h * 0.035, 0.1, Math.PI - 0.1);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-w * 0.11, -h * 0.77, h * 0.035, 0.1, Math.PI - 0.1);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-w * 0.16, -h * 0.73, h * 0.04, 0.2, Math.PI - 0.2);
  ctx.stroke();
  ctx.restore();
}

function drawNativityMaryAndJoseph(
  ctx: CanvasRenderingContext2D,
  cx: number,
  by: number,
  h: number,
  inkW: number
) {
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.lineCap = 'round';

  const jx = cx - h * 0.42;
  // Joseph's warm robe + cel drapery fold
  ctx.fillStyle = '#92400E';
  ctx.beginPath();
  ctx.moveTo(jx - h * 0.19, by);
  ctx.quadraticCurveTo(jx - h * 0.16, by - h * 0.65, jx, by - h * 0.72);
  ctx.quadraticCurveTo(jx + h * 0.16, by - h * 0.65, jx + h * 0.19, by);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#B45309';
  ctx.beginPath();
  ctx.moveTo(jx - h * 0.03, by - h * 0.04);
  ctx.lineTo(jx + h * 0.02, by - h * 0.62);
  ctx.lineTo(jx + h * 0.14, by - h * 0.04);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#451A03';
  ctx.lineWidth = Math.max(2, inkW * 1.1);
  ctx.beginPath();
  ctx.moveTo(jx - h * 0.21, by);
  ctx.lineTo(jx - h * 0.23, by - h * 0.92);
  ctx.stroke();

  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.fillStyle = '#FDBA74';
  ctx.beginPath();
  ctx.arc(jx, by - h * 0.80, h * 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#573218';
  ctx.beginPath();
  ctx.arc(jx, by - h * 0.76, h * 0.09, 0, Math.PI);
  ctx.fill();
  // Joseph's friendly eyes, smile & rosy cheeks
  ctx.fillStyle = '#FB7185';
  ctx.beginPath();
  ctx.arc(jx - h * 0.065, by - h * 0.78, Math.max(1.2, h * 0.02), 0, Math.PI * 2);
  ctx.arc(jx + h * 0.065, by - h * 0.78, Math.max(1.2, h * 0.02), 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(jx - h * 0.038, by - h * 0.82, Math.max(1.1, h * 0.018), 0, Math.PI * 2);
  ctx.arc(jx + h * 0.038, by - h * 0.82, Math.max(1.1, h * 0.018), 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(jx, by - h * 0.78, h * 0.032, 0.2, Math.PI - 0.2);
  ctx.stroke();

  const mx = cx + h * 0.40;
  ctx.lineWidth = inkW;
  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.moveTo(mx - h * 0.17, by);
  ctx.quadraticCurveTo(mx - h * 0.14, by - h * 0.60, mx, by - h * 0.66);
  ctx.quadraticCurveTo(mx + h * 0.14, by - h * 0.60, mx + h * 0.17, by);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#3B82F6';
  ctx.beginPath();
  ctx.arc(mx, by - h * 0.75, h * 0.14, Math.PI * 0.9, Math.PI * 2.1);
  ctx.lineTo(mx + h * 0.16, by - h * 0.28);
  ctx.lineTo(mx - h * 0.16, by - h * 0.28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FED7AA';
  ctx.beginPath();
  ctx.arc(mx, by - h * 0.75, h * 0.10, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Mary's rosy cheeks, warm eyes & smile
  ctx.fillStyle = '#FB7185';
  ctx.beginPath();
  ctx.arc(mx - h * 0.055, by - h * 0.73, Math.max(1.1, h * 0.018), 0, Math.PI * 2);
  ctx.arc(mx + h * 0.055, by - h * 0.73, Math.max(1.1, h * 0.018), 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(mx - h * 0.035, by - h * 0.77, Math.max(1.1, h * 0.017), 0, Math.PI * 2);
  ctx.arc(mx + h * 0.035, by - h * 0.77, Math.max(1.1, h * 0.017), 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(mx, by - h * 0.73, h * 0.032, 0.2, Math.PI - 0.2);
  ctx.stroke();
  ctx.restore();
}

function drawNativityOxAndDonkey(
  ctx: CanvasRenderingContext2D,
  cx: number,
  by: number,
  h: number,
  inkW: number
) {
  ctx.save();
  ctx.translate(cx, by);
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.fillStyle = 'rgba(24, 10, 4, 0.24)';
  ctx.beginPath();
  ctx.ellipse(0, 0, h * 0.75, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ox with pale cartoon muzzle, closed inked horns & cute eyes
  ctx.fillStyle = '#9A3412';
  ctx.beginPath();
  ctx.ellipse(-h * 0.15, -h * 0.26, h * 0.42, h * 0.26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-h * 0.46, -h * 0.46, h * 0.17, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FEF3C7';
  ctx.beginPath();
  ctx.moveTo(-h * 0.56, -h * 0.58);
  ctx.quadraticCurveTo(-h * 0.68, -h * 0.74, -h * 0.52, -h * 0.76);
  ctx.quadraticCurveTo(-h * 0.52, -h * 0.64, -h * 0.48, -h * 0.60);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FDBA74';
  ctx.beginPath();
  ctx.ellipse(-h * 0.50, -h * 0.40, h * 0.12, h * 0.08, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-h * 0.48, -h * 0.50, Math.max(1.8, h * 0.032), 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(-h * 0.49, -h * 0.50, Math.max(1.0, h * 0.017), 0, Math.PI * 2);
  ctx.arc(-h * 0.54, -h * 0.40, Math.max(0.9, h * 0.014), 0, Math.PI * 2);
  ctx.fill();

  // Friendly donkey with long pink-lined ears, inked muzzle & cartoon eye
  ctx.fillStyle = '#94A3B8';
  ctx.beginPath();
  ctx.ellipse(h * 0.34, -h * 0.22, h * 0.30, h * 0.21, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(h * 0.20, -h * 0.64, h * 0.055, h * 0.17, -0.25, 0, Math.PI * 2);
  ctx.ellipse(h * 0.30, -h * 0.64, h * 0.055, h * 0.17, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FDA4AF';
  ctx.beginPath();
  ctx.ellipse(h * 0.20, -h * 0.64, h * 0.024, h * 0.10, -0.25, 0, Math.PI * 2);
  ctx.ellipse(h * 0.30, -h * 0.64, h * 0.024, h * 0.10, 0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#94A3B8';
  ctx.beginPath();
  ctx.arc(h * 0.22, -h * 0.44, h * 0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.ellipse(h * 0.16, -h * 0.40, h * 0.095, h * 0.065, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(h * 0.20, -h * 0.47, Math.max(1.8, h * 0.030), 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(h * 0.19, -h * 0.47, Math.max(1.0, h * 0.016), 0, Math.PI * 2);
  ctx.arc(h * 0.13, -h * 0.40, Math.max(0.9, h * 0.014), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawNativityShepherdAndSheep(
  ctx: CanvasRenderingContext2D,
  cx: number,
  by: number,
  h: number,
  inkW: number
) {
  ctx.save();
  ctx.translate(cx, by);
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.fillStyle = 'rgba(24, 10, 4, 0.24)';
  ctx.beginPath();
  ctx.ellipse(0, 0, h * 0.65, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#4D7C0F';
  ctx.beginPath();
  ctx.moveTo(-h * 0.34, 0);
  ctx.lineTo(-h * 0.24, -h * 0.68);
  ctx.lineTo(-h * 0.04, -h * 0.68);
  ctx.lineTo(h * 0.06, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#78350F';
  ctx.lineWidth = Math.max(2, inkW * 1.1);
  ctx.beginPath();
  ctx.moveTo(-h * 0.36, 0);
  ctx.lineTo(-h * 0.36, -h * 0.86);
  ctx.arc(-h * 0.30, -h * 0.86, h * 0.06, Math.PI, 0);
  ctx.stroke();

  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.fillStyle = '#FED7AA';
  ctx.beginPath();
  ctx.arc(-h * 0.14, -h * 0.78, h * 0.11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Shepherd's warm cartoon eyes, cheeks & smile
  ctx.fillStyle = '#FB7185';
  ctx.beginPath();
  ctx.arc(-h * 0.19, -h * 0.75, Math.max(1.0, h * 0.017), 0, Math.PI * 2);
  ctx.arc(-h * 0.09, -h * 0.75, Math.max(1.0, h * 0.017), 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(-h * 0.17, -h * 0.80, Math.max(1.0, h * 0.017), 0, Math.PI * 2);
  ctx.arc(-h * 0.11, -h * 0.80, Math.max(1.0, h * 0.017), 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(-h * 0.14, -h * 0.75, h * 0.032, 0.2, Math.PI - 0.2);
  ctx.stroke();

  ctx.lineWidth = inkW;
  ctx.fillStyle = '#FFFDF7';
  const puffs = [
    [h * 0.22, -h * 0.20, h * 0.14],
    [h * 0.34, -h * 0.24, h * 0.14],
    [h * 0.44, -h * 0.18, h * 0.13],
    [h * 0.32, -h * 0.13, h * 0.13],
  ];
  for (const [px, py, pr] of puffs) {
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  // Cute floppy lamb ears + dark face
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.ellipse(h * 0.07, -h * 0.20, h * 0.04, h * 0.07, 0.4, 0, Math.PI * 2);
  ctx.ellipse(h * 0.21, -h * 0.20, h * 0.04, h * 0.07, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(h * 0.14, -h * 0.22, h * 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Cute white cartoon eyes on the woolly lamb!
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(h * 0.12, -h * 0.24, Math.max(1.2, h * 0.019), 0, Math.PI * 2);
  ctx.arc(h * 0.16, -h * 0.24, Math.max(1.2, h * 0.019), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

interface GiftSlot {
  stepIndex: number;
  u: number;
  v: number;
  hFrac: number;
  style: GiftStyle;
}

const GIFT_SLOTS: GiftSlot[] = [
  { stepIndex: 1, u: 0.148, v: 0.798, hFrac: 0.072, style: 'red' },
  { stepIndex: 4, u: 0.262, v: 0.798, hFrac: 0.070, style: 'green' },
  { stepIndex: 4, u: 0.104, v: 0.812, hFrac: 0.078, style: 'gold' },

  { stepIndex: 6, u: 0.203, v: 0.816, hFrac: 0.075, style: 'blue' },
  { stepIndex: 6, u: 0.305, v: 0.816, hFrac: 0.074, style: 'striped' },
  { stepIndex: 11, u: 0.155, v: 0.832, hFrac: 0.072, style: 'green' },
  { stepIndex: 11, u: 0.252, v: 0.832, hFrac: 0.076, style: 'red' },

  { stepIndex: 15, u: 0.203, v: 0.852, hFrac: 0.068, style: 'gold' },
  { stepIndex: 15, u: 0.116, v: 0.848, hFrac: 0.065, style: 'striped' },
  { stepIndex: 17, u: 0.288, v: 0.850, hFrac: 0.068, style: 'blue' },
  { stepIndex: 17, u: 0.203, v: 0.768, hFrac: 0.056, style: 'red' },
];

function drawProgressiveGiftMountain(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  stepAnims: number[],
  t: number,
  done: boolean,
  sprites?: SantaSprites
) {
  const { dx, dy, drawW, drawH } = rect;
  for (let i = 0; i < GIFT_SLOTS.length; i++) {
    const slot = GIFT_SLOTS[i];
    const anim = stepAnims[slot.stepIndex] ?? 0;
    if (anim <= 0.01) continue;

    const sc = easeOutBack(anim);
    const px = dx + slot.u * drawW;
    const py = dy + slot.v * drawH;
    const bounce = done ? Math.abs(Math.sin(t * 4.5 + i * 0.9)) * 4 : 0;
    const giftSprite = sprites ? getGiftSprite(sprites, slot.style) : null;

    ctx.save();
    if (giftSprite) {
      const gh = drawH * slot.hFrac * 1.24 * sc;
      const gw = gh * giftSprite.aspect;
      ctx.globalAlpha = Math.min(1, anim * 1.25);
      ctx.fillStyle = 'rgba(24, 10, 4, 0.28)';
      ctx.beginPath();
      ctx.ellipse(px, py + 1, gw * 0.42, Math.max(3, gh * 0.08), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.translate(px, py - bounce);
      ctx.drawImage(giftSprite.canvas, -gw / 2, -gh, gw, gh);
    } else {
      const gh = drawH * slot.hFrac * sc;
      ctx.fillStyle = 'rgba(24, 10, 4, 0.28)';
      ctx.beginPath();
      ctx.ellipse(px, py + 1, gh * 0.56, Math.max(3, gh * 0.10), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.translate(px, py - bounce);
      drawCartoonGiftBox(ctx, gh * 1.15, gh, slot.style);
    }
    ctx.restore();
  }
}

function drawCartoonGiftBox(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  style: GiftStyle
) {
  const palette: Record<GiftStyle, { box: string; lid: string; ribbon: string; dots?: string }> = {
    red: { box: '#DC2626', lid: '#EF4444', ribbon: '#FACC15' },
    green: { box: '#15803D', lid: '#16A34A', ribbon: '#DC2626', dots: '#FEF08A' },
    blue: { box: '#1D4ED8', lid: '#2563EB', ribbon: '#FDE047' },
    gold: { box: '#D97706', lid: '#F59E0B', ribbon: '#B91C1C' },
    striped: { box: '#FFFDF7', lid: '#F8FAFC', ribbon: '#16A34A', dots: '#DC2626' },
  };
  const p = palette[style];
  const inkW = Math.max(1.5, h * 0.055);

  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.lineJoin = 'round';

  ctx.fillStyle = p.box;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h * 0.82, w, h * 0.82, 3);
  ctx.fill();
  ctx.stroke();

  if (style === 'striped' && p.dots) {
    ctx.fillStyle = p.dots;
    ctx.fillRect(-w * 0.36, -h * 0.78, w * 0.14, h * 0.74);
    ctx.fillRect(w * 0.22, -h * 0.78, w * 0.14, h * 0.74);
  } else if (style === 'green' && p.dots) {
    ctx.fillStyle = p.dots;
    ctx.beginPath();
    ctx.arc(-w * 0.28, -h * 0.45, w * 0.06, 0, Math.PI * 2);
    ctx.arc(w * 0.28, -h * 0.26, w * 0.06, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cel gloss highlight on gift box side & lid
  ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
  ctx.fillRect(-w * 0.44, -h * 0.76, w * 0.10, h * 0.70);

  ctx.fillStyle = p.ribbon;
  ctx.fillRect(-w * 0.12, -h * 0.82, w * 0.24, h * 0.82);
  ctx.strokeRect(-w * 0.12, -h * 0.82, w * 0.24, h * 0.82);

  ctx.fillStyle = p.lid;
  ctx.beginPath();
  ctx.roundRect(-w * 0.54, -h, w * 1.08, h * 0.25, 3);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = p.ribbon;
  ctx.fillRect(-w * 0.12, -h, w * 0.24, h * 0.25);
  ctx.strokeRect(-w * 0.12, -h, w * 0.24, h * 0.25);

  // Flowing comic ribbon tails
  ctx.beginPath();
  ctx.moveTo(-w * 0.04, -h * 1.0);
  ctx.quadraticCurveTo(-w * 0.24, -h * 0.90, -w * 0.30, -h * 0.76);
  ctx.moveTo(w * 0.04, -h * 1.0);
  ctx.quadraticCurveTo(w * 0.24, -h * 0.90, w * 0.30, -h * 0.76);
  ctx.stroke();

  ctx.fillStyle = p.ribbon;
  ctx.beginPath();
  ctx.ellipse(-w * 0.18, -h * 1.08, w * 0.18, h * 0.13, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(w * 0.18, -h * 1.08, w * 0.18, h * 0.13, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -h * 1.03, w * 0.09, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawWorkshopFloorExtras(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  stepAnims: number[],
  t: number,
  stormBlend: number,
  done: boolean,
  sprites?: SantaSprites
) {
  const { dx, dy, drawW, drawH } = rect;
  const inkW = Math.max(1.7, drawH * 0.0033);

  const horseAnim = stepAnims[8] ?? 0;
  if (horseAnim > 0.01) {
    const sc = easeOutBack(horseAnim);
    const hx = dx + 0.392 * drawW;
    const hy = dy + 0.868 * drawH;
    const rock =
      stormBlend > 0.25
        ? Math.sin(t * 16) * 0.045
        : Math.sin(t * (done ? 3.4 : 1.55)) * (done ? 0.065 : 0.032);

    if (sprites?.rockingHorse) {
      const hh = drawH * 0.152 * sc;
      const hw = hh * sprites.rockingHorse.aspect;
      ctx.save();
      ctx.globalAlpha = Math.min(1, horseAnim * 1.25);
      ctx.fillStyle = 'rgba(24, 10, 4, 0.26)';
      ctx.beginPath();
      ctx.ellipse(hx, hy + 2, hw * 0.42, Math.max(3.5, hh * 0.06), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.translate(hx, hy);
      ctx.rotate(rock);
      ctx.drawImage(sprites.rockingHorse.canvas, -hw / 2, -hh, hw, hh);
      ctx.restore();
    } else {
      const hh = drawH * 0.132 * sc;
      const hw = hh * 1.15;

      ctx.save();
      ctx.fillStyle = 'rgba(24, 10, 4, 0.26)';
      ctx.beginPath();
      ctx.ellipse(hx, hy + 2, hw * 0.45, Math.max(3.5, hh * 0.07), 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.translate(hx, hy);
      ctx.rotate(rock);
      ctx.strokeStyle = INK;
      ctx.lineWidth = inkW;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      ctx.strokeStyle = '#B91C1C';
    ctx.lineWidth = Math.max(3, hh * 0.065);
    ctx.beginPath();
    ctx.arc(0, -hh * 0.65, hh * 0.68, Math.PI * 0.26, Math.PI * 0.74);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;
    ctx.fillStyle = '#F5E6C8';
    ctx.beginPath();
    ctx.moveTo(-hw * 0.22, -hh * 0.40);
    ctx.lineTo(-hw * 0.30, -hh * 0.06);
    ctx.lineTo(-hw * 0.18, -hh * 0.06);
    ctx.lineTo(-hw * 0.10, -hh * 0.40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(hw * 0.14, -hh * 0.40);
    ctx.lineTo(hw * 0.26, -hh * 0.06);
    ctx.lineTo(hw * 0.36, -hh * 0.06);
    ctx.lineTo(hw * 0.24, -hh * 0.40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.ellipse(0, -hh * 0.48, hw * 0.32, hh * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Red saddle + golden trim
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.ellipse(0, -hh * 0.56, hw * 0.15, hh * 0.10, 0, 0, Math.PI);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, -hh * 0.55, hw * 0.11, hh * 0.07, 0, 0, Math.PI);
    ctx.stroke();

    // Flowing horse mane tufts along neck
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;
    ctx.fillStyle = '#B45309';
    ctx.beginPath();
    ctx.moveTo(-hw * 0.15, -hh * 0.52);
    ctx.quadraticCurveTo(-hw * 0.12, -hh * 0.72, -hw * 0.25, -hh * 0.88);
    ctx.lineTo(-hw * 0.33, -hh * 0.86);
    ctx.lineTo(-hw * 0.22, -hh * 0.50);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.moveTo(-hw * 0.16, -hh * 0.52);
    ctx.lineTo(-hw * 0.34, -hh * 0.90);
    ctx.lineTo(-hw * 0.48, -hh * 0.76);
    ctx.lineTo(-hw * 0.40, -hh * 0.66);
    ctx.lineTo(-hw * 0.28, -hh * 0.68);
    ctx.lineTo(-hw * 0.22, -hh * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Tail + horse ear
    ctx.fillStyle = '#B45309';
    ctx.beginPath();
    ctx.ellipse(hw * 0.34, -hh * 0.44, hw * 0.09, hh * 0.14, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-hw * 0.32, -hh * 0.86, hh * 0.055, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Expressive cartoon horse eye, bridle strap, rosy cheek & happy smile
    ctx.strokeStyle = '#DC2626';
    ctx.lineWidth = Math.max(1.4, inkW * 0.85);
    ctx.beginPath();
    ctx.moveTo(-hw * 0.42, -hh * 0.72);
    ctx.lineTo(-hw * 0.26, -hh * 0.77);
    ctx.moveTo(-hw * 0.27, -hh * 0.68);
    ctx.lineTo(-hw * 0.08, -hh * 0.54);
    ctx.stroke();

    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-hw * 0.36, -hh * 0.78, Math.max(2.4, hh * 0.045), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-hw * 0.37, -hh * 0.78, Math.max(1.3, hh * 0.025), 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-hw * 0.44, -hh * 0.73, Math.max(1.2, hh * 0.02), 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(-hw * 0.41, -hh * 0.70, hh * 0.05, 0.2, Math.PI * 0.9);
    ctx.stroke();
    ctx.restore();
    }
  }

  const nutAnim = stepAnims[10] ?? 0;
  if (nutAnim > 0.01) {
    const sc = easeOutBack(nutAnim);
    if (sprites?.nutcrackerGlobe) {
      const nx = dx + 0.562 * drawW;
      const ny = dy + 0.818 * drawH;
      const nh = drawH * 0.145 * sc;
      const nw = nh * sprites.nutcrackerGlobe.aspect;

      ctx.save();
      ctx.globalAlpha = Math.min(1, nutAnim * 1.25);
      ctx.fillStyle = 'rgba(24, 10, 4, 0.28)';
      ctx.beginPath();
      ctx.ellipse(nx, ny + 1, nw * 0.44, Math.max(3.5, nh * 0.065), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.drawImage(sprites.nutcrackerGlobe.canvas, nx - nw / 2, ny - nh, nw, nh);

      // Animated snow glints drifting softly inside the painted snow globe dome
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      for (let f = 0; f < 3; f++) {
        const fx = nx + nw * (0.20 + f * 0.06) + Math.sin(t * 2.1 + f * 2) * 1.8;
        const fy = ny - nh * (0.34 - (f % 2) * 0.08) + ((t * 7 + f * 4) % 9) - 4;
        ctx.beginPath();
        ctx.arc(fx, fy, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      return;
    }

    const nx = dx + 0.558 * drawW;
    const ny = dy + 0.818 * drawH;
    const nh = drawH * 0.115 * sc;
    const nw = nh * 0.42;

    ctx.save();
    ctx.translate(nx, ny);
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    ctx.fillStyle = 'rgba(24, 10, 4, 0.28)';
    ctx.beginPath();
    ctx.ellipse(nw * 0.3, 1, nw * 1.1, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rounded wooden pedestal & boots with gold trim
    ctx.fillStyle = '#78350F';
    ctx.beginPath();
    ctx.roundRect(-nw * 0.54, -nh * 0.09, nw * 1.08, nh * 0.09, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.roundRect(-nw * 0.31, -nh * 0.24, nw * 0.26, nh * 0.15, 3);
    ctx.roundRect(nw * 0.05, -nh * 0.24, nw * 0.26, nh * 0.15, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1E40AF';
    ctx.beginPath();
    ctx.roundRect(-nw * 0.30, -nh * 0.36, nw * 0.60, nh * 0.14, 2);
    ctx.fill();
    ctx.stroke();

    // Red soldier jacket + black belt + golden buckle
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.roundRect(-nw * 0.36, -nh * 0.62, nw * 0.72, nh * 0.28, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1E293B';
    ctx.fillRect(-nw * 0.36, -nh * 0.41, nw * 0.72, nh * 0.06);
    ctx.strokeRect(-nw * 0.36, -nh * 0.41, nw * 0.72, nh * 0.06);
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.roundRect(-nw * 0.11, -nh * 0.42, nw * 0.22, nh * 0.08, 2);
    ctx.fill();
    ctx.stroke();

    // Gold buttons & shoulder epaulettes
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(0, -nh * 0.54, nw * 0.06, 0, Math.PI * 2);
    ctx.arc(0, -nh * 0.46, nw * 0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-nw * 0.36, -nh * 0.59, nw * 0.09, 0, Math.PI * 2);
    ctx.arc(nw * 0.36, -nh * 0.59, nw * 0.09, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FED7AA';
    ctx.beginPath();
    ctx.roundRect(-nw * 0.26, -nh * 0.80, nw * 0.52, nh * 0.19, 4);
    ctx.fill();
    ctx.stroke();
    // Rosy cartoon cheeks, bright eyes & round nose
    ctx.fillStyle = '#FB7185';
    ctx.beginPath();
    ctx.arc(-nw * 0.17, -nh * 0.70, nw * 0.06, 0, Math.PI * 2);
    ctx.arc(nw * 0.17, -nh * 0.70, nw * 0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-nw * 0.10, -nh * 0.75, nw * 0.075, 0, Math.PI * 2);
    ctx.arc(nw * 0.10, -nh * 0.75, nw * 0.075, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-nw * 0.10, -nh * 0.75, nw * 0.038, 0, Math.PI * 2);
    ctx.arc(nw * 0.10, -nh * 0.75, nw * 0.038, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F97316';
    ctx.beginPath();
    ctx.arc(0, -nh * 0.71, nw * 0.055, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Curly Hanna-Barbera mustache & beard
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.moveTo(-nw * 0.20, -nh * 0.66);
    ctx.lineTo(0, -nh * 0.56);
    ctx.lineTo(nw * 0.20, -nh * 0.66);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(-nw * 0.12, -nh * 0.68, nw * 0.13, nh * 0.03, -0.25, 0, Math.PI * 2);
    ctx.ellipse(nw * 0.12, -nh * 0.68, nw * 0.13, nh * 0.03, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tall soldier hat with cream fur cuff & gold star emblem
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.roundRect(-nw * 0.30, -nh, nw * 0.60, nh * 0.22, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.roundRect(-nw * 0.32, -nh * 0.83, nw * 0.64, nh * 0.05, 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(0, -nh * 0.91, nw * 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Snow globe with curved cartoon glass sheen
    const gx = nw * 0.95;
    const gr = nh * 0.22;
    ctx.fillStyle = '#92400E';
    ctx.beginPath();
    ctx.roundRect(gx - gr * 0.85, -gr * 0.55, gr * 1.7, gr * 0.55, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#DBEAFE';
    ctx.beginPath();
    ctx.arc(gx, -gr * 1.35, gr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#15803D';
    ctx.beginPath();
    ctx.moveTo(gx, -gr * 1.95);
    ctx.lineTo(gx - gr * 0.45, -gr * 0.85);
    ctx.lineTo(gx + gr * 0.45, -gr * 0.85);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(gx - gr * 0.3, -gr * 1.5 + Math.sin(t * 2.5) * 2, 1.5, 0, Math.PI * 2);
    ctx.arc(gx + gr * 0.28, -gr * 1.2 + Math.cos(t * 2.2) * 2, 1.5, 0, Math.PI * 2);
    ctx.fill();
    // Curved cel reflection on glass dome
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(gx, -gr * 1.35, gr * 0.72, Math.PI * 1.1, Math.PI * 1.48);
    ctx.stroke();

    ctx.restore();
  }
}

function drawHearthCushionAndKitten(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  anim: number,
  t: number,
  stormBlend: number,
  kittenSprite: ProcessedSprite | null = null
) {
  const sc = easeOutBack(anim);
  const kx = rect.dx + 0.785 * rect.drawW;
  const ky = rect.dy + 0.908 * rect.drawH;

  if (kittenSprite) {
    const kh = rect.drawH * 0.112 * sc;
    const kw = kh * kittenSprite.aspect;
    const breathe = stormBlend > 0.35 ? 1 : 1 + Math.sin(t * 2.1) * 0.022;
    const shakeX = stormBlend > 0.35 ? Math.sin(t * 26) * 2.2 : 0;

    ctx.save();
    ctx.globalAlpha = Math.min(1, anim * 1.25);
    ctx.fillStyle = 'rgba(24, 10, 4, 0.30)';
    ctx.beginPath();
    ctx.ellipse(kx, ky + 1, kw * 0.44, Math.max(4, kh * 0.08), 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(kx + shakeX, ky);
    ctx.scale(1 / breathe, breathe);
    ctx.drawImage(kittenSprite.canvas, -kw / 2, -kh, kw, kh);

    if (stormBlend > 0.35) {
      ctx.font = `800 ${Math.max(15, Math.round(kh * 0.28))}px "Outfit", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FEF08A';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.2;
      ctx.strokeText('!', 0, -kh - 6);
      ctx.fillText('!', 0, -kh - 6);
    }
    ctx.restore();
    return;
  }

  const cw = rect.drawW * 0.088 * sc;
  const ch = rect.drawH * 0.044 * sc;
  const inkW = Math.max(1.7, rect.drawH * 0.0033);
  const breathe = 1 + Math.sin(t * 2.2) * 0.025;

  ctx.save();
  ctx.translate(kx, ky);
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  ctx.fillStyle = 'rgba(24, 10, 4, 0.30)';
  ctx.beginPath();
  ctx.ellipse(0, 3, cw * 0.62, ch * 0.62, 0, 0, Math.PI * 2);
  ctx.fill();

  // Golden tassels on velvet hearth cushion
  ctx.fillStyle = '#FACC15';
  [[-cw * 0.56, ch * 0.16], [cw * 0.56, ch * 0.16]].forEach(([tx, ty]) => {
    ctx.beginPath();
    ctx.arc(tx, ty, Math.max(2.6, ch * 0.12), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });

  ctx.fillStyle = '#B91C1C';
  ctx.beginPath();
  ctx.ellipse(0, 0, cw * 0.58, ch * 0.54, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(0, -1, cw * 0.45, ch * 0.40, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.scale(1 / breathe, breathe);
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;

  // Curled bushy tabby tail + pale cream tip
  ctx.fillStyle = '#EA580C';
  ctx.beginPath();
  ctx.ellipse(cw * 0.16, -ch * 0.05, cw * 0.28, ch * 0.20, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FEF3C7';
  ctx.beginPath();
  ctx.arc(cw * 0.38, ch * 0.02, ch * 0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cozy tabby kitten loaf + stripes
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.ellipse(cw * 0.04, -ch * 0.35, cw * 0.29, ch * 0.48, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#C2410C';
  ctx.lineWidth = Math.max(1.4, inkW * 0.9);
  [-0.04, 0.06, 0.16].forEach((ox) => {
    ctx.beginPath();
    ctx.moveTo(cw * ox, -ch * 0.78);
    ctx.quadraticCurveTo(cw * (ox + 0.04), -ch * 0.52, cw * ox, -ch * 0.36);
    ctx.stroke();
  });

  // Kitten head
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.fillStyle = '#FB923C';
  ctx.beginPath();
  ctx.arc(-cw * 0.18, -ch * 0.42, ch * 0.38, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Ears + pink inner ear triangles
  ctx.beginPath();
  ctx.moveTo(-cw * 0.29, -ch * 0.68);
  ctx.lineTo(-cw * 0.26, -ch * 1.00);
  ctx.lineTo(-cw * 0.15, -ch * 0.78);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FDA4AF';
  ctx.beginPath();
  ctx.moveTo(-cw * 0.27, -ch * 0.72);
  ctx.lineTo(-cw * 0.25, -ch * 0.90);
  ctx.lineTo(-cw * 0.18, -ch * 0.76);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#FB923C';
  ctx.beginPath();
  ctx.moveTo(-cw * 0.14, -ch * 0.78);
  ctx.lineTo(-cw * 0.05, -ch * 0.98);
  ctx.lineTo(-cw * 0.03, -ch * 0.65);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FDA4AF';
  ctx.beginPath();
  ctx.moveTo(-cw * 0.12, -ch * 0.74);
  ctx.lineTo(-cw * 0.06, -ch * 0.89);
  ctx.lineTo(-cw * 0.05, -ch * 0.69);
  ctx.closePath();
  ctx.fill();

  // Tom & Jerry cream muzzle cheek puffs + pink nose + cute whiskers
  ctx.fillStyle = '#FFFBEB';
  ctx.beginPath();
  ctx.ellipse(-cw * 0.21, -ch * 0.26, ch * 0.14, ch * 0.10, 0, 0, Math.PI * 2);
  ctx.ellipse(-cw * 0.14, -ch * 0.26, ch * 0.14, ch * 0.10, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#F472B6';
  ctx.beginPath();
  ctx.arc(-cw * 0.175, -ch * 0.30, Math.max(1.8, ch * 0.07), 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-cw * 0.28, -ch * 0.28);
  ctx.lineTo(-cw * 0.42, -ch * 0.32);
  ctx.moveTo(-cw * 0.28, -ch * 0.23);
  ctx.lineTo(-cw * 0.42, -ch * 0.21);
  ctx.moveTo(-cw * 0.07, -ch * 0.28);
  ctx.lineTo(cw * 0.07, -ch * 0.32);
  ctx.moveTo(-cw * 0.07, -ch * 0.23);
  ctx.lineTo(cw * 0.07, -ch * 0.21);
  ctx.stroke();

  // Startled wide cartoon eyes vs peaceful sleeping eyes
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  if (stormBlend > 0.35) {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-cw * 0.24, -ch * 0.44, 3.6, 0, Math.PI * 2);
    ctx.arc(-cw * 0.11, -ch * 0.44, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-cw * 0.24, -ch * 0.44, 1.8, 0, Math.PI * 2);
    ctx.arc(-cw * 0.11, -ch * 0.44, 1.8, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(-cw * 0.24, -ch * 0.42, 3.2, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-cw * 0.11, -ch * 0.42, 3.2, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }

  ctx.restore();
  ctx.restore();
}

const CUSTOM_TREE_SPOTS: { u: number; v: number }[] = [
  { u: 0.203, v: 0.50 },
  { u: 0.148, v: 0.59 },
  { u: 0.258, v: 0.59 },
  { u: 0.172, v: 0.40 },
  { u: 0.236, v: 0.40 },
  { u: 0.203, v: 0.29 },
  { u: 0.125, v: 0.68 },
  { u: 0.280, v: 0.68 },
];

function drawCustomTreeOrnaments(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  items: CustomCreature[],
  imgMap: Map<string, HTMLImageElement>,
  showNames: boolean,
  t: number,
  stormBlend: number,
  theme: SantaTheme = 'haardvuur'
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

    ctx.strokeStyle = theme === 'winternacht' ? '#E2E8F0' : '#FDE047';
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
  done: boolean,
  theme: SantaTheme = 'haardvuur'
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
    ctx.fillStyle =
      theme === 'winternacht' ? 'rgba(12, 18, 38, 0.32)' : 'rgba(24, 12, 5, 0.28)';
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

  const reachCycle = isQuiet ? Math.sin(stateTimer * 3.4) : 0;
  const tiptoeLift = isQuiet ? Math.max(0, reachCycle) * (drawH * 0.036) : 0;
  const stretchY = isQuiet ? 1 + reachCycle * 0.028 : 1;
  const stretchX = 1 / stretchY;
  const gentleTilt = isQuiet ? -0.025 + Math.sin(stateTimer * 3.4) * 0.032 : 0;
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
    carriedGiftStyle: GiftStyle | null;
    carriedGiftSprite?: ProcessedSprite | null;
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
    carriedGiftStyle,
    carriedGiftSprite,
    noiseStatus,
    t,
  } = p;
  const drawH = targetHeight;
  const drawW = drawH * sprite.aspect;
  const startledJump = noiseStatus === 'te-luid' ? Math.abs(Math.sin(t * 14)) * (drawH * 0.065) : 0;
  const startledShake = noiseStatus === 'te-luid' ? Math.sin(t * 36) * 3.5 : 0;
  const strideTilt = isMoving
    ? Math.sin(walkPhase) * 0.06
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

  if (carriedGiftStyle && noiseStatus === 'stil') {
    ctx.save();
    ctx.translate(drawW * 0.24, -drawH * 0.36);
    if (carriedGiftSprite) {
      const gh = drawH * 0.235;
      const gw = gh * carriedGiftSprite.aspect;
      ctx.drawImage(carriedGiftSprite.canvas, -gw / 2, -gh * 0.85, gw, gh);
    } else {
      drawCartoonGiftBox(ctx, drawH * 0.24, drawH * 0.21, carriedGiftStyle);
    }
    ctx.restore();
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
