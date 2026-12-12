import { CustomPlacement, EnvironmentId } from '../types/aquarium';

/**
 * Coloring templates (Kleurplaten) for ALL 4 classroom environments
 * (Aquarium, Kerstman Pakjeshuis, Betoverd Bos, Kattencafé) for drawing on screen
 * or printing in the classroom, plus white-background removal for uploaded photos.
 */

export interface TemplateRegionMap {
  /** Closed SVG path (in template viewBox coords) identifying the source painted region in Pose 1 */
  srcClipPath: string;
  /** Source bounding box [x, y, width, height] in template viewBox coords */
  srcBox: [number, number, number, number];
  /** Closed SVG path (in template viewBox coords) identifying the destination region in Pose 2 */
  dstClipPath: string;
  /** Destination bounding box [x, y, width, height] in template viewBox coords */
  dstBox: [number, number, number, number];
}

export interface TemplateAltPose {
  svgPaths: string[];
  detailPaths?: string[];
  fillPaths?: string[];
  shinePaths?: string[];
  /** Closed outer silhouette(s) used to prefill sampled color & clip strokes cleanly */
  regions: TemplateRegionMap[];
}

export interface ColoringTemplate {
  id: string;
  environment: EnvironmentId;
  placement: CustomPlacement;
  title: string;
  subtitle: string;
  viewBox: string;
  svgPaths: string[];
  detailPaths?: string[];
  fillPaths?: string[];
  shinePaths?: string[];
  altPose?: TemplateAltPose;
}

export const COLORING_TEMPLATES: ColoringTemplate[] = [
  // =========================================================================
  // 1. AQUARIUM (5 Hanna-Barbera cartoon templates)
  // =========================================================================
  {
    id: 'tropische-vis',
    environment: 'aquarium',
    placement: 'swim',
    title: 'Tropische Vis',
    subtitle: 'Vrolijke cartoonvis met grote ogen, wapperende vinnen & belletjes',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Bouncy curved cartoon fish body
      'M 94 124 C 118 58, 224 54, 276 112 C 288 124, 286 140, 266 146 C 218 182, 124 176, 94 124 Z',
      // Big fluffy cartoon tail fin snapped cleanly at root (94, 124)
      'M 94 124 C 72 90, 44 66, 32 78 C 48 104, 52 118, 44 128 C 52 138, 46 156, 34 174 C 52 182, 76 154, 94 124 Z',
      // Top dorsal fin snapped cleanly onto top body edge (143.5, 77.5) -> (222.6, 77.9)
      'M 143.5 77.5 C 154 38, 180 34, 190 47 C 200 35, 222 46, 222.6 77.9',
      // Bottom ventral fin snapped cleanly onto bottom body edge (153.7, 164.6) -> (206, 167.5)
      'M 153.7 164.6 C 166 196, 198 198, 206 167.5',
      // Expressive side pectoral fin
      'M 176 128 C 196 110, 222 120, 212 146 C 198 154, 182 144, 176 128 Z',
      // Bold cartoon stripes snapped directly from top body edge to bottom body edge
      'M 130.5 83.1 C 122 108, 124 134, 134 158.2',
      'M 174.5 71.5 C 164 104, 166 140, 176 168.4',
      'M 218 76.5 C 209 106, 211 139, 219 165.4',
      // Oversized Hanna-Barbera cartoon eye
      'M 244 102 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
      // Clean smiling cartoon lips snapped right into front lip contour
      'M 281 132 C 268 140, 250 139, 240 129',
    ],
    detailPaths: [
      'M 230 82 C 242 74, 256 76, 264 84',
      'M 235 127 C 237 122, 243 122, 244 127',
      // Fin ray lines connected cleanly inside tail & dorsal/pectoral fins
      'M 80 112 L 46 88 M 78 124 L 46 128 M 80 136 L 46 162',
      'M 164 73 L 166 44 M 192 73 L 198 46',
      'M 180 131 L 204 128 M 180 137 L 204 140',
      // Playful rising cartoon bubbles
      'M 304 96 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0',
      'M 320 66 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 308 42 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
    ],
    fillPaths: ['M 248 102 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0'],
    shinePaths: ['M 250 99 m -2.5 0 a 2.5 2.5 0 1 0 5 0 a 2.5 2.5 0 1 0 -5 0'],
    altPose: {
      svgPaths: [
        'M 94 124 C 118 58, 224 54, 276 112 C 288 124, 286 140, 266 146 C 218 182, 124 176, 94 124 Z',
        // Tail swung upward/wide in lively swim stroke
        'M 94 124 C 74 78, 38 56, 26 70 C 40 96, 44 114, 34 124 C 44 136, 42 158, 32 178 C 52 184, 78 152, 94 124 Z',
        'M 143.5 77.5 C 148 36, 174 32, 186 46 C 198 36, 218 48, 222.6 77.9',
        'M 153.7 164.6 C 160 198, 194 200, 206 167.5',
        'M 176 128 C 198 106, 226 112, 218 140 C 202 150, 184 142, 176 128 Z',
        'M 130.5 83.1 C 122 108, 124 134, 134 158.2',
        'M 174.5 71.5 C 164 104, 166 140, 176 168.4',
        'M 218 76.5 C 209 106, 211 139, 219 165.4',
        'M 244 102 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
        'M 281 132 C 268 142, 250 140, 240 129',
      ],
      detailPaths: [
        'M 230 82 C 242 74, 256 76, 264 84',
        'M 235 127 C 237 122, 243 122, 244 127',
        'M 80 110 L 40 82 M 78 124 L 40 124 M 80 138 L 44 164',
        'M 162 73 L 160 43 M 190 73 L 194 45',
        'M 180 129 L 206 122 M 180 135 L 206 134',
        'M 306 86 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0',
        'M 322 54 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      ],
      fillPaths: ['M 248 102 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0'],
      shinePaths: ['M 250 99 m -2.5 0 a 2.5 2.5 0 1 0 5 0 a 2.5 2.5 0 1 0 -5 0'],
      regions: [
        {
          srcClipPath: 'M 94 124 C 118 58, 224 54, 276 112 C 288 124, 286 140, 266 146 C 218 182, 124 176, 94 124 Z',
          srcBox: [90, 32, 200, 168],
          dstClipPath: 'M 94 124 C 118 58, 224 54, 276 112 C 288 124, 286 140, 266 146 C 218 182, 124 176, 94 124 Z',
          dstBox: [90, 32, 200, 168],
        },
        {
          srcClipPath: 'M 142 78 C 154 36, 182 32, 190 47 C 202 35, 224 46, 224 78 Z',
          srcBox: [140, 32, 86, 48],
          dstClipPath: 'M 142 78 C 148 36, 174 32, 186 46 C 198 36, 218 48, 224 78 Z',
          dstBox: [140, 32, 86, 48],
        },
        {
          srcClipPath: 'M 152 164 C 166 198, 198 198, 208 167 Z',
          srcBox: [150, 162, 60, 38],
          dstClipPath: 'M 152 164 C 160 198, 194 200, 208 167 Z',
          dstBox: [150, 162, 60, 38],
        },
        {
          srcClipPath: 'M 94 124 C 72 90, 44 66, 32 78 C 48 104, 52 118, 44 128 C 52 138, 46 156, 34 174 C 52 182, 76 154, 94 124 Z',
          srcBox: [28, 66, 68, 118],
          dstClipPath: 'M 94 124 C 74 78, 38 56, 26 70 C 40 96, 44 114, 34 124 C 44 136, 42 158, 32 178 C 52 184, 78 152, 94 124 Z',
          dstBox: [24, 56, 72, 130],
        },
      ],
    },
  },
  {
    id: 'zeeschildpad',
    environment: 'aquarium',
    placement: 'swim',
    title: 'Zeeschildpad',
    subtitle: 'Blije zeeschildpad met cartoonschild, vinnen & belletjes',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Domed shell rim
      'M 86 138 C 86 64, 232 62, 240 134 C 202 152, 124 154, 86 138 Z',
      // Scalloped shell skirt band snapped directly to left & right shell ends
      'M 88 128 C 128 144, 198 144, 238 124',
      // Expressive cartoon head & neck snapped cleanly to shell edge
      'M 234.5 113 C 250 86, 294 80, 306 106 C 314 128, 292 146, 260 138 L 240 134',
      // Big cartoon eye
      'M 278 106 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      // Front rowing flipper snapped directly to bottom shell curve
      'M 204 144.5 C 214 182, 250 202, 264 190 C 274 180, 254 152, 230 138.2',
      // Back flipper & cute little tail snapped directly to shell curve
      'M 112 145.2 C 86 164, 62 184, 78 192 C 94 196, 122 170, 134 148',
      'M 86 134 L 62 142 L 88 139.5',
      // Shell cartoon hexagon plate
      'M 134 102 L 166 86 L 198 102 L 196 126 L 164 134 L 132 126 Z',
    ],
    detailPaths: [
      // Shell spokes connecting hexagon vertices directly to shell outer rim & skirt
      'M 166 86 L 166 81.3 M 134 102 L 99 102 M 198 102 L 226 104 M 132 126 L 104 134 M 196 126 L 224 131',
      // Joyful grin, cheek & eyebrow
      'M 268 90 C 276 84, 288 85, 294 92',
      'M 274 128 C 286 132, 298 126, 305 118',
      'M 271 124 C 273.5 122, 276 124, 275.5 128',
      // Flipper spots & bubbles
      'M 232 164 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      'M 244 178 m -3.5 0 a 3.5 3.5 0 1 0 7 0 a 3.5 3.5 0 1 0 -7 0',
      'M 324 88 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 332 62 m -4.5 0 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0',
    ],
    fillPaths: ['M 281 106 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0'],
    shinePaths: ['M 283 103 m -2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0'],
    altPose: {
      svgPaths: [
        'M 86 138 C 86 64, 232 62, 240 134 C 202 152, 124 154, 86 138 Z',
        'M 88 128 C 128 144, 198 144, 238 124',
        'M 234.5 113 C 250 86, 294 80, 306 106 C 314 128, 292 146, 260 138 L 240 134',
        'M 278 106 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
        // Rowing flippers swept upward/back
        'M 204 144.5 C 228 156, 264 144, 268 128 C 266 116, 238 128, 224 138',
        'M 112 145.2 C 80 144, 54 156, 60 168 C 70 178, 108 164, 134 148',
        'M 86 134 L 60 138 L 88 139.5',
        'M 134 102 L 166 86 L 198 102 L 196 126 L 164 134 L 132 126 Z',
      ],
      detailPaths: [
        'M 166 86 L 166 81.3 M 134 102 L 99 102 M 198 102 L 226 104 M 132 126 L 104 134 M 196 126 L 224 131',
        'M 268 90 C 276 84, 288 85, 294 92',
        'M 274 128 C 286 132, 298 126, 305 118',
        'M 271 124 C 273.5 122, 276 124, 275.5 128',
        'M 326 84 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      ],
      fillPaths: ['M 281 106 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0'],
      shinePaths: ['M 283 103 m -2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0'],
      regions: [
        {
          srcClipPath: 'M 86 138 C 86 64, 232 62, 240 134 C 202 152, 124 154, 86 138 Z',
          srcBox: [84, 62, 158, 92],
          dstClipPath: 'M 86 138 C 86 64, 232 62, 240 134 C 202 152, 124 154, 86 138 Z',
          dstBox: [84, 62, 158, 92],
        },
        {
          srcClipPath: 'M 234 113 C 250 86, 294 80, 306 106 C 314 128, 292 146, 260 138 L 238 134 Z',
          srcBox: [232, 80, 82, 66],
          dstClipPath: 'M 234 113 C 250 86, 294 80, 306 106 C 314 128, 292 146, 260 138 L 238 134 Z',
          dstBox: [232, 80, 82, 66],
        },
        {
          srcClipPath: 'M 204 144.5 C 214 182, 250 202, 264 190 C 274 180, 254 152, 230 138.2 Z',
          srcBox: [202, 136, 74, 64],
          dstClipPath: 'M 204 144.5 C 228 156, 264 144, 268 128 C 266 116, 238 128, 224 138 Z',
          dstBox: [204, 114, 66, 44],
        },
        {
          srcClipPath: 'M 112 145.2 C 86 164, 62 184, 78 192 C 94 196, 122 170, 134 148 Z',
          srcBox: [60, 142, 76, 54],
          dstClipPath: 'M 112 145.2 C 80 144, 54 156, 60 168 C 70 178, 108 164, 134 148 Z',
          dstBox: [54, 142, 82, 40],
        },
      ],
    },
  },
  {
    id: 'kwal',
    environment: 'aquarium',
    placement: 'swim',
    title: 'Vrolijke Kwal',
    subtitle: 'Swingt door het water met grote cartoonogen & krultentakels',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Bouncy bell dome with ruffled cartoon skirt
      'M 96 112 C 96 36, 264 36, 264 112 C 254 126, 234 114, 220 124 C 206 134, 194 116, 180 124 C 166 132, 152 116, 138 124 C 124 132, 106 122, 96 112 Z',
      // Oversized Tom & Jerry style eyes
      'M 154 94 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
      'M 206 94 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
      // Happy wide grin
      'M 166 108 C 174 118, 186 118, 194 108',
      // 5 curly cartoon tentacles snapped directly onto the ruffled skirt peaks & valleys
      'M 106 120 C 94 152, 122 178, 96 208 C 92 214, 102 220, 108 214 C 138 182, 110 154, 122 125',
      'M 136 125 C 152 156, 128 184, 144 214 C 148 220, 158 216, 156 208 C 142 182, 166 154, 152 122',
      'M 173 122 C 160 158, 186 184, 174 216 C 172 222, 184 224, 186 216 C 200 184, 174 156, 187 122',
      'M 208 122 C 224 154, 198 182, 212 214 C 214 220, 224 218, 224 210 C 210 182, 236 156, 222 123',
      'M 238 120 C 254 152, 224 180, 250 212 C 254 218, 264 212, 260 206 C 236 176, 264 150, 253 120',
    ],
    detailPaths: [
      'M 140 74 C 148 66, 160 66, 166 74',
      'M 194 74 C 200 66, 212 66, 220 74',
      'M 134 106 C 138 102, 144 104, 144 108',
      'M 216 108 C 216 104, 222 102, 226 106',
      'M 132 66 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      'M 180 54 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0',
      'M 228 66 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      'M 72 78 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
      'M 292 64 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 284 94 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
    ],
    fillPaths: [
      'M 157 94 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 203 94 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
    ],
    shinePaths: [
      'M 159 91 m -2.3 0 a 2.3 2.3 0 1 0 4.6 0 a 2.3 2.3 0 1 0 -4.6 0',
      'M 205 91 m -2.3 0 a 2.3 2.3 0 1 0 4.6 0 a 2.3 2.3 0 1 0 -4.6 0',
    ],
    altPose: {
      svgPaths: [
        'M 104 112 C 104 34, 256 34, 256 112 C 246 126, 230 114, 218 124 C 204 134, 192 116, 180 124 C 168 132, 156 116, 142 124 C 130 132, 112 122, 104 112 Z',
        'M 154 94 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
        'M 206 94 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
        'M 166 108 C 174 118, 186 118, 194 108',
        // Tentacles pulsing opposite wave
        'M 110 120 C 122 152, 94 180, 120 212 C 126 218, 114 222, 108 216 C 82 182, 108 154, 98 120',
        'M 138 124 C 126 156, 152 184, 136 214 C 132 220, 144 220, 148 212 C 166 182, 138 154, 152 122',
        'M 173 122 C 188 158, 162 184, 174 216 C 178 222, 188 220, 186 212 C 174 182, 200 156, 187 122',
        'M 208 122 C 194 154, 220 182, 206 214 C 204 220, 216 218, 218 210 C 232 182, 206 156, 222 123',
        'M 240 120 C 228 152, 256 180, 232 212 C 228 218, 240 218, 246 210 C 272 178, 244 150, 252 120',
      ],
      detailPaths: [
        'M 140 74 C 148 66, 160 66, 166 74',
        'M 194 74 C 200 66, 212 66, 220 74',
        'M 132 66 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
        'M 180 54 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0',
        'M 228 66 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      ],
      fillPaths: [
        'M 157 94 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
        'M 203 94 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      ],
      shinePaths: [
        'M 159 91 m -2.3 0 a 2.3 2.3 0 1 0 4.6 0 a 2.3 2.3 0 1 0 -4.6 0',
        'M 205 91 m -2.3 0 a 2.3 2.3 0 1 0 4.6 0 a 2.3 2.3 0 1 0 -4.6 0',
      ],
      regions: [
        {
          srcClipPath: 'M 96 112 C 96 36, 264 36, 264 112 C 254 126, 234 114, 220 124 C 206 134, 194 116, 180 124 C 166 132, 152 116, 138 124 C 124 132, 106 122, 96 112 Z',
          srcBox: [94, 34, 172, 96],
          dstClipPath: 'M 104 112 C 104 34, 256 34, 256 112 C 246 126, 230 114, 218 124 C 204 134, 192 116, 180 124 C 168 132, 156 116, 142 124 C 130 132, 112 122, 104 112 Z',
          dstBox: [102, 34, 156, 96],
        },
        {
          srcClipPath: 'M 96 120 L 264 120 L 264 224 L 96 224 Z',
          srcBox: [90, 120, 180, 104],
          dstClipPath: 'M 90 120 L 270 120 L 270 224 L 90 224 Z',
          dstBox: [90, 120, 180, 104],
        },
      ],
    },
  },
  {
    id: 'octopus',
    environment: 'aquarium',
    placement: 'swim',
    title: 'Blije Octopus',
    subtitle: 'Grappige octopus met krullende armen & zuignappen',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Bulbous Hanna-Barbera cartoon head
      'M 122 114 C 110 40, 250 40, 238 114 C 234 132, 218 140, 180 140 C 142 140, 126 132, 122 114 Z',
      'M 156 102 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
      'M 204 102 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
      'M 164 120 C 174 132, 190 132, 198 118',
      // 6 curving cartoon arms snapped cleanly onto the exact lower head contour
      'M 123.5 123 C 88 128, 56 112, 48 136 C 42 154, 70 166, 114 146 C 122 142, 126 137, 131 131',
      'M 134 133 C 96 156, 72 186, 86 202 C 98 214, 126 184, 150 139',
      'M 156 139 C 146 178, 136 208, 154 216 C 170 220, 176 186, 178 140',
      'M 182 140 C 184 186, 190 220, 206 216 C 224 208, 214 178, 204 139',
      'M 210 139 C 234 184, 262 214, 274 202 C 288 186, 264 156, 226 133',
      'M 229 131 C 234 137, 238 142, 246 146 C 290 166, 318 154, 312 136 C 304 112, 272 128, 236.5 123',
    ],
    detailPaths: [
      'M 142 82 C 150 74, 162 76, 168 84',
      'M 192 84 C 198 76, 210 74, 218 82',
      'M 180 58 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
      'M 212 66 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      'M 72 148 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 94 146 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 102 188 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 156 202 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 204 202 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 258 188 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 266 146 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 288 148 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
    ],
    fillPaths: [
      'M 159 102 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 201 102 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
    ],
    shinePaths: [
      'M 161 99 m -2.3 0 a 2.3 2.3 0 1 0 4.6 0 a 2.3 2.3 0 1 0 -4.6 0',
      'M 203 99 m -2.3 0 a 2.3 2.3 0 1 0 4.6 0 a 2.3 2.3 0 1 0 -4.6 0',
    ],
    altPose: {
      svgPaths: [
        'M 122 114 C 110 40, 250 40, 238 114 C 234 132, 218 140, 180 140 C 142 140, 126 132, 122 114 Z',
        'M 156 102 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
        'M 204 102 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
        'M 164 120 C 174 132, 190 132, 198 118',
        // Swept upward & outward arms in jet-propulsion swim pose
        'M 123.5 123 C 88 112, 54 90, 44 114 C 38 134, 68 150, 114 138 C 122 135, 126 132, 131 131',
        'M 134 133 C 92 146, 62 172, 74 190 C 86 204, 122 178, 150 139',
        'M 156 139 C 138 176, 124 204, 142 212 C 158 218, 170 184, 178 140',
        'M 182 140 C 190 184, 202 218, 218 212 C 236 204, 222 176, 204 139',
        'M 210 139 C 238 178, 274 204, 286 190 C 298 172, 268 146, 226 133',
        'M 229 131 C 234 132, 238 135, 246 138 C 292 150, 322 134, 316 114 C 306 90, 272 112, 236.5 123',
      ],
      detailPaths: [
        'M 142 82 C 150 74, 162 76, 168 84',
        'M 192 84 C 198 76, 210 74, 218 82',
        'M 180 58 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
        'M 212 66 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      ],
      fillPaths: [
        'M 159 102 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
        'M 201 102 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      ],
      shinePaths: [
        'M 161 99 m -2.3 0 a 2.3 2.3 0 1 0 4.6 0 a 2.3 2.3 0 1 0 -4.6 0',
        'M 203 99 m -2.3 0 a 2.3 2.3 0 1 0 4.6 0 a 2.3 2.3 0 1 0 -4.6 0',
      ],
      regions: [
        {
          srcClipPath: 'M 122 114 C 110 40, 250 40, 238 114 C 234 132, 218 140, 180 140 C 142 140, 126 132, 122 114 Z',
          srcBox: [110, 40, 140, 102],
          dstClipPath: 'M 122 114 C 110 40, 250 40, 238 114 C 234 132, 218 140, 180 140 C 142 140, 126 132, 122 114 Z',
          dstBox: [110, 40, 140, 102],
        },
        {
          srcClipPath: 'M 40 112 L 320 112 L 320 220 L 40 220 Z',
          srcBox: [42, 112, 276, 108],
          dstClipPath: 'M 38 92 L 322 92 L 322 220 L 38 220 Z',
          dstBox: [38, 92, 284, 126],
        },
      ],
    },
  },
  {
    id: 'walvis',
    environment: 'aquarium',
    placement: 'swim',
    title: 'Kleine Walvis',
    subtitle: 'Vrolijke cartoonwalvis met waterfontein & spetters',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Chubby squash-and-stretch cartoon whale body
      'M 86 148 C 86 68, 244 62, 296 116 C 314 136, 306 172, 260 176 C 192 182, 120 178, 86 148 Z',
      // Expressive tail fluke snapped cleanly at tail root (86, 148)
      'M 86 146 C 66 138, 46 110, 30 98 C 42 126, 52 142, 66 150 C 46 160, 38 176, 34 192 C 60 186, 78 168, 88 150',
      // Curved ribbed belly section snapped cleanly to bottom edge (156, 175.5) and front edge (299, 152)
      'M 156 175.5 C 194 152, 250 146, 299 152',
      // Happy flipper overlapping cleanly onto belly seam
      'M 202 158 C 214 188, 240 196, 248 180 C 250 168, 236 156, 222 153 C 214 152, 208 154, 202 158 Z',
      // Big joyful cartoon eye
      'M 252 124 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0',
      // Wide cartoon whale smile snapped cleanly onto front snout contour
      'M 248 156 C 272 154, 288 146, 302 134',
      // Splashy water fountain plumes snapped cleanly onto top head edge (213.8, 82) .. (233.2, 85.1)
      'M 218 82.6 C 216 52, 198 34, 180 44 C 194 48, 206 58, 213.8 82',
      'M 225 83.6 C 228 50, 246 34, 264 44 C 250 48, 238 58, 232 84.8',
    ],
    detailPaths: [
      'M 240 106 C 248 98, 260 98, 268 106',
      'M 244 150 C 248 146, 252 150, 250 156',
      // Belly ribs snapped cleanly from belly seam down to lower whale hull
      'M 188 161 L 194 177.8 M 214 155.5 L 220 178 M 242 151.5 L 246 176.8 M 268 150.2 L 270 174',
      'M 170 54 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 274 54 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 222 30 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 72 204 C 98 196, 126 206, 152 198 C 178 190, 206 206, 234 198',
    ],
    fillPaths: ['M 255 124 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0'],
    shinePaths: ['M 257 121 m -2.1 0 a 2.1 2.1 0 1 0 4.2 0 a 2.1 2.1 0 1 0 -4.2 0'],
    altPose: {
      svgPaths: [
        'M 86 148 C 86 68, 244 62, 296 116 C 314 136, 306 172, 260 176 C 192 182, 120 178, 86 148 Z',
        // Tail fluke lifted cheerfully up
        'M 86 146 C 68 124, 48 92, 32 76 C 46 106, 56 124, 68 136 C 48 144, 34 156, 26 172 C 56 168, 76 158, 88 150',
        'M 156 175.5 C 194 152, 250 146, 299 152',
        'M 202 158 C 218 174, 246 174, 252 158 C 252 146, 236 142, 222 146 C 212 148, 206 152, 202 158 Z',
        'M 252 124 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0',
        'M 248 156 C 272 154, 288 146, 302 134',
        'M 218 82.6 C 212 46, 190 26, 168 38 C 186 42, 200 54, 213.8 82',
        'M 225 83.6 C 232 46, 254 26, 276 38 C 258 42, 242 54, 232 84.8',
      ],
      detailPaths: [
        'M 240 106 C 248 98, 260 98, 268 106',
        'M 244 150 C 248 146, 252 150, 250 156',
        'M 188 161 L 194 177.8 M 214 155.5 L 220 178 M 242 151.5 L 246 176.8 M 268 150.2 L 270 174',
        'M 164 48 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
        'M 282 48 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
        'M 222 24 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      ],
      fillPaths: ['M 255 124 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0'],
      shinePaths: ['M 257 121 m -2.1 0 a 2.1 2.1 0 1 0 4.2 0 a 2.1 2.1 0 1 0 -4.2 0'],
      regions: [
        {
          srcClipPath: 'M 86 148 C 86 68, 244 62, 296 116 C 314 136, 306 172, 260 176 C 192 182, 120 178, 86 148 Z',
          srcBox: [84, 62, 224, 126],
          dstClipPath: 'M 86 148 C 86 68, 244 62, 296 116 C 314 136, 306 172, 260 176 C 192 182, 120 178, 86 148 Z',
          dstBox: [84, 62, 224, 126],
        },
        {
          srcClipPath: 'M 86 146 C 66 138, 46 110, 30 98 C 42 126, 52 142, 66 150 C 46 160, 38 176, 34 192 C 60 186, 78 168, 88 150 Z',
          srcBox: [28, 96, 62, 98],
          dstClipPath: 'M 86 146 C 68 124, 48 92, 32 76 C 46 106, 56 124, 68 136 C 48 144, 34 156, 26 172 C 56 168, 76 158, 88 150 Z',
          dstBox: [24, 74, 66, 100],
        },
        {
          srcClipPath: 'M 214 84 C 216 52, 198 34, 180 44 C 194 48, 206 58, 214 84 Z M 225 84 C 228 50, 246 34, 264 44 C 250 48, 238 58, 232 85 Z',
          srcBox: [176, 32, 92, 54],
          dstClipPath: 'M 218 82.6 C 212 46, 190 26, 168 38 C 186 42, 200 54, 213.8 82 Z M 225 83.6 C 232 46, 254 26, 276 38 C 258 42, 242 54, 232 84.8 Z',
          dstBox: [166, 26, 114, 60],
        },
      ],
    },
  },
  // =========================================================================
  // 2. KERSTMAN PAKJESHUIS (5 Hanna-Barbera cartoon templates)
  // =========================================================================
  {
    id: 'kerstbal',
    environment: 'pakjeshuis',
    placement: 'tree',
    title: 'Kerstbal',
    subtitle: 'Feestelijke cartoonkerstbal met hulstblaadjes & sterrenband',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Hanging ring snapped cleanly to cap top y=44 (ring center y=34, r=10)
      'M 180 34 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      // Scalloped cap snapped directly onto bauble sphere at x=158, 202 (y=67.2)
      'M 158 67.2 L 164 44 L 196 44 L 202 67.2',
      // Big round bauble (cx=180, cy=142, r=78)
      'M 180 142 m -78 0 a 78 78 0 1 0 156 0 a 78 78 0 1 0 -156 0',
      // Wavy decorative bands snapped EXACTLY to circle boundary
      'M 110.8 106 C 128 92, 146 114, 164 102 C 182 90, 198 114, 216 102 C 232 92, 240 104, 249.2 106',
      'M 102 144 L 122 126 L 142 148 L 162 126 L 180 148 L 198 126 L 218 148 L 238 126 L 258 144',
      'M 111.9 180 C 148 194, 212 194, 248.1 180',
      // Closed holly leaves snapped cleanly onto cap sides
      'M 161 54 C 146 34, 126 38, 128 52 C 134 54, 134 64, 144 65 C 152 65, 158 60, 161 54',
      'M 199 54 C 214 34, 234 38, 232 52 C 226 54, 226 64, 216 65 C 208 65, 202 60, 199 54',
      'M 180 58 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0',
    ],
    detailPaths: [
      'M 172 44 L 172 64.5 M 188 44 L 188 64.5',
      'M 144 86 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 180 80 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 216 86 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 178 162 Q 186 162 186 153 Q 186 162 194 162 Q 186 162 186 171 Q 186 162 178 162 Z',
      'M 146 166 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 214 166 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 122 122 C 122 104, 132 90, 144 82',
      'M 78 88 Q 84 88 84 80 Q 84 88 90 88 Q 84 88 84 96 Q 84 88 78 88',
      'M 272 170 Q 278 170 278 162 Q 278 170 284 170 Q 278 170 278 178 Q 278 170 272 170',
    ],
  },
  {
    id: 'cadeautje',
    environment: 'pakjeshuis',
    placement: 'floor',
    title: 'Feestelijk Cadeau',
    subtitle: 'Swinging cartooncadeau met grote strik, label & sterretjes',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Bouncy squash-and-stretch cartoon gift box snapped cleanly to lid bottom y=104
      'M 110 104 C 106 142, 108 182, 114 214 L 246 214 C 252 182, 254 142, 250 104',
      // Slightly overhanging jaunty lid
      'M 96 76 L 264 76 L 262 104 L 98 104 Z',
      // Vertical & horizontal ribbons snapped directly to box edges
      'M 164 76 L 164 214',
      'M 196 76 L 196 214',
      'M 107.6 144 L 252.4 144',
      'M 108.4 168 L 251.6 168',
      // Big puffy Hanna-Barbera bow loops & center knot sitting directly on lid top (y=76)
      'M 171 67 C 142 32, 96 34, 106 62 C 112 76, 148 76, 170 72',
      'M 189 67 C 218 32, 264 34, 254 62 C 248 76, 212 76, 190 72',
      'M 180 67 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      // Curling bow ribbon tail emerging directly from knot
      'M 172 74 C 146 92, 134 106, 126 126 L 138 122 L 144 130 C 150 112, 160 96, 177 77',
      // Gift tag tied cleanly at knot edge
      'M 189 75 L 196 94 L 234 118 L 218 136 L 184 110 L 196 94',
    ],
    detailPaths: [
      'M 164 64 C 142 54, 126 56, 120 62',
      'M 196 64 C 218 54, 234 56, 240 62',
      'M 136 124 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 136 190 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 224 190 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 204 112 m -3 0 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0',
      'M 68 92 Q 74 92 74 84 Q 74 92 80 92 Q 74 92 74 100 Q 74 92 68 92',
      'M 282 88 Q 288 88 288 80 Q 288 88 294 88 Q 288 88 288 96 Q 288 88 282 88',
    ],
  },
  {
    id: 'kerstster',
    environment: 'pakjeshuis',
    placement: 'tree',
    title: 'Kerstster',
    subtitle: 'Plompe cartoonster met vrolijk gezichtje & glinsters',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Hanging loop touching star top point cleanly at (180, 36)
      'M 180 26 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      // Soft rounded Hanna-Barbera 5-point star
      'M 180 36 Q 196 74 206 92 Q 246 96 268 100 Q 242 126 220 142 Q 228 180 234 204 Q 204 186 180 170 Q 156 186 126 204 Q 132 180 140 142 Q 118 126 92 100 Q 114 96 154 92 Q 164 74 180 36 Z',
      'M 162 118 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      'M 198 118 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      'M 166 138 C 174 148, 186 148, 194 138',
    ],
    detailPaths: [
      'M 180 62 L 196 102 L 238 106 L 206 134 L 216 176 L 180 154 L 144 176 L 154 134 L 122 106 L 164 102 Z',
      'M 152 100 C 158 94, 166 94, 170 100',
      'M 190 100 C 194 94, 202 94, 208 100',
      'M 146 132 C 150 128, 154 130, 154 134',
      'M 206 134 C 206 130, 210 128, 214 132',
      'M 72 74 Q 78 74 78 66 Q 78 74 84 74 Q 78 74 78 82 Q 78 74 72 74',
      'M 278 168 Q 284 168 284 160 Q 284 168 290 168 Q 284 168 284 176 Q 284 168 278 168',
      'M 276 74 Q 281 74 281 68 Q 281 74 286 74 Q 281 74 281 80 Q 281 74 276 74',
    ],
    fillPaths: [
      'M 164 118 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      'M 196 118 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
    ],
    shinePaths: [
      'M 166 115.5 m -2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0',
      'M 198 115.5 m -2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0',
    ],
  },
  {
    id: 'sneeuwpop',
    environment: 'pakjeshuis',
    placement: 'floor',
    title: 'Vrolijke Sneeuwpop',
    subtitle: 'Met hoge hoed, gestreepte sjaal, wanten & sneeuwvlokjes',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Jaunty top hat brim & crown connected cleanly at y=50
      'M 146 54 C 164 47, 196 47, 214 54 C 200 58, 160 58, 146 54 Z',
      'M 158 50 L 164 20 L 200 22 L 202 50',
      // Round cartoon head sitting cleanly under hat brim and into scarf top
      'M 160 57 C 146 68, 146 94, 160 106',
      'M 200 57 C 214 68, 214 94, 200 106',
      // Expressive eyes, carrot nose & cheerful smile
      'M 168 74 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 192 74 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 180 80 L 214 85 L 180 90 Z',
      'M 166 94 C 174 102, 186 102, 194 94',
      // Fluffy cozy scarf & fringed tail
      'M 150 104 C 168 114, 192 114, 210 104 L 206 120 C 190 126, 170 126, 154 120 Z',
      'M 192 123 L 204 154 L 220 148 L 205 119',
      // Chubby middle & bottom snowballs snapped seamlessly end-to-end
      'M 154 120 C 130 136, 132 168, 152 178',
      'M 206 120 C 230 136, 228 168, 208 178',
      'M 146 174 C 118 194, 126 224, 180 224 C 234 224, 242 194, 214 174 C 196 184, 164 184, 146 174',
      // Twig arms snapped directly onto middle snowball outline & entering mittens cleanly
      'M 136.5 142 L 106 122 L 102 128 L 135 149',
      'M 106 122 C 94 110, 80 116, 86 128 C 90 134, 98 134, 102 128 C 106 130, 112 125, 106 122 Z',
      'M 223.5 142 L 254 122 L 258 128 L 225 149',
      'M 254 122 C 266 110, 280 116, 274 128 C 270 134, 262 134, 258 128 C 254 130, 248 125, 254 122 Z',
    ],
    detailPaths: [
      'M 160 41 L 200 42',
      'M 162 63 C 166 59, 172 59, 175 63',
      'M 185 63 C 188 59, 194 59, 198 63',
      'M 168 109 L 168 123 M 184 111 L 184 124',
      'M 100 119 L 106 126 M 260 119 L 254 126',
      'M 180 140 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0',
      'M 180 162 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0',
      'M 180 194 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0',
      'M 72 68 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      'M 294 64 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      'M 290 176 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
    ],
    fillPaths: [
      'M 169 74 m -3 0 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0',
      'M 191 74 m -3 0 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0',
    ],
    shinePaths: [
      'M 170 72.5 m -1.2 0 a 1.2 1.2 0 1 0 2.4 0 a 1.2 1.2 0 1 0 -2.4 0',
      'M 192 72.5 m -1.2 0 a 1.2 1.2 0 1 0 2.4 0 a 1.2 1.2 0 1 0 -2.4 0',
    ],
  },
  {
    id: 'kerstklokje',
    environment: 'pakjeshuis',
    placement: 'tree',
    title: 'Kerstklokjes',
    subtitle: 'Swinging cartoonklokjes met strik, hulst & muzieknootjes',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Left swinging bell + rim + clapper snapped cleanly
      'M 168 78 C 128 82, 110 116, 98 154 C 92 168, 98 178, 126 184 C 154 190, 174 182, 176 168 C 176 134, 174 104, 170 79',
      'M 96 158 C 124 174, 154 178, 175.5 168',
      'M 126 184 C 126 196, 144 196, 144 185',
      // Right swinging bell + rim + clapper snapped cleanly
      'M 192 78 C 232 82, 250 116, 262 154 C 268 168, 262 178, 234 184 C 206 190, 186 182, 184 168 C 184 134, 186 104, 190 79',
      'M 264 158 C 236 174, 206 178, 184.5 168',
      'M 234 184 C 234 196, 216 196, 216 185',
      // Center knot & bow loops + holly leaves snapped cleanly into knot
      'M 180 68 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0',
      'M 168 64 C 138 34, 108 42, 118 68 C 124 82, 154 80, 169 72',
      'M 192 64 C 222 34, 252 42, 242 68 C 236 82, 206 80, 191 72',
      'M 169 57 C 148 40, 146 22, 162 24 C 166 32, 174 24, 180 32 C 186 24, 194 32, 198 24 C 214 22, 212 40, 191 57',
    ],
    detailPaths: [
      'M 180 48 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      'M 171 53 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 189 53 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 108 138 C 132 146, 156 146, 175 138',
      'M 185 138 C 204 146, 228 146, 252 138',
      'M 134 104 C 126 118, 120 132, 116 141',
      'M 226 104 C 234 118, 240 132, 244 141',
      'M 78 138 C 70 152, 72 166, 82 178',
      'M 282 138 C 290 152, 288 166, 278 178',
      'M 304 82 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 310 82 L 310 50 L 324 56',
    ],
  },

  // =========================================================================
  // 3. BETOVERD BOS (5 Hanna-Barbera cartoon templates)
  // =========================================================================
  {
    id: 'bos-konijn',
    environment: 'betoverd-bos',
    placement: 'floor',
    title: 'Lief Konijntje',
    subtitle: 'Bouncy cartoonkonijn met lange oren, snorharen & worteltje',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Expressive long ears snapped cleanly onto top head edge
      'M 184 89 C 170 34, 190 18, 204 30 C 216 42, 208 76, 200 88',
      'M 212 88 C 224 36, 250 28, 256 44 C 262 60, 240 84, 228 96',
      // Fluffy round cartoon head
      'M 176 112 C 174 82, 238 80, 240 112 C 248 118, 246 134, 228 140 C 208 146, 178 142, 176 112 Z',
      'M 216 106 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      // Round bunny body snapped cleanly into head contour at both ends
      'M 176 128 C 130 124, 102 156, 106 188 C 112 210, 158 214, 206 206 C 226 202, 232 174, 222 141',
      // Fluffy cotton tail & hind/front paws snapped seamlessly
      'M 106 178 C 80 166, 76 200, 107 199',
      'M 140 209 C 140 184, 176 184, 184 208',
      'M 200 207 C 220 214, 242 210, 242 198 C 242 188, 226 186, 217 190',
      // Plump cartoon carrot with leafy top snapped onto carrot crown
      'M 254 206 C 266 182, 286 168, 294 176 C 302 184, 280 202, 254 206 Z',
      'M 290 174 C 294 156, 306 154, 306 166 C 316 160, 322 170, 308 176 C 318 180, 312 190, 295 180',
    ],
    detailPaths: [
      'M 190 88 C 188 52, 196 38, 202 46',
      'M 219 90 C 230 56, 242 46, 244 56',
      'M 206 90 C 212 84, 222 84, 228 90',
      'M 234 116 L 242 112 L 238 122 Z',
      'M 226 126 C 232 132, 238 130, 238 122',
      'M 238 118 L 266 112 M 238 124 L 266 128',
      'M 268 194 L 274 200 M 280 184 L 284 190',
      'M 64 208 L 72 190 L 80 208',
    ],
    fillPaths: ['M 218 106 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0'],
    shinePaths: ['M 220 103.5 m -2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0'],
    altPose: {
      svgPaths: [
        // Swept-back hopping ears
        'M 182 86 C 152 38, 166 16, 184 26 C 198 34, 198 68, 198 84',
        'M 208 84 C 206 32, 228 16, 240 30 C 250 44, 236 74, 226 90',
        // Bouncy forward-tilted hopping head
        'M 176 106 C 174 76, 238 74, 240 106 C 248 112, 246 128, 228 134 C 208 140, 178 136, 176 106 Z',
        'M 216 100 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
        // Stretched mid-hop body + kicking hind leg + tucked front paws
        'M 176 122 C 132 124, 102 150, 108 176 C 118 198, 168 194, 212 178 C 232 170, 232 150, 222 135',
        'M 106 166 C 78 154, 74 186, 108 184',
        'M 118 180 C 86 196, 74 216, 98 220 C 120 222, 140 198, 154 186',
        'M 212 176 C 234 166, 250 176, 246 190 C 240 198, 222 192, 206 184',
      ],
      detailPaths: [
        'M 186 82 C 176 50, 178 34, 186 42',
        'M 214 82 C 218 50, 228 38, 232 48',
        'M 206 84 C 212 78, 222 78, 228 84',
        'M 234 110 L 242 106 L 238 116 Z',
        'M 226 120 C 232 126, 238 124, 238 116',
        'M 238 112 L 266 106 M 238 118 L 266 122',
      ],
      fillPaths: ['M 218 100 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0'],
      shinePaths: ['M 220 97.5 m -2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0'],
      regions: [
        {
          srcClipPath: 'M 180 89 C 166 34, 190 16, 210 30 L 258 44 C 262 60, 240 84, 228 96 Z',
          srcBox: [170, 20, 90, 76],
          dstClipPath: 'M 178 88 C 150 38, 166 14, 188 26 L 244 30 C 252 46, 236 74, 226 90 Z',
          dstBox: [154, 18, 96, 74],
        },
        {
          srcClipPath: 'M 176 112 C 174 82, 238 80, 240 112 C 248 118, 246 134, 228 140 C 208 146, 178 142, 176 112 Z',
          srcBox: [174, 80, 74, 64],
          dstClipPath: 'M 176 106 C 174 76, 238 74, 240 106 C 248 112, 246 128, 228 134 C 208 140, 178 136, 176 106 Z',
          dstBox: [174, 74, 74, 64],
        },
        {
          srcClipPath: 'M 176 128 C 130 124, 102 156, 106 188 C 112 210, 158 214, 206 206 C 226 202, 246 212, 242 194 L 222 141 Z',
          srcBox: [78, 124, 168, 92],
          dstClipPath: 'M 176 122 C 132 124, 102 150, 108 176 C 118 198, 168 194, 212 178 C 238 196, 250 186, 246 174 L 222 135 Z M 118 180 C 86 196, 74 216, 98 220 C 120 222, 140 198, 154 186 Z M 106 166 C 78 154, 74 186, 108 184 Z',
          dstBox: [76, 122, 176, 98],
        },
      ],
    },
  },
  {
    id: 'bos-egel',
    environment: 'betoverd-bos',
    placement: 'floor',
    title: 'Vrolijk Egeltje',
    subtitle: 'Schattig cartoon-egeltje met zachte snuit, snorharen & stekels',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Continuous closed spiky quill back + smooth snout + cozy belly
      'M 86 168 L 72 146 L 96 136 L 86 112 L 114 110 L 114 82 L 142 94 L 154 70 L 176 90 L 198 76 L 208 100 L 230 96 L 228 122 C 258 128, 282 146, 290 164 C 276 184, 242 194, 206 190 L 92 188 C 82 184, 82 174, 86 168 Z',
      // Big cartoon eye & shiny round nose snapped right onto snout tip (290, 164)
      'M 244 146 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      'M 290 164 m -7.5 0 a 7.5 7.5 0 1 0 15 0 a 7.5 7.5 0 1 0 -15 0',
      // Cute little feet snapped directly onto belly line (y=189 / y=190)
      'M 120 188.5 C 116 208, 138 210, 142 188.8',
      'M 188 189.6 C 186 208, 208 210, 212 190',
    ],
    detailPaths: [
      // Face-to-quill divider arc snapped cleanly from top cheek (228, 122) to front foot root (210, 190)
      'M 228 122 C 210 144, 206 168, 210 190',
      // Cute rounded ear connected cleanly into face-divider
      'M 218 134 C 204 126, 214 112, 225 125',
      // Eyebrow, happy smile & snout whiskers connected cleanly inside face
      'M 234 132 C 242 126, 252 128, 256 134',
      'M 256 172 C 266 178, 276 174, 283 166',
      'M 264 164 L 296 156 M 264 170 L 296 173',
      // Subtle quill texture lines
      'M 140 132 L 122 122 M 164 124 L 152 110 M 150 154 L 130 148',
    ],
    fillPaths: [
      'M 246 146 m -4.5 0 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0',
      'M 290 164 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
    ],
    shinePaths: ['M 247.5 144 m -1.8 0 a 1.8 1.8 0 1 0 3.6 0 a 1.8 1.8 0 1 0 -3.6 0'],
    altPose: {
      svgPaths: [
        // Scurrying hedgehog with perked snout & brisk foot stride
        'M 84 166 L 68 142 L 94 134 L 84 108 L 112 108 L 114 80 L 142 92 L 156 68 L 176 88 L 200 74 L 208 98 L 232 94 L 230 120 C 260 122, 286 136, 294 154 C 280 176, 244 190, 206 188 L 90 186 C 80 182, 80 172, 84 166 Z',
        'M 246 140 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
        'M 294 154 m -7.5 0 a 7.5 7.5 0 1 0 15 0 a 7.5 7.5 0 1 0 -15 0',
        // Back foot kicked behind, front foot stepped forward
        'M 108 186 C 92 204, 112 214, 130 187',
        'M 196 188 C 212 208, 236 204, 224 185',
      ],
      detailPaths: [
        'M 230 120 C 210 142, 206 166, 210 188',
        'M 220 132 C 206 124, 216 110, 227 123',
        'M 236 126 C 244 120, 254 122, 258 128',
        'M 258 164 C 268 170, 278 166, 287 156',
        'M 266 156 L 298 146 M 266 162 L 298 164',
        'M 140 130 L 122 120 M 164 122 L 152 108 M 150 152 L 130 146',
      ],
      fillPaths: [
        'M 248 140 m -4.5 0 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0',
        'M 294 154 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      ],
      shinePaths: ['M 249.5 138 m -1.8 0 a 1.8 1.8 0 1 0 3.6 0 a 1.8 1.8 0 1 0 -3.6 0'],
      regions: [
        {
          srcClipPath: 'M 86 168 L 72 146 L 96 136 L 86 112 L 114 110 L 114 82 L 142 94 L 154 70 L 176 90 L 198 76 L 208 100 L 230 96 L 228 122 C 210 144, 206 168, 210 190 L 92 188 Z',
          srcBox: [72, 70, 160, 122],
          dstClipPath: 'M 84 166 L 68 142 L 94 134 L 84 108 L 112 108 L 114 80 L 142 92 L 156 68 L 176 88 L 200 74 L 208 98 L 232 94 L 230 120 C 210 142, 206 166, 210 188 L 90 186 Z',
          dstBox: [68, 68, 166, 122],
        },
        {
          srcClipPath: 'M 228 122 C 258 128, 282 146, 290 164 C 276 184, 242 194, 206 190 L 210 190 C 206 168, 210 144, 228 122 Z',
          srcBox: [204, 120, 90, 74],
          dstClipPath: 'M 230 120 C 260 122, 286 136, 294 154 C 280 176, 244 190, 206 188 L 210 188 C 206 166, 210 142, 230 120 Z',
          dstBox: [204, 118, 94, 72],
        },
        {
          srcClipPath: 'M 116 188 L 214 188 L 214 212 L 116 212 Z',
          srcBox: [114, 186, 102, 26],
          dstClipPath: 'M 94 185 L 232 185 L 232 212 L 94 212 Z',
          dstBox: [94, 185, 138, 27],
        },
      ],
    },
  },
  {
    id: 'bos-uil',
    environment: 'betoverd-bos',
    placement: 'air',
    title: 'Wijze Bosuil',
    subtitle: 'Cartoon-uil met grote brilogen, veertjes & tak',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Plump Hanna-Barbera owl body & ear tufts
      'M 132 72 L 118 42 L 154 60 C 170 54, 190 54, 206 60 L 242 42 L 228 72 C 248 96, 252 146, 228 182 C 210 202, 150 202, 132 182 C 108 146, 112 96, 132 72 Z',
      // Giant cartoon spectacle eye-rings
      'M 156 104 m -23 0 a 23 23 0 1 0 46 0 a 23 23 0 1 0 -46 0',
      'M 204 104 m -23 0 a 23 23 0 1 0 46 0 a 23 23 0 1 0 -46 0',
      // Beak tucked neatly between spectacle eyes
      'M 171 120 L 189 120 L 180 138 Z',
      // Folded wings snapped directly onto torso edge
      'M 116 118 C 90 132, 92 174, 126 174',
      'M 244 118 C 270 132, 268 174, 234 174',
      // Tree branch passing right under owl bottom + attached leaf
      'M 64 196 L 296 196 L 296 207 L 64 207 Z',
      'M 272 196 C 284 176, 308 176, 300 194 C 294 198, 282 197, 272 196',
    ],
    detailPaths: [
      'M 136 74 C 150 68, 164 74, 172 82',
      'M 224 74 C 210 68, 196 74, 188 82',
      'M 146 152 C 154 162, 166 162, 174 152',
      'M 186 152 C 194 162, 206 162, 214 152',
      'M 164 170 C 174 180, 186 180, 196 170',
      // Claws gripping directly from owl body bottom onto branch
      'M 152 193 L 148 207 M 160 195 L 160 207 M 168 196 L 170 207',
      'M 192 196 L 190 207 M 200 195 L 200 207 M 208 193 L 212 207',
    ],
    fillPaths: [
      'M 158 104 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0',
      'M 202 104 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0',
    ],
    shinePaths: [
      'M 161 100 m -3.2 0 a 3.2 3.2 0 1 0 6.4 0 a 3.2 3.2 0 1 0 -6.4 0',
      'M 205 100 m -3.2 0 a 3.2 3.2 0 1 0 6.4 0 a 3.2 3.2 0 1 0 -6.4 0',
    ],
    altPose: {
      svgPaths: [
        'M 132 72 L 118 42 L 154 60 C 170 54, 190 54, 206 60 L 242 42 L 228 72 C 248 96, 252 146, 228 182 C 210 202, 150 202, 132 182 C 108 146, 112 96, 132 72 Z',
        'M 156 104 m -23 0 a 23 23 0 1 0 46 0 a 23 23 0 1 0 -46 0',
        'M 204 104 m -23 0 a 23 23 0 1 0 46 0 a 23 23 0 1 0 -46 0',
        'M 171 120 L 189 120 L 180 138 Z',
        // Wide open flying wings!
        'M 120 108 C 66 56, 28 72, 36 108 C 44 142, 86 150, 120 146',
        'M 240 108 C 294 56, 332 72, 324 108 C 316 142, 274 150, 240 146',
        // Tucked flying feet
        'M 152 192 C 150 206, 168 208, 170 194',
        'M 190 194 C 192 208, 210 206, 208 192',
      ],
      detailPaths: [
        'M 136 74 C 150 68, 164 74, 172 82',
        'M 224 74 C 210 68, 196 74, 188 82',
        'M 146 152 C 154 162, 166 162, 174 152',
        'M 186 152 C 194 162, 206 162, 214 152',
        'M 164 170 C 174 180, 186 180, 196 170',
        'M 64 98 L 106 120 M 54 118 L 106 132',
        'M 296 98 L 254 120 M 306 118 L 254 132',
      ],
      fillPaths: [
        'M 158 104 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0',
        'M 202 104 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0',
      ],
      shinePaths: [
        'M 161 100 m -3.2 0 a 3.2 3.2 0 1 0 6.4 0 a 3.2 3.2 0 1 0 -6.4 0',
        'M 205 100 m -3.2 0 a 3.2 3.2 0 1 0 6.4 0 a 3.2 3.2 0 1 0 -6.4 0',
      ],
      regions: [
        {
          srcClipPath: 'M 132 72 L 118 42 L 154 60 C 170 54, 190 54, 206 60 L 242 42 L 228 72 C 248 96, 252 146, 228 182 C 210 202, 150 202, 132 182 C 108 146, 112 96, 132 72 Z',
          srcBox: [110, 42, 140, 158],
          dstClipPath: 'M 132 72 L 118 42 L 154 60 C 170 54, 190 54, 206 60 L 242 42 L 228 72 C 248 96, 252 146, 228 182 C 210 202, 150 202, 132 182 C 108 146, 112 96, 132 72 Z',
          dstBox: [110, 42, 140, 158],
        },
        {
          srcClipPath: 'M 116 118 C 90 132, 92 174, 126 174 Z',
          srcBox: [90, 116, 36, 60],
          dstClipPath: 'M 120 108 C 66 56, 28 72, 36 108 C 44 142, 86 150, 120 146 Z',
          dstBox: [32, 62, 90, 88],
        },
        {
          srcClipPath: 'M 244 118 C 270 132, 268 174, 234 174 Z',
          srcBox: [234, 116, 36, 60],
          dstClipPath: 'M 240 108 C 294 56, 332 72, 324 108 C 316 142, 274 150, 240 146 Z',
          dstBox: [238, 62, 90, 88],
        },
      ],
    },
  },
  {
    id: 'bos-vlinder',
    environment: 'betoverd-bos',
    placement: 'air',
    title: 'Bosvlinder',
    subtitle: 'Vrolijke cartoonvlinder met grote vleugels & glimlach',
    viewBox: '0 0 360 240',
    svgPaths: [
      'M 180 66 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
      'M 171 77 C 167 118, 169 160, 180 188 C 191 160, 193 118, 189 77',
      // Antennae snapped cleanly from head rim directly to bulb circles
      'M 172 54 C 160 32, 146 28, 137.5 36',
      'M 188 54 C 200 32, 214 28, 222.5 36',
      'M 134 38 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 226 38 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      // Scalloped left & right wings snapped cleanly onto exact thorax side curves
      'M 169 92 C 118 32, 42 48, 52 108 C 58 140, 116 146, 169 130',
      'M 169 132 C 116 138, 72 166, 90 198 C 106 220, 152 198, 174 166',
      'M 191 92 C 242 32, 318 48, 308 108 C 302 140, 244 146, 191 130',
      'M 191 132 C 244 138, 288 166, 270 198 C 254 220, 208 198, 186 166',
    ],
    detailPaths: [
      'M 174 63 m -2.5 0 a 2.5 2.5 0 1 0 5 0 a 2.5 2.5 0 1 0 -5 0',
      'M 186 63 m -2.5 0 a 2.5 2.5 0 1 0 5 0 a 2.5 2.5 0 1 0 -5 0',
      'M 174 71 C 178 75, 182 75, 186 71',
      'M 108 94 m -22 0 a 22 22 0 1 0 44 0 a 22 22 0 1 0 -44 0',
      'M 252 94 m -22 0 a 22 22 0 1 0 44 0 a 22 22 0 1 0 -44 0',
      'M 108 94 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      'M 252 94 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      'M 124 170 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
      'M 236 170 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
      // Body stripes snapped exactly edge-to-edge on thorax
      'M 169 112 L 191 112 M 170 136 L 190 136 M 173 158 L 187 158',
    ],
    altPose: {
      svgPaths: [
        'M 180 66 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
        'M 171 77 C 167 118, 169 160, 180 188 C 191 160, 193 118, 189 77',
        'M 172 54 C 160 32, 146 28, 137.5 36',
        'M 188 54 C 200 32, 214 28, 222.5 36',
        'M 134 38 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
        'M 226 38 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
        // Wings raised inward in buoyant mid-flap
        'M 169 92 C 138 22, 86 28, 92 90 C 96 124, 136 134, 169 124',
        'M 169 128 C 132 132, 102 158, 116 190 C 128 212, 160 192, 174 166',
        'M 191 92 C 222 22, 274 28, 268 90 C 264 124, 224 134, 191 124',
        'M 191 128 C 228 132, 258 158, 244 190 C 232 212, 200 192, 186 166',
      ],
      detailPaths: [
        'M 174 63 m -2.5 0 a 2.5 2.5 0 1 0 5 0 a 2.5 2.5 0 1 0 -5 0',
        'M 186 63 m -2.5 0 a 2.5 2.5 0 1 0 5 0 a 2.5 2.5 0 1 0 -5 0',
        'M 174 71 C 178 75, 182 75, 186 71',
        'M 128 84 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
        'M 232 84 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
        'M 140 162 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
        'M 220 162 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
        'M 169 112 L 191 112 M 170 136 L 190 136 M 173 158 L 187 158',
      ],
      regions: [
        {
          srcClipPath: 'M 164 50 L 196 50 L 196 190 L 164 190 Z',
          srcBox: [164, 50, 32, 140],
          dstClipPath: 'M 164 50 L 196 50 L 196 190 L 164 190 Z',
          dstBox: [164, 50, 32, 140],
        },
        {
          srcClipPath: 'M 169 92 C 118 32, 42 48, 52 108 C 58 140, 116 146, 169 130 L 174 166 C 152 198, 106 220, 90 198 C 72 166, 116 138, 169 132 Z',
          srcBox: [44, 34, 130, 178],
          dstClipPath: 'M 169 92 C 138 22, 86 28, 92 90 C 96 124, 136 134, 169 124 L 174 166 C 160 192, 128 212, 116 190 C 102 158, 132 132, 169 128 Z',
          dstBox: [88, 24, 86, 180],
        },
        {
          srcClipPath: 'M 191 92 C 242 32, 318 48, 308 108 C 302 140, 244 146, 191 130 L 186 166 C 208 198, 254 220, 270 198 C 288 166, 244 138, 191 132 Z',
          srcBox: [186, 34, 130, 178],
          dstClipPath: 'M 191 92 C 222 22, 274 28, 268 90 C 264 124, 224 134, 191 124 L 186 166 C 200 192, 232 212, 244 190 C 258 158, 228 132, 191 128 Z',
          dstBox: [186, 24, 86, 180],
        },
      ],
    },
  },
  {
    id: 'bos-paddenstoel',
    environment: 'betoverd-bos',
    placement: 'floor',
    title: 'Sprookjes-Paddenstoel',
    subtitle: 'Paddenstoelhuisje met deurtje, raampje & schoorsteenwolkjes',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Bouncy fairytale mushroom cap
      'M 72 134 C 74 44, 286 44, 288 134 C 254 148, 106 148, 72 134 Z',
      // Chimney snapped directly onto exact mushroom cap slope (102, 85) -> (126, 74)
      'M 102 85 L 102 44 L 126 44 L 126 74',
      // Chubby stem snapped cleanly from cap underside (y=143.5) down to ground line (y=214)
      'M 134 143.5 C 132 174, 124 198, 120 214 L 240 214 C 236 198, 228 174, 226 143.5',
      // Arched wooden door snapped cleanly to floor y=214 & round cottage window
      'M 146 214 L 146 178 C 146 160, 182 160, 182 178 L 182 214',
      'M 206 178 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
    ],
    detailPaths: [
      'M 138 96 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
      'M 194 74 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
      'M 238 106 m -15 0 a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0',
      'M 104 118 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      'M 178 114 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      // Door plank snapped cleanly from arch top y=164.5 to floor y=214
      'M 164 164.5 L 164 214',
      'M 174 190 m -3 0 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0',
      // Window mullions snapped edge-to-edge
      'M 206 165 L 206 191 M 193 178 L 219 178',
      'M 114 32 C 108 22, 120 14, 126 24 C 134 16, 142 26, 132 34 Z',
      // Grass tufts anchored directly to ground level y=214
      'M 96 214 L 104 194 L 114 214',
      'M 246 214 L 254 194 L 264 214',
      'M 272 204 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
    ],
  },

  // =========================================================================
  // 4. KATTENCAFÉ (5 Hanna-Barbera Tom & Jerry cartoon templates)
  // =========================================================================
  {
    id: 'cafe-kat-zittend',
    environment: 'kattencafe',
    placement: 'floor',
    title: 'Zittende Kat',
    subtitle: 'Klassieke cartoonkat met bolle wangen, belletje & krulstaart',
    viewBox: '0 0 360 240',
    svgPaths: [
      'M 142 74 L 136 32 L 166 54 C 175 50, 185 50, 194 54 L 224 32 L 218 74 C 234 86, 232 114, 206 124 C 190 130, 170 130, 154 124 C 128 114, 126 86, 142 74 Z',
      'M 162 84 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      'M 198 84 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      // Collar snapped directly onto chin curve & bell hanging directly from collar
      'M 150 124 C 170 133, 190 133, 210 124',
      'M 180 139 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0',
      // Pear-shaped sitting cartoon body snapped seamlessly to neck sides
      'M 151 124 C 128 150, 122 188, 136 210 L 224 210 C 238 188, 232 150, 209 124',
      // Front legs & paws snapped cleanly to base y=210
      'M 164 166 L 164 202',
      'M 196 166 L 196 202',
      'M 144 210 C 144 196, 168 196, 170 210',
      'M 190 210 C 192 196, 216 196, 216 210',
      // Thick fluffy Hanna-Barbera S-curve tail snapped directly to lower back (228, 198) / (230, 186)
      'M 228 198 C 270 198, 288 158, 264 136 C 250 124, 232 138, 242 154 C 248 164, 260 156, 256 146 C 264 160, 252 186, 230 186',
    ],
    detailPaths: [
      'M 144 66 L 142 44 L 158 58',
      'M 216 66 L 218 44 L 202 58',
      'M 154 70 C 160 64, 168 64, 172 70',
      'M 188 70 C 192 64, 200 64, 206 70',
      'M 174 98 L 186 98 L 180 105 Z',
      'M 164 112 C 170 118, 180 116, 180 105 C 180 116, 190 118, 196 112',
      'M 142 96 L 110 90 M 142 104 L 110 106 M 144 112 L 114 118',
      'M 218 96 L 250 90 M 218 104 L 250 106 M 216 112 L 246 118',
      'M 180 51 L 180 65 M 170 53 L 172 64 M 190 53 L 188 64',
      'M 164 146 C 174 158, 186 158, 196 146',
      'M 152 210 L 152 204 M 158 210 L 158 204 M 202 210 L 202 204 M 208 210 L 208 204',
    ],
    fillPaths: [
      'M 164 84 m -4.5 0 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0',
      'M 196 84 m -4.5 0 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0',
    ],
    shinePaths: [
      'M 165.5 81.5 m -1.8 0 a 1.8 1.8 0 1 0 3.6 0 a 1.8 1.8 0 1 0 -3.6 0',
      'M 197.5 81.5 m -1.8 0 a 1.8 1.8 0 1 0 3.6 0 a 1.8 1.8 0 1 0 -3.6 0',
    ],
    altPose: {
      // Walking version of the sitting cat with same round cheeks, collar, bell & curly S-tail
      svgPaths: [
        'M 206 72 L 200 32 L 228 52 C 237 49, 247 49, 256 53 L 280 34 L 274 74 C 288 86, 286 114, 260 122 C 244 128, 224 128, 210 120 C 190 110, 190 84, 206 72 Z',
        'M 230 82 m -9.5 0 a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0',
        'M 262 82 m -9.5 0 a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0',
        // Collar + hanging bell
        'M 210 119 C 228 128, 248 128, 262 120',
        'M 244 134 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0',
        // Walking torso
        'M 212 118 C 174 114, 134 116, 118 142 C 108 160, 116 178, 144 180 L 214 180 C 232 178, 244 158, 244 128',
        // Striding legs & raised happy front paw
        'M 124 176 L 116 210 C 122 214, 136 212, 138 204 L 142 180',
        'M 154 180 L 158 210 C 164 214, 174 212, 176 204 L 172 180',
        'M 196 180 L 198 210 C 204 214, 214 212, 216 204 L 214 180',
        'M 234 162 L 266 154 C 276 154, 278 168, 266 172 L 226 174',
        // Same thick fluffy S-curve tail lifted cheerfully behind
        'M 116 146 C 78 140, 62 98, 86 76 C 102 62, 120 78, 110 94 C 102 104, 90 96, 94 86 C 84 100, 96 130, 120 134',
      ],
      detailPaths: [
        'M 206 64 L 204 44 L 220 56',
        'M 272 64 L 274 44 L 258 56',
        'M 222 68 C 228 62, 236 62, 240 68',
        'M 254 68 C 258 62, 266 62, 272 68',
        'M 242 96 L 252 96 L 247 103 Z',
        'M 234 108 C 240 114, 247 112, 247 103 C 247 112, 254 114, 260 108',
        'M 278 94 L 304 88 M 278 102 L 304 104',
        'M 204 94 L 178 90 M 206 102 L 178 104',
      ],
      fillPaths: [
        'M 232 82 m -4.2 0 a 4.2 4.2 0 1 0 8.4 0 a 4.2 4.2 0 1 0 -8.4 0',
        'M 260 82 m -4.2 0 a 4.2 4.2 0 1 0 8.4 0 a 4.2 4.2 0 1 0 -8.4 0',
      ],
      shinePaths: [
        'M 233.5 79.8 m -1.6 0 a 1.6 1.6 0 1 0 3.2 0 a 1.6 1.6 0 1 0 -3.2 0',
        'M 261.5 79.8 m -1.6 0 a 1.6 1.6 0 1 0 3.2 0 a 1.6 1.6 0 1 0 -3.2 0',
      ],
      regions: [
        {
          srcClipPath: 'M 142 74 L 136 32 L 166 54 C 175 50, 185 50, 194 54 L 224 32 L 218 74 C 234 86, 232 114, 206 124 C 190 130, 170 130, 154 124 C 128 114, 126 86, 142 74 Z',
          srcBox: [128, 32, 104, 96],
          dstClipPath: 'M 206 72 L 200 32 L 228 52 C 237 49, 247 49, 256 53 L 280 34 L 274 74 C 288 86, 286 114, 260 122 C 244 128, 224 128, 210 120 C 190 110, 190 84, 206 72 Z',
          dstBox: [192, 32, 96, 96],
        },
        {
          srcClipPath: 'M 150 122 L 210 122 L 210 148 L 150 148 Z',
          srcBox: [150, 122, 60, 26],
          dstClipPath: 'M 210 119 L 264 119 L 264 144 L 210 144 Z',
          dstBox: [210, 119, 54, 25],
        },
        {
          srcClipPath: 'M 151 124 C 128 150, 122 188, 136 210 L 224 210 C 238 188, 232 150, 209 124 Z',
          srcBox: [122, 124, 114, 88],
          dstClipPath: 'M 212 118 C 174 114, 134 116, 118 142 C 108 160, 116 178, 116 210 L 216 210 L 226 174 L 266 172 C 278 168, 276 154, 266 154 L 244 128 Z',
          dstBox: [110, 114, 166, 100],
        },
        {
          srcClipPath: 'M 228 198 C 270 198, 288 158, 264 136 C 250 124, 232 138, 242 154 C 248 164, 260 156, 256 146 C 264 160, 252 186, 230 186 Z',
          srcBox: [226, 128, 56, 74],
          dstClipPath: 'M 116 146 C 78 140, 62 98, 86 76 C 102 62, 120 78, 110 94 C 102 104, 90 96, 94 86 C 84 100, 96 130, 120 134 Z',
          dstBox: [64, 68, 58, 80],
        },
      ],
    },
  },
  {
    id: 'cafe-slapende-kitten',
    environment: 'kattencafe',
    placement: 'perch',
    title: 'Slapende Kitten',
    subtitle: 'Lief slapend cartoonpoesje op zacht kussen met Zzz',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Curled sleeping body
      'M 90 162 C 90 90, 244 82, 256 146 C 262 176, 238 194, 178 194 C 120 194, 90 182, 90 162 Z',
      // Round head tucked seamlessly inside body front
      'M 120 118 L 112 82 L 146 100 C 156 96, 170 96, 180 102 L 208 84 L 202 120 C 214 136, 208 168, 176 176 C 140 184, 110 162, 116 130 Z',
      'M 134 136 C 140 146, 152 146, 158 136',
      'M 172 136 C 178 146, 190 146, 196 136',
      // Tucked front paw snapped cleanly to lower body edge
      'M 192 178 C 204 166, 224 170, 226 184 C 226 191, 208 193, 192 192',
      // Wrapped tail snapped cleanly into back body outline (249, 178) / (254, 168)
      'M 249 178 C 282 178, 290 144, 264 136 C 254 134, 252 146, 262 150 C 272 154, 268 168, 254 168',
      // Plush cushion snapped directly against sleeping body curve + corner tassels
      'M 98 176 C 72 182, 70 214, 180 214 C 290 214, 288 182, 254 176',
      'M 72 196 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
      'M 288 196 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
    ],
    detailPaths: [
      'M 122 106 L 120 92 L 136 102',
      'M 198 106 L 200 92 L 184 102',
      'M 159 148 L 171 148 L 165 154 Z',
      'M 154 160 C 160 165, 165 164, 165 154 C 165 164, 170 165, 176 160',
      'M 120 146 L 96 142 M 120 154 L 96 158',
      'M 205 112 C 210 122, 218 128, 228 130',
      'M 224 114 C 230 128, 238 136, 246 140',
      'M 228 74 L 246 74 L 228 92 L 246 92',
      'M 256 52 L 270 52 L 256 66 L 270 66',
    ],
    altPose: {
      // Gentle waking purr / tail-wag stretch on the same cushion
      svgPaths: [
        'M 90 162 C 90 92, 244 86, 256 146 C 262 176, 238 194, 178 194 C 120 194, 90 182, 90 162 Z',
        'M 122 108 L 114 72 L 148 90 C 158 86, 172 86, 182 92 L 210 74 L 204 110 C 216 126, 210 158, 178 166 C 142 174, 112 152, 118 120 Z',
        // Happy open waking eyes
        'M 146 124 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0',
        'M 184 124 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0',
        'M 192 178 C 206 164, 232 164, 236 178 C 236 188, 214 192, 192 192',
        // Tail wagged higher cheerfully
        'M 250 176 C 288 168, 298 126, 272 114 C 260 108, 252 122, 264 128 C 276 134, 272 162, 254 166',
        'M 98 176 C 72 182, 70 214, 180 214 C 290 214, 288 182, 254 176',
        'M 72 196 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
        'M 288 196 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
      ],
      detailPaths: [
        'M 124 96 L 122 82 L 138 92',
        'M 200 96 L 202 82 L 186 92',
        'M 161 138 L 173 138 L 167 144 Z',
        'M 156 150 C 162 155, 167 154, 167 144 C 167 154, 172 155, 178 150',
        'M 122 136 L 98 132 M 122 144 L 98 148',
        'M 205 112 C 210 122, 218 128, 228 130',
        'M 224 114 C 230 128, 238 136, 246 140',
      ],
      fillPaths: [
        'M 147 124 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
        'M 183 124 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      ],
      shinePaths: [
        'M 148.5 122 m -1.5 0 a 1.5 1.5 0 1 0 3 0 a 1.5 1.5 0 1 0 -3 0',
        'M 184.5 122 m -1.5 0 a 1.5 1.5 0 1 0 3 0 a 1.5 1.5 0 1 0 -3 0',
      ],
      regions: [
        {
          srcClipPath: 'M 90 162 C 90 90, 244 82, 256 146 C 262 176, 238 194, 178 194 C 120 194, 90 182, 90 162 Z',
          srcBox: [90, 86, 170, 108],
          dstClipPath: 'M 90 162 C 90 92, 244 86, 256 146 C 262 176, 238 194, 178 194 C 120 194, 90 182, 90 162 Z',
          dstBox: [90, 86, 170, 108],
        },
        {
          srcClipPath: 'M 120 118 L 112 82 L 146 100 C 156 96, 170 96, 180 102 L 208 84 L 202 120 C 214 136, 208 168, 176 176 C 140 184, 110 162, 116 130 Z',
          srcBox: [110, 82, 102, 102],
          dstClipPath: 'M 122 108 L 114 72 L 148 90 C 158 86, 172 86, 182 92 L 210 74 L 204 110 C 216 126, 210 158, 178 166 C 142 174, 112 152, 118 120 Z',
          dstBox: [112, 72, 102, 102],
        },
        {
          srcClipPath: 'M 249 178 C 282 178, 290 144, 264 136 C 254 134, 252 146, 262 150 C 272 154, 268 168, 254 168 Z',
          srcBox: [248, 134, 42, 46],
          dstClipPath: 'M 250 176 C 288 168, 298 126, 272 114 C 260 108, 252 122, 264 128 C 276 134, 272 162, 254 166 Z',
          dstBox: [248, 112, 46, 66],
        },
        {
          srcClipPath: 'M 70 176 L 292 176 L 292 216 L 70 216 Z',
          srcBox: [70, 176, 222, 40],
          dstClipPath: 'M 70 176 L 292 176 L 292 216 L 70 216 Z',
          dstBox: [70, 176, 222, 40],
        },
      ],
    },
  },
  {
    id: 'cafe-speelse-kat',
    environment: 'kattencafe',
    placement: 'floor',
    title: 'Speelse Kat',
    subtitle: 'Ondeugende Tom & Jerry-kat die vrolijk op stap gaat',
    viewBox: '0 0 360 240',
    svgPaths: [
      'M 204 78 L 202 42 L 228 60 C 238 58, 248 60, 256 64 L 278 44 L 276 82 C 288 96, 282 126, 252 132 C 222 136, 198 112, 204 78 Z',
      'M 232 90 m -9.5 0 a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0',
      'M 262 90 m -9.5 0 a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0',
      // Trotting body snapped cleanly onto head cheek & chin
      'M 211 114 C 174 112, 132 114, 114 142 C 104 158, 112 178, 138 180 L 218 180 C 234 178, 246 156, 246 132',
      // Playful legs snapped seamlessly onto torso lower outline
      'M 122 176 L 114 212 C 120 216, 134 214, 136 206 L 140 180',
      'M 152 180 L 154 210 C 160 214, 170 212, 172 204 L 170 180',
      'M 198 180 L 198 210 C 204 214, 214 212, 216 204 L 216 180',
      'M 236 162 L 268 154 C 278 154, 280 168, 268 172 L 227 175',
      // Jaunty question-mark tail snapped directly onto lower rump curve
      'M 113 145 C 74 128, 62 76, 96 64 C 118 56, 126 84, 108 94 C 100 98, 92 88, 102 82 C 108 78, 104 72, 96 76 C 78 84, 88 122, 119 135',
    ],
    detailPaths: [
      'M 224 76 C 230 70, 238 70, 242 76',
      'M 254 76 C 258 70, 266 70, 272 76',
      'M 244 102 L 254 102 L 249 109 Z',
      'M 236 114 C 242 120, 249 118, 249 109 C 249 118, 256 120, 262 114',
      'M 278 102 L 304 96 M 278 110 L 304 112',
      'M 203 102 L 176 98 M 205 110 L 176 112',
      'M 218 124 C 228 134, 238 136, 245 133',
      'M 278 140 C 286 146, 288 156, 284 166',
      'M 288 144 C 294 150, 294 158, 290 164',
    ],
    fillPaths: [
      'M 234 90 m -4.2 0 a 4.2 4.2 0 1 0 8.4 0 a 4.2 4.2 0 1 0 -8.4 0',
      'M 260 90 m -4.2 0 a 4.2 4.2 0 1 0 8.4 0 a 4.2 4.2 0 1 0 -8.4 0',
    ],
    shinePaths: [
      'M 235.5 87.8 m -1.6 0 a 1.6 1.6 0 1 0 3.2 0 a 1.6 1.6 0 1 0 -3.2 0',
      'M 261.5 87.8 m -1.6 0 a 1.6 1.6 0 1 0 3.2 0 a 1.6 1.6 0 1 0 -3.2 0',
    ],
    altPose: {
      svgPaths: [
        'M 204 76 L 202 40 L 228 58 C 238 56, 248 58, 256 62 L 278 42 L 276 80 C 288 94, 282 124, 252 130 C 222 134, 198 110, 204 76 Z',
        'M 232 88 m -9.5 0 a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0',
        'M 262 88 m -9.5 0 a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0',
        'M 211 112 C 174 110, 132 112, 114 140 C 104 156, 112 176, 138 178 L 218 178 C 234 176, 246 154, 246 130',
        // Opposite walking stride! Back leg forward, front left paw lifted, right paw planted
        'M 122 174 L 138 208 C 144 212, 156 208, 154 200 L 142 176',
        'M 156 178 L 136 210 C 140 214, 152 214, 156 206 L 172 178',
        'M 196 174 L 228 156 C 238 154, 244 166, 232 172 L 200 184',
        'M 224 174 L 236 208 C 242 212, 254 210, 252 202 L 238 164',
        // Tail swished cheerfully higher
        'M 113 143 C 68 134, 52 84, 86 62 C 108 48, 124 74, 108 88 C 100 94, 90 86, 98 78 C 104 72, 98 66, 90 72 C 72 86, 86 122, 119 133',
      ],
      detailPaths: [
        'M 224 74 C 230 68, 238 68, 242 74',
        'M 254 74 C 258 68, 266 68, 272 74',
        'M 244 100 L 254 100 L 249 107 Z',
        'M 236 112 C 242 118, 249 116, 249 107 C 249 116, 256 118, 262 112',
        'M 278 100 L 304 94 M 278 108 L 304 110',
        'M 203 100 L 176 96 M 205 108 L 176 110',
        'M 218 122 C 228 132, 238 134, 245 131',
      ],
      fillPaths: [
        'M 234 88 m -4.2 0 a 4.2 4.2 0 1 0 8.4 0 a 4.2 4.2 0 1 0 -8.4 0',
        'M 260 88 m -4.2 0 a 4.2 4.2 0 1 0 8.4 0 a 4.2 4.2 0 1 0 -8.4 0',
      ],
      shinePaths: [
        'M 235.5 85.8 m -1.6 0 a 1.6 1.6 0 1 0 3.2 0 a 1.6 1.6 0 1 0 -3.2 0',
        'M 261.5 85.8 m -1.6 0 a 1.6 1.6 0 1 0 3.2 0 a 1.6 1.6 0 1 0 -3.2 0',
      ],
      regions: [
        {
          srcClipPath: 'M 204 78 L 202 42 L 228 60 C 238 58, 248 60, 256 64 L 278 44 L 276 82 C 288 96, 282 126, 252 132 C 222 136, 198 112, 204 78 Z',
          srcBox: [198, 42, 86, 92],
          dstClipPath: 'M 204 76 L 202 40 L 228 58 C 238 56, 248 58, 256 62 L 278 42 L 276 80 C 288 94, 282 124, 252 130 C 222 134, 198 110, 204 76 Z',
          dstBox: [198, 40, 86, 92],
        },
        {
          srcClipPath: 'M 211 114 C 174 112, 132 114, 114 142 C 104 158, 112 178, 114 214 L 240 214 L 246 132 Z',
          srcBox: [106, 112, 174, 102],
          dstClipPath: 'M 211 112 C 174 110, 132 112, 114 140 C 104 156, 112 176, 134 214 L 254 214 L 246 130 Z',
          dstBox: [106, 110, 152, 104],
        },
        {
          srcClipPath: 'M 113 145 C 74 128, 62 76, 96 64 C 118 56, 126 84, 108 94 L 119 135 Z',
          srcBox: [64, 60, 58, 86],
          dstClipPath: 'M 113 143 C 68 134, 52 84, 86 62 C 108 48, 124 74, 108 88 L 119 133 Z',
          dstBox: [56, 52, 66, 92],
        },
      ],
    },
  },
  {
    id: 'cafe-bol-wol',
    environment: 'kattencafe',
    placement: 'floor',
    title: 'Bolletje Wol',
    subtitle: 'Dikke cartoonwolbal met breinaalden & speelse krullende draad',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Crossed wooden knitting needles snapped EXACTLY to yarn ball circle (164, 126) r=70
      'M 94 44 L 118.5 72.7',
      'M 209.5 179.3 L 244 214',
      'M 88 38 m -7.5 0 a 7.5 7.5 0 1 0 15 0 a 7.5 7.5 0 1 0 -15 0',
      'M 236 44 L 210.2 73.4',
      'M 117.8 178.6 L 88 212',
      'M 242 38 m -7.5 0 a 7.5 7.5 0 1 0 15 0 a 7.5 7.5 0 1 0 -15 0',
      // Main yarn sphere
      'M 164 126 m -70 0 a 70 70 0 1 0 140 0 a 70 70 0 1 0 -140 0',
      // Wrapped yarn strand groups snapped EXACTLY to circle circumference!
      'M 111.2 80 C 146 100, 190 100, 216.8 80',
      'M 95.9 110 C 140 132, 194 132, 232.1 110',
      'M 101.7 158 C 146 144, 190 148, 226.3 158',
      'M 134 62.8 C 118 104, 120 152, 134 189.2',
      'M 164 56 C 152 98, 156 148, 164 196',
      'M 200 66 C 188 108, 192 152, 200 186',
      // Playful loose yarn tail starting right on sphere edge (226.3, 158)
      'M 226.3 158 C 254 186, 276 212, 304 196 C 324 184, 314 154, 294 162 C 278 168, 286 192, 328 192',
    ],
    detailPaths: [
      'M 122 70 C 146 84, 174 86, 206 70',
      'M 94.5 134 C 134 150, 176 150, 233.5 134',
      'M 64 94 Q 70 94 70 86 Q 70 94 76 94 Q 70 94 70 102 Q 70 94 64 94',
      'M 272 82 Q 278 82 278 74 Q 278 82 284 82 Q 278 82 278 90 Q 278 82 272 82',
    ],
  },
  {
    id: 'cafe-cupcake',
    environment: 'kattencafe',
    placement: 'perch',
    title: 'Kattencupcake',
    subtitle: 'Smullende cartooncupcake met kattenoren, glazuur & kers',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Pleated cupcake wrapper cup snapped cleanly to frosting base y=142
      'M 114 142 L 246 142 L 230 214 L 130 214 Z',
      // Fluffy cat-eared frosting dome
      'M 104 142 C 94 112, 116 90, 134 84 L 126 42 L 160 64 C 172 60, 188 60, 200 64 L 234 42 L 226 84 C 244 90, 266 112, 256 142 Z',
      // Frosting swirl rim snapped directly to left & right frosting edges
      'M 103 126 C 138 116, 162 134, 180 126 C 198 118, 222 134, 257 126',
      'M 156 96 m -9.5 0 a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0',
      'M 204 96 m -9.5 0 a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0',
      // Cherry tucked neatly onto frosting crown y=61
      'M 180 48 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
      'M 180 35 C 184 20, 198 14, 208 18',
    ],
    detailPaths: [
      'M 140 142 L 148 214 M 166 142 L 170 214 M 194 142 L 190 214 M 220 142 L 212 214',
      'M 136 74 L 134 56 L 148 68',
      'M 224 74 L 226 56 L 212 68',
      'M 174 106 L 186 106 L 180 112 Z',
      'M 168 118 C 174 123, 180 120, 180 112 C 180 120, 186 123, 192 118',
      'M 132 102 L 116 98 M 132 110 L 116 112',
      'M 228 102 L 244 98 M 228 110 L 244 112',
      'M 142 82 L 148 76 M 214 78 L 220 84 M 176 74 L 184 74',
      'M 76 76 Q 82 76 82 68 Q 82 76 88 76 Q 82 76 82 84 Q 82 76 76 76',
      'M 276 78 Q 282 78 282 70 Q 282 78 288 78 Q 282 78 282 86 Q 282 78 276 78',
    ],
    fillPaths: [
      'M 157.5 96 m -4.2 0 a 4.2 4.2 0 1 0 8.4 0 a 4.2 4.2 0 1 0 -8.4 0',
      'M 202.5 96 m -4.2 0 a 4.2 4.2 0 1 0 8.4 0 a 4.2 4.2 0 1 0 -8.4 0',
    ],
    shinePaths: [
      'M 159 93.8 m -1.6 0 a 1.6 1.6 0 1 0 3.2 0 a 1.6 1.6 0 1 0 -3.2 0',
      'M 204 93.8 m -1.6 0 a 1.6 1.6 0 1 0 3.2 0 a 1.6 1.6 0 1 0 -3.2 0',
    ],
  },
];

export function getTemplatesForEnvironment(env: EnvironmentId): ColoringTemplate[] {
  return COLORING_TEMPLATES.filter((t) => t.environment === env);
}

/**
 * Processes an uploaded drawing photo:
 * 1. Scales it to a clean max width (360px) for smooth 60fps canvas rendering & compact localStorage.
 * 2. Removes light/white paper background using luminance + saturation tolerance.
 * 3. Crops transparent margins tightly around the drawn subject.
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

export interface TemplateLineArt {
  svgPaths: string[];
  detailPaths?: string[];
  fillPaths?: string[];
  shinePaths?: string[];
}

export function drawTemplateLines(
  ctx: CanvasRenderingContext2D,
  art: TemplateLineArt,
  canvasWidth: number,
  canvasHeight: number
): void {
  ctx.save();
  const scaleX = canvasWidth / 360;
  const scaleY = canvasHeight / 240;
  ctx.scale(scaleX, scaleY);
  ctx.strokeStyle = '#0F172A';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 3.4;
  art.svgPaths.forEach((d) => {
    ctx.stroke(new Path2D(d));
  });
  ctx.lineWidth = 1.8;
  (art.detailPaths || []).forEach((d) => {
    ctx.stroke(new Path2D(d));
  });
  ctx.fillStyle = '#0F172A';
  (art.fillPaths || []).forEach((d) => {
    ctx.fill(new Path2D(d));
  });
  ctx.fillStyle = '#FFFFFF';
  (art.shinePaths || []).forEach((d) => {
    ctx.fill(new Path2D(d));
  });
  ctx.restore();
}

export function tightCropCanvasDataUrl(
  sourceCanvas: HTMLCanvasElement,
  maxDim = 280
): string | null {
  const ctx = sourceCanvas.getContext('2d');
  if (!ctx) return null;

  const { width, height } = sourceCanvas;
  const imgData = ctx.getImageData(0, 0, width, height);
  const { data } = imgData;

  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  let found = false;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] > 20) {
        found = true;
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (!found || maxX <= minX || maxY <= minY) return null;

  const pad = 8;
  const cx = Math.max(0, minX - pad);
  const cy = Math.max(0, minY - pad);
  const cw = Math.min(width - cx, maxX - minX + pad * 2);
  const ch = Math.min(height - cy, maxY - minY + pad * 2);

  const scale = Math.min(1, maxDim / Math.max(cw, ch));
  const outW = Math.max(1, Math.round(cw * scale));
  const outH = Math.max(1, Math.round(ch * scale));

  const cropped = document.createElement('canvas');
  cropped.width = outW;
  cropped.height = outH;
  const cctx = cropped.getContext('2d');
  if (!cctx) return sourceCanvas.toDataURL('image/png');
  cctx.drawImage(sourceCanvas, cx, cy, cw, ch, 0, 0, outW, outH);
  return cropped.toDataURL('image/png');
}

function findDominantColorInData(data: Uint8ClampedArray): string | null {
  const buckets = new Map<string, { count: number; rSum: number; gSum: number; bSum: number }>();
  let total = 0;

  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 32) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const key = `${r >> 4}-${g >> 4}-${b >> 4}`;
    const entry = buckets.get(key) || { count: 0, rSum: 0, gSum: 0, bSum: 0 };
    entry.count += 1;
    entry.rSum += r;
    entry.gSum += g;
    entry.bSum += b;
    buckets.set(key, entry);
    total += 1;
  }

  if (total < 12 || buckets.size === 0) return null;
  let best = { count: 0, rSum: 0, gSum: 0, bSum: 0 };
  buckets.forEach((val) => {
    if (val.count > best.count) best = val;
  });

  const avgR = Math.round(best.rSum / best.count);
  const avgG = Math.round(best.gSum / best.count);
  const avgB = Math.round(best.bSum / best.count);
  return `rgb(${avgR}, ${avgG}, ${avgB})`;
}

/**
 * Renders the template's moving/alternate pose (Pose 2) while transferring the
 * exact student-painted strokes & colors from each body region of Pose 1.
 */
export function renderAltPoseDataUrl(
  paintCanvas: HTMLCanvasElement,
  template: ColoringTemplate,
  maxDim = 280
): string | null {
  if (!template.altPose) return null;

  const w = paintCanvas.width;
  const h = paintCanvas.height;
  const scaleX = w / 360;
  const scaleY = h / 240;

  const outCanvas = document.createElement('canvas');
  outCanvas.width = w;
  outCanvas.height = h;
  const outCtx = outCanvas.getContext('2d');
  if (!outCtx) return null;

  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = w;
  maskCanvas.height = h;
  const maskCtx = maskCanvas.getContext('2d');
  if (!maskCtx) return null;

  for (const region of template.altPose.regions) {
    // 1. Extract only painted pixels inside Pose 1's source region
    maskCtx.clearRect(0, 0, w, h);
    maskCtx.save();
    maskCtx.scale(scaleX, scaleY);
    maskCtx.fillStyle = '#FFFFFF';
    maskCtx.fill(new Path2D(region.srcClipPath));
    maskCtx.setTransform(1, 0, 0, 1, 0, 0);
    maskCtx.globalCompositeOperation = 'source-in';
    maskCtx.drawImage(paintCanvas, 0, 0);
    maskCtx.restore();

    const sx = Math.max(0, Math.floor(region.srcBox[0] * scaleX));
    const sy = Math.max(0, Math.floor(region.srcBox[1] * scaleY));
    const sw = Math.max(1, Math.min(w - sx, Math.ceil(region.srcBox[2] * scaleX)));
    const sh = Math.max(1, Math.min(h - sy, Math.ceil(region.srcBox[3] * scaleY)));

    const dx = region.dstBox[0] * scaleX;
    const dy = region.dstBox[1] * scaleY;
    const dw = region.dstBox[2] * scaleX;
    const dh = region.dstBox[3] * scaleY;

    const regionPixels = maskCtx.getImageData(sx, sy, sw, sh);
    const dominantRgb = findDominantColorInData(regionPixels.data);

    // 2. Clip strictly inside Pose 2's destination silhouette, undercoat + copy strokes
    outCtx.save();
    outCtx.scale(scaleX, scaleY);
    outCtx.clip(new Path2D(region.dstClipPath));
    outCtx.setTransform(1, 0, 0, 1, 0, 0);
    if (dominantRgb) {
      outCtx.fillStyle = dominantRgb;
      outCtx.fillRect(dx - 2, dy - 2, dw + 4, dh + 4);
    }
    outCtx.drawImage(maskCanvas, sx, sy, sw, sh, dx, dy, dw, dh);
    outCtx.restore();
  }

  // 3. Draw Pose 2 crisp Hanna-Barbera ink lines on top
  drawTemplateLines(outCtx, template.altPose, w, h);
  return tightCropCanvasDataUrl(outCanvas, maxDim);
}

