import { CustomPlacement, EnvironmentId } from '../types/aquarium';

/**
 * Coloring templates (Kleurplaten) for ALL 4 classroom environments
 * (Aquarium, Kerstman Pakjeshuis, Betoverd Bos, Kattencafé) for drawing on screen
 * or printing in the classroom, plus white-background removal for uploaded photos.
 */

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
      'M 94 124 C 118 56, 224 52, 276 112 C 288 124, 286 142, 266 146 C 218 184, 126 178, 94 124 Z',
      // Big fluffy cartoon tail fin
      'M 96 124 C 72 94, 44 68, 34 78 C 50 104, 54 120, 46 130 C 54 140, 48 156, 36 174 C 52 182, 76 154, 96 124 Z',
      // Wavy top dorsal fin
      'M 136 74 C 148 36, 178 32, 188 46 C 198 34, 224 44, 228 74',
      // Bottom ventral fin
      'M 152 168 C 166 196, 198 198, 212 164',
      // Expressive side pectoral fin
      'M 176 128 C 196 110, 222 120, 212 146 C 198 154, 182 144, 176 128 Z',
      // Bold cartoon stripes
      'M 138 74 C 126 106, 128 138, 140 165',
      'M 178 65 C 166 100, 168 140, 178 168',
      'M 218 72 C 208 104, 210 138, 218 160',
      // Oversized Hanna-Barbera cartoon eye
      'M 244 102 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
      // Big smiling cartoon lips
      'M 278 126 C 266 138, 248 138, 238 126',
    ],
    detailPaths: [
      // Eyebrow & cheek dimple
      'M 230 82 C 242 74, 256 76, 264 84',
      'M 236 124 C 240 120, 244 122, 244 126',
      // Fin ray lines
      'M 68 104 L 46 88 M 70 124 L 52 128 M 68 144 L 46 162',
      'M 164 68 L 166 44 M 192 68 L 198 46',
      'M 186 132 L 204 128 M 186 138 L 204 140',
      // Playful rising cartoon bubbles
      'M 304 96 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0',
      'M 320 66 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 308 42 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
    ],
    fillPaths: ['M 248 102 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0'],
    shinePaths: ['M 250 99 m -2.5 0 a 2.5 2.5 0 1 0 5 0 a 2.5 2.5 0 1 0 -5 0'],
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
      // Scalloped shell skirt band
      'M 90 130 C 128 144, 198 144, 236 126',
      // Expressive cartoon head & neck
      'M 232 114 C 248 86, 294 80, 306 106 C 314 128, 292 146, 260 138 L 236 134',
      // Big cartoon eye
      'M 278 106 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      // Front rowing flipper
      'M 206 142 C 214 182, 250 202, 264 190 C 274 180, 254 152, 232 140',
      // Back flipper & cute little tail
      'M 114 144 C 86 164, 62 184, 78 192 C 94 196, 122 170, 134 148',
      'M 88 134 L 62 142 L 88 144',
      // Shell cartoon plates
      'M 134 102 L 166 86 L 198 102 L 196 126 L 164 134 L 132 126 Z',
    ],
    detailPaths: [
      // Shell spokes & spots
      'M 166 86 L 166 72 M 134 102 L 106 106 M 198 102 L 224 104 M 132 126 L 104 132 M 196 126 L 224 132',
      // Joyful grin, cheek & eyebrow
      'M 268 90 C 276 84, 288 85, 294 92',
      'M 274 128 C 286 132, 298 126, 304 118',
      'M 270 124 C 273 122, 276 124, 276 128',
      // Flipper spots & bubbles
      'M 232 164 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      'M 244 178 m -3.5 0 a 3.5 3.5 0 1 0 7 0 a 3.5 3.5 0 1 0 -7 0',
      'M 324 88 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 332 62 m -4.5 0 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0',
    ],
    fillPaths: ['M 281 106 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0'],
    shinePaths: ['M 283 103 m -2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0'],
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
      'M 98 112 C 98 36, 262 36, 262 112 C 254 126, 234 114, 220 124 C 206 134, 194 116, 180 124 C 166 132, 152 116, 138 124 C 124 132, 106 122, 98 112 Z',
      // Oversized Tom & Jerry style eyes
      'M 154 96 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
      'M 206 96 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
      // Happy wide grin
      'M 168 108 C 174 118, 186 118, 192 108',
      // Curving cartoon tentacles (double outline on outer ones for coloring!)
      'M 116 122 C 98 154, 134 176, 108 212',
      'M 146 124 C 166 156, 136 184, 154 218',
      'M 180 124 C 162 158, 198 186, 180 222',
      'M 214 124 C 232 156, 196 184, 214 218',
      'M 244 120 C 262 152, 228 176, 250 210',
    ],
    detailPaths: [
      // Raised cheerful brows & rosy cheeks
      'M 140 76 C 148 68, 160 68, 166 76',
      'M 194 76 C 200 68, 212 68, 220 76',
      'M 134 108 C 138 104, 144 106, 144 110',
      'M 216 110 C 216 106, 222 104, 226 108',
      // Fun polka dots on dome
      'M 132 68 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      'M 180 54 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0',
      'M 228 68 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      // Rising bubbles
      'M 76 74 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
      'M 290 62 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
    ],
    fillPaths: [
      'M 157 96 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 203 96 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
    ],
    shinePaths: [
      'M 159 93 m -2.3 0 a 2.3 2.3 0 1 0 4.6 0 a 2.3 2.3 0 1 0 -4.6 0',
      'M 205 93 m -2.3 0 a 2.3 2.3 0 1 0 4.6 0 a 2.3 2.3 0 1 0 -4.6 0',
    ],
  },
  {
    id: 'octopus',
    environment: 'aquarium',
    placement: 'swim',
    title: 'Blije Octopus',
    subtitle: 'Grappige octopus met acht krullende armen en zuignappen',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Bulbous Hanna-Barbera cartoon head
      'M 122 114 C 110 40, 250 40, 238 114 C 234 132, 218 140, 180 140 C 142 140, 126 132, 122 114 Z',
      // Big expressive cartoon eyes
      'M 156 102 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
      'M 204 102 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
      // Big cheeky smirk
      'M 164 120 C 174 132, 190 132, 198 118',
      // Curving tentacles
      'M 128 128 C 90 130, 56 112, 48 138 C 42 158, 78 168, 114 146',
      'M 138 136 C 98 158, 72 188, 88 202 C 104 214, 130 182, 152 146',
      'M 162 140 C 150 180, 136 210, 156 216 C 172 220, 178 186, 180 142',
      'M 198 140 C 210 180, 224 210, 204 216 C 188 220, 182 186, 180 142',
      'M 222 136 C 262 158, 288 188, 272 202 C 256 214, 230 182, 208 146',
      'M 232 128 C 270 130, 304 112, 312 138 C 318 158, 282 168, 246 146',
    ],
    detailPaths: [
      // Eyebrows & spots on head
      'M 142 82 C 150 74, 162 76, 168 84',
      'M 192 84 C 198 76, 210 74, 218 82',
      'M 180 58 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
      'M 212 66 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      // Cute suction cup rings along bottom arms
      'M 76 148 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 94 144 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 104 188 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 256 188 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 266 144 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 284 148 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
    ],
    fillPaths: [
      'M 159 102 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 201 102 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
    ],
    shinePaths: [
      'M 161 99 m -2.3 0 a 2.3 2.3 0 1 0 4.6 0 a 2.3 2.3 0 1 0 -4.6 0',
      'M 203 99 m -2.3 0 a 2.3 2.3 0 1 0 4.6 0 a 2.3 2.3 0 1 0 -4.6 0',
    ],
  },
  {
    id: 'walvis',
    environment: 'aquarium',
    placement: 'swim',
    title: 'Kleine Walvis',
    subtitle: 'Vrolijke cartoonwalvis met waterfontein & sterrenspetters',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Chubby squash-and-stretch cartoon whale body
      'M 86 148 C 86 68, 244 62, 296 116 C 314 136, 306 172, 260 176 C 192 182, 120 178, 86 148 Z',
      // Big expressive tail fluke
      'M 88 148 C 66 140, 46 110, 30 98 C 42 126, 52 142, 66 150 C 46 160, 38 176, 34 192 C 60 186, 78 168, 88 152',
      // Curved ribbed belly section
      'M 162 175 C 198 152, 250 146, 298 152',
      // Happy flipper
      'M 202 158 C 214 188, 240 196, 248 180 C 250 168, 236 156, 222 152',
      // Big joyful cartoon eye
      'M 252 124 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0',
      // Wide cartoon whale smile
      'M 248 156 C 272 154, 288 146, 300 134',
      // Splashy water fountain plumes
      'M 218 82 C 216 52, 198 34, 180 44 C 194 48, 206 58, 212 82',
      'M 224 82 C 228 50, 246 34, 264 44 C 250 48, 238 58, 230 82',
    ],
    detailPaths: [
      // Eyebrow & smile dimple
      'M 240 106 C 248 98, 260 98, 268 106',
      'M 244 150 C 248 146, 252 150, 250 156',
      // Belly ribs
      'M 188 164 L 194 176 M 214 158 L 220 174 M 242 154 L 246 172 M 268 152 L 270 168',
      // Splash droplets around fountain
      'M 170 54 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 274 54 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 222 30 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
    ],
    fillPaths: ['M 255 124 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0'],
    shinePaths: ['M 257 121 m -2.1 0 a 2.1 2.1 0 1 0 4.2 0 a 2.1 2.1 0 1 0 -4.2 0'],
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
      // Hanging ring & scalloped cap
      'M 180 30 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      'M 158 62 L 164 40 L 196 40 L 202 62 C 188 66, 172 66, 158 62 Z',
      // Big round bauble
      'M 180 142 m -78 0 a 78 78 0 1 0 156 0 a 78 78 0 1 0 -156 0',
      // Playful wavy upper & lower bands
      'M 108 106 C 128 92, 146 114, 164 102 C 182 90, 198 114, 216 102 C 232 92, 244 104, 252 106',
      'M 103 144 L 122 126 L 142 148 L 162 126 L 180 148 L 198 126 L 218 148 L 238 126 L 257 144',
      'M 114 180 C 148 194, 212 194, 246 180',
      // Holly sprig on cap
      'M 162 52 C 138 34, 122 44, 134 58 C 142 66, 154 62, 162 54',
      'M 198 52 C 222 34, 238 44, 226 58 C 218 66, 206 62, 198 54',
    ],
    detailPaths: [
      'M 172 40 L 172 62 M 188 40 L 188 62',
      // Decorative polka dots & stars
      'M 144 86 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 180 80 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 216 86 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 154 166 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
      'M 206 166 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
      // Cartoon gloss arc & 4-point sparkles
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
      // Bouncy squash-and-stretch cartoon gift box
      'M 110 104 C 106 142, 108 182, 114 214 L 246 214 C 252 182, 254 142, 250 104 Z',
      // Slightly overhanging jaunty lid
      'M 96 76 L 264 76 L 262 104 L 98 104 Z',
      // Vertical & horizontal ribbons
      'M 164 76 L 164 214',
      'M 196 76 L 196 214',
      'M 108 144 L 252 144',
      'M 108 168 L 252 168',
      // Big puffy Hanna-Barbera bow loops & tails
      'M 176 76 C 142 36, 98 34, 106 62 C 112 78, 150 78, 174 76',
      'M 184 76 C 218 36, 262 34, 254 62 C 248 78, 210 78, 186 76',
      'M 180 74 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0',
      // Gift tag with tiny string
      'M 196 96 L 232 120 L 216 138 L 184 112 Z',
    ],
    detailPaths: [
      // Bow fold lines & curling ribbon tails
      'M 156 64 C 138 56, 126 56, 120 62',
      'M 204 64 C 222 56, 234 56, 240 62',
      'M 168 78 C 146 92, 132 104, 124 120',
      'M 192 78 C 214 92, 228 104, 236 116',
      // Cute star & polka dots on gift wrap
      'M 136 124 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 136 190 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 224 190 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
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
      // Hanging loop
      'M 180 26 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0',
      // Soft rounded Hanna-Barbera 5-point star
      'M 180 36 Q 196 74 206 92 Q 246 96 268 100 Q 242 126 220 142 Q 228 180 234 204 Q 204 186 180 170 Q 156 186 126 204 Q 132 180 140 142 Q 118 126 92 100 Q 114 96 154 92 Q 164 74 180 36 Z',
      // Big expressive cartoon eyes
      'M 162 118 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      'M 198 118 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      // Big happy smile
      'M 166 138 C 174 148, 186 148, 194 138',
    ],
    detailPaths: [
      // Inner decorative star ring & rosy cheeks & eyebrows
      'M 180 62 L 196 102 L 238 106 L 206 134 L 216 176 L 180 154 L 144 176 L 154 134 L 122 106 L 164 102 Z',
      'M 152 100 C 158 94, 166 94, 170 100',
      'M 190 100 C 194 94, 202 94, 208 100',
      'M 146 132 C 150 128, 154 130, 154 134',
      'M 206 134 C 206 130, 210 128, 214 132',
      // Twinkling sparkles
      'M 72 74 Q 78 74 78 66 Q 78 74 84 74 Q 78 74 78 82 Q 78 74 72 74',
      'M 278 168 Q 284 168 284 160 Q 284 168 290 168 Q 284 168 284 176 Q 284 168 278 168',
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
    subtitle: 'Met scheve hoge hoed, gestreepte sjaal, wanten & sneeuwvlokjes',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Jaunty tilted top hat
      'M 146 54 C 166 48, 194 48, 214 54',
      'M 158 51 L 164 20 L 200 22 L 202 51',
      // Round cartoon head
      'M 180 80 m -29 0 a 29 29 0 1 0 58 0 a 29 29 0 1 0 -58 0',
      // Expressive eyes & carrot nose & cheerful smile
      'M 168 74 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 192 74 m -6.5 0 a 6.5 6.5 0 1 0 13 0 a 6.5 6.5 0 1 0 -13 0',
      'M 180 80 L 214 85 L 180 90 Z',
      'M 166 94 C 174 102, 186 102, 194 94',
      // Fluffy cozy scarf
      'M 150 104 C 168 114, 192 114, 210 104 L 206 120 C 190 126, 170 126, 154 120 Z',
      'M 192 120 L 204 154 L 220 148 L 204 116',
      // Chubby snowballs
      'M 154 120 C 130 136, 132 168, 154 180',
      'M 206 120 C 230 136, 228 168, 206 180',
      'M 146 174 C 118 194, 126 224, 180 224 C 234 224, 242 194, 214 174',
      // Twig arms with cute winter mittens!
      'M 138 144 L 104 124',
      'M 98 118 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      'M 222 144 L 256 124',
      'M 262 118 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
    ],
    detailPaths: [
      'M 160 41 L 200 42',
      'M 162 63 C 166 59, 172 59, 175 63',
      'M 185 63 C 188 59, 194 59, 198 63',
      // Scarf stripes & buttons
      'M 168 109 L 168 123 M 184 111 L 184 124',
      'M 180 140 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0',
      'M 180 162 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0',
      'M 180 194 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0',
      // Snowflakes
      'M 72 68 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      'M 294 64 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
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
      // Left swinging bell
      'M 162 78 C 128 82, 110 116, 98 154 C 92 168, 98 178, 126 184 C 154 190, 174 182, 176 168 C 176 134, 174 104, 162 78 Z',
      'M 98 160 C 124 174, 154 178, 175 168',
      'M 134 186 m -9.5 0 a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0',
      // Right swinging bell
      'M 198 78 C 232 82, 250 116, 262 154 C 268 168, 262 178, 234 184 C 206 190, 186 182, 184 168 C 184 134, 186 104, 198 78 Z',
      'M 262 160 C 236 174, 206 178, 185 168',
      'M 226 186 m -9.5 0 a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0',
      // Puffy bow & holly leaves
      'M 180 68 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0',
      'M 168 64 C 138 34, 108 42, 118 68 C 124 82, 154 80, 168 72',
      'M 192 64 C 222 34, 252 42, 242 68 C 236 82, 206 80, 192 72',
      'M 164 56 C 148 32, 164 18, 180 32 C 196 18, 212 32, 196 56',
    ],
    detailPaths: [
      'M 180 48 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0',
      // Decorative bell bands & gloss lines
      'M 112 138 C 132 146, 156 146, 174 138',
      'M 186 138 C 204 146, 228 146, 248 138',
      // Joyful ringing motion lines & musical note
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
      // Expressive long ears (one slightly bent at tip!)
      'M 194 82 C 180 34, 200 18, 214 30 C 226 42, 218 74, 210 86',
      'M 222 84 C 234 36, 260 28, 266 44 C 272 60, 248 82, 234 94',
      // Fluffy round cartoon head with cheek puffs
      'M 186 112 C 184 82, 248 80, 250 112 C 258 118, 256 134, 238 140 C 218 146, 188 142, 186 112 Z',
      // Big cartoon eye
      'M 226 106 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      // Round bunny body
      'M 186 128 C 140 124, 112 156, 116 188 C 122 210, 168 214, 216 206 C 236 202, 242 174, 232 142',
      // Fluffy cotton tail & paws
      'M 116 178 C 90 166, 86 200, 116 200',
      'M 150 206 C 150 184, 186 184, 194 206',
      'M 210 206 C 230 214, 252 210, 252 198 C 252 188, 234 186, 220 192',
    ],
    detailPaths: [
      // Inner ears, eyebrow, muzzle puffs, triangle nose, grin & whiskers
      'M 200 76 C 198 48, 206 38, 212 46',
      'M 230 82 C 240 54, 252 46, 254 56',
      'M 216 90 C 222 84, 232 84, 238 90',
      'M 244 116 L 252 112 L 248 122 Z',
      'M 236 126 C 242 132, 248 130, 250 122',
      'M 248 118 L 278 112 M 248 124 L 278 128',
      // Cute clover tuft on forest floor
      'M 76 208 L 84 190 L 92 208',
    ],
    fillPaths: ['M 228 106 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0'],
    shinePaths: ['M 230 103.5 m -2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0'],
  },
  {
    id: 'bos-egel',
    environment: 'betoverd-bos',
    placement: 'floor',
    title: 'Vrolijk Egeltje',
    subtitle: 'Cartoon-egeltje met appeltje op zijn stekels & snorharen',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Spiky quills silhouette
      'M 86 168 L 72 146 L 96 136 L 86 112 L 114 110 L 114 82 L 142 94 L 154 70 L 176 90 L 198 76 L 208 100 L 230 96 L 228 122',
      // Cute snout & belly
      'M 228 122 C 258 128, 282 146, 292 164 C 276 184, 242 194, 206 190 L 92 188 C 82 184, 82 174, 86 168',
      // Big cartoon eye & shiny bulb nose
      'M 244 146 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      'M 290 164 m -7.5 0 a 7.5 7.5 0 1 0 15 0 a 7.5 7.5 0 1 0 -15 0',
      // Cute little feet
      'M 120 188 C 116 208, 138 210, 142 188',
      'M 188 190 C 186 208, 208 210, 212 190',
      // Apple on back
      'M 152 66 C 140 50, 162 40, 170 52 C 178 40, 200 50, 188 66 C 182 78, 158 78, 152 66 Z',
    ],
    detailPaths: [
      'M 228 122 C 210 144, 206 168, 212 190',
      'M 214 134 C 204 124, 216 114, 224 126',
      'M 234 132 C 242 126, 252 128, 256 134',
      'M 256 172 C 266 178, 274 174, 282 168',
      'M 264 164 L 294 156 M 264 170 L 294 172',
      'M 170 52 L 172 36',
      'M 172 42 C 184 34, 194 38, 186 46',
    ],
    fillPaths: [
      'M 246 146 m -4.5 0 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0',
      'M 290 164 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
    ],
    shinePaths: ['M 247.5 144 m -1.8 0 a 1.8 1.8 0 1 0 3.6 0 a 1.8 1.8 0 1 0 -3.6 0'],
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
      // Beak
      'M 171 120 L 189 120 L 180 138 Z',
      // Wings
      'M 122 118 C 90 132, 92 174, 128 176',
      'M 238 118 C 270 132, 268 174, 232 176',
      // Perching tree branch underneath!
      'M 64 204 L 296 204',
      'M 272 204 C 284 188, 304 188, 298 202',
    ],
    detailPaths: [
      // Expressive brows & belly feather scallops
      'M 136 74 C 150 68, 164 74, 172 82',
      'M 224 74 C 210 68, 196 74, 188 82',
      'M 146 152 C 154 162, 166 162, 174 152',
      'M 186 152 C 194 162, 206 162, 214 152',
      'M 164 170 C 174 180, 186 180, 196 170',
      // Claws gripping branch
      'M 152 196 L 148 210 M 160 196 L 160 210 M 168 196 L 170 210',
      'M 192 196 L 190 210 M 200 196 L 200 210 M 208 196 L 212 210',
    ],
    fillPaths: [
      'M 158 104 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0',
      'M 202 104 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0',
    ],
    shinePaths: [
      'M 161 100 m -3.2 0 a 3.2 3.2 0 1 0 6.4 0 a 3.2 3.2 0 1 0 -6.4 0',
      'M 205 100 m -3.2 0 a 3.2 3.2 0 1 0 6.4 0 a 3.2 3.2 0 1 0 -6.4 0',
    ],
  },
  {
    id: 'bos-vlinder',
    environment: 'betoverd-bos',
    placement: 'air',
    title: 'Bosvlinder',
    subtitle: 'Vrolijke cartoonvlinder met grote vleugels & glimlach',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Smiling cartoon butterfly head & thorax
      'M 180 66 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
      'M 170 80 C 167 118, 169 160, 180 188 C 191 160, 193 118, 190 80 Z',
      // Curled antennae
      'M 172 54 C 160 30, 140 26, 136 38',
      'M 188 54 C 200 30, 220 26, 224 38',
      // Big scalloped left wings
      'M 170 92 C 118 32, 42 48, 52 108 C 58 140, 116 146, 170 130',
      'M 170 132 C 116 138, 72 166, 90 198 C 106 220, 152 198, 174 166',
      // Big scalloped right wings
      'M 190 92 C 242 32, 318 48, 308 108 C 302 140, 244 146, 190 130',
      'M 190 132 C 244 138, 288 166, 270 198 C 254 220, 208 198, 186 166',
    ],
    detailPaths: [
      // Happy eyes & smile on butterfly head
      'M 174 63 m -2.5 0 a 2.5 2.5 0 1 0 5 0 a 2.5 2.5 0 1 0 -5 0',
      'M 186 63 m -2.5 0 a 2.5 2.5 0 1 0 5 0 a 2.5 2.5 0 1 0 -5 0',
      'M 174 71 C 178 75, 182 75, 186 71',
      // Big decorative wing spots & rings
      'M 108 94 m -22 0 a 22 22 0 1 0 44 0 a 22 22 0 1 0 -44 0',
      'M 252 94 m -22 0 a 22 22 0 1 0 44 0 a 22 22 0 1 0 -44 0',
      'M 124 170 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
      'M 236 170 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
      // Body stripes
      'M 172 112 L 188 112 M 172 136 L 188 136 M 174 158 L 186 158',
    ],
  },
  {
    id: 'bos-paddenstoel',
    environment: 'betoverd-bos',
    placement: 'floor',
    title: 'Sprookjes-Paddenstoel',
    subtitle: 'Paddenstoelhuisje met deurtje, raam & wolkjes uit de schoorsteen',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Bouncy fairytale mushroom cap
      'M 72 134 C 74 44, 286 44, 288 134 C 254 148, 106 148, 72 134 Z',
      // Cute chimney on left side of cap
      'M 104 72 L 104 44 L 128 44 L 128 62',
      // Chubby stem
      'M 136 140 C 134 174, 126 198, 122 214 L 238 214 C 234 198, 226 174, 224 140',
      // Arched wooden door
      'M 160 214 L 160 174 C 160 154, 200 154, 200 174 L 200 214',
    ],
    detailPaths: [
      // Cap spots
      'M 136 94 m -15 0 a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0',
      'M 194 72 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
      'M 238 106 m -15 0 a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0',
      'M 104 118 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      'M 178 114 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      // Door wood lines & knob & chimney smoke puffs
      'M 180 158 L 180 214',
      'M 190 188 m -3.5 0 a 3.5 3.5 0 1 0 7 0 a 3.5 3.5 0 1 0 -7 0',
      'M 116 32 C 110 22, 122 14, 128 24 C 136 16, 144 26, 134 34',
      // Grass tufts & tiny flowers
      'M 96 214 L 104 194 L 114 214',
      'M 246 214 L 254 194 L 264 214',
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
      // Tom & Jerry style notched pointed ears & cheek-tufted head
      'M 142 74 L 136 32 L 166 54 C 175 50, 185 50, 194 54 L 224 32 L 218 74 C 234 86, 232 114, 206 124 C 190 130, 170 130, 154 124 C 128 114, 126 86, 142 74 Z',
      // Big expressive cartoon eyes
      'M 162 84 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      'M 198 84 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      // Collar & shiny bell
      'M 152 124 C 170 132, 190 132, 208 124',
      'M 180 138 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0',
      // Pear-shaped sitting cartoon body
      'M 150 126 C 128 150, 122 188, 136 210 L 224 210 C 238 188, 232 150, 210 126',
      // Front legs & neat paws
      'M 164 166 L 164 210',
      'M 196 166 L 196 210',
      'M 144 210 C 144 196, 168 196, 170 210',
      'M 190 210 C 192 196, 216 196, 216 210',
      // Swooping S-curve tail with puffy tip
      'M 224 198 C 266 200, 282 162, 260 142 C 246 130, 234 146, 246 156',
    ],
    detailPaths: [
      // Inner ears, brows, chubby muzzle cheek puffs, whiskers & stripes
      'M 144 66 L 142 44 L 158 58',
      'M 216 66 L 218 44 L 202 58',
      'M 154 70 C 160 64, 168 64, 172 70',
      'M 188 70 C 192 64, 200 64, 206 70',
      'M 170 106 m -11 0 a 9 7.5 0 1 0 18 0 a 9 7.5 0 1 0 -18 0',
      'M 190 106 m -7 0 a 9 7.5 0 1 0 18 0 a 9 7.5 0 1 0 -18 0',
      'M 174 96 L 186 96 L 180 103 Z',
      'M 172 114 C 176 118, 184 118, 188 114',
      'M 142 96 L 110 90 M 142 104 L 110 106 M 144 112 L 114 118',
      'M 218 96 L 250 90 M 218 104 L 250 106 M 216 112 L 246 118',
      'M 180 54 L 180 66 M 170 56 L 172 65 M 190 56 L 188 65',
    ],
    fillPaths: [
      'M 164 84 m -4.5 0 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0',
      'M 196 84 m -4.5 0 a 4.5 4.5 0 1 0 9 0 a 4.5 4.5 0 1 0 -9 0',
    ],
    shinePaths: [
      'M 165.5 81.5 m -1.8 0 a 1.8 1.8 0 1 0 3.6 0 a 1.8 1.8 0 1 0 -3.6 0',
      'M 197.5 81.5 m -1.8 0 a 1.8 1.8 0 1 0 3.6 0 a 1.8 1.8 0 1 0 -3.6 0',
    ],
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
      'M 90 162 C 90 90, 244 82, 256 146 C 262 176, 238 196, 178 196 C 120 196, 90 182, 90 162 Z',
      // Round head tucked in front
      'M 120 118 L 112 82 L 146 100 C 156 96, 170 96, 180 102 L 208 84 L 202 120 C 214 136, 208 168, 176 176 C 140 184, 110 162, 116 130 Z',
      // Happy closed sleeping eyes
      'M 134 136 C 140 146, 152 146, 158 136',
      'M 172 136 C 178 146, 190 146, 196 136',
      // Tucked front paw & wrapped tail
      'M 192 178 C 204 166, 224 170, 226 184 C 226 194, 204 196, 192 190',
      'M 244 176 C 276 176, 286 146, 260 140',
      // Cozy cushion rim under kitten
      'M 68 186 C 68 214, 292 214, 292 186',
    ],
    detailPaths: [
      // Inner ears, nose, ':3' mouth, whiskers, back stripes & Zzz
      'M 122 106 L 120 92 L 136 102',
      'M 198 106 L 200 92 L 184 102',
      'M 159 148 L 171 148 L 165 154 Z',
      'M 154 160 C 160 165, 165 164, 165 154 C 165 164, 170 165, 176 160',
      'M 120 146 L 96 142 M 120 154 L 96 158',
      'M 198 106 C 204 122, 214 130, 224 132',
      'M 222 114 C 228 128, 236 138, 244 142',
      'M 228 74 L 246 74 L 228 92 L 246 92',
      'M 256 52 L 270 52 L 256 66 L 270 66',
    ],
  },
  {
    id: 'cafe-speelse-kat',
    environment: 'kattencafe',
    placement: 'floor',
    title: 'Speelse Kat',
    subtitle: 'Ondeugende Tom & Jerry-kat die vrolijk op stap gaat',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Expressive tilted cat head & ears
      'M 204 78 L 202 42 L 228 60 C 238 58, 248 60, 256 64 L 278 44 L 276 82 C 288 96, 282 126, 252 132 C 222 136, 198 112, 204 78 Z',
      // Big mischievous cartoon eyes
      'M 232 90 m -9.5 0 a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0',
      'M 262 90 m -9.5 0 a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0',
      // Trotting body
      'M 212 116 C 174 112, 132 114, 114 142 C 104 158, 112 178, 138 180 L 218 180 C 234 178, 246 156, 244 130',
      // Playful paws (front paw raised mid-pounce!)
      'M 122 176 L 114 212 C 120 216, 134 214, 136 206 L 140 180',
      'M 152 180 L 154 210 C 160 214, 170 212, 172 204 L 170 180',
      'M 198 180 L 198 210 C 204 214, 214 212, 216 204 L 216 178',
      'M 232 162 L 268 154 C 278 154, 280 168, 268 172 L 234 174',
      // Jaunty raised question-mark tail
      'M 114 144 C 80 126, 68 82, 96 70 C 114 62, 122 82, 108 92',
    ],
    detailPaths: [
      // Eyebrows, nose, muzzle puffs, grin & whiskers
      'M 224 76 C 230 70, 238 70, 242 76',
      'M 254 76 C 258 70, 266 70, 272 76',
      'M 244 102 L 254 102 L 249 109 Z',
      'M 238 114 C 244 120, 254 120, 260 114',
      'M 276 102 L 304 96 M 276 110 L 304 112',
      'M 200 102 L 176 98 M 200 110 L 176 112',
      // Motion swoosh under raised paw
      'M 276 142 C 284 146, 286 154, 284 162',
    ],
    fillPaths: [
      'M 234 90 m -4.2 0 a 4.2 4.2 0 1 0 8.4 0 a 4.2 4.2 0 1 0 -8.4 0',
      'M 260 90 m -4.2 0 a 4.2 4.2 0 1 0 8.4 0 a 4.2 4.2 0 1 0 -8.4 0',
    ],
    shinePaths: [
      'M 235.5 87.8 m -1.6 0 a 1.6 1.6 0 1 0 3.2 0 a 1.6 1.6 0 1 0 -3.2 0',
      'M 261.5 87.8 m -1.6 0 a 1.6 1.6 0 1 0 3.2 0 a 1.6 1.6 0 1 0 -3.2 0',
    ],
  },
  {
    id: 'cafe-bol-wol',
    environment: 'kattencafe',
    placement: 'floor',
    title: 'Bolletje Wol',
    subtitle: 'Dikke cartoonwolbal met speelse krullende draad',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Main yarn sphere
      'M 164 124 m -74 0 a 74 74 0 1 0 148 0 a 74 74 0 1 0 -148 0',
      // Wrapped yarn strand groups
      'M 108 76 C 144 98, 192 98, 224 78',
      'M 94 106 C 138 130, 196 130, 236 106',
      'M 100 158 C 146 142, 192 146, 230 164',
      'M 130 56 C 114 102, 116 152, 142 194',
      'M 162 50 C 150 96, 154 148, 178 196',
      'M 202 60 C 190 106, 194 152, 210 184',
      // Playful loose yarn tail curving right
      'M 228 162 C 254 184, 276 212, 304 196 C 324 184, 314 154, 294 162 C 278 168, 286 192, 328 192',
    ],
    detailPaths: [
      'M 122 68 C 144 80, 176 82, 204 72',
      'M 96 132 C 132 148, 178 148, 226 134',
      // Cute comic sparkles around yarn ball
      'M 64 82 Q 70 82 70 74 Q 70 82 76 82 Q 70 82 70 90 Q 70 82 64 82',
      'M 268 78 Q 274 78 274 70 Q 274 78 280 78 Q 274 78 274 86 Q 274 78 268 78',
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
      // Pleated cupcake wrapper cup
      'M 114 142 L 246 142 L 230 214 L 130 214 Z',
      // Fluffy cat-eared frosting dome
      'M 104 142 C 94 112, 116 90, 134 84 L 126 42 L 160 64 C 172 60, 188 60, 200 64 L 234 42 L 226 84 C 244 90, 266 112, 256 142 Z',
      // Frosting swirl rim
      'M 112 126 C 140 116, 162 134, 180 126 C 198 118, 220 134, 248 126',
      // Big expressive kawaii cat eyes
      'M 156 96 m -9.5 0 a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0',
      'M 204 96 m -9.5 0 a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0',
      // Cherry on top!
      'M 180 48 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
      'M 180 35 C 184 20, 198 14, 208 18',
    ],
    detailPaths: [
      'M 140 142 L 148 214 M 166 142 L 170 214 M 194 142 L 190 214 M 220 142 L 212 214',
      'M 136 74 L 134 56 L 148 68',
      'M 224 74 L 226 56 L 212 68',
      'M 174 106 L 186 106 L 180 112 Z',
      'M 170 116 C 176 121, 184 121, 190 116',
      'M 132 102 L 116 98 M 132 110 L 116 112',
      'M 228 102 L 244 98 M 228 110 L 244 112',
      // Sparkles around cupcake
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
