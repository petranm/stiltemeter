import React, { useEffect, useRef } from 'react';
import { CustomCreature, ENVIRONMENT_LIMITS, NoiseStatus, SantaTheme } from '../types/aquarium';
import {
  getStageRect,
  loadCartoonSprite,
  ProcessedSprite,
  StageRect,
} from '../utils/spriteLoader';

import santaBgBareUrl from '../assets/images/bg_santa_workshop_bare_1796998852185.jpg';
import santaWalkUrl from '../assets/images/sprite_santa_walk_1796994313220.jpg';
import santaDecorateUrl from '../assets/images/sprite_santa_decorate_1796998860479.jpg';
import santaBumpUrl from '../assets/images/sprite_santa_bump_1796994313449.jpg';
import santaPeekUrl from '../assets/images/sprite_santa_peek_1796994314630.jpg';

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
    notice: 'Het haardvuur straalt extra warm en een gezellig kerstkleed ligt op de vloer!',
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

interface SantaSprites {
  walk: ProcessedSprite | null;
  decorate: ProcessedSprite | null;
  bump: ProcessedSprite | null;
  peek: ProcessedSprite | null;
}

type GiftStyle = 'red' | 'green' | 'blue' | 'gold' | 'striped';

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
  const bgBareImgRef = useRef<HTMLImageElement | null>(null);
  const customImgsRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const spritesRef = useRef<SantaSprites>({
    walk: null,
    decorate: null,
    bump: null,
    peek: null,
  });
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
    u: 0.48,
    targetU: 0.338,
    facing: -1 as 1 | -1,
    scale: 1,
    stateTimer: 0,
    walkPhase: 0,
    carryingGiftStyle: null as GiftStyle | null,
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

  // Preload the cozy hand-painted Santa workshop background + the 4 Hanna-Barbera Santa cel sprites
  useEffect(() => {
    const bareImg = new Image();
    bareImg.src = santaBgBareUrl;
    bgBareImgRef.current = bareImg;

    let cancelled = false;
    Promise.all([
      loadCartoonSprite(santaWalkUrl),
      loadCartoonSprite(santaDecorateUrl),
      loadCartoonSprite(santaBumpUrl),
      loadCartoonSprite(santaPeekUrl),
    ]).then(([walk, decorate, bump, peek]) => {
      if (cancelled) return;
      spritesRef.current = { walk, decorate, bump, peek };
    });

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
      s.state === 'peeking_corner';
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

  // Trigger walk-to-screen + nose bump via button
  const lastApproachSignalRef = useRef(approachSignal);
  useEffect(() => {
    if (approachSignal === lastApproachSignalRef.current) return;
    lastApproachSignalRef.current = approachSignal;

    const s = santaRef.current;
    s.state = 'approaching_screen';
    s.stateTimer = 0;
    s.carryingGiftStyle = null;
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
    s.carryingGiftStyle = null;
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

      // 1. Cozy Hand-Painted Santa Workshop Background (with bare pine tree ready to decorate)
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

      // 1b. Subtle background theme mood wash (Winternacht / Kaarslicht)
      if (activeTheme === 'winternacht') {
        const nightGrad = ctx.createLinearGradient(0, 0, 0, h);
        nightGrad.addColorStop(0, 'rgba(15, 29, 68, 0.34)');
        nightGrad.addColorStop(1, 'rgba(12, 22, 52, 0.22)');
        ctx.fillStyle = nightGrad;
        ctx.fillRect(0, 0, w, h);
      } else if (activeTheme === 'kaarslicht') {
        const candleBg = ctx.createLinearGradient(0, 0, 0, h);
        candleBg.addColorStop(0, 'rgba(120, 48, 12, 0.20)');
        candleBg.addColorStop(1, 'rgba(168, 72, 14, 0.14)');
        ctx.fillStyle = candleBg;
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Live Falling Snow in Window + Dancing Hearth Embers & Glow
      drawWorkshopAtmosphereAndFire(
        ctx,
        w,
        h,
        rect,
        t,
        snowRef.current,
        dt * motionScale,
        step1Anim,
        coziness,
        stormBlend,
        done,
        activeTheme
      );

      // 3. Woven Cozy Floor Rug (Step 1 — flat beneath Santa & toys!)
      if (step1Anim > 0.01) {
        drawWovenHolidayRug(ctx, rect, step1Anim);
      }

      // 4. Workbench Additions: Glowing Brass Lantern (Step 4) & Steaming Cocoa + Cookies (Step 8)
      drawWorkbenchCozyProps(ctx, rect, stepAnims, t * motionScale, stormBlend, done);

      // 5. Progressive Christmas Tree Ornaments, Lights Turning On 1-by-1, Garlands & Piek!
      drawProgressiveChristmasTree(
        ctx,
        rect,
        stepAnims,
        t * motionScale,
        stormBlend,
        warnBlend,
        done
      );

      // 6. Custom Student Tree Ornaments hanging gently on the tree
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

      // 7. Progressive 6-Stage Hand-Inked Kerststalletje (Nativity Stable) on the Warm Oak Floor!
      drawProgressiveNativityStable(ctx, rect, stepAnims, t * motionScale, stormBlend, done);

      // 8. Growing Multi-Tier Mountain of Hand-Inked Wrapped Presents under the Tree!
      drawProgressiveGiftMountain(ctx, rect, stepAnims, t * motionScale, done);

      // 9. Cozy Floor Extras: Wooden Rocking Horse (Step 9) & Nutcracker + Snow Globe (Step 11)
      drawWorkshopFloorExtras(ctx, rect, stepAnims, t * motionScale, stormBlend, done);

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
      const sprites = spritesRef.current;

      if (isQuiet) {
        santa.stateTimer += dt * motionScale;
        santa.nextSpecialCooldown -= dt * motionScale;

        switch (santa.state) {
          case 'walking_to_bench': {
            santa.targetU = 0.535;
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
                santa.carryingGiftStyle = null;
                santa.decorateSparkleDone = false;
                santa.state = 'walking_to_tree';
              } else {
                const styles: GiftStyle[] = ['red', 'green', 'blue', 'gold', 'striped'];
                santa.carryingGiftStyle = styles[Math.floor(Math.random() * styles.length)];
                santa.state = 'carrying_to_pile';
              }
              santa.nextTripIsDecorate = !santa.nextTripIsDecorate;
              santa.stateTimer = 0;
            }
            break;
          }

          case 'walking_to_tree': {
            santa.targetU = 0.338;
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
              const sx = rect.dx + rect.drawW * 0.25;
              const sy = rect.dy + rect.drawH * 0.46;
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
            santa.targetU = 0.325;
            const du = santa.targetU - santa.u;
            santa.facing = du >= 0 ? 1 : -1;
            const speed = 0.115 * dt * motionScale;
            if (Math.abs(du) <= speed + 0.01) {
              santa.u = santa.targetU;
              spawnSparkles(sparklesRef.current, rect.dx + rect.drawW * 0.24, floorY - 22, 10);
              santa.carryingGiftStyle = null;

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
        const treeStandX = rect.dx + rect.drawW * 0.338;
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
          carriedGiftStyle: santa.carryingGiftStyle,
          noiseStatus: status,
          t,
        });
      }

      // 13. Foreground Cozy Velvet Cushion & Sleeping Workshop Kitten by the Hearth (Step 14)
      const kittenAnim = stepAnims[13] ?? 0;
      if (kittenAnim > 0.01) {
        drawHearthCushionAndKitten(ctx, rect, kittenAnim, t * motionScale, stormBlend);
      }

      // 14. Theme-Unified Cozy Atmosphere Wash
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
 * Hand-Inked Hanna-Barbera Cel-Style Progressive Workshop Props & Helpers
 * ============================================================================ */

function easeOutBack(x: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const clamped = Math.max(0, Math.min(1, x));
  return 1 + c3 * Math.pow(clamped - 1, 3) + c1 * Math.pow(clamped - 1, 2);
}

/**
 * Live falling snow clipped inside the snowy window panes of bg_santa_workshop_bare +
 * dancing warm hearth light & animated flame tongues over the brick fireplace!
 */
function drawWorkshopAtmosphereAndFire(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rect: StageRect,
  t: number,
  snow: SnowParticle[],
  dt: number,
  step1Anim: number,
  coziness: number,
  stormBlend: number,
  done: boolean,
  theme: SantaTheme
) {
  // 1. Live falling snow clipped cleanly inside the painted wooden window panes
  const winX = rect.dx + rect.drawW * 0.398;
  const winY = rect.dy + rect.drawH * 0.158;
  const winW = rect.drawW * 0.216;
  const winH = rect.drawH * 0.330;
  const snowSpeed = theme === 'winternacht' ? 1.55 : theme === 'kaarslicht' ? 0.75 : 1;

  ctx.save();
  ctx.beginPath();
  ctx.rect(winX, winY, winW, winH);
  ctx.clip();
  if (theme === 'winternacht') {
    ctx.fillStyle = 'rgba(15, 35, 85, 0.32)';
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
    moonGrad.addColorStop(0, `rgba(186, 230, 253, ${0.24 * (1 - stormBlend * 0.8)})`);
    moonGrad.addColorStop(0.55, `rgba(147, 197, 253, ${0.10 * (1 - stormBlend * 0.8)})`);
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

  // 2. Live flame shimmer + floating hearth embers + cozy warm spill at the brick fireplace (u: 0.905, v: 0.70)
  const fx = rect.dx + rect.drawW * 0.905;
  const fy = rect.dy + rect.drawH * 0.72;
  const fireStrength = (0.38 + step1Anim * 0.62) * (1 - stormBlend * 0.45);
  const flicker = 1 + Math.sin(t * 10.5) * 0.08 + Math.cos(t * 16.2) * 0.05;

  const hearthGlow = ctx.createRadialGradient(
    fx,
    fy - rect.drawH * 0.05,
    4,
    fx,
    fy - rect.drawH * 0.04,
    rect.drawH * 0.28 * flicker
  );
  hearthGlow.addColorStop(0, `rgba(254, 240, 138, ${0.42 * fireStrength})`);
  hearthGlow.addColorStop(0.45, `rgba(249, 115, 22, ${0.24 * fireStrength})`);
  hearthGlow.addColorStop(1, 'rgba(249, 115, 22, 0)');
  ctx.fillStyle = hearthGlow;
  ctx.beginPath();
  ctx.arc(fx, fy - rect.drawH * 0.04, rect.drawH * 0.28 * flicker, 0, Math.PI * 2);
  ctx.fill();

  // Rising golden embers inside the brick hearth
  if (step1Anim > 0.05) {
    ctx.save();
    for (let i = 0; i < 6; i++) {
      const cycle = (t * 0.55 + i * 0.17) % 1;
      const ex = fx + Math.sin(t * 3.2 + i * 2.1) * (rect.drawW * 0.022);
      const ey = fy - cycle * (rect.drawH * 0.14);
      const ea = (1 - cycle) * 0.78 * step1Anim * (1 - stormBlend * 0.7);
      ctx.globalAlpha = ea;
      ctx.fillStyle = i % 2 === 0 ? '#FEF08A' : '#FB923C';
      ctx.beginPath();
      ctx.arc(ex, ey, Math.max(1.4, rect.drawH * 0.0032), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Broad warm firelight spill across the oak floor once Step 1 unlocks
  if (step1Anim > 0.02) {
    const spillStrength =
      (0.11 + coziness * 0.09) * step1Anim * (1 - stormBlend * 0.7) * (done ? 1.25 : 1);
    const floorGlow = ctx.createRadialGradient(
      fx - rect.drawW * 0.05,
      fy + rect.drawH * 0.05,
      10,
      fx - rect.drawW * 0.14,
      fy + rect.drawH * 0.06,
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
 * Step 1: Hand-inked woven festive oval holiday rug lying cleanly on the floorboards.
 */
function drawWovenHolidayRug(ctx: CanvasRenderingContext2D, rect: StageRect, anim: number) {
  const sc = easeOutBack(anim);
  const rx = rect.dx + 0.515 * rect.drawW;
  const ry = rect.dy + 0.878 * rect.drawH;
  const rw = rect.drawW * 0.165 * sc;
  const rh = rect.drawH * 0.068 * sc;
  const inkW = Math.max(1.8, rect.drawH * 0.0036);

  ctx.save();
  ctx.globalAlpha = Math.min(1, anim * 1.3);
  ctx.translate(rx, ry);

  // Soft rug drop shadow
  ctx.fillStyle = 'rgba(24, 10, 4, 0.24)';
  ctx.beginPath();
  ctx.ellipse(0, 4, rw * 1.02, rh * 1.04, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cream braided outer border
  ctx.fillStyle = '#F5E6C8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.beginPath();
  ctx.ellipse(0, 0, rw, rh, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Forest green woven band
  ctx.fillStyle = '#1D5B34';
  ctx.beginPath();
  ctx.ellipse(0, 0, rw * 0.86, rh * 0.83, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Warm crimson woven center
  ctx.fillStyle = '#B91C1C';
  ctx.beginPath();
  ctx.ellipse(0, 0, rw * 0.69, rh * 0.64, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Golden stitched diamond motif inside
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = Math.max(1.4, inkW * 0.72);
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.ellipse(0, 0, rw * 0.50, rh * 0.44, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Center warm gold star medallion
  ctx.fillStyle = '#FDE047';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(0, 0, rw * 0.14, rh * 0.18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

/**
 * Step 4 (Brass lantern) & Step 8 (Cocoa mug & gingerbread cookies) placed cleanly
 * on the open center surface of the wooden workbench.
 */
function drawWorkbenchCozyProps(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  stepAnims: number[],
  t: number,
  stormBlend: number,
  done: boolean
) {
  const { dx, dy, drawW, drawH } = rect;
  const calmGlow = Math.max(0.25, 1 - stormBlend * 0.65);
  const inkW = Math.max(1.6, drawH * 0.0032);

  // Step 4 (index 3): Vintage Brass Candle Lantern on open workbench spot (u: 0.525, v: 0.562)
  const lanternAnim = stepAnims[3] ?? 0;
  if (lanternAnim > 0.01) {
    const sc = easeOutBack(lanternAnim);
    const lx = dx + 0.525 * drawW;
    const ly = dy + 0.562 * drawH;
    const lh = drawH * 0.095 * sc;
    const lw = lh * 0.62;
    const flicker = 0.92 + Math.sin(t * 7.8) * 0.08;

    const haloR = drawH * 0.13 * flicker;
    const glow = ctx.createRadialGradient(lx, ly - lh * 0.46, 2, lx, ly - lh * 0.46, haloR);
    glow.addColorStop(0, `rgba(254, 240, 138, ${0.55 * lanternAnim * calmGlow * (done ? 1.2 : 1)})`);
    glow.addColorStop(0.5, `rgba(251, 191, 36, ${0.20 * lanternAnim * calmGlow})`);
    glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lx, ly - lh * 0.46, haloR, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(lx, ly);
    ctx.fillStyle = 'rgba(24, 10, 4, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 1, lw * 0.62, Math.max(2.5, lh * 0.07), 0, 0, Math.PI * 2);
    ctx.fill();

    // Carrying ring
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;
    ctx.beginPath();
    ctx.arc(0, -lh * 0.95, lw * 0.20, 0, Math.PI * 2);
    ctx.stroke();

    // Warm glass window body
    ctx.fillStyle = '#FEF3C7';
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;
    ctx.beginPath();
    ctx.roundRect(-lw * 0.42, -lh * 0.72, lw * 0.84, lh * 0.58, 3);
    ctx.fill();
    ctx.stroke();

    // Inner candle + glowing flame
    ctx.fillStyle = '#FFFBEB';
    ctx.fillRect(-lw * 0.12, -lh * 0.44, lw * 0.24, lh * 0.28);
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.ellipse(0, -lh * 0.52, lw * 0.11 * flicker, lh * 0.11 * flicker, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FEF9C3';
    ctx.beginPath();
    ctx.ellipse(0, -lh * 0.51, lw * 0.055, lh * 0.06, 0, 0, Math.PI * 2);
    ctx.fill();

    // Brass base & peaked cap
    ctx.fillStyle = '#D97706';
    ctx.beginPath();
    ctx.roundRect(-lw * 0.52, -lh * 0.14, lw * 1.04, lh * 0.14, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(-lw * 0.55, -lh * 0.72);
    ctx.lineTo(0, -lh * 0.90);
    ctx.lineTo(lw * 0.55, -lh * 0.72);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Mullion bar
    ctx.beginPath();
    ctx.moveTo(0, -lh * 0.72);
    ctx.lineTo(0, -lh * 0.14);
    ctx.stroke();
    ctx.restore();
  }

  // Step 8 (index 7): Wooden Cocoa Tray with whipped-cream mug & gingerbread cookies (u: 0.482, v: 0.568)
  const cocoaAnim = stepAnims[7] ?? 0;
  if (cocoaAnim > 0.01) {
    const sc = easeOutBack(cocoaAnim);
    const cx = dx + 0.480 * drawW;
    const cy = dy + 0.568 * drawH;
    const ch = drawH * 0.068 * sc;
    const cw = ch * 1.45;

    ctx.save();
    ctx.translate(cx, cy);

    // Tray shadow
    ctx.fillStyle = 'rgba(24, 10, 4, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 1, cw * 0.52, Math.max(2, ch * 0.10), 0, 0, Math.PI * 2);
    ctx.fill();

    // Small plate / coaster
    ctx.fillStyle = '#FDE68A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;
    ctx.beginPath();
    ctx.ellipse(0, -ch * 0.06, cw * 0.48, ch * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Gingerbread cookie beside the mug
    ctx.fillStyle = '#B45309';
    ctx.beginPath();
    ctx.ellipse(cw * 0.22, -ch * 0.18, cw * 0.14, ch * 0.16, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.arc(cw * 0.22, -ch * 0.18, cw * 0.035, 0, Math.PI * 2);
    ctx.fill();

    // Festive red Christmas mug
    const mugW = cw * 0.34;
    const mugH = ch * 0.62;
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;
    ctx.beginPath();
    ctx.arc(-cw * 0.02, -mugH * 0.55, mugW * 0.36, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();

    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.roundRect(-cw * 0.34, -mugH - ch * 0.08, mugW, mugH, 4);
    ctx.fill();
    ctx.stroke();

    // Whipped cream swirl
    ctx.fillStyle = '#FFFBEB';
    ctx.beginPath();
    ctx.ellipse(-cw * 0.17, -mugH - ch * 0.10, mugW * 0.44, ch * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Gentle animated warm steam curls
    if (stormBlend < 0.6) {
      ctx.strokeStyle = `rgba(255, 251, 235, ${0.65 * cocoaAnim})`;
      ctx.lineWidth = Math.max(1.2, inkW * 0.75);
      for (let s = 0; s < 2; s++) {
        const phase = (t * 0.9 + s * 0.5) % 1;
        const sx = -cw * 0.22 + s * (cw * 0.10) + Math.sin(t * 3 + s * 2) * 2.5;
        const sy = -mugH - ch * 0.25 - phase * ch * 0.55;
        ctx.globalAlpha = (1 - phase) * 0.7;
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

// Mapped accurately to the bare Christmas tree silhouette in bg_santa_workshop_bare (center u: 0.203, v: 0.11..0.75)
const TREE_ORNAMENTS: TreeOrnamentDef[] = [
  // Step 2 (index 1): First glossy crimson baubles
  { stepIndex: 1, u: 0.145, v: 0.640, sizeFrac: 0.040, kind: 'bauble-red' },
  { stepIndex: 1, u: 0.262, v: 0.648, sizeFrac: 0.040, kind: 'bauble-red' },
  { stepIndex: 1, u: 0.203, v: 0.575, sizeFrac: 0.038, kind: 'bauble-red' },

  // Step 7 (index 6): Royal blue star baubles
  { stepIndex: 6, u: 0.140, v: 0.525, sizeFrac: 0.038, kind: 'bauble-blue' },
  { stepIndex: 6, u: 0.268, v: 0.538, sizeFrac: 0.038, kind: 'bauble-blue' },
  { stepIndex: 6, u: 0.200, v: 0.455, sizeFrac: 0.037, kind: 'bauble-blue' },
  { stepIndex: 6, u: 0.115, v: 0.690, sizeFrac: 0.038, kind: 'bauble-red' },

  // Step 12 (index 11): Upper golden & crimson baubles
  { stepIndex: 11, u: 0.165, v: 0.395, sizeFrac: 0.035, kind: 'bauble-gold' },
  { stepIndex: 11, u: 0.242, v: 0.402, sizeFrac: 0.035, kind: 'bauble-red' },
  { stepIndex: 11, u: 0.203, v: 0.305, sizeFrac: 0.034, kind: 'bauble-blue' },
  { stepIndex: 11, u: 0.294, v: 0.682, sizeFrac: 0.038, kind: 'bauble-gold' },

  // Step 16 (index 15): Candy canes & gleaming golden bells!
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
  // Tier 1 — Step 3 (index 2)
  { stepIndex: 2, subDelay: 0.0, u: 0.105, v: 0.680, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },
  { stepIndex: 2, subDelay: 0.12, u: 0.152, v: 0.700, color: '#FDBA74', glow: 'rgba(251, 146, 60, 0.82)' },
  { stepIndex: 2, subDelay: 0.24, u: 0.203, v: 0.704, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.85)' },
  { stepIndex: 2, subDelay: 0.36, u: 0.256, v: 0.692, color: '#FCA5A5', glow: 'rgba(248, 113, 113, 0.82)' },
  { stepIndex: 2, subDelay: 0.48, u: 0.304, v: 0.672, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },

  // Tier 2 — Step 8 (index 7)
  { stepIndex: 7, subDelay: 0.0, u: 0.122, v: 0.562, color: '#FDE047', glow: 'rgba(250, 204, 21, 0.85)' },
  { stepIndex: 7, subDelay: 0.12, u: 0.162, v: 0.582, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.85)' },
  { stepIndex: 7, subDelay: 0.24, u: 0.204, v: 0.584, color: '#FDBA74', glow: 'rgba(251, 146, 60, 0.82)' },
  { stepIndex: 7, subDelay: 0.36, u: 0.246, v: 0.570, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },
  { stepIndex: 7, subDelay: 0.48, u: 0.284, v: 0.548, color: '#86EFAC', glow: 'rgba(74, 222, 128, 0.80)' },

  // Tier 3 — Step 12 (index 11)
  { stepIndex: 11, subDelay: 0.0, u: 0.144, v: 0.448, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },
  { stepIndex: 11, subDelay: 0.12, u: 0.184, v: 0.464, color: '#FCA5A5', glow: 'rgba(248, 113, 113, 0.82)' },
  { stepIndex: 11, subDelay: 0.24, u: 0.224, v: 0.458, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.85)' },
  { stepIndex: 11, subDelay: 0.36, u: 0.262, v: 0.438, color: '#FDBA74', glow: 'rgba(251, 146, 60, 0.82)' },

  // Tier 4 & Crown — Step 16 (index 15)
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
  done: boolean
) {
  const { dx, dy, drawW, drawH } = rect;
  const calmGlow = Math.max(0.22, 1 - stormBlend * 0.72 - warnBlend * 0.22);

  let unlockedTotal = 0;
  for (let i = 0; i < stepAnims.length; i++) unlockedTotal += stepAnims[i];

  // Warm ambient holiday radiance emanating from the tree as lights & ornaments accumulate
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

  // Draped golden braided garlands (Step 5 lower, Step 12 mid, Step 16 upper)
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

  // Dark pine fairy-light wire arcs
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

  // Hand-inked cel-shaded ornaments hanging gently from pine branches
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

    // Golden hanging loop
    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.72);
    ctx.lineTo(0, -size * 0.44);
    ctx.stroke();

    // Soft branch shadow behind ornament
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

  // Step 18 (index 17): Dutch Golden-and-Ruby Glass PIEK crowning the pine treetop!
  const piekAnim = stepAnims[17] ?? 0;
  if (piekAnim > 0.01) {
    const px = dx + 0.203 * drawW;
    const py = dy + 0.114 * drawH;
    const sc = easeOutBack(piekAnim);
    const ph = drawH * 0.112 * sc;

    const glowR = drawH * 0.13 * (0.9 + Math.sin(t * 3.5) * 0.1);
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
    drawDutchGoldenPiek(ctx, ph);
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
  const inkW = Math.max(1.4, size * 0.08);

  // Brass cap
  ctx.fillStyle = '#F59E0B';
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.beginPath();
  ctx.roundRect(-r * 0.34, -r * 1.18, r * 0.68, r * 0.32, 2);
  ctx.fill();
  ctx.stroke();

  // Glass globe base
  const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
  grad.addColorStop(0, highlight);
  grad.addColorStop(0.32, color);
  grad.addColorStop(1, shade);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (hasStarBand) {
    ctx.fillStyle = '#FDE047';
    drawFourPointStar(ctx, 0, r * 0.04, r * 0.34);
  }

  // Crisp cel specular shine
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.beginPath();
  ctx.ellipse(-r * 0.34, -r * 0.32, r * 0.18, r * 0.28, -0.5, 0, Math.PI * 2);
  ctx.fill();
}

function drawCartoonCandyCane(ctx: CanvasRenderingContext2D, size: number) {
  const h = size * 0.92;
  const w = h * 0.48;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Outer ink outline
  ctx.strokeStyle = INK;
  ctx.lineWidth = w * 0.44;
  ctx.beginPath();
  ctx.moveTo(w * 0.15, h * 0.42);
  ctx.lineTo(w * 0.15, -h * 0.16);
  ctx.arc(-w * 0.10, -h * 0.16, w * 0.25, 0, Math.PI, true);
  ctx.stroke();

  // Cream-white candy body
  ctx.strokeStyle = '#FFFDF7';
  ctx.lineWidth = w * 0.30;
  ctx.stroke();

  // Red diagonal peppermint stripes
  ctx.strokeStyle = '#DC2626';
  ctx.lineWidth = w * 0.26;
  ctx.setLineDash([h * 0.12, h * 0.12]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

function drawCartoonBell(ctx: CanvasRenderingContext2D, size: number) {
  const h = size * 0.85;
  const w = h * 0.82;
  const inkW = Math.max(1.4, size * 0.075);

  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;

  // Clapper ball
  ctx.fillStyle = '#B45309';
  ctx.beginPath();
  ctx.arc(0, h * 0.34, w * 0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Bell body
  const bellGrad = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
  bellGrad.addColorStop(0, '#D97706');
  bellGrad.addColorStop(0.35, '#FEF08A');
  bellGrad.addColorStop(0.75, '#FACC15');
  bellGrad.addColorStop(1, '#B45309');
  ctx.fillStyle = bellGrad;
  ctx.beginPath();
  ctx.moveTo(-w * 0.24, -h * 0.34);
  ctx.bezierCurveTo(-w * 0.30, 0, -w * 0.48, h * 0.22, -w * 0.48, h * 0.28);
  ctx.lineTo(w * 0.48, h * 0.28);
  ctx.bezierCurveTo(w * 0.48, h * 0.22, w * 0.30, 0, w * 0.24, -h * 0.34);
  ctx.arc(0, -h * 0.34, w * 0.24, 0, Math.PI, true);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cute festive red ribbon bow at the top
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.ellipse(-w * 0.18, -h * 0.42, w * 0.16, h * 0.10, -0.3, 0, Math.PI * 2);
  ctx.ellipse(w * 0.18, -h * 0.42, w * 0.16, h * 0.10, 0.3, 0, Math.PI * 2);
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

  // Flared base collar slipping over pine tip
  ctx.fillStyle = '#D97706';
  ctx.beginPath();
  ctx.moveTo(-pw * 0.32, 0);
  ctx.lineTo(-pw * 0.20, -ph * 0.22);
  ctx.lineTo(pw * 0.20, -ph * 0.22);
  ctx.lineTo(pw * 0.32, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Tapered golden spire needle above the bulb
  const spireGrad = ctx.createLinearGradient(-pw * 0.2, 0, pw * 0.2, 0);
  spireGrad.addColorStop(0, '#F59E0B');
  spireGrad.addColorStop(0.4, '#FEF9C3');
  spireGrad.addColorStop(1, '#B45309');
  ctx.fillStyle = spireGrad;
  ctx.beginPath();
  ctx.moveTo(-pw * 0.22, -ph * 0.48);
  ctx.quadraticCurveTo(-pw * 0.06, -ph * 0.72, 0, -ph);
  ctx.quadraticCurveTo(pw * 0.06, -ph * 0.72, pw * 0.22, -ph * 0.48);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Middle ornate ruby & gold reflector sphere
  const orbGrad = ctx.createRadialGradient(-pw * 0.14, -ph * 0.38, 2, 0, -ph * 0.34, pw * 0.50);
  orbGrad.addColorStop(0, '#FEF08A');
  orbGrad.addColorStop(0.35, '#FACC15');
  orbGrad.addColorStop(0.85, '#DC2626');
  orbGrad.addColorStop(1, '#7F1D1D');
  ctx.fillStyle = orbGrad;
  ctx.beginPath();
  ctx.ellipse(0, -ph * 0.34, pw * 0.46, ph * 0.17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Bright star gleam inside the reflector indent
  ctx.fillStyle = '#FFFBEB';
  drawFourPointStar(ctx, 0, -ph * 0.34, pw * 0.22);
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
 * 6-stage progressive hand-inked Hanna-Barbera Kerststalletje (Nativity Stable)
 * built piece-by-piece on the oak floor at (u: 0.665, v: 0.805)!
 */
function drawProgressiveNativityStable(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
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

  if (sStable <= 0.01) return;

  const { dx, dy, drawW, drawH } = rect;
  const calmGlow = Math.max(0.22, 1 - stormBlend * 0.68);
  const cx = dx + 0.668 * drawW;
  const baseY = dy + 0.806 * drawH;
  const stableH = drawH * 0.215 * easeOutBack(sStable);
  const stableW = stableH * 1.25;
  const inkW = Math.max(1.8, drawH * 0.0034);

  ctx.save();
  // Grounded contact shadow
  ctx.fillStyle = 'rgba(24, 10, 4, 0.30)';
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 2, stableW * 0.56, Math.max(5, stableH * 0.08), 0, 0, Math.PI * 2);
  ctx.fill();

  // 1. Back wall plank interior & timber posts
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.lineJoin = 'round';

  // Dark warm interior back wall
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

  // Horizontal wooden plank seams
  ctx.strokeStyle = 'rgba(28, 12, 4, 0.55)';
  ctx.lineWidth = 1.2;
  for (let row = 1; row <= 3; row++) {
    const py = baseY - (stableH * 0.55 * row) / 4;
    ctx.beginPath();
    ctx.moveTo(cx - stableW * 0.42, py);
    ctx.lineTo(cx + stableW * 0.42, py);
    ctx.stroke();
  }

  // Golden straw floor bed inside stable
  ctx.fillStyle = '#EAB308';
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  ctx.beginPath();
  ctx.ellipse(cx, baseY - 2, stableW * 0.44, stableH * 0.065, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Warm golden manger radiance inside once Baby Jesus arrives (Step 10)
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

  // 2. Mary & Joseph standing warmly inside beside the manger (Step 13)
  if (sMJ > 0.01) {
    const sc = easeOutBack(sMJ);
    drawNativityMaryAndJoseph(ctx, cx, baseY - stableH * 0.04, stableH * 0.52 * sc, inkW);
  }

  // 3. Baby Jesus in glowing wooden manger (Step 10)
  if (sManger > 0.01) {
    const sc = easeOutBack(sManger);
    drawNativityManger(ctx, cx, baseY + stableH * 0.01, stableH * 0.30 * sc, inkW);
  }

  // Front wooden timber corner posts + cross beam framing the scene
  ctx.fillStyle = '#78350F';
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;
  const postW = stableW * 0.07;
  ctx.fillRect(cx - stableW * 0.46, baseY - stableH * 0.62, postW, stableH * 0.62);
  ctx.strokeRect(cx - stableW * 0.46, baseY - stableH * 0.62, postW, stableH * 0.62);
  ctx.fillRect(cx + stableW * 0.39, baseY - stableH * 0.62, postW, stableH * 0.62);
  ctx.strokeRect(cx + stableW * 0.39, baseY - stableH * 0.62, postW, stableH * 0.62);

  // Pitched golden-thatch straw roof with timber fascia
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

  // Warm brown roof beam trim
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

  // 4. Gentle Ox & Donkey resting beside the stable (Step 15)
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

  // 5. Shepherd & Sheep on the left + Star of Bethlehem beaming overhead (Step 17)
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

    // Soft golden beam shining straight down onto the manger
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

  // Crossed wooden X-legs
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

  // Golden hay cradle
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.ellipse(0, -h * 0.60, w * 0.44, h * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Swaddled Baby Jesus + warm golden halo
  ctx.fillStyle = 'rgba(254, 240, 138, 0.72)';
  ctx.beginPath();
  ctx.arc(-w * 0.16, -h * 0.76, h * 0.26, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFDF7';
  ctx.beginPath();
  ctx.ellipse(w * 0.06, -h * 0.66, w * 0.25, h * 0.16, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FED7AA';
  ctx.beginPath();
  ctx.arc(-w * 0.16, -h * 0.76, h * 0.16, 0, Math.PI * 2);
  ctx.fill();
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

  // Joseph (left side, warm brown cloak + staff)
  const jx = cx - h * 0.42;
  ctx.fillStyle = '#92400E';
  ctx.beginPath();
  ctx.moveTo(jx - h * 0.19, by);
  ctx.quadraticCurveTo(jx - h * 0.16, by - h * 0.65, jx, by - h * 0.72);
  ctx.quadraticCurveTo(jx + h * 0.16, by - h * 0.65, jx + h * 0.19, by);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Staff
  ctx.strokeStyle = '#451A03';
  ctx.lineWidth = Math.max(2, inkW * 1.1);
  ctx.beginPath();
  ctx.moveTo(jx - h * 0.21, by);
  ctx.lineTo(jx - h * 0.23, by - h * 0.92);
  ctx.stroke();

  // Joseph head + beard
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

  // Mary (right side, soft blue veil & ivory gown)
  const mx = cx + h * 0.40;
  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.moveTo(mx - h * 0.17, by);
  ctx.quadraticCurveTo(mx - h * 0.14, by - h * 0.60, mx, by - h * 0.66);
  ctx.quadraticCurveTo(mx + h * 0.14, by - h * 0.60, mx + h * 0.17, by);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Mary blue cloak & head veil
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

  // Shadow
  ctx.fillStyle = 'rgba(24, 10, 4, 0.24)';
  ctx.beginPath();
  ctx.ellipse(0, 0, h * 0.75, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Gentle brown resting Ox
  ctx.fillStyle = '#9A3412';
  ctx.beginPath();
  ctx.ellipse(-h * 0.15, -h * 0.26, h * 0.42, h * 0.26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Ox head + horns
  ctx.beginPath();
  ctx.arc(-h * 0.46, -h * 0.46, h * 0.17, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FEF3C7';
  ctx.beginPath();
  ctx.arc(-h * 0.56, -h * 0.62, h * 0.08, 0.4, Math.PI * 1.4);
  ctx.stroke();

  // Friendly grey Donkey sitting beside
  ctx.fillStyle = '#94A3B8';
  ctx.beginPath();
  ctx.ellipse(h * 0.34, -h * 0.22, h * 0.30, h * 0.21, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Donkey long ears + head
  ctx.beginPath();
  ctx.ellipse(h * 0.20, -h * 0.64, h * 0.05, h * 0.17, -0.25, 0, Math.PI * 2);
  ctx.ellipse(h * 0.30, -h * 0.64, h * 0.05, h * 0.17, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(h * 0.22, -h * 0.44, h * 0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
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

  ctx.fillStyle = 'rgba(24, 10, 4, 0.24)';
  ctx.beginPath();
  ctx.ellipse(0, 0, h * 0.65, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Shepherd in warm olive tunic + crook
  ctx.fillStyle = '#4D7C0F';
  ctx.beginPath();
  ctx.moveTo(-h * 0.34, 0);
  ctx.lineTo(-h * 0.24, -h * 0.68);
  ctx.lineTo(-h * 0.04, -h * 0.68);
  ctx.lineTo(h * 0.06, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Shepherd's crook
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

  // Fluffy white sheep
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
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(h * 0.14, -h * 0.22, h * 0.08, 0, Math.PI * 2);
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

// Growing mountain of wrapped presents tucked around the tree stand in bg_santa_workshop_bare (u: 0.203, v: 0.78..0.855)
const GIFT_SLOTS: GiftSlot[] = [
  // Base back row
  { stepIndex: 1, u: 0.148, v: 0.798, hFrac: 0.072, style: 'red' },
  { stepIndex: 4, u: 0.262, v: 0.798, hFrac: 0.070, style: 'green' },
  { stepIndex: 4, u: 0.104, v: 0.812, hFrac: 0.078, style: 'gold' },

  // Mid row hugging the cross stand
  { stepIndex: 6, u: 0.203, v: 0.816, hFrac: 0.075, style: 'blue' },
  { stepIndex: 6, u: 0.305, v: 0.816, hFrac: 0.074, style: 'striped' },
  { stepIndex: 11, u: 0.155, v: 0.832, hFrac: 0.072, style: 'green' },
  { stepIndex: 11, u: 0.252, v: 0.832, hFrac: 0.076, style: 'red' },

  // Front stacked crowning presents (Steps 16 & 18)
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
  done: boolean
) {
  const { dx, dy, drawW, drawH } = rect;
  for (let i = 0; i < GIFT_SLOTS.length; i++) {
    const slot = GIFT_SLOTS[i];
    const anim = stepAnims[slot.stepIndex] ?? 0;
    if (anim <= 0.01) continue;

    const sc = easeOutBack(anim);
    const px = dx + slot.u * drawW;
    const py = dy + slot.v * drawH;
    const gh = drawH * slot.hFrac * sc;
    const bounce = done ? Math.abs(Math.sin(t * 4.5 + i * 0.9)) * 4 : 0;

    ctx.save();
    ctx.fillStyle = 'rgba(24, 10, 4, 0.28)';
    ctx.beginPath();
    ctx.ellipse(px, py + 1, gh * 0.56, Math.max(3, gh * 0.10), 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(px, py - bounce);
    drawCartoonGiftBox(ctx, gh * 1.15, gh, slot.style);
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

  // Main box body (drawn upward from y = 0)
  ctx.fillStyle = p.box;
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h * 0.82, w, h * 0.82, 3);
  ctx.fill();
  ctx.stroke();

  // Pattern accent (stripes or polka dots)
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

  // Vertical ribbon
  ctx.fillStyle = p.ribbon;
  ctx.fillRect(-w * 0.12, -h * 0.82, w * 0.24, h * 0.82);
  ctx.strokeRect(-w * 0.12, -h * 0.82, w * 0.24, h * 0.82);

  // Overhanging box lid
  ctx.fillStyle = p.lid;
  ctx.beginPath();
  ctx.roundRect(-w * 0.54, -h, w * 1.08, h * 0.25, 3);
  ctx.fill();
  ctx.stroke();

  // Lid ribbon band
  ctx.fillStyle = p.ribbon;
  ctx.fillRect(-w * 0.12, -h, w * 0.24, h * 0.25);
  ctx.strokeRect(-w * 0.12, -h, w * 0.24, h * 0.25);

  // Fluffy cartoon ribbon bow loops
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

/**
 * Cozy Floor Additions:
 * - Step 9 (index 8): Painted wooden rocking horse beside the rug
 * - Step 11 (index 10): Toy Nutcracker soldier & snow globe beside the stable
 */
function drawWorkshopFloorExtras(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  stepAnims: number[],
  t: number,
  stormBlend: number,
  done: boolean
) {
  const { dx, dy, drawW, drawH } = rect;
  const inkW = Math.max(1.7, drawH * 0.0033);

  // Step 9 (index 8): Painted wooden rocking horse at (u: 0.392, v: 0.868)
  const horseAnim = stepAnims[8] ?? 0;
  if (horseAnim > 0.01) {
    const sc = easeOutBack(horseAnim);
    const hx = dx + 0.392 * drawW;
    const hy = dy + 0.868 * drawH;
    const hh = drawH * 0.132 * sc;
    const hw = hh * 1.15;
    const rock =
      stormBlend > 0.25
        ? Math.sin(t * 16) * 0.05
        : Math.sin(t * (done ? 3.8 : 1.7)) * (done ? 0.075 : 0.038);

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

    // Curved cherry-red wooden rocker blades
    ctx.strokeStyle = '#B91C1C';
    ctx.lineWidth = Math.max(3, hh * 0.065);
    ctx.beginPath();
    ctx.arc(0, -hh * 0.65, hh * 0.68, Math.PI * 0.26, Math.PI * 0.74);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Wooden legs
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

    // Horse body
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.ellipse(0, -hh * 0.48, hw * 0.32, hh * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Festive red saddle
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.ellipse(0, -hh * 0.56, hw * 0.14, hh * 0.09, 0, 0, Math.PI);
    ctx.fill();
    ctx.stroke();

    // Horse neck & head (facing left)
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

    // Warm chestnut mane & tail
    ctx.fillStyle = '#B45309';
    ctx.beginPath();
    ctx.ellipse(hw * 0.34, -hh * 0.44, hw * 0.09, hh * 0.14, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-hw * 0.32, -hh * 0.82, hh * 0.05, 0, Math.PI * 2);
    ctx.fill();

    // Eye
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-hw * 0.37, -hh * 0.78, Math.max(1.4, hh * 0.025), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Step 11 (index 10): Toy Soldier Nutcracker & Sparkling Snow Globe (u: 0.562, v: 0.818)
  const nutAnim = stepAnims[10] ?? 0;
  if (nutAnim > 0.01) {
    const sc = easeOutBack(nutAnim);
    const nx = dx + 0.558 * drawW;
    const ny = dy + 0.818 * drawH;
    const nh = drawH * 0.115 * sc;
    const nw = nh * 0.42;

    ctx.save();
    ctx.translate(nx, ny);
    ctx.strokeStyle = INK;
    ctx.lineWidth = inkW;

    // Shadow
    ctx.fillStyle = 'rgba(24, 10, 4, 0.28)';
    ctx.beginPath();
    ctx.ellipse(nw * 0.3, 1, nw * 1.1, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Nutcracker stand
    ctx.fillStyle = '#78350F';
    ctx.fillRect(-nw * 0.52, -nh * 0.09, nw * 1.04, nh * 0.09);
    ctx.strokeRect(-nw * 0.52, -nh * 0.09, nw * 1.04, nh * 0.09);

    // Blue trousers + black boots
    ctx.fillStyle = '#1E40AF';
    ctx.fillRect(-nw * 0.30, -nh * 0.34, nw * 0.60, nh * 0.25);
    ctx.strokeRect(-nw * 0.30, -nh * 0.34, nw * 0.60, nh * 0.25);

    // Red coat + gold buttons
    ctx.fillStyle = '#DC2626';
    ctx.fillRect(-nw * 0.36, -nh * 0.62, nw * 0.72, nh * 0.28);
    ctx.strokeRect(-nw * 0.36, -nh * 0.62, nw * 0.72, nh * 0.28);

    // Head + beard
    ctx.fillStyle = '#FED7AA';
    ctx.fillRect(-nw * 0.26, -nh * 0.80, nw * 0.52, nh * 0.18);
    ctx.strokeRect(-nw * 0.26, -nh * 0.80, nw * 0.52, nh * 0.18);
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.moveTo(-nw * 0.20, -nh * 0.66);
    ctx.lineTo(0, -nh * 0.56);
    ctx.lineTo(nw * 0.20, -nh * 0.66);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Tall royal shako hat
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(-nw * 0.30, -nh, nw * 0.60, nh * 0.22);
    ctx.strokeRect(-nw * 0.30, -nh, nw * 0.60, nh * 0.22);
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(0, -nh * 0.90, nw * 0.08, 0, Math.PI * 2);
    ctx.fill();

    // Glass Snow Globe right next to Nutcracker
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

    // Tiny green tree inside snow globe
    ctx.fillStyle = '#15803D';
    ctx.beginPath();
    ctx.moveTo(gx, -gr * 1.95);
    ctx.lineTo(gx - gr * 0.45, -gr * 0.85);
    ctx.lineTo(gx + gr * 0.45, -gr * 0.85);
    ctx.closePath();
    ctx.fill();

    // Shimmering snow specks inside globe
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(gx - gr * 0.3, -gr * 1.5 + Math.sin(t * 2.5) * 2, 1.5, 0, Math.PI * 2);
    ctx.arc(gx + gr * 0.28, -gr * 1.2 + Math.cos(t * 2.2) * 2, 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

/**
 * Step 14 (index 13): Soft plush red cushion & curled-up purring workshop kitten near the fire!
 */
function drawHearthCushionAndKitten(
  ctx: CanvasRenderingContext2D,
  rect: StageRect,
  anim: number,
  t: number,
  stormBlend: number
) {
  const sc = easeOutBack(anim);
  const kx = rect.dx + 0.785 * rect.drawW;
  const ky = rect.dy + 0.902 * rect.drawH;
  const cw = rect.drawW * 0.088 * sc;
  const ch = rect.drawH * 0.044 * sc;
  const inkW = Math.max(1.7, rect.drawH * 0.0033);
  const breathe = 1 + Math.sin(t * 2.2) * 0.025;

  ctx.save();
  ctx.translate(kx, ky);
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;

  // Cushion shadow
  ctx.fillStyle = 'rgba(24, 10, 4, 0.30)';
  ctx.beginPath();
  ctx.ellipse(0, 3, cw * 0.62, ch * 0.62, 0, 0, Math.PI * 2);
  ctx.fill();

  // Velvet floor cushion
  ctx.fillStyle = '#B91C1C';
  ctx.beginPath();
  ctx.ellipse(0, 0, cw * 0.58, ch * 0.54, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Gold piping seam
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(0, -1, cw * 0.45, ch * 0.40, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Curled-up warm ginger workshop kitten sleeping peacefully
  ctx.save();
  ctx.scale(1 / breathe, breathe);
  ctx.strokeStyle = INK;
  ctx.lineWidth = inkW;

  // Curled tail
  ctx.fillStyle = '#EA580C';
  ctx.beginPath();
  ctx.ellipse(cw * 0.16, -ch * 0.05, cw * 0.28, ch * 0.20, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Warm curled body
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.ellipse(cw * 0.04, -ch * 0.35, cw * 0.29, ch * 0.48, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Kitten head resting on paws
  ctx.fillStyle = '#FB923C';
  ctx.beginPath();
  ctx.arc(-cw * 0.18, -ch * 0.42, ch * 0.38, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Pointed triangular ears
  ctx.beginPath();
  ctx.moveTo(-cw * 0.29, -ch * 0.68);
  ctx.lineTo(-cw * 0.26, -ch * 1.00);
  ctx.lineTo(-cw * 0.15, -ch * 0.78);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-cw * 0.14, -ch * 0.78);
  ctx.lineTo(-cw * 0.05, -ch * 0.98);
  ctx.lineTo(-cw * 0.03, -ch * 0.65);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cute closed peaceful eyes (or wide awake if too loud!)
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  if (stormBlend > 0.35) {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-cw * 0.24, -ch * 0.42, 2.2, 0, Math.PI * 2);
    ctx.arc(-cw * 0.11, -ch * 0.42, 2.2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(-cw * 0.24, -ch * 0.42, 3, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-cw * 0.11, -ch * 0.42, 3, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }

  ctx.restore();
  ctx.restore();
}

// Centered cleanly on the bare pine tree at u ≈ 0.203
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
    carriedGiftStyle: GiftStyle | null;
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

  // If Santa is carrying a freshly wrapped gift box to the tree, draw it tucked in front!
  if (carriedGiftStyle && noiseStatus === 'stil') {
    ctx.save();
    ctx.translate(drawW * 0.24, -drawH * 0.36);
    drawCartoonGiftBox(ctx, drawH * 0.24, drawH * 0.21, carriedGiftStyle);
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
