export type NavigationMode = 'orbit' | 'walkthrough'

export type ArchitectureViewMode =
  | 'full'
  | 'top'
  | 'ground'
  | 'first'
  | 'cutaway'

export type RoomId =
  | 'exterior'
  | 'entrance'
  | 'living'
  | 'room2'
  | 'kitchen'
  | 'courtyard'
  | 'staircase'
  | 'bedroom1'
  | 'bedroom2'
  | 'bedroom3'
  | 'bedroom4'
  | 'balconies'
  | 'corridor'

export interface RoomPreset {
  id: RoomId
  label: string
  shortTag: 'EXT' | 'GF' | '1F'
  description: string
  /** Camera position in orbit / inspection mode */
  orbitPos: [number, number, number]
  /** OrbitControls target in orbit / inspection mode */
  orbitTarget: [number, number, number]
  /** Eye-level spawn position in walkthrough mode */
  walkPos: [number, number, number]
  /** Initial yaw angle (radians) in walkthrough mode; 0 faces -Z */
  walkYaw: number
  /** Recommended floor filter when inspecting this location in orbit mode */
  recommendedView?: ArchitectureViewMode
}

export interface ColliderBox {
  minX: number
  maxX: number
  minZ: number
  maxZ: number
  /** Floor level: 0 = ground, 1 = first floor, 'both' = full height */
  floor: 0 | 1 | 'both'
  label?: string
}

export interface StairFlight {
  minX: number
  maxX: number
  minZ: number
  maxZ: number
  startZ: number
  endZ: number
  startY: number
  endY: number
}
