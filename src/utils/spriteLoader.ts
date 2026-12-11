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

const spriteCache = new Map<string, ProcessedSprite>();
const inflightCache = new Map<string, Promise<ProcessedSprite | null>>();

export function getCachedSprite(url: string): ProcessedSprite | null {
  return spriteCache.get(url) ?? null;
}

export function loadCartoonSprite(url: string): Promise<ProcessedSprite | null> {
  const existing = spriteCache.get(url);
  if (existing) return Promise.resolve(existing);

  const pending = inflightCache.get(url);
  if (pending) return pending;

  const promise = new Promise<ProcessedSprite | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const processed = processWhiteBgSprite(img);
        if (processed) {
          spriteCache.set(url, processed);
        }
        resolve(processed);
      } catch {
        resolve(null);
      } finally {
        inflightCache.delete(url);
      }
    };
    img.onerror = () => {
      inflightCache.delete(url);
      resolve(null);
    };
    img.src = url;
  });

  inflightCache.set(url, promise);
  return promise;
}

function processWhiteBgSprite(img: HTMLImageElement): ProcessedSprite | null {
  // Downscale gently if massive so BFS processing is instant (< 8ms per sprite)
  const maxDim = 560;
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(16, Math.round(img.naturalWidth * scale));
  const h = Math.max(16, Math.round(img.naturalHeight * scale));

  const work = document.createElement('canvas');
  work.width = w;
  work.height = h;
  const ctx = work.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  ctx.drawImage(img, 0, 0, w, h);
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

  // Also strip isolated interior trapped white holes ONLY if completely pure paper-white
  // (e.g. gap between Santa's arm & body, or between cat legs and tail).
  // Wait: to keep Santa's beard and clownfish stripes 100% safe, we DO NOT flood interior white!
  // Instead, apply clean transparency to all exterior removed pixels + 2-pass fringe feathering.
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
