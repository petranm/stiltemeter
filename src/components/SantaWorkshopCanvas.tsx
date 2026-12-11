import React, { useEffect, useRef } from 'react';
import { ENVIRONMENT_LIMITS, NoiseStatus } from '../types/aquarium';

import santaBgUrl from '../assets/images/bg_santa_workshop_1796980938742.jpg';
const SANTA_BG_URL = santaBgUrl;

interface SantaWorkshopCanvasProps {
  noiseStatus: NoiseStatus;
  giftsCount: number;
  isSessionComplete: boolean;
  approachSignal: number;
  peekSignal: number;
  onNoseBump?: () => void;
  onSantaAction?: (message: string) => void;
}

type SantaState =
  | 'walking_to_bench'
  | 'picking_gift'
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
  onNoseBump,
  onSantaAction,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const sizeRef = useRef<{ w: number; h: number }>({ w: 1200, h: 620 });

  const propsRef = useRef({
    noiseStatus,
    giftsCount,
    isSessionComplete,
    onNoseBump,
    onSantaAction,
  });
  propsRef.current = {
    noiseStatus,
    giftsCount,
    isSessionComplete,
    onNoseBump,
    onSantaAction,
  };

  const santaRef = useRef({
    state: 'walking_to_bench' as SantaState,
    x: 0.48,
    targetX: 0.56,
    facing: 1 as 1 | -1,
    scale: 1,
    stateTimer: 0,
    walkPhase: 0,
    hatLag: 0,
    carryingGift: null as GiftBox | null,
    nextSpecialCooldown: 6.5,
    lastSpecialWasApproach: false,
    peekSide: 'left' as PeekSide,
    peekProgress: 0,
    bumpTriggeredSound: false,
    glassRippleR: 0,
    glassRippleAlpha: 0,
  });

  const snowRef = useRef<SnowParticle[]>([]);
  const sparklesRef = useRef<SparkleParticle[]>([]);

  // Preload hand-painted Hanna-Barbera workshop background
  useEffect(() => {
    const img = new Image();
    img.src = SANTA_BG_URL;
    bgImgRef.current = img;
  }, []);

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
        giftsCount: totalGifts,
        isSessionComplete: done,
        onNoseBump: fireNoseBump,
        onSantaAction: notifyAction,
      } = propsRef.current;
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const motionScale = prefersReducedMotion ? 0.3 : 1;

      const targetStorm = status === 'te-luid' ? 1 : 0;
      const targetWarn = status === 'rumoerig' ? 1 : 0;
      stormBlend += (targetStorm - stormBlend) * Math.min(1, dt * (targetStorm > stormBlend ? 5.5 : 2.5));
      warnBlend += (targetWarn - warnBlend) * Math.min(1, dt * 4);

      // 1. Hand-Painted Gouache Workshop Studio Background
      const bgImg = bgImgRef.current;
      if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
        drawCoverImage(ctx, bgImg, w, h, 1.01);
      } else {
        const fallback = ctx.createLinearGradient(0, 0, 0, h);
        fallback.addColorStop(0, '#5C3317');
        fallback.addColorStop(0.7, '#7C4521');
        fallback.addColorStop(1, '#4E2A12');
        ctx.fillStyle = fallback;
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Live Atmospheric Details over the painted workshop (snow in window, hearth flicker, tree twinkle)
      drawWorkshopLiveAtmosphere(ctx, w, h, t, snowRef.current, dt * motionScale, stormBlend, done);

      // 3. Growing Stack of Cel-Shaded Wrapped Presents by the Tree (capped cleanly at 15)
      const floorY = h * 0.82;
      drawEarnedGiftPile(
        ctx,
        w * 0.25,
        floorY + 12,
        Math.min(ENVIRONMENT_LIMITS.pakjeshuis, Math.max(1, totalGifts)),
        t,
        done
      );

      // 4. Update Hanna-Barbera Santa Claus State Machine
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
            if (santa.stateTimer > 0.85) {
              santa.carryingGift =
                GIFT_PALETTE[Math.floor(Math.random() * GIFT_PALETTE.length)];
              santa.state = 'carrying_to_pile';
              santa.stateTimer = 0;
            }
            break;
          }

          case 'carrying_to_pile': {
            santa.targetX = 0.3;
            const dx = santa.targetX - santa.x;
            santa.facing = dx >= 0 ? 1 : -1;
            const speed = 0.12 * dt * motionScale;
            if (Math.abs(dx) <= speed + 0.01) {
              santa.x = santa.targetX;
              spawnSparkles(sparklesRef.current, w * 0.26, floorY - 6, 10);
              santa.carryingGift = null;

              if (santa.nextSpecialCooldown <= 0) {
                santa.nextSpecialCooldown = 11 + Math.random() * 6;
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
            const progress = Math.min(1, santa.stateTimer / 3.1);
            const eased = progress * progress * (3 - 2 * progress);
            santa.scale = 1 + eased * 2.95;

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
              3.95 + Math.sin(santa.stateTimer * 20) * Math.exp(-santa.stateTimer * 3.8) * 0.16;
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
            santa.scale = 3.95 - eased * 2.95;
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
              santa.state = 'walking_to_bench';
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

      // 5. Render Classic Hanna-Barbera Cel-Animated Santa Claus
      if (santa.state === 'peeking_corner') {
        drawHannaBarberaPeekingSanta(ctx, w, h, santa.peekSide, santa.peekProgress, t, status);
      } else {
        const santaScreenX = santa.x * w;
        const approachFactor = Math.max(0, (santa.scale - 1) / 2.95);
        const isMoving =
          isQuiet &&
          (santa.state === 'walking_to_bench' ||
            santa.state === 'carrying_to_pile' ||
            santa.state === 'approaching_screen' ||
            santa.state === 'backing_up' ||
            santa.state === 'walking_off_for_peek');
        const stepBounce = isMoving
          ? Math.abs(Math.sin(santa.walkPhase)) * 8.5 * (1 + approachFactor * 0.65)
          : 0;
        const squashY = isMoving ? 1 - Math.cos(santa.walkPhase * 2) * 0.035 : 1;
        const squashX = 1 / squashY;
        const santaScreenY = floorY + 24 + approachFactor * (h * 0.6) - stepBounce;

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

        if (santa.state === 'nose_bump') {
          drawGlassNoseBumpEffect(
            ctx,
            w * 0.5,
            h * 0.44,
            santa.glassRippleR,
            santa.glassRippleAlpha,
            santa.stateTimer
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

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
  zoom = 1
) {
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
  ctx.drawImage(img, dx, dy, drawW, drawH);
}

function drawWorkshopLiveAtmosphere(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  snow: SnowParticle[],
  dt: number,
  stormBlend: number,
  done: boolean
) {
  // 1. Live falling snow inside the painted center window region
  const winX = w * 0.455;
  const winY = h * 0.27;
  const winW = w * 0.185;
  const winH = h * 0.23;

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
  const firePulse = (0.14 + Math.sin(t * 9.5) * 0.03 + Math.cos(t * 15) * 0.015) * (1 - stormBlend * 0.7) * (done ? 1.3 : 1);
  const hearthX = w * 0.91;
  const hearthY = h * 0.67;
  const hearthGrad = ctx.createRadialGradient(hearthX, hearthY, 12, hearthX, hearthY, w * 0.34);
  hearthGrad.addColorStop(0, `rgba(251, 146, 60, ${firePulse * 1.7})`);
  hearthGrad.addColorStop(0.5, `rgba(245, 158, 11, ${firePulse * 0.7})`);
  hearthGrad.addColorStop(1, 'rgba(251, 146, 60, 0)');
  ctx.fillStyle = hearthGrad;
  ctx.fillRect(0, 0, w, h);

  // 3. Gentle twinkling highlights on the painted Christmas tree on the left
  const treeLights = [
    [0.125, 0.19],
    [0.105, 0.36],
    [0.155, 0.42],
    [0.09, 0.53],
    [0.17, 0.58],
    [0.13, 0.64],
  ];
  ctx.save();
  treeLights.forEach(([lx, ly], idx) => {
    const twinkle = (0.35 + 0.65 * Math.abs(Math.sin(t * 2.4 + idx * 1.5))) * (1 - stormBlend * 0.7);
    ctx.globalAlpha = twinkle * 0.75;
    ctx.fillStyle = '#FEF08A';
    drawFourPointStar(ctx, w * lx, h * ly, 5.5);
  });
  ctx.restore();
}

function drawEarnedGiftPile(
  ctx: CanvasRenderingContext2D,
  x: number,
  floorY: number,
  giftsCount: number,
  t: number,
  done: boolean
) {
  ctx.save();
  const visible = Math.min(15, Math.max(1, giftsCount));
  for (let i = 0; i < visible; i++) {
    const box = GIFT_PALETTE[i % GIFT_PALETTE.length];
    const row = Math.floor(i / 5);
    const col = i % 5;
    const gx = x - 54 + col * 29 + (row % 2) * 11;
    const gy = floorY - row * 22 - box.h / 2;
    const bounce = done ? Math.abs(Math.sin(t * 4.5 + i)) * 5 : 0;
    drawInkedGift(ctx, gx, gy - bounce, box);
  }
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

function drawGlassNoseBumpEffect(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rippleR: number,
  rippleAlpha: number,
  stateTimer: number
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

  // Classic inked cartoon speech bubble ("Oeps! Mijn neus!")
  if (stateTimer > 0.12 && stateTimer < 2.8) {
    const popScale = Math.min(1, (stateTimer - 0.12) * 7);
    ctx.save();
    ctx.translate(cx + 135, cy - 92);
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
