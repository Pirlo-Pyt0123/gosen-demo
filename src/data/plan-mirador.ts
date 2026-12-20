import type { PlanDrawing } from '../types'

/** Dibujo de fondo del plano: solo calles, áreas y rótulos; los lotes van en `lots-mirador.json`. */
export const MIRADOR_PLAN: PlanDrawing = {
  viewBox: '0 45 1555 1135',
  boundary: '30,573 498,175 1095,362 1525,824 1107,1153 747,736',
  areas: [
    { kind: 'green', points: '45,570 108,514 476,642 465,667', label: 'Área verde', at: [170, 572], angle: 14 },
    { kind: 'equipment', points: '590,590 882,718 838,828 747,736 540,688', label: 'Equipamiento', at: [722, 690], angle: 24 },
  ],
  roundabout: { x: 719, y: 186, r: 80 },
  lanes: [
    'M262 402 L512 512',
    'M503 668 L635 372',
    'M622 556 L984 718 Q1008 730 1022 750 L1176 966',
    'M1236 978 L1462 804',
    'M1232 506 L1448 800',
    'M626 342 Q668 290 719 286 Q780 290 838 268',
  ],
  streets: [
    { name: 'Calle Los Álamos', at: [385, 456], angle: 24 },
    { name: 'Av. Gosén', at: [580, 496], angle: -66 },
    { name: 'Calle Las Palmas', at: [820, 644], angle: 24 },
    { name: 'Calle Los Pinos', at: [1090, 846], angle: 54 },
    { name: 'Calle del Sol', at: [1360, 884], angle: -38 },
  ],
  trees: [
    [80, 566, 9], [118, 546, 11], [240, 590, 12], [282, 604, 9], [330, 614, 11], [376, 628, 8], [420, 636, 10],
    [700, 650, 10], [800, 746, 11], [820, 790, 8], [655, 700, 9], [700, 712, 12], [760, 735, 8],
    [700, 180, 14], [736, 170, 11], [722, 208, 12],
  ],
}
