import { ColliderBox, RoomPreset, StairFlight } from '../types/villa'

export const FLOOR_HEIGHT = 4.0
export const SLAB_THICKNESS = 0.3
export const FIRST_FLOOR_Y = FLOOR_HEIGHT + SLAB_THICKNESS // 4.3
export const ROOF_Y = 8.1
export const EYE_HEIGHT = 1.65

export const ROOM_PRESETS: RoomPreset[] = [
  {
    id: 'exterior',
    label: 'Exterior View',
    shortTag: 'EXT',
    description: '360° architectural overview of the Lotus Courtyard Villa',
    orbitPos: [21, 14, 24],
    orbitTarget: [0, 3.2, 0],
    walkPos: [0, EYE_HEIGHT, 15.5],
    walkYaw: 0,
    recommendedView: 'full',
  },
  {
    id: 'entrance',
    label: 'Main Entrance',
    shortTag: 'GF',
    description: 'Double-height teak & glass portal with carved sandstone arches',
    orbitPos: [0, 3.6, 17.5],
    orbitTarget: [0, 3.2, 6.5],
    walkPos: [0, EYE_HEIGHT, 12.6],
    walkYaw: 0,
    recommendedView: 'full',
  },
  {
    id: 'living',
    label: 'Living / Room 1',
    shortTag: 'GF',
    description: 'South-West drawing room with brass chandelier, plush seating & artwork',
    orbitPos: [-8.8, 3.2, 8.8],
    orbitTarget: [-8.8, 1.3, 4.5],
    walkPos: [-7.2, EYE_HEIGHT, 6.0],
    walkYaw: Math.PI * 0.32,
    recommendedView: 'cutaway',
  },
  {
    id: 'room2',
    label: 'Room 2',
    shortTag: 'GF',
    description: 'East Heritage Majlis Lounge, library shelving & carved diwan seating',
    orbitPos: [8.8, 3.2, 8.8],
    orbitTarget: [8.8, 1.3, 1.5],
    walkPos: [7.4, EYE_HEIGHT, 5.2],
    walkYaw: -Math.PI * 0.25,
    recommendedView: 'cutaway',
  },
  {
    id: 'kitchen',
    label: 'Kitchen',
    shortTag: 'GF',
    description: 'Spacious culinary studio with marble island, teak cabinetry & dining',
    orbitPos: [-8.6, 3.3, -2.5],
    orbitTarget: [-9.2, 1.2, -6.5],
    walkPos: [-7.2, EYE_HEIGHT, -3.4],
    walkYaw: Math.PI * 0.28,
    recommendedView: 'ground',
  },
  {
    id: 'courtyard',
    label: 'Central Lotus Courtyard',
    shortTag: 'GF',
    description: 'Open-to-sky reflective lotus pond with pink & white blooms and lily pads',
    orbitPos: [0, 7.6, 5.2],
    orbitTarget: [0, 0.3, 0],
    walkPos: [0, EYE_HEIGHT, 3.05],
    walkYaw: 0,
    recommendedView: 'full',
  },
  {
    id: 'staircase',
    label: 'Grand Staircase',
    shortTag: 'GF',
    description: 'Imperial double-return marble & teak staircase with carved jali backdrop',
    orbitPos: [0, 4.4, -2.2],
    orbitTarget: [0, 2.3, -8.2],
    walkPos: [0, EYE_HEIGHT, -4.6],
    walkYaw: 0,
    recommendedView: 'ground',
  },
  {
    id: 'bedroom1',
    label: 'Bedroom 1',
    shortTag: '1F',
    description: 'South-West Master Suite with four-poster teak bed, wardrobe & south balcony',
    orbitPos: [-8.6, 7.2, 8.6],
    orbitTarget: [-8.8, 5.2, 4.6],
    walkPos: [-6.8, FIRST_FLOOR_Y + EYE_HEIGHT, 3.6],
    walkYaw: Math.PI * 0.68,
    recommendedView: 'first',
  },
  {
    id: 'bedroom2',
    label: 'Bedroom 2',
    shortTag: '1F',
    description: 'North-West Garden Suite with peacock-teal accents & private west balcony',
    orbitPos: [-8.6, 7.2, -2.2],
    orbitTarget: [-9.0, 5.2, -6.2],
    walkPos: [-6.8, FIRST_FLOOR_Y + EYE_HEIGHT, -3.5],
    walkYaw: Math.PI * 0.28,
    recommendedView: 'first',
  },
  {
    id: 'bedroom3',
    label: 'Bedroom 3',
    shortTag: '1F',
    description: 'South-East Royal Suite with brass pendant lighting & private south balcony',
    orbitPos: [8.6, 7.2, 8.6],
    orbitTarget: [8.8, 5.2, 4.6],
    walkPos: [6.8, FIRST_FLOOR_Y + EYE_HEIGHT, 3.6],
    walkYaw: -Math.PI * 0.68,
    recommendedView: 'first',
  },
  {
    id: 'bedroom4',
    label: 'Bedroom 4',
    shortTag: '1F',
    description: 'North-East Sunrise Suite with carved headboard, study desk & east balcony',
    orbitPos: [8.6, 7.2, -2.2],
    orbitTarget: [9.0, 5.2, -6.2],
    walkPos: [6.8, FIRST_FLOOR_Y + EYE_HEIGHT, -3.5],
    walkYaw: -Math.PI * 0.28,
    recommendedView: 'first',
  },
  {
    id: 'balconies',
    label: 'Balconies',
    shortTag: '1F',
    description: 'Private cantilevered balconies attached to each upstairs bedroom',
    orbitPos: [-12.5, 7.4, 15.2],
    orbitTarget: [-8.6, 5.1, 10.8],
    walkPos: [-8.5, FIRST_FLOOR_Y + EYE_HEIGHT, 11.1],
    walkYaw: Math.PI,
    recommendedView: 'full',
  },
  {
    id: 'corridor',
    label: 'Upper Glass Corridor',
    shortTag: '1F',
    description: 'Wraparound glass sky-walk overlooking the Lotus Courtyard & double-height foyer',
    orbitPos: [4.4, 7.1, 4.4],
    orbitTarget: [0, 1.5, 0],
    walkPos: [4.5, FIRST_FLOOR_Y + EYE_HEIGHT, 4.5],
    walkYaw: Math.PI * 0.25,
    recommendedView: 'first',
  },
]

export const STAIR_FLIGHTS: StairFlight[] = [
  // Central lower flight: Z from -5.45 (ground 0) to -8.0 (landing 2.15)
  {
    minX: -1.35,
    maxX: 1.35,
    minZ: -8.05,
    maxZ: -5.4,
    startZ: -5.45,
    endZ: -8.0,
    startY: 0,
    endY: 2.15,
  },
  // Left return flight: Z from -8.0 (2.15) to -5.45 (4.3)
  {
    minX: -3.95,
    maxX: -1.95,
    minZ: -8.05,
    maxZ: -5.4,
    startZ: -8.0,
    endZ: -5.45,
    startY: 2.15,
    endY: FIRST_FLOOR_Y,
  },
  // Right return flight: Z from -8.0 (2.15) to -5.45 (4.3)
  {
    minX: 1.95,
    maxX: 3.95,
    minZ: -8.05,
    maxZ: -5.4,
    startZ: -8.0,
    endZ: -5.45,
    startY: 2.15,
    endY: FIRST_FLOOR_Y,
  },
]

// Mid-landing platform at Y = 2.15
export const STAIR_MID_LANDING = {
  minX: -4.05,
  maxX: 4.05,
  minZ: -9.85,
  maxZ: -8.0,
  y: 2.15,
}

export const COLLIDERS: ColliderBox[] = [
  // --- Ground Floor Outer Perimeter Walls ---
  { minX: -12.15, maxX: 12.15, minZ: -10.15, maxZ: -9.85, floor: 0, label: 'GF North Wall' },
  { minX: -12.15, maxX: -11.85, minZ: -10.15, maxZ: 10.15, floor: 0, label: 'GF West Wall' },
  { minX: 11.85, maxX: 12.15, minZ: -10.15, maxZ: 10.15, floor: 0, label: 'GF East Wall' },
  { minX: -12.15, maxX: -2.0, minZ: 9.85, maxZ: 10.15, floor: 0, label: 'GF South Wall Left' },
  { minX: 2.0, maxX: 12.15, minZ: 9.85, maxZ: 10.15, floor: 0, label: 'GF South Wall Right' },

  // --- Ground Floor Interior Partitions ---
  // West wing partition (X = -5.5), doorways at Z[-4.2..-2.0] and Z[4.5..6.8]
  { minX: -5.65, maxX: -5.35, minZ: -10.0, maxZ: -4.2, floor: 0 },
  { minX: -5.65, maxX: -5.35, minZ: -2.0, maxZ: 4.5, floor: 0 },
  { minX: -5.65, maxX: -5.35, minZ: 6.8, maxZ: 10.0, floor: 0 },
  // Divider between Kitchen & Living Room 1 (Z = 0.5), doorway at X[-9.8..-7.4]
  { minX: -12.0, maxX: -9.8, minZ: 0.35, maxZ: 0.65, floor: 0 },
  { minX: -7.4, maxX: -5.5, minZ: 0.35, maxZ: 0.65, floor: 0 },

  // East wing partition (X = +5.5), doorways at Z[-4.2..-2.0] and Z[4.5..6.8]
  { minX: 5.35, maxX: 5.65, minZ: -10.0, maxZ: -4.2, floor: 0 },
  { minX: 5.35, maxX: 5.65, minZ: -2.0, maxZ: 4.5, floor: 0 },
  { minX: 5.35, maxX: 5.65, minZ: 6.8, maxZ: 10.0, floor: 0 },

  // Central Lotus Pond boundary (keeps player on the stone walkway around the water)
  { minX: -2.3, maxX: 2.3, minZ: -2.3, maxZ: 2.3, floor: 0, label: 'Lotus Pond' },

  // Stairwell side guard walls on ground floor so player enters from front/landing cleanly
  { minX: -4.15, maxX: -3.95, minZ: -9.9, maxZ: -5.4, floor: 'both' },
  { minX: 3.95, maxX: 4.15, minZ: -9.9, maxZ: -5.4, floor: 'both' },
  { minX: -1.95, maxX: -1.35, minZ: -7.95, maxZ: -5.45, floor: 0 },
  { minX: 1.35, maxX: 1.95, minZ: -7.95, maxZ: -5.45, floor: 0 },

  // --- Ground Floor Furniture Colliders ---
  // Living / Room 1 sofa + coffee table + media console
  { minX: -10.8, maxX: -8.2, minZ: 5.2, maxZ: 6.4, floor: 0 },
  { minX: -10.2, maxX: -8.4, minZ: 3.5, maxZ: 4.5, floor: 0 },
  { minX: -11.7, maxX: -10.9, minZ: 2.4, maxZ: 5.6, floor: 0 },
  // Kitchen counters, island & dining table
  { minX: -11.8, maxX: -10.8, minZ: -9.8, maxZ: -2.5, floor: 0 },
  { minX: -11.8, maxX: -7.0, minZ: -9.8, maxZ: -8.9, floor: 0 },
  { minX: -9.8, maxX: -8.4, minZ: -6.5, maxZ: -4.3, floor: 0 },
  { minX: -10.6, maxX: -7.6, minZ: -2.2, maxZ: -0.6, floor: 0 },
  // Room 2 lounge table & diwan
  { minX: 8.6, maxX: 11.4, minZ: 2.4, maxZ: 3.7, floor: 0 },
  { minX: 8.6, maxX: 10.6, minZ: -0.4, maxZ: 0.9, floor: 0 },
  { minX: 10.8, maxX: 11.7, minZ: -7.5, maxZ: -3.5, floor: 0 },

  // --- First Floor Outer Perimeter Walls (with Private Balcony Doorways) ---
  { minX: -12.15, maxX: 12.15, minZ: -10.15, maxZ: -9.85, floor: 1, label: '1F North Wall' },
  // West outer wall (doorway to Balcony 2 at Z[-6.5..-4.5])
  { minX: -12.15, maxX: -11.85, minZ: -10.15, maxZ: -6.5, floor: 1 },
  { minX: -12.15, maxX: -11.85, minZ: -4.5, maxZ: 10.15, floor: 1 },
  // East outer wall (doorway to Balcony 4 at Z[-6.5..-4.5])
  { minX: 11.85, maxX: 12.15, minZ: -10.15, maxZ: -6.5, floor: 1 },
  { minX: 11.85, maxX: 12.15, minZ: -4.5, maxZ: 10.15, floor: 1 },
  // South outer wall (doorway to Balcony 1 at X[-9.5..-7.5], Balcony 3 at X[7.5..9.5])
  { minX: -12.15, maxX: -9.5, minZ: 9.85, maxZ: 10.15, floor: 1 },
  { minX: -7.5, maxX: -5.4, minZ: 9.85, maxZ: 10.15, floor: 1 },
  { minX: 5.4, maxX: 7.5, minZ: 9.85, maxZ: 10.15, floor: 1 },
  { minX: 9.5, maxX: 12.15, minZ: 9.85, maxZ: 10.15, floor: 1 },

  // --- First Floor Bedroom Partitions ---
  // West partition (X = -5.5), doorways at Z[-4.5..-2.5] and Z[2.5..4.5]
  { minX: -5.65, maxX: -5.35, minZ: -10.0, maxZ: -4.5, floor: 1 },
  { minX: -5.65, maxX: -5.35, minZ: -2.5, maxZ: 2.5, floor: 1 },
  { minX: -5.65, maxX: -5.35, minZ: 4.5, maxZ: 10.0, floor: 1 },
  // Divider between Bedroom 1 & Bedroom 2
  { minX: -12.0, maxX: -5.5, minZ: 0.35, maxZ: 0.65, floor: 1 },

  // East partition (X = +5.5), doorways at Z[-4.5..-2.5] and Z[2.5..4.5]
  { minX: 5.35, maxX: 5.65, minZ: -10.0, maxZ: -4.5, floor: 1 },
  { minX: 5.35, maxX: 5.65, minZ: -2.5, maxZ: 2.5, floor: 1 },
  { minX: 5.35, maxX: 5.65, minZ: 4.5, maxZ: 10.0, floor: 1 },
  // Divider between Bedroom 3 & Bedroom 4
  { minX: 5.5, maxX: 12.0, minZ: 0.35, maxZ: 0.65, floor: 1 },

  // --- Upper Glass Corridor Railings (Courtyard, Foyer Overlook & Stairwell) ---
  { minX: -3.6, maxX: -3.4, minZ: -3.55, maxZ: 3.55, floor: 1 },
  { minX: 3.4, maxX: 3.6, minZ: -3.55, maxZ: 3.55, floor: 1 },
  { minX: -3.55, maxX: 3.55, minZ: -3.6, maxZ: -3.4, floor: 1 },
  { minX: -3.55, maxX: 3.55, minZ: 3.4, maxZ: 3.6, floor: 1 },
  // South corridor overlook into double-height entrance foyer
  { minX: -5.45, maxX: 5.45, minZ: 5.4, maxZ: 5.6, floor: 1 },
  // North corridor railing between left & right return stair openings
  { minX: -1.95, maxX: 1.95, minZ: -5.6, maxZ: -5.4, floor: 1 },

  // --- Private Balcony Outer Railings (keep player safely on each balcony) ---
  // Balcony 1 (SW South): X[-11.4..-6.0], Z[10.0..12.2]
  { minX: -11.55, maxX: -11.35, minZ: 10.0, maxZ: 12.25, floor: 1 },
  { minX: -6.05, maxX: -5.85, minZ: 10.0, maxZ: 12.25, floor: 1 },
  { minX: -11.55, maxX: -5.85, minZ: 12.1, maxZ: 12.3, floor: 1 },
  // Balcony 3 (SE South): X[6.0..11.4], Z[10.0..12.2]
  { minX: 5.85, maxX: 6.05, minZ: 10.0, maxZ: 12.25, floor: 1 },
  { minX: 11.35, maxX: 11.55, minZ: 10.0, maxZ: 12.25, floor: 1 },
  { minX: 5.85, maxX: 11.55, minZ: 12.1, maxZ: 12.3, floor: 1 },
  // Balcony 2 (NW West): X[-14.2..-12.0], Z[-9.0..-2.5]
  { minX: -14.3, maxX: -14.1, minZ: -9.05, maxZ: -2.45, floor: 1 },
  { minX: -14.25, maxX: -12.0, minZ: -9.1, maxZ: -8.9, floor: 1 },
  { minX: -14.25, maxX: -12.0, minZ: -2.6, maxZ: -2.4, floor: 1 },
  // Balcony 4 (NE East): X[12.0..14.2], Z[-9.0..-2.5]
  { minX: 14.1, maxX: 14.3, minZ: -9.05, maxZ: -2.45, floor: 1 },
  { minX: 12.0, maxX: 14.25, minZ: -9.1, maxZ: -8.9, floor: 1 },
  { minX: 12.0, maxX: 14.25, minZ: -2.6, maxZ: -2.4, floor: 1 },

  // --- First Floor Bedroom Beds & Wardrobes ---
  { minX: -11.6, maxX: -9.2, minZ: 4.2, maxZ: 6.4, floor: 1 }, // Bed 1
  { minX: -11.6, maxX: -9.2, minZ: -7.8, maxZ: -5.6, floor: 1 }, // Bed 2
  { minX: 9.2, maxX: 11.6, minZ: 4.2, maxZ: 6.4, floor: 1 }, // Bed 3
  { minX: 9.2, maxX: 11.6, minZ: -7.8, maxZ: -5.6, floor: 1 }, // Bed 4
]
