/**
 * Loads a hand-painted cartoon character illustration rendered on a solid white
 * studio cel background, removes ONLY the exterior white background via
 * border-seeded flood-fill (preserving white details inside the character like
 * eyes, Santa's beard, clownfish stripes, and tuxedo fur), cleans up 1px
 * anti-aliasing fringes, and tightly auto-crops the sprite so canvas scaling
 * matches true-to-life proportions.
 */

export interface ProcessedSprite {
  canvas: HTMLCanvasElement;
  width: number;
  height: number;
  aspect: number; // width / height
}

export interface StageRect {
  dx: number;
  dy: number;
  drawW: number;
  drawH: number;
}

export interface StageRectOptions {
  zoom?: number;
  maxAspectStretch?: number;
  anchorY?: number;
}

export interface SpriteLoadOptions {
  region?: { x: number; y: number; w: number; h: number }; // normalized 0..1 sub-rect
  removeEnclosedPureWhite?: boolean;
}

/**
 * Computes a cover-fill rectangle for a painted 16:9 backdrop inside any classroom
 * canvas aspect ratio. On wide digibord banners (e.g. 2.5:1), gently relaxes horizontal
 * aspect up to `maxAspectStretch` (default 1.24x) before vertically cropping so the
 * floor, rugs, cushions, and tree tops stay in frame while every sprite placed via
 * `(dx + u * drawW, dy + v * drawH)` stays locked 1:1 to painted furniture & landmarks.
 */
export function getStageRect(
  img: HTMLImageElement,
  canvasW: number,
  canvasH: number,
  opts: StageRectOptions = {}
): StageRect {
  const zoom = opts.zoom ?? 1;
  const maxStretch = opts.maxAspectStretch ?? 1.24;
  const anchorY = opts.anchorY ?? 0.5;

  const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
  const canvasAspect = canvasW / Math.max(1, canvasH);

  let drawW = canvasW;
  let drawH = canvasH;

  if (canvasAspect > imgAspect) {
    // Canvas is wider than image: gently allow bounded horizontal stretch before cropping top/bottom
    const effectiveAspect = Math.min(canvasAspect, imgAspect * maxStretch);
    drawW = canvasW * zoom;
    drawH = drawW / effectiveAspect;
    if (drawH < canvasH * zoom) {
      drawH = canvasH * zoom;
      drawW = drawH * effectiveAspect;
    }
  } else {
    drawH = canvasH * zoom;
    drawW = drawH * imgAspect;
  }

  return {
    dx: (canvasW - drawW) / 2,
    dy: (canvasH - drawH) * anchorY,
    drawW,
    drawH,
  };
}

const spriteCache = new Map<string, ProcessedSprite>();
const inflightCache = new Map<string, Promise<ProcessedSprite | null>>();
const sourceImageCache = new Map<string, Promise<HTMLImageElement | null>>();

function loadSourceImage(url: string): Promise<HTMLImageElement | null> {
  const existing = sourceImageCache.get(url);
  if (existing) return existing;

  const p = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => {
      sourceImageCache.delete(url);
      resolve(null);
    };
    img.src = url;
  });

  sourceImageCache.set(url, p);
  return p;
}

function buildCacheKey(url: string, options?: SpriteLoadOptions): string {
  if (!options?.region && !options?.removeEnclosedPureWhite) return url;
  const r = options.region;
  const regKey = r ? `${r.x.toFixed(4)},${r.y.toFixed(4)},${r.w.toFixed(4)},${r.h.toFixed(4)}` : 'full';
  return `${url}|${regKey}|${options.removeEnclosedPureWhite ? '1' : '0'}`;
}

export function getCachedSprite(url: string): ProcessedSprite | null {
  return spriteCache.get(url) ?? null;
}

export function loadCartoonSprite(
  url: string,
  options?: SpriteLoadOptions
): Promise<ProcessedSprite | null> {
  const key = buildCacheKey(url, options);
  const existing = spriteCache.get(key);
  if (existing) return Promise.resolve(existing);

  const pending = inflightCache.get(key);
  if (pending) return pending;

  const promise = loadSourceImage(url)
    .then((img) => {
      if (!img) return null;
      const processed = processWhiteBgSprite(img, options);
      if (processed) {
        spriteCache.set(key, processed);
      }
      return processed;
    })
    .catch(() => null)
    .finally(() => {
      inflightCache.delete(key);
    });

  inflightCache.set(key, promise);
  return promise;
}

/**
 * Extracts and cleans a single painted cel sprite from an evenly spaced grid sprite sheet.
 * Applies a tiny inner cell margin so neighboring grid items never touch the extracted region.
 */
export function loadSpriteSheetCell(
  url: string,
  col: number,
  row: number,
  cols: number,
  rows: number,
  removeEnclosedPureWhite = false
): Promise<ProcessedSprite | null> {
  const cellW = 1 / cols;
  const cellH = 1 / rows;
  const insetX = cellW * 0.02;
  const insetY = cellH * 0.02;

  return loadCartoonSprite(url, {
    region: {
      x: col * cellW + insetX,
      y: row * cellH + insetY,
      w: cellW - insetX * 2,
      h: cellH - insetY * 2,
    },
    removeEnclosedPureWhite,
  });
}

function processWhiteBgSprite(
  img: HTMLImageElement,
  options?: SpriteLoadOptions
): ProcessedSprite | null {
  const region = options?.region;
  const sx = region ? Math.floor(img.naturalWidth * region.x) : 0;
  const sy = region ? Math.floor(img.naturalHeight * region.y) : 0;
  const sw = region
    ? Math.max(16, Math.floor(img.naturalWidth * region.w))
    : img.naturalWidth;
  const sh = region
    ? Math.max(16, Math.floor(img.naturalHeight * region.h))
    : img.naturalHeight;

  // Downscale gently if massive so BFS processing is instant (< 8ms per sprite)
  const maxDim = 520;
  const scale = Math.min(1, maxDim / Math.max(sw, sh));
  const w = Math.max(16, Math.round(sw * scale));
  const h = Math.max(16, Math.round(sh * scale));

  const work = document.createElement('canvas');
  work.width = w;
  work.height = h;
  const ctx = work.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;

  // Sample corner average luminance to adapt smoothly to slightly warm/off-white paper
  const corners = [
    0,
    (w - 1) * 4,
    (h - 1) * w * 4,
    ((h - 1) * w + (w - 1)) * 4,
  ];
  let bgR = 0;
  let bgG = 0;
  let bgB = 0;
  for (const idx of corners) {
    bgR += data[idx];
    bgG += data[idx + 1];
    bgB += data[idx + 2];
  }
  bgR /= 4;
  bgG /= 4;
  bgB /= 4;

  const isExteriorBg = (pixelIdx: number): boolean => {
    const o = pixelIdx * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    const a = data[o + 3];
    if (a < 20) return true;

    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    const sat = maxC - minC;
    const distToCorner = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);

    // Clear white / light neutral studio background (stops cleanly at dark ink outlines)
    return (r > 218 && g > 218 && b > 218 && sat < 34) || (distToCorner < 48 && minC > 205);
  };

  const visited = new Uint8Array(w * h);
  const removed = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const enqueue = (px: number, py: number) => {
    const p = py * w + px;
    if (visited[p]) return;
    visited[p] = 1;
    if (isExteriorBg(p)) {
      removed[p] = 1;
      queue[tail++] = p;
    }
  };

  // Seed flood-fill from all 4 outer edges
  for (let x = 0; x < w; x++) {
    enqueue(x, 0);
    enqueue(x, h - 1);
  }
  for (let y = 1; y < h - 1; y++) {
    enqueue(0, y);
    enqueue(w - 1, y);
  }

  // BFS flood-fill exterior background
  while (head < tail) {
    const p = queue[head++];
    const x = p % w;
    const y = (p - x) / w;

    if (x > 0) enqueue(x - 1, y);
    if (x < w - 1) enqueue(x + 1, y);
    if (y > 0) enqueue(x, y - 1);
    if (y < h - 1) enqueue(x, y + 1);
  }

  // For open-frame props (wooden stable interior, rocking-horse rockers, lantern handle ring,
  // tray handles), also clear enclosed neutral pure-white studio paper holes while keeping
  // warm cream/ivory highlights intact.
  if (options?.removeEnclosedPureWhite) {
    for (let p = 0; p < w * h; p++) {
      if (removed[p]) continue;
      const o = p * 4;
      const r = data[o];
      const g = data[o + 1];
      const b = data[o + 2];
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const sat = maxC - minC;
      if (minC > 242 && sat < 11) {
        removed[p] = 1;
      }
    }
  }

  for (let p = 0; p < w * h; p++) {
    if (removed[p]) {
      data[p * 4 + 3] = 0;
    }
  }

  // Anti-alias halo cleanup on 1-2px border pixels touching removed background
  for (let pass = 0; pass < 2; pass++) {
    const edgePixels: number[] = [];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const p = y * w + x;
        if (data[p * 4 + 3] === 0) continue;
        const touchesTransparent =
          data[(p - 1) * 4 + 3] === 0 ||
          data[(p + 1) * 4 + 3] === 0 ||
          data[(p - w) * 4 + 3] === 0 ||
          data[(p + w) * 4 + 3] === 0;
        if (touchesTransparent) {
          edgePixels.push(p);
        }
      }
    }
    for (const p of edgePixels) {
      const o = p * 4;
      const r = data[o];
      const g = data[o + 1];
      const b = data[o + 2];
      const lum = (r + g + b) / 3;
      const sat = Math.max(r, g, b) - Math.min(r, g, b);
      if (lum > 185 && sat < 36) {
        const nextAlpha = Math.max(0, Math.min(255, Math.round((242 - lum) * 4.2)));
        data[o + 3] = Math.min(data[o + 3], nextAlpha);
        // Subtle warm ink de-fringe so edge blends smoothly on dark or colorful scenes
        data[o] = Math.max(0, Math.round(r * 0.72));
        data[o + 1] = Math.max(0, Math.round(g * 0.7));
        data[o + 2] = Math.max(0, Math.round(b * 0.68));
      }
    }
  }

  // Discard tiny stray paper specks or bottom cel peg-bar artifacts by filtering small connected components
  const compVisited = new Uint8Array(w * h);
  const compQueue = new Int32Array(w * h);
  const components: { pixels: number[]; size: number }[] = [];
  let maxCompSize = 0;

  for (let p = 0; p < w * h; p++) {
    if (data[p * 4 + 3] <= 24 || compVisited[p]) continue;
    let cHead = 0;
    let cTail = 0;
    compVisited[p] = 1;
    compQueue[cTail++] = p;
    const pixels: number[] = [];

    while (cHead < cTail) {
      const cur = compQueue[cHead++];
      pixels.push(cur);
      const cx = cur % w;
      const cy = (cur - cx) / w;
      if (cx > 0) {
        const n = cur - 1;
        if (!compVisited[n] && data[n * 4 + 3] > 24) {
          compVisited[n] = 1;
          compQueue[cTail++] = n;
        }
      }
      if (cx < w - 1) {
        const n = cur + 1;
        if (!compVisited[n] && data[n * 4 + 3] > 24) {
          compVisited[n] = 1;
          compQueue[cTail++] = n;
        }
      }
      if (cy > 0) {
        const n = cur - w;
        if (!compVisited[n] && data[n * 4 + 3] > 24) {
          compVisited[n] = 1;
          compQueue[cTail++] = n;
        }
      }
      if (cy < h - 1) {
        const n = cur + w;
        if (!compVisited[n] && data[n * 4 + 3] > 24) {
          compVisited[n] = 1;
          compQueue[cTail++] = n;
        }
      }
    }

    if (pixels.length > maxCompSize) maxCompSize = pixels.length;
    components.push({ pixels, size: pixels.length });
  }

  // Keep the main character plus any intentional nearby elements (e.g. dizzy stars above Santa's hat),
  // while removing tiny stray border dust specks or edge peg marks.
  const minKeepSize = Math.max(45, Math.floor(maxCompSize * 0.004));
  for (const comp of components) {
    if (comp.size < minKeepSize) {
      for (let i = 0; i < comp.pixels.length; i++) {
        data[comp.pixels[i] * 4 + 3] = 0;
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);

  // Tightly auto-crop to non-transparent bounds so sprite height === true character height
  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 24) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX <= minX || maxY <= minY) return null;

  const pad = 2;
  const cx = Math.max(0, minX - pad);
  const cy = Math.max(0, minY - pad);
  const cw = Math.min(w - cx, maxX - minX + 1 + pad * 2);
  const ch = Math.min(h - cy, maxY - minY + 1 + pad * 2);

  const cropped = document.createElement('canvas');
  cropped.width = cw;
  cropped.height = ch;
  const cctx = cropped.getContext('2d');
  if (!cctx) return null;
  cctx.drawImage(work, cx, cy, cw, ch, 0, 0, cw, ch);

  return {
    canvas: cropped,
    width: cw,
    height: ch,
    aspect: cw / ch,
  };
}
