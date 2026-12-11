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
}

export const COLORING_TEMPLATES: ColoringTemplate[] = [
  // =========================================================================
  // 1. AQUARIUM (5 templates)
  // =========================================================================
  {
    id: 'tropische-vis',
    environment: 'aquarium',
    placement: 'swim',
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
    environment: 'aquarium',
    placement: 'swim',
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
    environment: 'aquarium',
    placement: 'swim',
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
    environment: 'aquarium',
    placement: 'swim',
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
    environment: 'aquarium',
    placement: 'swim',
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

  // =========================================================================
  // 2. KERSTMAN PAKJESHUIS (5 templates)
  // =========================================================================
  {
    id: 'kerstbal',
    environment: 'pakjeshuis',
    placement: 'tree',
    title: 'Kerstbal',
    subtitle: 'Hangt straks echt te glanzen in de kerstboom',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Hanging ring
      'M 180 34 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      // Ornament cap
      'M 162 62 L 166 44 L 194 44 L 198 62 Z',
      'M 172 44 L 172 62',
      'M 188 44 L 188 62',
      // Bauble sphere
      'M 180 140 m -78 0 a 78 78 0 1 0 156 0 a 78 78 0 1 0 -156 0',
      // Top decorative wave band
      'M 110 106 C 128 96, 144 114, 162 104 C 178 94, 194 114, 212 104 C 228 96, 240 104, 250 106',
      // Center zigzag stripe
      'M 103 142 L 122 126 L 142 146 L 162 126 L 180 146 L 198 126 L 218 146 L 238 126 L 257 142',
      // Bottom decorative band
      'M 113 176 C 145 190, 215 190, 247 176',
      // Little decorative dots
      'M 145 86 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 180 80 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 215 86 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 155 166 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 205 166 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
    ],
  },
  {
    id: 'cadeautje',
    environment: 'pakjeshuis',
    placement: 'floor',
    title: 'Feestelijk Cadeau',
    subtitle: 'Komt onder de kerstboom te liggen',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Gift box main body
      'M 110 104 L 250 104 L 250 212 L 110 212 Z',
      // Lid
      'M 98 78 L 262 78 L 262 104 L 98 104 Z',
      // Vertical ribbon
      'M 164 78 L 164 212',
      'M 196 78 L 196 212',
      // Horizontal ribbon
      'M 110 144 L 250 144',
      'M 110 168 L 250 168',
      // Big bow left & right loops
      'M 176 78 C 144 46, 108 42, 114 66 C 118 80, 152 80, 174 78',
      'M 184 78 C 216 46, 252 42, 246 66 C 242 80, 208 80, 186 78',
      // Bow center knot
      'M 180 76 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      // Gift tag hanging on side
      'M 196 96 L 222 118 L 210 132 L 186 110 Z',
      // Polka dots on gift wrap
      'M 136 124 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 224 124 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 136 190 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 224 190 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
    ],
  },
  {
    id: 'kerstster',
    environment: 'pakjeshuis',
    placement: 'tree',
    title: 'Kerstster',
    subtitle: 'Een stralende ster voor in de kerstboom',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Hanging loop
      'M 180 28 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0',
      // Outer 5-point cartoon star
      'M 180 38 L 204 94 L 266 100 L 218 140 L 233 202 L 180 168 L 127 202 L 142 140 L 94 100 L 156 94 Z',
      // Inner decorative star ring
      'M 180 68 L 195 104 L 234 108 L 204 134 L 213 172 L 180 151 L 147 172 L 156 134 L 126 108 L 165 104 Z',
      // Cheerful cartoon eyes & smile
      'M 166 124 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      'M 194 124 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      'M 170 137 C 176 144, 184 144, 190 137',
    ],
  },
  {
    id: 'sneeuwpop',
    environment: 'pakjeshuis',
    placement: 'floor',
    title: 'Vrolijke Sneeuwpop',
    subtitle: 'Met hoge hoed, sjaal en wortelneus',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Top hat
      'M 148 52 L 212 52',
      'M 158 52 L 162 22 L 198 22 L 202 52',
      'M 160 42 L 200 42',
      // Head
      'M 180 80 m -28 0 a 28 28 0 1 0 56 0 a 28 28 0 1 0 -56 0',
      // Eyes & carrot nose & smile
      'M 170 74 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 190 74 m -4 0 a 4 4 0 1 0 8 0 a 4 4 0 1 0 -8 0',
      'M 180 82 L 206 86 L 180 90 Z',
      'M 168 94 C 174 100, 186 100, 192 94',
      // Scarf around neck & tail
      'M 152 104 C 168 112, 192 112, 208 104 L 206 118 C 190 124, 170 124, 154 118 Z',
      'M 192 118 L 202 150 L 216 146 L 204 115',
      // Middle belly & lower snowball
      'M 156 118 C 134 134, 134 166, 154 180',
      'M 204 118 C 226 134, 226 166, 206 180',
      'M 146 174 C 122 194, 130 222, 180 222 C 230 222, 238 194, 214 174',
      // Buttons
      'M 180 138 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      'M 180 160 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      'M 180 192 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
      // Stick arms
      'M 140 144 L 100 122',
      'M 114 130 L 106 114',
      'M 220 144 L 260 122',
      'M 246 130 L 254 114',
    ],
  },
  {
    id: 'kerstklokje',
    environment: 'pakjeshuis',
    placement: 'tree',
    title: 'Kerstklokjes',
    subtitle: 'Twee gezellige belletjes met strik en hulst',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Left bell
      'M 164 78 C 132 82, 114 114, 102 152 C 96 166, 102 176, 128 182 C 154 188, 174 182, 176 168 C 176 134, 176 104, 164 78 Z',
      'M 102 158 C 126 172, 154 176, 175 166',
      'M 134 184 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0',
      // Right bell
      'M 196 78 C 228 82, 246 114, 258 152 C 264 166, 258 176, 232 182 C 206 188, 186 182, 184 168 C 184 134, 184 104, 196 78 Z',
      'M 258 158 C 234 172, 206 176, 185 166',
      'M 226 184 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0',
      // Bow at top
      'M 180 68 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      'M 170 64 C 142 36, 114 44, 122 68 C 128 82, 156 80, 170 72',
      'M 190 64 C 218 36, 246 44, 238 68 C 232 82, 204 80, 190 72',
      // Holly leaves
      'M 164 56 C 148 34, 164 20, 180 32 C 196 20, 212 34, 196 56',
      // Holly berries
      'M 180 48 m -5 0 a 5 5 0 1 0 10 0 a 5 5 0 1 0 -10 0',
    ],
  },

  // =========================================================================
  // 3. BETOVERD BOS (5 templates)
  // =========================================================================
  {
    id: 'bos-konijn',
    environment: 'betoverd-bos',
    placement: 'floor',
    title: 'Lief Konijntje',
    subtitle: 'Huppelt vrolijk rond op de open plek',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Long ears
      'M 194 82 C 184 36, 202 22, 214 32 C 224 42, 216 74, 210 86',
      'M 220 84 C 232 38, 254 30, 260 44 C 266 58, 246 82, 234 94',
      // Inner ears
      'M 201 76 C 198 50, 205 40, 210 46',
      'M 228 82 C 238 56, 248 48, 250 56',
      // Head
      'M 216 112 m -32 0 a 32 32 0 1 0 64 0 a 32 32 0 1 0 -64 0',
      // Round body
      'M 186 128 C 142 126, 114 156, 118 188 C 122 208, 168 212, 214 206 C 234 202, 240 174, 232 142',
      // Fluffy cotton tail
      'M 118 178 C 94 170, 92 198, 116 198',
      // Hind foot & front paw
      'M 152 204 C 152 184, 184 184, 192 206',
      'M 210 206 C 228 212, 248 210, 248 198 C 248 190, 232 188, 220 192',
      // Face details: eye, nose, whiskers, smile
      'M 228 106 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 244 116 L 250 112 L 248 122 Z',
      'M 236 126 C 242 130, 246 128, 248 122',
      'M 246 118 L 270 114',
      'M 246 122 L 270 124',
    ],
  },
  {
    id: 'bos-egel',
    environment: 'betoverd-bos',
    placement: 'floor',
    title: 'Vrolijk Egeltje',
    subtitle: 'Scharrelt tussen het mos en de nootjes',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Spiky quills dome
      'M 88 168 L 76 148 L 96 138 L 88 114 L 114 112 L 114 86 L 140 96 L 152 74 L 174 92 L 194 78 L 204 102 L 226 98 L 226 122',
      // Face & snout
      'M 226 122 C 254 128, 276 146, 286 164 C 272 182, 240 192, 206 190 L 94 188 C 84 184, 84 174, 88 168',
      // Cheek divider curve
      'M 226 122 C 210 144, 206 168, 212 190',
      // Little ear
      'M 214 134 C 204 124, 216 114, 224 126',
      // Eye, nose, smile
      'M 244 148 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 284 164 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
      'M 256 172 C 264 176, 272 174, 278 168',
      // Cute paws
      'M 122 188 C 118 206, 138 208, 142 188',
      'M 188 190 C 186 206, 206 208, 210 190',
      // Little apple on back!
      'M 152 68 C 142 52, 162 42, 170 54 C 178 42, 198 52, 188 68 C 182 78, 158 78, 152 68 Z',
      'M 170 54 L 172 38',
      'M 172 44 C 182 36, 192 40, 184 48',
    ],
  },
  {
    id: 'bos-uil',
    environment: 'betoverd-bos',
    placement: 'air',
    title: 'Wijze Bosuil',
    subtitle: 'Vliegt en kijkt rustig uit over het bos',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Round owl body & ear tufts
      'M 134 74 L 122 46 L 154 62 C 170 56, 190 56, 206 62 L 238 46 L 226 74 C 246 98, 250 148, 228 184 C 210 206, 150 206, 132 184 C 110 148, 114 98, 134 74 Z',
      // Big owl eyes (spectacle rings)
      'M 156 106 m -22 0 a 22 22 0 1 0 44 0 a 22 22 0 1 0 -44 0',
      'M 204 106 m -22 0 a 22 22 0 1 0 44 0 a 22 22 0 1 0 -44 0',
      'M 156 106 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0',
      'M 204 106 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0',
      // Beak
      'M 172 122 L 188 122 L 180 138 Z',
      // Wings
      'M 122 120 C 94 134, 96 172, 128 176',
      'M 238 120 C 266 134, 264 172, 232 176',
      // Scalloped belly feathers
      'M 148 154 C 156 164, 168 164, 174 154',
      'M 186 154 C 194 164, 204 164, 212 154',
      'M 164 172 C 174 182, 186 182, 196 172',
      // Feet / claws
      'M 156 198 L 152 214 M 162 198 L 164 214',
      'M 198 198 L 196 214 M 204 198 L 208 214',
    ],
  },
  {
    id: 'bos-vlinder',
    environment: 'betoverd-bos',
    placement: 'air',
    title: 'Bosvlinder',
    subtitle: 'Fladdert door de zonnestralen in het bos',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Body & head
      'M 180 68 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      'M 171 80 C 169 116, 170 156, 180 184 C 190 156, 191 116, 189 80 Z',
      // Antennae
      'M 174 58 C 164 36, 146 32, 142 42',
      'M 186 58 C 196 36, 214 32, 218 42',
      // Left upper & lower wings
      'M 170 92 C 122 36, 48 52, 56 106 C 62 138, 118 144, 170 130',
      'M 170 132 C 118 138, 76 164, 92 196 C 106 218, 152 198, 174 166',
      // Right upper & lower wings
      'M 190 92 C 238 36, 312 52, 304 106 C 298 138, 242 144, 190 130',
      'M 190 132 C 242 138, 284 164, 268 196 C 254 218, 208 198, 186 166',
      // Decorative spots inside wings
      'M 110 96 m -20 0 a 20 20 0 1 0 40 0 a 20 20 0 1 0 -40 0',
      'M 250 96 m -20 0 a 20 20 0 1 0 40 0 a 20 20 0 1 0 -40 0',
      'M 124 170 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
      'M 236 170 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
    ],
  },
  {
    id: 'bos-paddenstoel',
    environment: 'betoverd-bos',
    placement: 'floor',
    title: 'Sprookjes-Paddenstoel',
    subtitle: 'Een vrolijke paddenstoel met deurtje in het bos',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Mushroom cap
      'M 78 132 C 80 48, 280 48, 282 132 C 250 144, 110 144, 78 132 Z',
      // Cap polka dots
      'M 134 92 m -15 0 a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0',
      'M 194 74 m -13 0 a 13 13 0 1 0 26 0 a 13 13 0 1 0 -26 0',
      'M 236 106 m -14 0 a 14 14 0 1 0 28 0 a 14 14 0 1 0 -28 0',
      'M 108 118 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0',
      'M 178 114 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0',
      // Stem
      'M 140 139 C 138 172, 130 198, 126 212 L 234 212 C 230 198, 222 172, 220 139',
      // Cute fairytale door & round window
      'M 162 212 L 162 176 C 162 158, 198 158, 198 176 L 198 212',
      'M 188 188 m -3.5 0 a 3.5 3.5 0 1 0 7 0 a 3.5 3.5 0 1 0 -7 0',
      // Grass tufts around base
      'M 102 212 L 110 194 L 118 212',
      'M 242 212 L 250 194 L 258 212',
    ],
  },

  // =========================================================================
  // 4. KATTENCAFÉ (5 templates)
  // =========================================================================
  {
    id: 'cafe-kat-zittend',
    environment: 'kattencafe',
    placement: 'floor',
    title: 'Zittende Kat',
    subtitle: 'Komt gezellig op het kleed in het kattencafé zitten',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Head & pointed ears
      'M 146 72 L 140 34 L 168 54 C 176 52, 184 52, 192 54 L 220 34 L 214 72 C 228 84, 228 112, 206 122 C 190 128, 170 128, 154 122 C 132 112, 132 84, 146 72 Z',
      // Collar with bell
      'M 154 122 C 170 130, 190 130, 206 122',
      'M 180 134 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0',
      // Sitting body
      'M 152 124 C 132 148, 126 186, 138 208 L 222 208 C 234 186, 228 148, 208 124',
      // Front paws & chest
      'M 164 166 L 164 208',
      'M 196 166 L 196 208',
      'M 148 208 C 148 196, 168 196, 170 208',
      'M 190 208 C 192 196, 212 196, 212 208',
      // Curled tail
      'M 222 196 C 260 198, 276 164, 258 146 C 246 136, 236 150, 246 158',
      // Eyes, nose, mouth, whiskers & forehead stripes
      'M 164 88 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 196 88 m -6 0 a 6 6 0 1 0 12 0 a 6 6 0 1 0 -12 0',
      'M 174 98 L 186 98 L 180 105 Z',
      'M 180 105 C 178 112, 170 114, 166 110',
      'M 180 105 C 182 112, 190 114, 194 110',
      'M 144 96 L 118 92 M 144 104 L 118 108',
      'M 216 96 L 242 92 M 216 104 L 242 108',
      'M 180 54 L 180 68 M 170 56 L 172 66 M 190 56 L 188 66',
    ],
  },
  {
    id: 'cafe-slapende-kitten',
    environment: 'kattencafe',
    placement: 'perch',
    title: 'Slapende Kitten',
    subtitle: 'Krult zich op de bank of vensterbank op om te spinnen',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Curled sleeping body
      'M 94 164 C 94 94, 242 84, 254 148 C 260 176, 236 196, 178 196 C 122 196, 94 184, 94 164 Z',
      // Round head tucked in front
      'M 122 120 L 116 86 L 146 102 C 156 98, 170 98, 180 104 L 204 88 L 200 122 C 212 138, 206 168, 176 176 C 142 184, 112 162, 118 132 Z',
      // Happy closed sleeping eyes
      'M 136 138 C 142 146, 152 146, 158 138',
      'M 172 138 C 178 146, 188 146, 194 138',
      // Cute tiny nose & smile
      'M 160 148 L 170 148 L 165 154 Z',
      'M 156 160 C 162 164, 168 164, 174 160',
      // Tucked paw
      'M 192 178 C 202 168, 222 170, 224 184 C 224 192, 204 196, 192 190',
      // Wrapped tail tip
      'M 244 176 C 272 176, 282 148, 260 142',
      // Tabby stripes on back
      'M 198 106 C 204 122, 214 130, 224 132',
      'M 222 114 C 228 128, 236 138, 244 142',
      // Little Zzz
      'M 226 76 L 244 76 L 226 94 L 244 94',
      'M 254 54 L 268 54 L 254 68 L 268 68',
    ],
  },
  {
    id: 'cafe-speelse-kat',
    environment: 'kattencafe',
    placement: 'floor',
    title: 'Speelse Kat',
    subtitle: 'Trippelt vrolijk achter de bolletjes wol aan',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Head & ears (facing right)
      'M 206 78 L 204 44 L 228 62 C 238 60, 248 62, 256 66 L 274 46 L 274 82 C 286 96, 280 124, 252 130 C 224 134, 200 112, 206 78 Z',
      // Walking / trotting body
      'M 212 116 C 176 112, 134 114, 116 142 C 106 158, 114 178, 138 180 L 218 180 C 234 178, 244 156, 242 130',
      // Four playful legs (front right paw lifted!)
      'M 124 176 L 116 212 C 122 216, 134 214, 136 206 L 140 180',
      'M 152 180 L 154 210 C 160 214, 170 212, 172 204 L 170 180',
      'M 198 180 L 198 210 C 204 214, 214 212, 216 204 L 216 178',
      'M 232 162 L 266 156 C 274 156, 276 168, 266 172 L 234 174',
      // Happy raised tail
      'M 116 144 C 84 128, 72 86, 98 74 C 114 68, 122 86, 108 94',
      // Face details
      'M 234 94 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0',
      'M 262 94 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0',
      'M 244 104 L 254 104 L 249 110 Z',
      'M 240 114 C 246 120, 254 120, 260 114',
      'M 274 104 L 298 100 M 274 112 L 298 114',
    ],
  },
  {
    id: 'cafe-bol-wol',
    environment: 'kattencafe',
    placement: 'floor',
    title: 'Bolletje Wol',
    subtitle: 'Een vrolijk gekleurde wolbal voor de katten',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Main yarn sphere
      'M 168 124 m -74 0 a 74 74 0 1 0 148 0 a 74 74 0 1 0 -148 0',
      // Wrapped yarn strand groups
      'M 112 76 C 146 98, 194 98, 226 78',
      'M 98 104 C 140 128, 198 128, 238 104',
      'M 104 158 C 148 142, 194 146, 232 164',
      'M 134 56 C 118 102, 120 152, 146 194',
      'M 166 50 C 154 96, 158 148, 182 196',
      'M 206 60 C 194 106, 198 152, 214 184',
      // Playful loose yarn tail curving right
      'M 232 162 C 258 184, 276 212, 304 196 C 324 184, 314 154, 294 162 C 278 168, 286 192, 326 192',
    ],
  },
  {
    id: 'cafe-cupcake',
    environment: 'kattencafe',
    placement: 'perch',
    title: 'Kattencupcake',
    subtitle: 'Een lekkere traktatie voor op het cafétafeltje',
    viewBox: '0 0 360 240',
    svgPaths: [
      // Cupcake wrapper cup
      'M 116 142 L 244 142 L 228 214 L 132 214 Z',
      // Wrapper pleats
      'M 142 142 L 150 214',
      'M 168 142 L 170 214',
      'M 192 142 L 190 214',
      'M 218 142 L 210 214',
      // Fluffy frosting dome with cute cat ears!
      'M 106 142 C 98 112, 118 92, 134 86 L 128 46 L 160 66 C 172 62, 188 62, 200 66 L 232 46 L 226 86 C 242 92, 262 112, 254 142 Z',
      // Inner cat ears
      'M 136 74 L 135 58 L 148 68',
      'M 224 74 L 225 58 L 212 68',
      // Frosting swirl line
      'M 114 126 C 142 116, 162 134, 180 126 C 198 118, 218 134, 246 126',
      // Cute kawaii cat face on frosting
      'M 158 98 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0',
      'M 202 98 m -5.5 0 a 5.5 5.5 0 1 0 11 0 a 5.5 5.5 0 1 0 -11 0',
      'M 174 106 L 186 106 L 180 112 Z',
      'M 170 116 C 176 120, 184 120, 190 116',
      // Cherry on top!
      'M 180 50 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0',
      'M 180 38 C 184 24, 196 18, 204 22',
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
