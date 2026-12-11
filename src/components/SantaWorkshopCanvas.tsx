import React, { useEffect, useRef } from 'react';
import { CustomCreature, ENVIRONMENT_LIMITS, NoiseStatus } from '../types/aquarium';
import { loadCartoonSprite, ProcessedSprite } from '../utils/spriteLoader';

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
    label: 'Rode kerstballen & 1e cadeau',
    notice: 'De kerstman hangt de eerste glanzende kerstballen in de boom en legt een cadeautje neer!',
    u: 0.16,
    v: 0.67,
  },
  {
    step: 2,
    label: 'Eerste kerstlampjes',
    notice: 'De eerste rij kerstlampjes gaat warm branden!',
    u: 0.21,
    v: 0.66,
  },
  {
    step: 3,
    label: 'Blauwe & gouden kerstballen',
    notice: 'Nieuwe blauwe en gouden kerstballen in de boom en nog een cadeau op de stapel!',
    u: 0.25,
    v: 0.59,
  },
  {
    step: 4,
    label: 'Houten kerststalletje',
    notice: 'Het houten kerststalletje met stro-dak wordt rechts bij de haard opgebouwd!',
    u: 0.725,
    v: 0.78,
  },
  {
    step: 5,
    label: 'Tweede rij kerstlampjes',
    notice: 'Nog meer kerstlampjes gaan één voor één branden in de boom!',
    u: 0.18,
    v: 0.54,
  },
  {
    step: 6,
    label: 'Groene kerstballen & cadeaus',
    notice: 'De stapel cadeautjes onder de kerstboom groeit al mooi!',
    u: 0.21,
    v: 0.83,
  },
  {
    step: 7,
    label: 'Kribbe met het kindje',
    notice: 'De kribbe met het kindje Jezus staat nu warm verlicht in het kerststalletje!',
    u: 0.725,
    v: 0.81,
  },
  {
    step: 8,
    label: 'Gouden kerstslinger',
    notice: 'Een schitterende gouden slinger en extra kerstballen sieren de boom!',
    u: 0.20,
    v: 0.52,
  },
  {
    step: 9,
    label: 'Derde rij kerstlampjes',
    notice: 'De kerstlampjes klimmen hoger en er liggen weer nieuwe cadeautjes klaar!',
    u: 0.21,
    v: 0.42,
  },
  {
    step: 10,
    label: 'Maria en Jozef',
    notice: 'Maria en Jozef staan nu liefdevol naast de kribbe in het stalletje!',
    u: 0.725,
    v: 0.80,
  },
  {
    step: 11,
    label: 'Feestelijke kerstballen & stapel',
    notice: 'De cadeautjes stapelen zich al hoog op onder de kerstboom!',
    u: 0.22,
    v: 0.80,
  },
  {
    step: 12,
    label: 'Bovenste kerstlampjes & slinger',
    notice: 'Ook hoog in de boom branden de lampjes en glinstert de gouden slinger!',
    u: 0.205,
    v: 0.30,
  },
  {
    step: 13,
    label: 'De os en de ezel',
    notice: 'De os en de ezel kijken knus mee vanuit het kerststalletje!',
    u: 0.725,
    v: 0.81,
  },
  {
    step: 14,
    label: 'Zuurstokken & kerstklokjes',
    notice: 'Gezellige zuurstokken, gouden klokjes en nieuwe cadeautjes erbij!',
    u: 0.19,
    v: 0.38,
  },
  {
    step: 15,
    label: 'Herder met schaapjes',
    notice: 'Een herder met schaapjes komt bij het kerststalletje staan!',
    u: 0.67,
    v: 0.84,
  },
  {
    step: 16,
    label: 'Alle kerstlampjes aan',
    notice: 'Alle kerstlampjes branden prachtig en de cadeaustapel is bijna compleet!',
    u: 0.205,
    v: 0.20,
  },
  {
    step: 17,
    label: 'Ster van Bethlehem',
    notice: 'De stralende Ster van Bethlehem schijnt nu boven het kerststalletje!',
    u: 0.725,
    v: 0.68,
  },
  {
    step: 18,
    label: 'De gouden piek op de boom',
    notice: 'Hoera! De gouden piek staat op de kerstboom en alles straalt prachtig!',
    u: 0.205,
    v: 0.08,
  },
];

interface SantaWorkshopCanvasProps {
  noiseStatus: NoiseStatus;
  giftsCount: number;
  isSessionComplete: boolean;
  approachSignal: number;
  peekSignal: number;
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

interface GiftBox {
  color: string;
  shadow: string;
  ribbon: string;
  w: number;
  h: number;
}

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

const INK = '#241108';

const GIFT_PALETTE: GiftBox[] = [
  { color: '#DC2626', shadow: '#991B1B', ribbon: '#FACC15', w: 32, h: 24 },
  { color: '#16A34A', shadow: '#166534', ribbon: '#FEF08A', w: 28, h: 28 },
  { color: '#2563EB', shadow: '#1E40AF', ribbon: '#F8FAFC', w: 34, h: 22 },
  { color: '#EA580C', shadow: '#9A3412', ribbon: '#FDE047', w: 28, h: 26 },
  { color: '#9333EA', shadow: '#6B21A8', ribbon: '#FDE047', w: 26, h: 25 },
  { color: '#0891B2', shadow: '#155E75', ribbon: '#FCA5A5', w: 32, h: 23 },
];

export const SantaWorkshopCanvas: React.FC<SantaWorkshopCanvasProps> = ({
  noiseStatus,
  giftsCount,
  isSessionComplete,
  approachSignal,
  peekSignal,
  customCreatures = [],
  showStudentNames = true,
  onNoseBump,
  onSantaAction,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bgBareImgRef = useRef<HTMLImageElement | null>(null);
  const customImgsRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const spritesRef = useRef<{
    walk: ProcessedSprite | null;
    decorate: ProcessedSprite | null;
    bump: ProcessedSprite | null;
    peek: ProcessedSprite | null;
  }>({ walk: null, decorate: null, bump: null, peek: null });
  const sizeRef = useRef<{ w: number; h: number }>({ w: 1200, h: 620 });

  const propsRef = useRef({
    noiseStatus,
    giftsCount,
    isSessionComplete,
    customCreatures,
    showStudentNames,
    onNoseBump,
    onSantaAction,
  });
  propsRef.current = {
    noiseStatus,
    giftsCount,
    isSessionComplete,
    customCreatures,
    showStudentNames,
    onNoseBump,
    onSantaAction,
  };

  const santaRef = useRef({
    state: 'walking_to_tree' as SantaState,
    x: 0.48,
    targetX: 0.34,
    facing: -1 as 1 | -1,
    scale: 1,
    stateTimer: 0,
    walkPhase: 0,
    hatLag: 0,
    carryingGift: null as GiftBox | null,
    nextTripIsDecorate: true,
    decorateSparkleDone: false,
    nextSpecialCooldown: 9.5,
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

  // Preload hand-painted Hanna-Barbera bare-tree workshop background + cel-art Santa sprites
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

  // Celebrate with targeted golden sparkles & send Santa to decorate whenever a new milestone is earned!
  useEffect(() => {
    const prev = prevGiftsCountRef.current;
    prevGiftsCountRef.current = giftsCount;
    if (giftsCount < prev) {
      // Reset animations cleanly when teacher resets the workshop
      for (let i = giftsCount; i < stepAnimRef.current.length; i++) {
        stepAnimRef.current[i] = 0;
      }
      return;
    }
    if (giftsCount <= prev) return;

    const { w, h } = sizeRef.current;
    const milestone = SANTA_MILESTONES[Math.max(0, Math.min(SANTA_MILESTONES.length - 1, giftsCount - 1))];
    const refImg = bgBareImgRef.current;
    if (milestone && refImg && refImg.complete && refImg.naturalWidth > 0) {
      const rect = getCoverRect(refImg, w, h, 1.01);
      const sx = rect.dx + milestone.u * rect.drawW;
      const sy = rect.dy + milestone.v * rect.drawH;
      spawnSparkles(sparklesRef.current, sx, sy, giftsCount >= ENVIRONMENT_LIMITS.pakjeshuis ? 28 : 18);
    } else {
      spawnSparkles(sparklesRef.current, w * 0.21, h * 0.45, 18);
    }

    const s = santaRef.current;
    const isBusyWithGag =
      s.state === 'approaching_screen' ||
      s.state === 'nose_bump' ||
      s.state === 'backing_up' ||
      s.state === 'peeking_corner';
    if (!isBusyWithGag) {
      s.carryingGift = null;
      s.decorateSparkleDone = false;
      if (Math.abs(s.x - 0.34) < 0.05) {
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
    s.carryingGift = null;
    s.bumpTriggeredSound = false;
    s.peekProgress = 0;
    if (s.x < 0.16 || s.x > 0.84) s.x = 0.5;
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
    s.carryingGift = null;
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
      for (let i = 0; i < 40; i++) {
        snowRef.current.push({
          x: Math.random(),
          y: Math.random(),
          r: 1.4 + Math.random() * 2.2,
          vy: 0.08 + Math.random() * 0.13,
          vx: (Math.random() - 0.5) * 0.04,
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
        customCreatures: studentItems,
        showStudentNames: showNames,
        onNoseBump: fireNoseBump,
        onSantaAction: notifyAction,
      } = propsRef.current;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const motionScale = prefersReducedMotion ? 0.3 : 1;

      const targetStorm = status === 'te-luid' ? 1 : 0;
      const targetWarn = status === 'rumoerig' ? 1 : 0;
      stormBlend += (targetStorm - stormBlend) * Math.min(1, dt * (targetStorm > stormBlend ? 5.5 : 2.5));
      warnBlend += (targetWarn - warnBlend) * Math.min(1, dt * 4);

      // Smoothly animate each unlocked milestone (1..18) from 0 -> 1 for crisp bouncy pop-in
      const stepAnims = stepAnimRef.current;
      for (let i = 0; i < stepAnims.length; i++) {
        const unlocked = i < progressSteps;
        if (unlocked) {
          stepAnims[i] = Math.min(1, stepAnims[i] + dt * 2.4);
        } else {
          stepAnims[i] = Math.max(0, stepAnims[i] - dt * 4.5);
        }
      }

      // 1. Hand-Painted Gouache Workshop Studio Background (starts with completely BARE pine tree!)
      const bgBare = bgBareImgRef.current;
      let coverRect: CoverRect = { dx: 0, dy: 0, drawW: w, drawH: h };
      if (bgBare && bgBare.complete && bgBare.naturalWidth > 0) {
        coverRect = getCoverRect(bgBare, w, h, 1.01);
        ctx.drawImage(bgBare, coverRect.dx, coverRect.dy, coverRect.drawW, coverRect.drawH);
      } else {
        const fallback = ctx.createLinearGradient(0, 0, 0, h);
        fallback.addColorStop(0, '#5C3317');
        fallback.addColorStop(0.7, '#7C4521');
        fallback.addColorStop(1, '#4E2A12');
        ctx.fillStyle = fallback;
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Live Atmospheric Details over the painted workshop (snow in window, hearth flicker)
      drawWorkshopLiveAtmosphere(
        ctx,
        w,
        h,
        coverRect,
        t,
        snowRef.current,
        dt * motionScale,
        stormBlend,
        done
      );

      // 3. Step-by-Step Progressive Christmas Tree Decorations:
      //    garlands, individual baubles, fairy lights turning on 1-by-1, candy canes, bells & crowning piek!
      drawProgressiveChristmasTreeItems(
        ctx,
        coverRect,
        stepAnims,
        t * motionScale,
        stormBlend,
        warnBlend,
        done
      );

      // 4. Custom Student Tree Ornaments (Kerstbal, Kerstster, Kerstklokje) hanging right on the tree!
      const treeStudentItems = studentItems.filter((item) => item.placement === 'tree');
      if (treeStudentItems.length > 0) {
        drawCustomTreeOrnaments(
          ctx,
          coverRect,
          treeStudentItems,
          customImgsRef.current,
          showNames,
          t * motionScale,
          stormBlend
        );
      }

      // 5. Progressive 6-Stage Kerststalletje (Nativity Stable) building up step-by-step on the firelit floorboards!
      drawProgressiveNativityStable(
        ctx,
        coverRect,
        stepAnims,
        t * motionScale,
        stormBlend,
        done
      );

      // 6. Growing Pyramid Stack of Wrapped Presents under the Christmas Tree (0 -> 15 gifts!)
      const floorY = h * 0.87;
      const giftScale = Math.min(1.08, Math.max(0.68, h / 560));
      drawGrowingGiftStack(
        ctx,
        coverRect.dx + coverRect.drawW * 0.205,
        coverRect.dy + coverRect.drawH * 0.855,
        stepAnims,
        t * motionScale,
        done,
        giftScale
      );

      // 7. Custom Student Floor Drawings (Cadeautje, Sneeuwpop, freehand) standing cheerfully on the floor!
      const floorStudentItems = studentItems.filter((item) => item.placement !== 'tree');
      if (floorStudentItems.length > 0) {
        drawCustomFloorCreations(
          ctx,
          coverRect,
          floorStudentItems,
          customImgsRef.current,
          showNames,
          t * motionScale,
          stormBlend,
          done
        );
      }

      // 5. Update Hanna-Barbera Santa Claus State Machine (decorates tree, wraps gifts, approaches screen & peeks!)
      const santa = santaRef.current;
      const isQuiet = status === 'stil';

      if (isQuiet) {
        santa.stateTimer += dt * motionScale;
        santa.nextSpecialCooldown -= dt * motionScale;

        switch (santa.state) {
          case 'walking_to_bench': {
            santa.targetX = 0.56;
            const dx = santa.targetX - santa.x;
            santa.facing = dx >= 0 ? 1 : -1;
            const speed = 0.135 * dt * motionScale;
            if (Math.abs(dx) <= speed + 0.01) {
              santa.x = santa.targetX;
              santa.state = 'picking_gift';
              santa.stateTimer = 0;
            } else {
              santa.x += Math.sign(dx) * speed;
              santa.walkPhase += dt * 7.8 * motionScale;
              santa.hatLag += (santa.facing * -0.18 - santa.hatLag) * Math.min(1, dt * 6);
            }
            santa.scale += (1 - santa.scale) * Math.min(1, dt * 4);
            break;
          }

          case 'picking_gift': {
            santa.hatLag += (0 - santa.hatLag) * Math.min(1, dt * 5);
            if (santa.stateTimer > 0.78) {
              if (santa.nextTripIsDecorate) {
                // Head to the Christmas tree to hang a sparkling ornament!
                santa.carryingGift = null;
                santa.decorateSparkleDone = false;
                santa.state = 'walking_to_tree';
              } else {
                // Carry a freshly wrapped present under the tree!
                santa.carryingGift =
                  GIFT_PALETTE[Math.floor(Math.random() * GIFT_PALETTE.length)];
                santa.state = 'carrying_to_pile';
              }
              santa.nextTripIsDecorate = !santa.nextTripIsDecorate;
              santa.stateTimer = 0;
            }
            break;
          }

          case 'walking_to_tree': {
            santa.targetX = 0.34;
            const dx = santa.targetX - santa.x;
            santa.facing = dx >= 0 ? 1 : -1;
            const speed = 0.13 * dt * motionScale;
            if (Math.abs(dx) <= speed + 0.012) {
              santa.x = santa.targetX;
              santa.facing = -1; // Face left directly toward the Christmas tree!
              santa.state = 'decorating_tree';
              santa.stateTimer = 0;
              santa.decorateSparkleDone = false;
            } else {
              santa.x += Math.sign(dx) * speed;
              santa.walkPhase += dt * 7.6 * motionScale;
              santa.hatLag += (santa.facing * -0.16 - santa.hatLag) * Math.min(1, dt * 6);
            }
            santa.scale += (1 - santa.scale) * Math.min(1, dt * 4);
            break;
          }

          case 'decorating_tree': {
            santa.facing = -1;
            santa.hatLag += (0 - santa.hatLag) * Math.min(1, dt * 5);
            // Puff cheerful golden sparkles onto the tree branches halfway through hanging the bauble
            if (!santa.decorateSparkleDone && santa.stateTimer > 1.25) {
              santa.decorateSparkleDone = true;
              const sx = coverRect ? coverRect.dx + coverRect.drawW * 0.255 : w * 0.255;
              const sy = coverRect ? coverRect.dy + coverRect.drawH * 0.49 : h * 0.49;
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
            santa.targetX = 0.31;
            const dx = santa.targetX - santa.x;
            santa.facing = dx >= 0 ? 1 : -1;
            const speed = 0.12 * dt * motionScale;
            if (Math.abs(dx) <= speed + 0.01) {
              santa.x = santa.targetX;
              spawnSparkles(sparklesRef.current, w * 0.25, floorY - 12, 10);
              santa.carryingGift = null;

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
              santa.x += Math.sign(dx) * speed;
              santa.walkPhase += dt * 7.0 * motionScale;
              santa.hatLag += (santa.facing * -0.15 - santa.hatLag) * Math.min(1, dt * 6);
            }
            break;
          }

          case 'approaching_screen': {
            santa.x += (0.5 - santa.x) * Math.min(1, dt * 2.5);
            santa.walkPhase += dt * 8.4 * motionScale;
            const progress = Math.min(1, santa.stateTimer / 3.0);
            const eased = progress * progress * (3 - 2 * progress);
            santa.scale = 1 + eased * 1.25;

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
            // Classic Hanna-Barbera elastic recoil after bumping into glass
            santa.scale =
              2.25 + Math.sin(santa.stateTimer * 20) * Math.exp(-santa.stateTimer * 3.8) * 0.12;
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
            santa.scale = 2.25 - eased * 1.25;
            if (progress >= 1) {
              santa.scale = 1;
              santa.state = 'walking_to_bench';
              santa.stateTimer = 0;
            }
            break;
          }

          case 'walking_off_for_peek': {
            const goLeft = santa.peekSide === 'left' || santa.peekSide === 'bottom-left';
            const offX = goLeft ? -0.14 : 1.14;
            const dx = offX - santa.x;
            santa.facing = dx >= 0 ? 1 : -1;
            const speed = 0.22 * dt * motionScale;
            if (Math.abs(dx) <= speed + 0.02) {
              santa.x = offX;
              santa.state = 'peeking_corner';
              santa.stateTimer = 0;
              santa.peekProgress = 0;
              notifyAction?.('Kijk! De kerstman gluurt om het hoekje...');
            } else {
              santa.x += Math.sign(dx) * speed;
              santa.walkPhase += dt * 8.6 * motionScale;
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
              santa.x = fromLeft ? -0.08 : 1.08;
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

      // 6. Render Classic Hanna-Barbera Cel-Painted Santa Claus (True-to-Life Workshop Proportions)
      const sprites = spritesRef.current;
      if (santa.state === 'peeking_corner') {
        if (sprites.peek) {
          drawSantaPeekCelSprite(ctx, sprites.peek, w, h, santa.peekSide, santa.peekProgress, t, status);
        } else {
          drawHannaBarberaPeekingSanta(ctx, w, h, santa.peekSide, santa.peekProgress, t, status);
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
        const treeStandX = coverRect ? coverRect.dx + coverRect.drawW * 0.345 : w * 0.345;
        drawSantaDecorateCelSprite(ctx, sprites.decorate, {
          x: treeStandX,
          y: floorY,
          targetHeight: h * 0.48,
          stateTimer: santa.stateTimer,
          noiseStatus: status,
          t,
        });
      } else {
        const santaScreenX = santa.x * w;
        const approachFactor = Math.max(0, Math.min(1, (santa.scale - 1) / 1.25));
        const isMoving =
          isQuiet &&
          (santa.state === 'walking_to_bench' ||
            santa.state === 'walking_to_tree' ||
            santa.state === 'carrying_to_pile' ||
            santa.state === 'approaching_screen' ||
            santa.state === 'backing_up' ||
            santa.state === 'walking_off_for_peek');
        const stepBounce = isMoving
          ? Math.abs(Math.sin(santa.walkPhase)) * (h * 0.018) * (1 + approachFactor * 0.55)
          : 0;
        const squashY = isMoving ? 1 - Math.cos(santa.walkPhase * 2) * 0.032 : 1 + Math.sin(t * 2.6) * 0.012;
        const squashX = 1 / squashY;
        const santaScreenY = floorY + approachFactor * (h * 0.34) - stepBounce;

        if (sprites.walk) {
          drawSantaWalkCelSprite(ctx, sprites.walk, {
            x: santaScreenX,
            y: santaScreenY,
            floorY: floorY + approachFactor * (h * 0.34),
            targetHeight: h * 0.45 * santa.scale,
            squashX,
            squashY,
            facing: santa.facing,
            walkPhase: santa.walkPhase,
            isMoving,
            noiseStatus: status,
            t,
          });
        } else {
          drawHannaBarberaSanta(ctx, {
            x: santaScreenX,
            y: santaScreenY,
            scale: santa.scale * Math.min(1.18, Math.max(0.76, h / 530)),
            squashX,
            squashY,
            facing: santa.facing,
            walkPhase: santa.walkPhase,
            hatLag: santa.hatLag,
            state: santa.state,
            stateTimer: santa.stateTimer,
            carryingGift: santa.carryingGift,
            noiseStatus: status,
            t,
          });
        }

        if (santa.state === 'nose_bump') {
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
        }
      }

      // 6. Sparkle Particles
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

      // 7. Dramatic Classroom Noise Overlays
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
        aria-label="Interactief pakjeshuis van de kerstman in klassieke tekenfilmstijl."
        className="block w-full h-full cursor-pointer"
      />
    </div>
  );
};

/* ============================================================================
 * Studio Background Helpers & Hanna-Barbera Cel-Animated Santa Renderer
 * ============================================================================ */

interface CoverRect {
  dx: number;
  dy: number;
  drawW: number;
  drawH: number;
}

function easeOutBack(x: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const clamped = Math.max(0, Math.min(1, x));
  return 1 + c3 * Math.pow(clamped - 1, 3) + c1 * Math.pow(clamped - 1, 2);
}

function getCoverRect(
  img: HTMLImageElement,
  w: number,
  h: number,
  zoom = 1
): CoverRect {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = w / h;
  let drawW = w;
  let drawH = h;
  if (imgRatio > boxRatio) {
    drawH = h * zoom;
    drawW = drawH * imgRatio;
  } else {
    drawW = w * zoom;
    drawH = drawW / imgRatio;
  }
  const dx = (w - drawW) / 2;
  const dy = (h - drawH) / 2;
  return { dx, dy, drawW, drawH };
}

interface TreeBaubleDef {
  stepIndex: number; // 0-based index into stepAnims (step - 1)
  u: number;
  v: number;
  rFrac: number; // radius as fraction of drawH
  color: string;
  shade: string;
  stripe?: string;
  kind: 'bauble' | 'candy-cane' | 'bell';
}

const TREE_ORNAMENTS: TreeBaubleDef[] = [
  // Step 1 (index 0): First crimson & gold baubles
  { stepIndex: 0, u: 0.145, v: 0.67, rFrac: 0.022, color: '#DC2626', shade: '#991B1B', stripe: '#FDE047', kind: 'bauble' },
  { stepIndex: 0, u: 0.255, v: 0.68, rFrac: 0.021, color: '#F59E0B', shade: '#B45309', kind: 'bauble' },
  { stepIndex: 0, u: 0.205, v: 0.61, rFrac: 0.022, color: '#E11D48', shade: '#9F1239', kind: 'bauble' },

  // Step 3 (index 2): Royal blue & gold baubles
  { stepIndex: 2, u: 0.13, v: 0.56, rFrac: 0.02, color: '#2563EB', shade: '#1E3A8A', stripe: '#E0F2FE', kind: 'bauble' },
  { stepIndex: 2, u: 0.268, v: 0.57, rFrac: 0.021, color: '#DC2626', shade: '#991B1B', kind: 'bauble' },
  { stepIndex: 2, u: 0.19, v: 0.50, rFrac: 0.019, color: '#FACC15', shade: '#CA8A04', kind: 'bauble' },

  // Step 6 (index 5): Emerald & silver-cyan baubles
  { stepIndex: 5, u: 0.115, v: 0.71, rFrac: 0.021, color: '#0EA5E9', shade: '#0369A1', kind: 'bauble' },
  { stepIndex: 5, u: 0.292, v: 0.71, rFrac: 0.021, color: '#E11D48', shade: '#881337', stripe: '#FEF08A', kind: 'bauble' },
  { stepIndex: 5, u: 0.238, v: 0.48, rFrac: 0.019, color: '#10B981', shade: '#047857', kind: 'bauble' },

  // Step 8 (index 7): Plum & crimson baubles along garlands
  { stepIndex: 7, u: 0.155, v: 0.43, rFrac: 0.019, color: '#9333EA', shade: '#581C87', stripe: '#FDE047', kind: 'bauble' },
  { stepIndex: 7, u: 0.245, v: 0.39, rFrac: 0.018, color: '#F59E0B', shade: '#B45309', kind: 'bauble' },

  // Step 11 (index 10): Upper festive baubles
  { stepIndex: 10, u: 0.18, v: 0.32, rFrac: 0.018, color: '#DC2626', shade: '#991B1B', kind: 'bauble' },
  { stepIndex: 10, u: 0.23, v: 0.31, rFrac: 0.017, color: '#2563EB', shade: '#1E40AF', stripe: '#FEF08A', kind: 'bauble' },
  { stepIndex: 10, u: 0.205, v: 0.23, rFrac: 0.016, color: '#FACC15', shade: '#A16207', kind: 'bauble' },

  // Step 14 (index 13): Candy canes & golden Christmas bells!
  { stepIndex: 13, u: 0.165, v: 0.59, rFrac: 0.022, color: '#EF4444', shade: '#991B1B', kind: 'candy-cane' },
  { stepIndex: 13, u: 0.252, v: 0.44, rFrac: 0.021, color: '#EF4444', shade: '#991B1B', kind: 'candy-cane' },
  { stepIndex: 13, u: 0.162, v: 0.37, rFrac: 0.02, color: '#FACC15', shade: '#B45309', kind: 'bell' },
  { stepIndex: 13, u: 0.235, v: 0.64, rFrac: 0.021, color: '#FACC15', shade: '#B45309', kind: 'bell' },
];

interface FairyBulbDef {
  stepIndex: number; // unlocks at this milestone (0-based)
  subDelay: number; // 0..0.55 stagger inside the milestone so bulbs visibly ignite one by one!
  u: number;
  v: number;
  color: string;
  glow: string;
}

const FAIRY_BULBS: FairyBulbDef[] = [
  // Tier 1 — Step 2 (index 1): lower sweeping garland
  { stepIndex: 1, subDelay: 0.0, u: 0.105, v: 0.72, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },
  { stepIndex: 1, subDelay: 0.12, u: 0.152, v: 0.735, color: '#FDBA74', glow: 'rgba(251, 146, 60, 0.8)' },
  { stepIndex: 1, subDelay: 0.24, u: 0.205, v: 0.73, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.85)' },
  { stepIndex: 1, subDelay: 0.36, u: 0.258, v: 0.72, color: '#FCA5A5', glow: 'rgba(248, 113, 113, 0.8)' },
  { stepIndex: 1, subDelay: 0.48, u: 0.304, v: 0.70, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },

  // Tier 2 — Step 5 (index 4): lower-mid sweeping garland
  { stepIndex: 4, subDelay: 0.0, u: 0.118, v: 0.60, color: '#FDE047', glow: 'rgba(250, 204, 21, 0.85)' },
  { stepIndex: 4, subDelay: 0.12, u: 0.165, v: 0.618, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.85)' },
  { stepIndex: 4, subDelay: 0.24, u: 0.215, v: 0.615, color: '#FDBA74', glow: 'rgba(251, 146, 60, 0.82)' },
  { stepIndex: 4, subDelay: 0.36, u: 0.262, v: 0.598, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },
  { stepIndex: 4, subDelay: 0.48, u: 0.292, v: 0.568, color: '#86EFAC', glow: 'rgba(74, 222, 128, 0.78)' },

  // Tier 3 — Step 9 (index 8): mid-upper sweeping garland
  { stepIndex: 8, subDelay: 0.0, u: 0.142, v: 0.47, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },
  { stepIndex: 8, subDelay: 0.12, u: 0.184, v: 0.485, color: '#FCA5A5', glow: 'rgba(248, 113, 113, 0.82)' },
  { stepIndex: 8, subDelay: 0.24, u: 0.228, v: 0.478, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.85)' },
  { stepIndex: 8, subDelay: 0.36, u: 0.265, v: 0.452, color: '#FDBA74', glow: 'rgba(251, 146, 60, 0.82)' },

  // Tier 4 — Step 12 (index 11): upper boughs
  { stepIndex: 11, subDelay: 0.0, u: 0.164, v: 0.355, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.85)' },
  { stepIndex: 11, subDelay: 0.14, u: 0.204, v: 0.365, color: '#FDE047', glow: 'rgba(250, 204, 21, 0.85)' },
  { stepIndex: 11, subDelay: 0.28, u: 0.242, v: 0.345, color: '#FDBA74', glow: 'rgba(251, 146, 60, 0.82)' },
  { stepIndex: 11, subDelay: 0.42, u: 0.184, v: 0.275, color: '#FEF08A', glow: 'rgba(254, 240, 138, 0.85)' },

  // Tier 5 — Step 16 (index 15): crown lights near the peak!
  { stepIndex: 15, subDelay: 0.0, u: 0.222, v: 0.27, color: '#FEF9C3', glow: 'rgba(254, 249, 195, 0.88)' },
  { stepIndex: 15, subDelay: 0.16, u: 0.194, v: 0.205, color: '#FDE047', glow: 'rgba(250, 204, 21, 0.88)' },
  { stepIndex: 15, subDelay: 0.32, u: 0.218, v: 0.20, color: '#FCA5A5', glow: 'rgba(248, 113, 113, 0.82)' },
  { stepIndex: 15, subDelay: 0.46, u: 0.205, v: 0.148, color: '#FFFBEB', glow: 'rgba(254, 249, 195, 0.92)' },
];

function drawProgressiveChristmasTreeItems(
  ctx: CanvasRenderingContext2D,
  rect: CoverRect,
  stepAnims: number[],
  t: number,
  stormBlend: number,
  warnBlend: number,
  done: boolean
) {
  const { dx, dy, drawW, drawH } = rect;
  const calmGlow = Math.max(0.2, 1 - stormBlend * 0.72 - warnBlend * 0.22);

  // Count how many steps are active for ambient tree holiday glow
  let unlockedTotal = 0;
  for (let i = 0; i < stepAnims.length; i++) unlockedTotal += stepAnims[i];

  // 0. Overall warm holiday radiance emanating from the decorated tree
  if (unlockedTotal > 1.5) {
    const ratio = Math.min(1, (unlockedTotal - 1) / 14);
    const tx = dx + 0.205 * drawW;
    const ty = dy + 0.48 * drawH;
    const auraR = drawH * 0.42;
    const aura = ctx.createRadialGradient(tx, ty, drawH * 0.04, tx, ty, auraR);
    aura.addColorStop(0, `rgba(254, 240, 138, ${0.15 * ratio * calmGlow * (done ? 1.35 : 1)})`);
    aura.addColorStop(0.6, `rgba(251, 191, 36, ${0.06 * ratio * calmGlow})`);
    aura.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(tx, ty, auraR, 0, Math.PI * 2);
    ctx.fill();
  }

  // 1. Draped Golden Garlands (Step 8 lower/mid, Step 12 upper)
  const garlandLowP = stepAnims[7] ?? 0;
  if (garlandLowP > 0.01) {
    drawGoldenGarland(ctx, rect, 0.11, 0.69, 0.205, 0.75, 0.30, 0.67, garlandLowP);
    drawGoldenGarland(ctx, rect, 0.125, 0.56, 0.205, 0.625, 0.285, 0.54, garlandLowP);
  }
  const garlandHighP = stepAnims[11] ?? 0;
  if (garlandHighP > 0.01) {
    drawGoldenGarland(ctx, rect, 0.145, 0.43, 0.205, 0.485, 0.265, 0.415, garlandHighP);
    drawGoldenGarland(ctx, rect, 0.168, 0.31, 0.205, 0.355, 0.242, 0.30, garlandHighP);
  }

  // 2. Subtle dark-green fairy-light wire curves appear as each light tier turns on
  const wireTiers: { stepIndex: number; x0: number; y0: number; cx: number; cy: number; x1: number; y1: number }[] = [
    { stepIndex: 1, x0: 0.10, y0: 0.71, cx: 0.205, cy: 0.76, x1: 0.31, y1: 0.695 },
    { stepIndex: 4, x0: 0.115, y0: 0.59, cx: 0.205, cy: 0.64, x1: 0.295, y1: 0.565 },
    { stepIndex: 8, x0: 0.138, y0: 0.465, cx: 0.205, cy: 0.50, x1: 0.27, y1: 0.448 },
    { stepIndex: 11, x0: 0.16, y0: 0.35, cx: 0.205, cy: 0.38, x1: 0.248, y1: 0.34 },
    { stepIndex: 15, x0: 0.184, y0: 0.23, cx: 0.205, cy: 0.255, x1: 0.226, y1: 0.225 },
  ];
  ctx.save();
  ctx.strokeStyle = 'rgba(18, 42, 22, 0.78)';
  ctx.lineWidth = Math.max(1.4, drawH * 0.003);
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

  // 3. Individual Hand-Inked Hanna-Barbera Baubles, Candy Canes & Bells
  for (let i = 0; i < TREE_ORNAMENTS.length; i++) {
    const orn = TREE_ORNAMENTS[i];
    const anim = stepAnims[orn.stepIndex] ?? 0;
    if (anim <= 0.01) continue;

    const scale = easeOutBack(anim);
    const ox = dx + orn.u * drawW;
    const oy = dy + orn.v * drawH;
    const r = Math.max(5.5, drawH * orn.rFrac);
    const sway =
      Math.sin(t * 2.1 + i * 1.3) * 0.05 +
      (stormBlend > 0.15 ? Math.sin(t * 28 + i * 4) * 0.16 * stormBlend : 0);

    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(sway);
    ctx.scale(scale, scale);

    if (orn.kind === 'bauble') {
      // Tiny golden hanging string + cap
      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -r - 4);
      ctx.lineTo(0, -r);
      ctx.stroke();

      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-r * 0.34, -r * 1.18, r * 0.68, r * 0.34, 2);
      ctx.fill();
      ctx.stroke();

      // Main glossy sphere
      ctx.fillStyle = orn.color;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();

      // Cel-shaded crescent shadow on lower-right
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = orn.shade;
      ctx.beginPath();
      ctx.arc(r * 0.38, r * 0.36, r * 0.92, 0, Math.PI * 2);
      ctx.fill();

      // Optional festive horizontal stripe band
      if (orn.stripe) {
        ctx.strokeStyle = orn.stripe;
        ctx.lineWidth = Math.max(2, r * 0.24);
        ctx.beginPath();
        ctx.moveTo(-r, 0);
        ctx.quadraticCurveTo(0, r * 0.32, r, 0);
        ctx.stroke();
      }
      ctx.restore();

      // Crisp Hanna-Barbera warm ink contour
      ctx.strokeStyle = INK;
      ctx.lineWidth = Math.max(1.6, r * 0.16);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();

      // Glossy cartoon specular glint
      ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
      ctx.beginPath();
      ctx.ellipse(-r * 0.34, -r * 0.34, r * 0.28, r * 0.16, -0.65, 0, Math.PI * 2);
      ctx.fill();
    } else if (orn.kind === 'candy-cane') {
      ctx.strokeStyle = INK;
      ctx.lineWidth = r * 0.62;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-r * 0.35, -r * 0.45);
      ctx.arc(0, -r * 0.45, r * 0.35, Math.PI, 0, false);
      ctx.lineTo(r * 0.35, r * 0.95);
      ctx.stroke();

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = r * 0.4;
      ctx.stroke();

      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = r * 0.4;
      ctx.setLineDash([r * 0.36, r * 0.36]);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      // Golden cartoon Christmas bell
      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.85);
      ctx.bezierCurveTo(r * 0.65, -r * 0.7, r * 0.78, r * 0.2, r * 0.92, r * 0.65);
      ctx.quadraticCurveTo(0, r * 0.92, -r * 0.92, r * 0.65);
      ctx.bezierCurveTo(-r * 0.78, r * 0.2, -r * 0.65, -r * 0.7, 0, -r * 0.85);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#B45309';
      ctx.beginPath();
      ctx.arc(0, r * 0.78, r * 0.24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Tiny red bow on top
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.ellipse(-r * 0.32, -r * 0.85, r * 0.34, r * 0.18, -0.3, 0, Math.PI * 2);
      ctx.ellipse(r * 0.32, -r * 0.85, r * 0.34, r * 0.18, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  // 4. Fairy Lights Turning On One by One with Warm Glowing Halos!
  for (let i = 0; i < FAIRY_BULBS.length; i++) {
    const bulb = FAIRY_BULBS[i];
    const rawP = stepAnims[bulb.stepIndex] ?? 0;
    const bulbP = Math.max(0, Math.min(1, (rawP - bulb.subDelay) / Math.max(0.25, 1 - bulb.subDelay)));
    if (bulbP <= 0.02) continue;

    const bx = dx + bulb.u * drawW;
    const by = dy + bulb.v * drawH;
    const twinkle = 0.68 + 0.32 * Math.sin(t * 3.1 + i * 1.15);
    const flicker = stormBlend > 0.2 ? 0.35 + 0.65 * Math.abs(Math.sin(t * 22 + i * 4)) : 1;
    const intensity = bulbP * calmGlow * twinkle * flicker;

    // Warm outer radial glow
    const haloR = Math.max(12, drawH * 0.044) * (0.85 + 0.25 * twinkle) * (done ? 1.25 : 1);
    const halo = ctx.createRadialGradient(bx, by, 1, bx, by, haloR);
    halo.addColorStop(0, bulb.glow);
    halo.addColorStop(0.45, `rgba(251, 191, 36, ${0.32 * intensity})`);
    halo.addColorStop(1, 'rgba(251, 146, 60, 0)');
    ctx.save();
    ctx.globalAlpha = Math.min(1, intensity * 1.05);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(bx, by, haloR, 0, Math.PI * 2);
    ctx.fill();

    // Cute glowing teardrop glass bulb
    const br = Math.max(3.2, drawH * 0.0085) * easeOutBack(bulbP);
    ctx.fillStyle = bulb.color;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(bx, by, br * 0.85, br * 1.18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Bright white hot filament core
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(bx - br * 0.15, by - br * 0.18, br * 0.42, 0, Math.PI * 2);
    ctx.fill();

    // Crisp 4-point star glint on twinkling bulbs
    if (twinkle > 0.82 || done) {
      ctx.fillStyle = '#FFFBEB';
      drawFourPointStar(ctx, bx, by, br * 1.45);
    }
    ctx.restore();
  }

  // 5. Final Crowning Golden Piek (Step 18 / index 17)!
  const piekP = stepAnims[17] ?? 0;
  if (piekP > 0.01) {
    drawCrowningTreePiek(ctx, dx + 0.205 * drawW, dy + 0.10 * drawH, drawH, piekP, t, calmGlow, done);
  }
}

function drawGoldenGarland(
  ctx: CanvasRenderingContext2D,
  rect: CoverRect,
  u0: number,
  v0: number,
  uc: number,
  vc: number,
  u1: number,
  v1: number,
  progress: number
) {
  const { dx, dy, drawW, drawH } = rect;
  const x0 = dx + u0 * drawW;
  const y0 = dy + v0 * drawH;
  const xc = dx + uc * drawW;
  const yc = dy + vc * drawH;
  const x1 = dx + u1 * drawW;
  const y1 = dy + v1 * drawH;

  ctx.save();
  ctx.globalAlpha = Math.min(1, progress * 1.2);

  // Dark ink ribbon backing
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(4.5, drawH * 0.011);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo(xc, yc, x1, y1);
  ctx.stroke();

  // Golden braided tinsel core
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = Math.max(2.8, drawH * 0.0068);
  ctx.stroke();

  // Bright gold shimmer beads along curve
  const beadCount = 11;
  const maxBead = Math.ceil(beadCount * progress);
  for (let b = 0; b <= maxBead; b++) {
    const s = b / beadCount;
    const inv = 1 - s;
    const bx = inv * inv * x0 + 2 * inv * s * xc + s * s * x1;
    const by = inv * inv * y0 + 2 * inv * s * yc + s * s * y1;
    ctx.fillStyle = b % 2 === 0 ? '#FEF08A' : '#FDE047';
    ctx.beginPath();
    ctx.arc(bx, by, Math.max(1.8, drawH * 0.0042), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawCrowningTreePiek(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  drawH: number,
  progress: number,
  t: number,
  calmGlow: number,
  done: boolean
) {
  const sc = easeOutBack(progress);
  const hUnit = Math.max(30, drawH * 0.105);
  const twinkle = 0.72 + 0.28 * Math.sin(t * 3.6);

  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(sc, sc);

  // Radiant golden sunburst halo behind the piek
  const auraR = hUnit * (1.2 + twinkle * 0.22) * (done ? 1.2 : 1);
  const aura = ctx.createRadialGradient(0, -hUnit * 0.45, 2, 0, -hUnit * 0.45, auraR);
  aura.addColorStop(0, `rgba(254, 249, 195, ${0.85 * calmGlow})`);
  aura.addColorStop(0.42, `rgba(250, 204, 21, ${0.38 * calmGlow})`);
  aura.addColorStop(1, 'rgba(250, 204, 21, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, -hUnit * 0.45, auraR, 0, Math.PI * 2);
  ctx.fill();

  // Classic Dutch glass Christmas Piek (tapered golden spire + bulbous crimson-gold center + flared base)
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.moveTo(0, -hUnit * 1.05); // Needle tip
  ctx.quadraticCurveTo(hUnit * 0.09, -hUnit * 0.65, hUnit * 0.22, -hUnit * 0.46); // Upper bulb
  ctx.quadraticCurveTo(hUnit * 0.28, -hUnit * 0.28, hUnit * 0.14, -hUnit * 0.14); // Lower bulb
  ctx.lineTo(hUnit * 0.18, hUnit * 0.04); // Base collar right
  ctx.lineTo(-hUnit * 0.18, hUnit * 0.04); // Base collar left
  ctx.lineTo(-hUnit * 0.14, -hUnit * 0.14);
  ctx.quadraticCurveTo(-hUnit * 0.28, -hUnit * 0.28, -hUnit * 0.22, -hUnit * 0.46);
  ctx.quadraticCurveTo(-hUnit * 0.09, -hUnit * 0.65, 0, -hUnit * 1.05);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Crimson jewel reflector inset in center of the piek
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.arc(0, -hUnit * 0.34, hUnit * 0.13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Bright gold star jewel inside center
  ctx.fillStyle = '#FFFBEB';
  drawFourPointStar(ctx, 0, -hUnit * 0.34, hUnit * 0.11);

  // Specular highlight along glass spire
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-hUnit * 0.03, -hUnit * 0.88);
  ctx.lineTo(-hUnit * 0.08, -hUnit * 0.52);
  ctx.stroke();

  // Rotating 4-point sparkle right at the needle tip
  ctx.save();
  ctx.translate(0, -hUnit * 1.02);
  ctx.rotate(t * 0.55);
  ctx.globalAlpha = 0.9 * calmGlow * twinkle;
  ctx.fillStyle = '#FFFBEB';
  drawFourPointStar(ctx, 0, 0, hUnit * 0.22);
  ctx.restore();

  ctx.restore();
}

/**
 * Progressive 6-stage Hanna-Barbera Kerststalletje (Nativity Stable)
 * built step by step on the firelit floorboards on the right side of the workshop!
 *   Stage 1 (Step 4 / idx 3):  Wooden stable frame & golden straw roof
 *   Stage 2 (Step 7 / idx 6):  Wooden manger (kribbe) with glowing Baby Jesus
 *   Stage 3 (Step 10 / idx 9): Mary & Joseph standing lovingly beside the manger
 *   Stage 4 (Step 13 / idx 12): Gentle brown ox & grey donkey inside the stable
 *   Stage 5 (Step 15 / idx 14): Shepherd & two fluffy white sheep in front of the stable
 *   Stage 6 (Step 17 / idx 16): Radiant Star of Bethlehem shining above the stable roof!
 */
function drawProgressiveNativityStable(
  ctx: CanvasRenderingContext2D,
  rect: CoverRect,
  stepAnims: number[],
  t: number,
  stormBlend: number,
  done: boolean
) {
  const s1 = stepAnims[3] ?? 0; // Wooden stable
  if (s1 <= 0.01) return;

  const s2 = stepAnims[6] ?? 0; // Manger & Baby Jesus
  const s3 = stepAnims[9] ?? 0; // Mary & Joseph
  const s4 = stepAnims[12] ?? 0; // Ox & Donkey
  const s5 = stepAnims[14] ?? 0; // Shepherd & Sheep
  const s6 = stepAnims[16] ?? 0; // Star of Bethlehem

  const { dx, dy, drawW, drawH } = rect;
  const cx = dx + 0.725 * drawW;
  const floorY = dy + 0.865 * drawH;
  const sc = Math.min(1.15, Math.max(0.62, drawH / 560));
  const calmGlow = Math.max(0.25, 1 - stormBlend * 0.65);

  ctx.save();
  ctx.translate(cx, floorY);
  ctx.scale(sc, sc);

  // --- STAGE 1: Wooden Stable, Straw Roof & Hay Bed ---
  const stSc = easeOutBack(s1);
  ctx.save();
  ctx.scale(stSc, stSc);

  // Ground shadow under stable
  ctx.fillStyle = 'rgba(24, 12, 5, 0.34)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 96, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Warm dark wooden interior back wall
  ctx.fillStyle = '#4A2511';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-76, 0);
  ctx.lineTo(-76, -86);
  ctx.lineTo(0, -124);
  ctx.lineTo(76, -86);
  ctx.lineTo(76, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Subtle plank lines on back wall
  ctx.strokeStyle = 'rgba(36, 17, 8, 0.55)';
  ctx.lineWidth = 1.4;
  for (let px = -52; px <= 52; px += 26) {
    ctx.beginPath();
    ctx.moveTo(px, 0);
    ctx.lineTo(px, -96);
    ctx.stroke();
  }

  // Golden hay bed on stable floor
  ctx.fillStyle = '#EAB308';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, -2, 74, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Warm golden glow inside the stable once the manger appears
  if (s2 > 0.02) {
    const innerGlow = ctx.createRadialGradient(0, -34, 4, 0, -34, 72);
    innerGlow.addColorStop(0, `rgba(254, 240, 138, ${0.46 * s2 * calmGlow * (done ? 1.25 : 1)})`);
    innerGlow.addColorStop(0.6, `rgba(251, 191, 36, ${0.16 * s2 * calmGlow})`);
    innerGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = innerGlow;
    ctx.beginPath();
    ctx.arc(0, -34, 72, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- STAGE 4 (drawn behind Mary/Joseph/Manger for proper depth!): Ox & Donkey ---
  if (s4 > 0.01) {
    const aSc = easeOutBack(s4);
    ctx.save();
    ctx.scale(aSc, aSc);

    // Gentle brown Ox on back-left
    ctx.save();
    ctx.translate(-46, -24);
    ctx.fillStyle = '#92400E';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 4, 18, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Ox head
    ctx.beginPath();
    ctx.arc(10, -8, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Curved cream horns
    ctx.strokeStyle = '#FEF3C7';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(4, -15);
    ctx.quadraticCurveTo(0, -24, 6, -24);
    ctx.moveTo(15, -15);
    ctx.quadraticCurveTo(20, -24, 14, -24);
    ctx.stroke();
    // Snout & gentle eyes
    ctx.fillStyle = '#FDBA74';
    ctx.beginPath();
    ctx.ellipse(13, -4, 6, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(8, -10, 1.5, 0, Math.PI * 2);
    ctx.arc(14, -10, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Gentle grey Donkey on back-right
    ctx.save();
    ctx.translate(46, -22);
    ctx.fillStyle = '#94A3B8';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 4, 16, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Long donkey ears
    ctx.beginPath();
    ctx.ellipse(-12, -22, 3.5, 10, -0.35, 0, Math.PI * 2);
    ctx.ellipse(-4, -22, 3.5, 10, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Donkey head
    ctx.beginPath();
    ctx.arc(-8, -8, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.ellipse(-11, -5, 5, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-10, -10, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  // --- STAGE 3: Maria & Jozef ---
  if (s3 > 0.01) {
    const mjSc = easeOutBack(s3);
    ctx.save();
    ctx.scale(mjSc, mjSc);

    // Maria (left of manger, sky-blue cloak & warm veil)
    ctx.save();
    ctx.translate(-26, -4);
    ctx.fillStyle = '#2563EB';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-12, 0);
    ctx.quadraticCurveTo(-11, -36, 0, -40);
    ctx.quadraticCurveTo(11, -36, 12, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Head & veil
    ctx.fillStyle = '#1D4ED8';
    ctx.beginPath();
    ctx.arc(0, -45, 10.5, Math.PI * 0.9, Math.PI * 2.1);
    ctx.lineTo(10, -35);
    ctx.lineTo(-10, -35);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FED7AA';
    ctx.beginPath();
    ctx.arc(1, -44, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-1, -45, 1.3, 0, Math.PI * 2);
    ctx.arc(4, -45, 1.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Jozef (right of manger, warm brown cloak & staff)
    ctx.save();
    ctx.translate(27, -4);
    ctx.fillStyle = '#B45309';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-12, 0);
    ctx.quadraticCurveTo(-11, -40, 0, -45);
    ctx.quadraticCurveTo(11, -40, 12, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Head & beard
    ctx.fillStyle = '#FED7AA';
    ctx.beginPath();
    ctx.arc(-1, -50, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#78350F';
    ctx.beginPath();
    ctx.arc(-1, -47, 7, 0.2, Math.PI - 0.2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-3.5, -51, 1.3, 0, Math.PI * 2);
    ctx.arc(1.5, -51, 1.3, 0, Math.PI * 2);
    ctx.fill();
    // Wooden staff
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(15, -56);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  // --- STAGE 2: Wooden Manger (Kribbe) & Glowing Baby Jesus ---
  if (s2 > 0.01) {
    const mSc = easeOutBack(s2);
    ctx.save();
    ctx.translate(0, -4);
    ctx.scale(mSc, mSc);

    // Crossed wooden legs of manger
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(-11, 2);
    ctx.lineTo(8, -14);
    ctx.moveTo(11, 2);
    ctx.lineTo(-8, -14);
    ctx.stroke();
    ctx.strokeStyle = '#92400E';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Golden hay cushion
    ctx.fillStyle = '#FACC15';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, -16, 15, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Swaddled Baby Jesus + gentle golden halo
    ctx.strokeStyle = `rgba(254, 240, 138, ${0.95 * calmGlow})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(-4, -22, 7.5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#FFFBEB';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.ellipse(2, -18, 9, 5, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FED7AA';
    ctx.beginPath();
    ctx.arc(-5, -21, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Front wooden crib cradle
    ctx.fillStyle = '#B45309';
    ctx.beginPath();
    ctx.moveTo(-15, -16);
    ctx.lineTo(15, -16);
    ctx.lineTo(11, -6);
    ctx.lineTo(-11, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Front wooden support posts & pitched golden straw roof (drawn over interior!)
  ctx.fillStyle = '#78350F';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-80, -88, 10, 90, 2);
  ctx.roundRect(70, -88, 10, 90, 2);
  ctx.fill();
  ctx.stroke();

  // Thick thatched golden straw gable roof
  ctx.fillStyle = '#D97706';
  ctx.beginPath();
  ctx.moveTo(-94, -80);
  ctx.lineTo(0, -134);
  ctx.lineTo(94, -80);
  ctx.lineTo(84, -71);
  ctx.lineTo(0, -118);
  ctx.lineTo(-84, -71);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Lighter golden straw highlight tufts on roof
  ctx.strokeStyle = '#FDE047';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-78, -82);
  ctx.lineTo(0, -126);
  ctx.lineTo(78, -82);
  ctx.stroke();

  ctx.restore(); // end stable scale

  // --- STAGE 5: Shepherd & Two Fluffy Little Sheep right in front! ---
  if (s5 > 0.01) {
    const shSc = easeOutBack(s5);
    ctx.save();
    ctx.scale(shSc, shSc);

    // Friendly Shepherd standing just left-front of the stable
    ctx.save();
    ctx.translate(-86, 4);
    ctx.fillStyle = '#15803D';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.quadraticCurveTo(-9, -34, 0, -38);
    ctx.quadraticCurveTo(9, -34, 10, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FED7AA';
    ctx.beginPath();
    ctx.arc(0, -43, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Shepherd crook
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-11, 0);
    ctx.lineTo(-11, -46);
    ctx.arc(-15, -46, 4, 0, Math.PI, true);
    ctx.stroke();
    ctx.restore();

    // Two fluffy white sheep!
    const drawSheep = (sx: number, sy: number, flip: number) => {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(flip, 1);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      // Legs
      ctx.beginPath();
      ctx.moveTo(-6, 0);
      ctx.lineTo(-6, -8);
      ctx.moveTo(6, 0);
      ctx.lineTo(6, -8);
      ctx.stroke();
      // Fluffy cloud wool body
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.arc(-6, -12, 7.5, 0, Math.PI * 2);
      ctx.arc(2, -14, 8, 0, Math.PI * 2);
      ctx.arc(7, -11, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Cute dark head
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.ellipse(13, -13, 5.5, 4.5, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(14.5, -14, 1.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawSheep(-60, 10, 1);
    drawSheep(62, 10, -1);
    ctx.restore();
  }

  // --- STAGE 6: Radiant Star of Bethlehem shining high above the gable! ---
  if (s6 > 0.01) {
    const starSc = easeOutBack(s6);
    const twinkle = 0.72 + 0.28 * Math.sin(t * 3.1);
    ctx.save();
    ctx.translate(0, -158);
    ctx.scale(starSc, starSc);

    // Soft golden beam shining straight down onto the stable roof & manger
    const beamGrad = ctx.createLinearGradient(0, 0, 0, 145);
    beamGrad.addColorStop(0, `rgba(254, 249, 195, ${0.42 * calmGlow * twinkle})`);
    beamGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(-4, 0);
    ctx.lineTo(4, 0);
    ctx.lineTo(48, 145);
    ctx.lineTo(-48, 145);
    ctx.closePath();
    ctx.fill();

    // Starburst halo
    const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, 38 * twinkle);
    halo.addColorStop(0, `rgba(255, 251, 235, ${0.95 * calmGlow})`);
    halo.addColorStop(0.5, `rgba(250, 204, 21, ${0.42 * calmGlow})`);
    halo.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, 38 * twinkle, 0, Math.PI * 2);
    ctx.fill();

    // Crisp golden Bethlehem star
    ctx.fillStyle = '#FEF08A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    drawFourPointStar(ctx, 0, 0, 17);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    drawFourPointStar(ctx, 0, 0, 8.5);
    ctx.restore();
  }

  ctx.restore();
}

function drawWorkshopLiveAtmosphere(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  coverRect: CoverRect | null,
  t: number,
  snow: SnowParticle[],
  dt: number,
  stormBlend: number,
  done: boolean
) {
  // 1. Live falling snow aligned accurately inside the painted center window panes
  const winX = coverRect ? coverRect.dx + coverRect.drawW * 0.4 : w * 0.4;
  const winY = coverRect ? coverRect.dy + coverRect.drawH * 0.16 : h * 0.16;
  const winW = coverRect ? coverRect.drawW * 0.21 : w * 0.21;
  const winH = coverRect ? coverRect.drawH * 0.33 : h * 0.33;

  ctx.save();
  ctx.beginPath();
  ctx.rect(winX, winY, winW, winH);
  ctx.clip();
  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < snow.length; i++) {
    const fl = snow[i];
    fl.y += fl.vy * dt;
    fl.x += (fl.vx + Math.sin(t * 1.4 + i) * 0.025) * dt;
    if (fl.y > 1.05) {
      fl.y = -0.05;
      fl.x = Math.random();
    }
    if (fl.x < 0) fl.x = 1;
    if (fl.x > 1) fl.x = 0;
    ctx.globalAlpha = fl.alpha * 0.85;
    ctx.beginPath();
    ctx.arc(winX + fl.x * winW, winY + fl.y * winH, fl.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 2. Warm pulsing fireplace glow radiating from the right hearth
  const firePulse =
    (0.14 + Math.sin(t * 9.5) * 0.03 + Math.cos(t * 15) * 0.015) *
    (1 - stormBlend * 0.7) *
    (done ? 1.3 : 1);
  const hearthX = coverRect ? coverRect.dx + coverRect.drawW * 0.9 : w * 0.9;
  const hearthY = coverRect ? coverRect.dy + coverRect.drawH * 0.67 : h * 0.67;
  const hearthGrad = ctx.createRadialGradient(hearthX, hearthY, 12, hearthX, hearthY, w * 0.34);
  hearthGrad.addColorStop(0, `rgba(251, 146, 60, ${firePulse * 1.7})`);
  hearthGrad.addColorStop(0.5, `rgba(245, 158, 11, ${firePulse * 0.7})`);
  hearthGrad.addColorStop(1, 'rgba(251, 146, 60, 0)');
  ctx.fillStyle = hearthGrad;
  ctx.fillRect(0, 0, w, h);
}

interface GiftStackSlot {
  stepIndex: number; // 0-based milestone step when this gift appears!
  x: number;
  y: number;
  boxIndex: number;
}

const GIFT_STACK_SLOTS: GiftStackSlot[] = [
  // Bottom row (6 wide wrapped gifts around the tree base)
  { stepIndex: 0, x: -58, y: -12, boxIndex: 0 },
  { stepIndex: 2, x: -24, y: -14, boxIndex: 1 },
  { stepIndex: 2, x: 14, y: -11, boxIndex: 2 },
  { stepIndex: 5, x: 50, y: -13, boxIndex: 3 },
  { stepIndex: 5, x: -86, y: -11, boxIndex: 4 },
  { stepIndex: 8, x: 84, y: -11, boxIndex: 5 },

  // Second stacked row (5 gifts resting snugly atop the base row!)
  { stepIndex: 8, x: -42, y: -36, boxIndex: 2 },
  { stepIndex: 10, x: -6, y: -38, boxIndex: 0 },
  { stepIndex: 10, x: 32, y: -36, boxIndex: 4 },
  { stepIndex: 13, x: -72, y: -34, boxIndex: 1 },
  { stepIndex: 13, x: 66, y: -35, boxIndex: 3 },

  // Third joyful peak row (4 crowning presents!)
  { stepIndex: 15, x: -24, y: -60, boxIndex: 5 },
  { stepIndex: 15, x: 14, y: -59, boxIndex: 1 },
  { stepIndex: 17, x: -52, y: -57, boxIndex: 0 },
  { stepIndex: 17, x: 46, y: -58, boxIndex: 2 },
];

function drawGrowingGiftStack(
  ctx: CanvasRenderingContext2D,
  x: number,
  floorY: number,
  stepAnims: number[],
  t: number,
  done: boolean,
  giftScale = 1
) {
  ctx.save();
  ctx.translate(x, floorY);
  ctx.scale(giftScale, giftScale);
  for (let i = 0; i < GIFT_STACK_SLOTS.length; i++) {
    const slot = GIFT_STACK_SLOTS[i];
    const anim = stepAnims[slot.stepIndex] ?? 0;
    if (anim <= 0.01) continue;
    const sc = easeOutBack(anim);
    const box = GIFT_PALETTE[slot.boxIndex % GIFT_PALETTE.length];
    const bounce = done ? Math.abs(Math.sin(t * 4.5 + i)) * 5 : 0;
    ctx.save();
    ctx.translate(slot.x, slot.y - bounce);
    ctx.scale(sc, sc);
    drawInkedGift(ctx, 0, 0, box);
    ctx.restore();
  }
  ctx.restore();
}

const CUSTOM_TREE_SPOTS: { u: number; v: number }[] = [
  { u: 0.205, v: 0.55 },
  { u: 0.14, v: 0.62 },
  { u: 0.27, v: 0.63 },
  { u: 0.175, v: 0.45 },
  { u: 0.24, v: 0.45 },
  { u: 0.205, v: 0.34 },
  { u: 0.125, v: 0.72 },
  { u: 0.285, v: 0.72 },
];

function drawCustomTreeOrnaments(
  ctx: CanvasRenderingContext2D,
  rect: CoverRect,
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
    const sizeMul = item.size === 'klein' ? 0.075 : item.size === 'groot' ? 0.125 : 0.098;
    const maxDim = drawH * sizeMul;
    const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
    const drawImgW = aspect >= 1 ? maxDim : maxDim * aspect;
    const drawImgH = aspect >= 1 ? maxDim / aspect : maxDim;
    const sway =
      Math.sin(t * 2.0 + idx * 1.4) * 0.07 +
      (stormBlend > 0.15 ? Math.sin(t * 26 + idx * 3) * 0.18 * stormBlend : 0);

    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(sway);

    // Tiny golden hanging string
    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -drawImgH * 0.5 - 8);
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
  rect: CoverRect,
  items: CustomCreature[],
  imgMap: Map<string, HTMLImageElement>,
  showNames: boolean,
  t: number,
  stormBlend: number,
  done: boolean
) {
  const { dx, dy, drawW, drawH } = rect;
  const floorSpots = [0.37, 0.46, 0.55, 0.62, 0.09, 0.33, 0.50, 0.59];

  items.forEach((item, idx) => {
    const img = imgMap.get(item.id);
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const u = floorSpots[idx % floorSpots.length] + Math.floor(idx / floorSpots.length) * 0.025;
    const px = dx + u * drawW;
    const py = dy + (0.875 + (idx % 2) * 0.025) * drawH;
    const sizeMul = item.size === 'klein' ? 0.12 : item.size === 'groot' ? 0.2 : 0.16;
    const maxDim = drawH * sizeMul;
    const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
    const drawImgW = aspect >= 1 ? maxDim : maxDim * aspect;
    const drawImgH = aspect >= 1 ? maxDim / aspect : maxDim;
    const bounce = done
      ? Math.abs(Math.sin(t * 5 + idx)) * 7
      : Math.sin(t * 2.2 + idx * 1.1) * 2;
    const shakeX = stormBlend > 0.2 ? Math.sin(t * 30 + idx) * 2.5 * stormBlend : 0;

    ctx.save();
    // Contact shadow on floorboards
    ctx.fillStyle = 'rgba(24, 12, 5, 0.28)';
    ctx.beginPath();
    ctx.ellipse(px, py - 1, drawImgW * 0.38, 5, 0, 0, Math.PI * 2);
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

function drawInkedGift(ctx: CanvasRenderingContext2D, x: number, y: number, box: GiftBox) {
  ctx.save();
  ctx.translate(x, y);

  // Drop shadow
  ctx.fillStyle = 'rgba(20, 10, 4, 0.25)';
  ctx.beginPath();
  ctx.ellipse(0, box.h / 2 + 2, box.w * 0.55, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Main inked box with two-tone cel shadow on right side
  ctx.fillStyle = box.color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-box.w / 2, -box.h / 2, box.w, box.h, 3);
  ctx.fill();

  ctx.fillStyle = box.shadow;
  ctx.fillRect(box.w * 0.18, -box.h / 2 + 1, box.w * 0.32 - 1, box.h - 2);

  // Lid lip highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.fillRect(-box.w / 2 + 1, -box.h / 2 + 1, box.w - 2, 5);

  // Crisp ribbon straps
  ctx.fillStyle = box.ribbon;
  ctx.fillRect(-3.5, -box.h / 2, 7, box.h);
  ctx.fillRect(-box.w / 2, -3.5, box.w, 7);

  // Re-stroke crisp outer ink contour
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-box.w / 2, -box.h / 2, box.w, box.h, 3);
  ctx.stroke();

  // Looped cartoon ribbon bow
  ctx.fillStyle = box.ribbon;
  ctx.beginPath();
  ctx.ellipse(-6, -box.h / 2 - 4, 6.5, 3.8, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(6, -box.h / 2 - 4, 6.5, 3.8, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -box.h / 2 - 2.5, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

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

interface DrawSantaParams {
  x: number;
  y: number;
  scale: number;
  squashX: number;
  squashY: number;
  facing: 1 | -1;
  walkPhase: number;
  hatLag: number;
  state: SantaState;
  stateTimer: number;
  carryingGift: GiftBox | null;
  noiseStatus: NoiseStatus;
  t: number;
}

/**
 * Classic Hanna-Barbera Cel-Animated Santa Claus:
 * Expressive dark-sepia ink linework, two-tone cel shading, sculpted beard curls,
 * upturned cartoon boots with heel-toe stride, half-moon spectacles, and lively squash & stretch.
 */
function drawHannaBarberaSanta(ctx: CanvasRenderingContext2D, p: DrawSantaParams) {
  const {
    x,
    y,
    scale,
    squashX,
    squashY,
    facing,
    walkPhase,
    hatLag,
    state,
    stateTimer,
    carryingGift,
    noiseStatus,
    t,
  } = p;

  const isFrontFacing =
    state === 'approaching_screen' ||
    state === 'nose_bump' ||
    state === 'backing_up' ||
    noiseStatus !== 'stil';
  const isWalking =
    noiseStatus === 'stil' &&
    (state === 'walking_to_bench' ||
      state === 'carrying_to_pile' ||
      state === 'approaching_screen' ||
      state === 'backing_up' ||
      state === 'walking_off_for_peek');
  const isBumped = state === 'nose_bump';

  const stride = isWalking ? Math.sin(walkPhase) : 0;
  const bodyTilt = isWalking ? Math.cos(walkPhase) * 0.045 : 0;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Soft warm floor contact shadow
  ctx.fillStyle = 'rgba(28, 12, 4, 0.34)';
  ctx.beginPath();
  ctx.ellipse(0, 7, 46, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(squashX, squashY);
  if (!isFrontFacing) {
    ctx.scale(facing, 1);
  }
  ctx.rotate(bodyTilt);

  // --- 1. Articulated Cartoon Boots & Trousers ---
  drawSantaBoot(ctx, -18 + stride * 11, -16 - Math.max(0, stride * 8), stride * 0.22, -1);
  drawSantaBoot(ctx, 18 - stride * 11, -16 - Math.max(0, -stride * 8), -stride * 0.22, 1);

  // --- 2. Back Arm (when walking sideways) ---
  if (!isFrontFacing && !carryingGift) {
    drawSantaArm(ctx, -26, -78, -38 - stride * 14, -46 + Math.abs(stride) * 6, '#B91C1C');
  }

  // --- 3. Sculpted Pear-Shaped Red Velvet Coat with Cel Shading ---
  ctx.save();
  ctx.fillStyle = '#D92626';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(-26, -98);
  ctx.bezierCurveTo(-48, -76, -50, -34, -40, -18);
  ctx.quadraticCurveTo(0, -10, 40, -18);
  ctx.bezierCurveTo(50, -34, 48, -76, 26, -98);
  ctx.closePath();
  ctx.fill();

  // Cel shadow crescent along left/bottom edge of belly
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#991B1B';
  ctx.beginPath();
  ctx.ellipse(-28, -46, 28, 52, 0.12, 0, Math.PI * 2);
  ctx.fill();
  // Warm firelight highlight on right belly
  ctx.fillStyle = 'rgba(254, 215, 170, 0.2)';
  ctx.beginPath();
  ctx.ellipse(24, -64, 16, 28, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Re-stroke coat contour cleanly
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.stroke();

  // Fluffy scalloped white coat hem trim
  ctx.fillStyle = '#FFFDF9';
  ctx.beginPath();
  ctx.moveTo(-42, -24);
  ctx.quadraticCurveTo(-24, -17, 0, -18);
  ctx.quadraticCurveTo(24, -17, 42, -24);
  ctx.quadraticCurveTo(45, -14, 38, -11);
  ctx.quadraticCurveTo(18, -7, 0, -8);
  ctx.quadraticCurveTo(-18, -7, -38, -11);
  ctx.quadraticCurveTo(-45, -14, -42, -24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Center plush white coat placket
  ctx.fillStyle = '#FFFDF9';
  ctx.beginPath();
  ctx.roundRect(-6.5, -94, 13, 78, 5);
  ctx.fill();
  ctx.stroke();

  // Curved leather belt with bevelled golden buckle
  ctx.fillStyle = '#1E1B18';
  ctx.beginPath();
  ctx.moveTo(-43, -55);
  ctx.quadraticCurveTo(0, -45, 43, -55);
  ctx.lineTo(44, -42);
  ctx.quadraticCurveTo(0, -32, -44, -42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Golden buckle
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.roundRect(-12, -52, 24, 19, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FEF08A';
  ctx.fillRect(-9, -49, 18, 4);
  ctx.fillStyle = '#1E1B18';
  ctx.beginPath();
  ctx.roundRect(-6, -46, 12, 7, 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // --- 4. Expressive Head & Sculpted Beard ---
  const headBob = isWalking ? Math.sin(walkPhase * 2) * 2.2 : 0;
  drawHannaBarberaHead(ctx, 0, -116 + headBob, {
    isBumped,
    stateTimer,
    noiseStatus,
    t,
    hatLag,
    lookX: isFrontFacing ? 0 : 4.5,
  });

  // --- 5. Foreground Expressive Arms & Mittens ---
  if (noiseStatus === 'te-luid') {
    // Both gloved hands clapped over ears in classic cartoon shock!
    drawSantaArm(ctx, -32, -82, -44, -116, '#DC2626');
    drawSantaArm(ctx, 32, -82, 44, -116, '#DC2626');
  } else if (noiseStatus === 'rumoerig') {
    // One hand on hip, one cupped behind ear listening carefully
    drawSantaArm(ctx, -32, -82, -44, -52, '#DC2626');
    drawSantaArm(ctx, 32, -82, 40, -114, '#DC2626');
  } else if (carryingGift) {
    // Holding a wrapped gift warmly in both mittens
    drawSantaArm(ctx, -20, -78, 18, -68, '#B91C1C');
    drawInkedGift(ctx, 32, -74, carryingGift);
    drawSantaArm(ctx, 18, -78, 38, -64, '#DC2626');
  } else if (isBumped) {
    // Rubbing his squished red nose with a mittened hand!
    const rub = Math.sin(stateTimer * 13) * 3.5;
    drawSantaArm(ctx, -32, -80, -46, -50, '#DC2626');
    drawSantaArm(ctx, 32, -80, 14 + rub, -104, '#DC2626');
  } else if (state === 'approaching_screen') {
    // Big joyful wave as he strides straight toward the classroom!
    const wave = Math.sin(t * 10) * 12;
    drawSantaArm(ctx, -32, -80, -44, -48 - stride * 8, '#DC2626');
    drawSantaArm(ctx, 32, -80, 48 + wave * 0.5, -118 + wave * 0.3, '#DC2626');
  } else if (isFrontFacing) {
    drawSantaArm(ctx, -32, -80, -44, -48 - stride * 10, '#DC2626');
    drawSantaArm(ctx, 32, -80, 44, -48 + stride * 10, '#DC2626');
  } else {
    // Front swinging arm while walking sideways
    drawSantaArm(ctx, 8, -78, 12 + stride * 16, -46 - Math.abs(stride) * 4, '#DC2626');
  }

  // Cartoon reaction icon (! or ?) above hat when Rumoerig or Te luid
  if (noiseStatus === 'te-luid' || noiseStatus === 'rumoerig') {
    ctx.save();
    ctx.font = '800 30px "Outfit", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = noiseStatus === 'te-luid' ? '#FEF08A' : '#FDE68A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.5;
    const sym = noiseStatus === 'te-luid' ? '!' : '?';
    ctx.strokeText(sym, 0, -182);
    ctx.fillText(sym, 0, -182);
    ctx.restore();
  }

  ctx.restore();
}

function drawSantaBoot(
  ctx: CanvasRenderingContext2D,
  bx: number,
  by: number,
  angle: number,
  toeDir: 1 | -1
) {
  ctx.save();
  ctx.translate(bx, by);
  ctx.rotate(angle);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;

  // Boot body with upturned classic cartoon toe
  ctx.fillStyle = '#1E1B18';
  ctx.beginPath();
  ctx.moveTo(-10, -10);
  ctx.lineTo(10, -10);
  ctx.lineTo(11, 8);
  ctx.quadraticCurveTo(18 * toeDir, 10, 17 * toeDir, 18);
  ctx.lineTo(-11 * toeDir, 18);
  ctx.quadraticCurveTo(-13 * toeDir, 10, -10, 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Boot glossy highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.beginPath();
  ctx.ellipse(5 * toeDir, 11, 5, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Fluffy white fur boot cuff
  ctx.fillStyle = '#FFFDF9';
  ctx.beginPath();
  ctx.roundRect(-12, -13, 24, 8, 4);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawSantaArm(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  ex: number,
  ey: number,
  sleeveColor: string
) {
  ctx.save();
  const midX = (sx + ex) / 2 + (ex >= sx ? 6 : -6);
  const midY = (sy + ey) / 2 + 6;

  // Outer ink stroke of sleeve
  ctx.strokeStyle = INK;
  ctx.lineWidth = 20;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.quadraticCurveTo(midX, midY, ex, ey);
  ctx.stroke();

  // Inner red velvet sleeve fill
  ctx.strokeStyle = sleeveColor;
  ctx.lineWidth = 14.5;
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.quadraticCurveTo(midX, midY, ex, ey);
  ctx.stroke();

  // Fluffy white wrist cuff
  ctx.fillStyle = '#FFFDF9';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(ex - (ex - midX) * 0.18, ey - (ey - midY) * 0.18, 9.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Forest-green cartoon mitten with thumb
  ctx.fillStyle = '#15803D';
  ctx.beginPath();
  ctx.arc(ex, ey, 9.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Mitten thumb
  ctx.beginPath();
  ctx.arc(ex + (ex >= sx ? -6 : 6), ey - 4, 4.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawHannaBarberaHead(
  ctx: CanvasRenderingContext2D,
  hx: number,
  hy: number,
  opts: {
    isBumped: boolean;
    stateTimer: number;
    noiseStatus: NoiseStatus;
    t: number;
    hatLag: number;
    lookX: number;
  }
) {
  const { isBumped, stateTimer, noiseStatus, t, hatLag, lookX } = opts;

  ctx.save();
  ctx.translate(hx, hy);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;

  // Ears peeking out on sides
  ctx.fillStyle = '#F7C9A6';
  ctx.beginPath();
  ctx.arc(-25, 0, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(25, 0, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Warm sculpted face with soft lower cheek curve
  ctx.fillStyle = '#FDE2C4';
  ctx.beginPath();
  ctx.ellipse(0, -1, 26, 25, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Warm rosy Hanna-Barbera cheek apples
  ctx.fillStyle = 'rgba(244, 63, 94, 0.34)';
  ctx.beginPath();
  ctx.ellipse(-14, 5, 7.5, 5, -0.1, 0, Math.PI * 2);
  ctx.ellipse(14, 5, 7.5, 5, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Sculpted cloud-like layered white beard with ink contour
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-25, 2);
  ctx.bezierCurveTo(-34, 18, -26, 36, -12, 40);
  ctx.quadraticCurveTo(0, 48, 12, 40);
  ctx.bezierCurveTo(26, 36, 34, 18, 25, 2);
  ctx.quadraticCurveTo(14, 12, 0, 12);
  ctx.quadraticCurveTo(-14, 12, -25, 2);
  ctx.closePath();
  ctx.fill();

  // Soft lavender-blue cel shadow along beard bottom
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.ellipse(0, 40, 26, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.stroke();

  // Cheerful mouth peeking beneath mustache
  ctx.fillStyle = '#991B1B';
  if (noiseStatus === 'te-luid' || isBumped) {
    ctx.beginPath();
    ctx.ellipse(0, 20, 5.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(0, 16, 7.5, 0.12 * Math.PI, 0.88 * Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Little pink cartoon tongue hint
    ctx.fillStyle = '#FB7185';
    ctx.beginPath();
    ctx.ellipse(0, 20.5, 4, 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sculpted curling walrus mustache (two lush ink-outlined halves)
  const stacheBob = Math.sin(t * 5) * 0.04;
  ctx.fillStyle = '#FFFDF9';
  ctx.save();
  ctx.rotate(stacheBob);
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(-8, 5, -22, 9, -21, 17);
  ctx.bezierCurveTo(-15, 20, -6, 17, 0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(8, 5, 22, 9, 21, 17);
  ctx.bezierCurveTo(15, 20, 6, 17, 0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // --- Classic Hanna-Barbera Expressive Oval Cartoon Eyes ---
  const blink = !isBumped && noiseStatus === 'stil' && Math.sin(t * 1.15) > 0.968;
  const eyeY = -5;
  const eyeSpacing = 9.5;

  if (blink) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(-eyeSpacing, eyeY + 1, 5.5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(eyeSpacing, eyeY + 1, 5.5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  } else {
    // Tall white cartoon eye ovals with crisp ink outline
    [-eyeSpacing, eyeSpacing].forEach((ex) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(ex, eyeY, 6.2, 8.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Pupils: comically cross-eyed right onto his red nose when bumped!
    const lpx = isBumped ? -eyeSpacing + 3.2 : -eyeSpacing + lookX * 0.45;
    const rpx = isBumped ? eyeSpacing - 3.2 : eyeSpacing + lookX * 0.45;
    const py = isBumped ? eyeY + 2.5 : eyeY + 0.5;
    const pr = noiseStatus === 'te-luid' ? 2.4 : 3.2;

    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.ellipse(lpx, py, pr, pr * 1.15, 0, 0, Math.PI * 2);
    ctx.ellipse(rpx, py, pr, pr * 1.15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Crisp cartoon eye sparkle highlight
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(lpx - 1.1, py - 1.5, 1.3, 0, Math.PI * 2);
    ctx.arc(rpx - 1.1, py - 1.5, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Half-Moon Golden Spectacles (slip slightly crooked when nose is bumped!)
  ctx.save();
  ctx.translate(0, isBumped ? 2.5 : 0);
  ctx.rotate(isBumped ? 0.16 : 0);
  ctx.strokeStyle = '#B45309';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.arc(-eyeSpacing, eyeY + 2.5, 7, 0.05 * Math.PI, 0.95 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(eyeSpacing, eyeY + 2.5, 7, 0.05 * Math.PI, 0.95 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-2.5, eyeY + 2.5);
  ctx.lineTo(2.5, eyeY + 2.5);
  ctx.stroke();
  ctx.restore();

  // Thick expressive tufted white eyebrows
  const browLift = noiseStatus === 'te-luid' || isBumped ? -4.5 : noiseStatus === 'rumoerig' ? -1.5 : 0;
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(-10.5, -15 + browLift, 8, 3.6, isBumped ? -0.25 : 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(10.5, -15 + browLift, 8, 3.6, isBumped ? 0.25 : -0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Sculpted glossy cherry nose (visibly squishes wide & flat against screen glass on bump!)
  const noseRx = isBumped ? 10.5 : 6.4;
  const noseRy = isBumped ? 7.6 : 5.4;
  ctx.fillStyle = isBumped ? '#EF4444' : '#F43F5E';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.ellipse(0, 5.5, noseRx, noseRy, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Crisp glossy specular oval on nose
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.beginPath();
  ctx.ellipse(-2.2, 3.4, noseRx * 0.34, noseRy * 0.28, -0.25, 0, Math.PI * 2);
  ctx.fill();

  // --- Classic Floppy Velvet Santa Hat with Inertia Pom-Pom ---
  const pomSway = Math.sin(t * 3.4) * 3.5 + hatLag * 24;
  ctx.save();
  ctx.fillStyle = '#DC2626';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-26, -15);
  ctx.bezierCurveTo(-20, -54, 14, -56, 30 + pomSway * 0.4, -30 + pomSway * 0.35);
  ctx.quadraticCurveTo(22, -18, 26, -15);
  ctx.closePath();
  ctx.fill();

  // Hat fold shadow crease
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#991B1B';
  ctx.beginPath();
  ctx.ellipse(-18, -32, 16, 22, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.stroke();

  // Scalloped fluffy white fur hat brim
  ctx.fillStyle = '#FFFDF9';
  ctx.beginPath();
  ctx.roundRect(-29, -23, 58, 12.5, 7);
  ctx.fill();
  ctx.stroke();

  // Heavy bouncy white pom-pom
  ctx.beginPath();
  ctx.arc(32 + pomSway * 0.45, -28 + pomSway * 0.45, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Classic Hanna-Barbera orbiting stars & shock lines when he bumps his nose!
  if (isBumped) {
    for (let i = 0; i < 4; i++) {
      const a = stateTimer * 4.8 + (i * Math.PI * 2) / 4;
      const sx = Math.cos(a) * 28;
      const sy = -42 + Math.sin(a) * 8;
      ctx.fillStyle = i % 2 === 0 ? '#FACC15' : '#FEF08A';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.4;
      drawFourPointStar(ctx, sx, sy, 6);
      ctx.stroke();
    }
  }

  ctx.restore();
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

  // Gentle tiptoe reach & Hanna-Barbera squash-and-stretch while hanging the glossy bauble!
  const reachCycle = isQuiet ? Math.sin(stateTimer * 2.8) : 0;
  const tiptoeLift = isQuiet ? Math.max(0, reachCycle) * (drawH * 0.032) : 0;
  const stretchY = isQuiet ? 1 + reachCycle * 0.026 : 1;
  const stretchX = 1 / stretchY;
  const gentleTilt = isQuiet ? -0.025 + Math.sin(stateTimer * 2.8) * 0.03 : 0;
  const startledJump = noiseStatus === 'te-luid' ? Math.abs(Math.sin(t * 14)) * (drawH * 0.06) : 0;
  const startledShake = noiseStatus === 'te-luid' ? Math.sin(t * 36) * 3.5 : 0;

  ctx.save();
  // Grounded soft floor shadow under Santa's boots
  ctx.fillStyle = 'rgba(28, 12, 4, 0.32)';
  ctx.beginPath();
  ctx.ellipse(x, y - 2, drawW * 0.28, Math.max(6, drawH * 0.04), 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(x + startledShake, y - tiptoeLift - startledJump);
  ctx.scale(stretchX, stretchY);
  ctx.rotate(gentleTilt);
  // Sprite naturally faces LEFT toward the Christmas tree!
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
    noiseStatus: NoiseStatus;
    t: number;
  }
) {
  const { x, y, floorY, targetHeight, squashX, squashY, facing, walkPhase, isMoving, noiseStatus, t } = p;
  const drawH = targetHeight;
  const drawW = drawH * sprite.aspect;
  const startledJump = noiseStatus === 'te-luid' ? Math.abs(Math.sin(t * 14)) * (drawH * 0.065) : 0;
  const startledShake = noiseStatus === 'te-luid' ? Math.sin(t * 36) * 3.5 : 0;
  const strideTilt = isMoving
    ? Math.sin(walkPhase) * 0.055
    : noiseStatus === 'rumoerig'
      ? Math.sin(t * 10) * 0.025
      : 0;

  ctx.save();
  // Grounded soft floor contact shadow underneath Santa's boots
  ctx.fillStyle = 'rgba(28, 12, 4, 0.34)';
  ctx.beginPath();
  ctx.ellipse(x, floorY - 2, drawW * 0.34, Math.max(6, drawH * 0.042), 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(x + startledShake, y - startledJump);
  ctx.scale(facing * squashX, squashY);
  ctx.rotate(strideTilt);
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

function drawSantaBumpCelSprite(
  ctx: CanvasRenderingContext2D,
  sprite: ProcessedSprite,
  w: number,
  h: number,
  stateTimer: number,
  t: number,
  noiseStatus: NoiseStatus
) {
  // Classic Hanna-Barbera elastic recoil after bumping his nose on the screen glass!
  const recoil = Math.sin(stateTimer * 20) * Math.exp(-stateTimer * 3.6);
  const sx = 1 + recoil * 0.09;
  const sy = 1 - recoil * 0.07;
  const shakeX = Math.sin(t * 32) * Math.exp(-stateTimer * 2.5) * 6;
  const drawH = h * 0.88;
  const drawW = drawH * sprite.aspect;

  ctx.save();
  ctx.translate(w * 0.5 + shakeX, h * 0.55);
  ctx.scale(sx, sy);
  ctx.drawImage(sprite.canvas, -drawW / 2, -drawH / 2, drawW, drawH);

  // Extra lively orbiting golden comic stars around Santa's dizzy hat!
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
  // Anchor flush to the exact left or right screen frame edge so Santa's hand grips the border
  const anchorX = isLeft ? -4 : w + 4;
  const anchorY = isBottom ? h * 0.72 : h * 0.44;
  ctx.translate(anchorX, anchorY + tremble);
  if (!isLeft) {
    ctx.scale(-1, 1);
  }
  ctx.rotate((isBottom ? -0.14 : 0.04) + sway);

  // Slide smoothly out from behind the screen edge (offset -drawW -> -drawW * 0.06)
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
  // Warm foggy breath smudge right on the screen glass
  const fogAlpha = Math.max(0, 0.28 * (1 - stateTimer / 3.0));
  const fogGrad = ctx.createRadialGradient(cx, cy + 16, 8, cx, cy + 16, 84);
  fogGrad.addColorStop(0, `rgba(255, 255, 255, ${fogAlpha})`);
  fogGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = fogGrad;
  ctx.beginPath();
  ctx.arc(cx, cy + 16, 84, 0, Math.PI * 2);
  ctx.fill();

  // Impact ripple rings + classic cartoon action ticks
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

  // Classic inked cartoon speech bubble ("Oeps! Mijn neus!") kept comfortably inside viewport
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

    // Seam cover inside bubble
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

function drawHannaBarberaPeekingSanta(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  side: PeekSide,
  progress: number,
  t: number,
  noiseStatus: NoiseStatus
) {
  if (progress <= 0.01) return;

  const peekScale = Math.min(2.25, Math.max(1.5, Math.min(w, h) / 260));
  const lookX = Math.sin(t * 2.2) * 5.5;

  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;

  if (side === 'left' || side === 'right') {
    const isLeft = side === 'left';
    const edgeX = isLeft ? -52 + progress * 92 : w + 52 - progress * 92;
    const edgeY = h * 0.42;
    const tilt = isLeft ? 0.44 : -0.44;

    ctx.translate(edgeX, edgeY);
    ctx.rotate(tilt);
    ctx.scale(peekScale, peekScale);

    // Coat shoulder peeking around the frame
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.ellipse(0, 42, 32, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    drawHannaBarberaHead(ctx, 0, 0, {
      isBumped: false,
      stateTimer: 0,
      noiseStatus,
      t,
      hatLag: isLeft ? -0.15 : 0.15,
      lookX: isLeft ? Math.abs(lookX) + 1.5 : -Math.abs(lookX) - 1.5,
    });

    // Gloved fingers gripping the frame edge
    ctx.fillStyle = '#15803D';
    ctx.beginPath();
    ctx.ellipse(isLeft ? -16 : 16, 28, 9.5, 11.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFDF9';
    ctx.beginPath();
    ctx.roundRect(isLeft ? -26 : 6, 35, 20, 6.5, 3);
    ctx.fill();
    ctx.stroke();
  } else {
    const isLeft = side === 'bottom-left';
    const cornerX = isLeft ? Math.min(155, w * 0.15) : w - Math.min(155, w * 0.15);
    const cornerY = h + 74 - progress * 112;
    const tilt = isLeft ? 0.2 : -0.2;

    ctx.translate(cornerX, cornerY);
    ctx.rotate(tilt);
    ctx.scale(peekScale, peekScale);

    drawHannaBarberaHead(ctx, 0, 0, {
      isBumped: false,
      stateTimer: 0,
      noiseStatus,
      t,
      hatLag: 0,
      lookX,
    });

    // Two mittens perched playfully on the bottom edge of the screen
    ctx.fillStyle = '#15803D';
    ctx.beginPath();
    ctx.ellipse(-30, 28, 10.5, 8.5, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(30, 28, 10.5, 8.5, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}
