/**
 * Sea creature coloring templates (Kleurplaten) for drawing on screen
 * or printing in the classroom, plus white-background removal for uploaded photos.
 */

export interface ColoringTemplate {
  id: string;
  title: string;
  subtitle: string;
  viewBox: string;
  svgPaths: string[];
}

export const COLORING_TEMPLATES: ColoringTemplate[] = [
  {
    id: 'tropische-vis',
    title: 'Tropische Vis',
    subtitle: 'Met vrolijke strepen en golvende staart',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Body
      'M 95 120 C 125 60, 235 60, 275 120 C 235 180, 125 180, 95 120 Z',
      // Tail fin
      'M 100 120 L 42 74 C 54 102, 54 138, 42 166 Z',
      // Top dorsal fin
      'M 148 76 C 170 40, 215 44, 228 80',
      // Bottom fin
      'M 156 164 C 174 190, 206 188, 218 162',
      // Pectoral fin
      'M 178 130 C 194 114, 216 122, 208 144 C 196 148, 184 142, 178 130 Z',
      // Decorative stripes
      'M 145 78 C 136 108, 136 132, 145 162',
      'M 186 73 C 176 105, 176 135, 186 167',
      'M 224 81 C 216 106, 216 134, 224 159',
      // Eye outer & smile
      'M 246 108 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0',
      'M 248 108 m -3.5 0 a 3.5 3.5 0 1 0 7 0 a 3.5 3.5 0 1 0 -7 0',
      'M 255 132 C 263 134, 269 130, 273 123',
    ],
  },
  {
    id: 'zeeschildpad',
    title: 'Zeeschildpad',
    subtitle: 'Met een mooi schild om in te kleuren',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Shell dome
      'M 95 135 C 95 72, 225 72, 232 135 Z',
      // Belly line
      'M 95 135 C 135 152, 198 152, 232 135',
      // Head & neck
      'M 226 116 C 248 96, 286 92, 294 114 C 300 132, 280 144, 256 140 L 232 135',
      // Front flipper
      'M 206 142 C 220 176, 250 192, 260 182 C 266 172, 248 154, 230 142',
      // Back flipper
      'M 116 142 C 92 162, 72 178, 84 184 C 98 188, 122 166, 134 146',
      // Tail
      'M 96 134 L 74 140 L 96 142',
      // Shell hexagons / segments
      'M 132 104 L 164 90 L 196 104 L 196 128 L 164 136 L 132 128 Z',
      'M 164 90 L 164 78',
      'M 132 104 L 112 106',
      'M 196 104 L 216 106',
      'M 132 128 L 106 134',
      'M 196 128 L 222 134',
      // Eye & smile
      'M 272 112 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 274 128 C 282 130, 288 128, 292 124',
    ],
  },
  {
    id: 'kwal',
    title: 'Vrolijke Kwal',
    subtitle: 'Met lange kronkelende tentakels',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Bell dome
      'M 105 112 C 105 44, 255 44, 255 112 C 242 124, 224 114, 210 122 C 196 130, 180 116, 165 122 C 150 128, 132 114, 118 122 C 110 124, 105 118, 105 112 Z',
      // Decorative spots on bell
      'M 145 78 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      'M 215 74 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0',
      'M 180 62 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
      // Eyes & smile
      'M 158 98 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      'M 202 98 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      'M 170 105 C 176 112, 184 112, 190 105',
      // Tentacles
      'M 124 122 C 112 152, 138 174, 120 208',
      'M 150 124 C 164 156, 140 182, 156 214',
      'M 180 122 C 168 158, 194 184, 180 218',
      'M 210 124 C 224 156, 198 182, 214 214',
      'M 236 120 C 248 150, 224 176, 240 206',
    ],
  },
  {
    id: 'octopus',
    title: 'Blije Octopus',
    subtitle: 'Met acht grappige armen en zuignappen',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Head
      'M 128 118 C 118 54, 242 54, 232 118 C 230 132, 218 142, 180 142 C 142 142, 130 132, 128 118 Z',
      // Eyes & mouth
      'M 158 106 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0',
      'M 202 106 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0',
      'M 170 122 C 176 130, 184 130, 190 122',
      // Arms curving outward
      'M 134 130 C 98 134, 68 122, 62 144 C 58 158, 86 164, 118 148',
      'M 142 138 C 106 160, 82 184, 96 196 C 110 206, 132 178, 154 148',
      'M 164 142 C 154 178, 142 204, 158 210 C 172 214, 178 184, 180 144',
      'M 196 142 C 206 178, 218 204, 202 210 C 188 214, 182 184, 180 144',
      'M 218 138 C 254 160, 278 184, 264 196 C 250 206, 228 178, 206 148',
      'M 226 130 C 262 134, 292 122, 298 144 C 302 158, 274 164, 242 148',
    ],
  },
  {
    id: 'walvis',
    title: 'Kleine Walvis',
    subtitle: 'Met een waterfontein en brede glimlach',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Body
      'M 94 142 C 94 74, 240 66, 286 116 C 302 134, 296 166, 258 170 C 194 176, 126 172, 94 142 Z',
      // Tail fluke
      'M 96 142 C 74 136, 56 112, 40 100 C 50 124, 58 138, 72 146 C 54 156, 46 170, 42 184 C 66 178, 82 162, 96 146',
      // Belly curve
      'M 176 169 C 208 152, 254 148, 292 150',
      // Flipper
      'M 206 154 C 216 178, 236 186, 242 174 C 244 164, 232 154, 222 150',
      // Eye & smile
      'M 254 128 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
      'M 254 152 C 272 150, 284 144, 293 136',
      // Water spout
      'M 222 82 C 220 56, 206 42, 192 48',
      'M 222 82 C 224 54, 240 42, 254 48',
    ],
  },
];

/**
 * Processes an uploaded drawing photo:
 * 1. Scales it to a clean max width (360px) for smooth 60fps canvas rendering & compact localStorage.
 * 2. Removes light/white paper background using luminance + saturation tolerance.
 * 3. Crops transparent margins tightly around the drawn sea creature.
 */
export async function processUploadedDrawing(
  file: File,
  whiteThreshold: number
): Promise<string> {
  const imageBitmap = await createImageBitmap(file);
  const maxDim = 360;
  const scale = Math.min(1, maxDim / Math.max(imageBitmap.width, imageBitmap.height));
  const width = Math.max(1, Math.round(imageBitmap.width * scale));
  const height = Math.max(1, Math.round(imageBitmap.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas context niet beschikbaar');

  ctx.drawImage(imageBitmap, 0, 0, width, height);
  imageBitmap.close();

  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;

  // Higher whiteThreshold (e.g. 0..100) removes more off-white/shadowed paper pixels
  const lumCutoff = 255 - whiteThreshold * 1.15;
  const satCutoff = 28 + whiteThreshold * 0.35;

  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  let hasOpaquePixels = false;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];

      if (a < 20) continue;

      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const saturation = maxC - minC;
      const luminance = 0.299 * r + 0.587 * g + 0.114 * b;

      if (whiteThreshold > 0 && luminance >= lumCutoff && saturation <= satCutoff) {
        // Soft edge feathering for crisp cutout
        const excess = luminance - lumCutoff;
        if (excess > 18) {
          data[idx + 3] = 0;
        } else {
          data[idx + 3] = Math.round(a * (1 - excess / 18));
        }
      }

      if (data[idx + 3] > 25) {
        hasOpaquePixels = true;
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);

  if (!hasOpaquePixels || maxX <= minX || maxY <= minY) {
    return canvas.toDataURL('image/png');
  }

  // Tightly crop with 6px padding
  const pad = 6;
  const cropX = Math.max(0, minX - pad);
  const cropY = Math.max(0, minY - pad);
  const cropW = Math.min(width - cropX, maxX - minX + pad * 2);
  const cropH = Math.min(height - cropY, maxY - minY + pad * 2);

  const outCanvas = document.createElement('canvas');
  outCanvas.width = cropW;
  outCanvas.height = cropH;
  const outCtx = outCanvas.getContext('2d');
  if (!outCtx) return canvas.toDataURL('image/png');

  outCtx.drawImage(canvas, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
  return outCanvas.toDataURL('image/png');
}
