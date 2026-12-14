import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import * as THREE from 'three'
import {
  COLLIDERS,
  EYE_HEIGHT,
  FIRST_FLOOR_Y,
  STAIR_FLIGHTS,
  STAIR_MID_LANDING,
} from '../data/villaLayout'
import { NavigationMode, RoomId } from '../types/villa'

export interface CameraTargetRequest {
  id: number
  position: [number, number, number]
  target: [number, number, number]
  walkYaw?: number
  /** Optional two-stage entry glide through the main entrance doors */
  viaPosition?: [number, number, number]
}

interface CameraAndWalkthroughProps {
  navMode: NavigationMode
  cameraRequest: CameraTargetRequest | null
  onPointerLockChange: (locked: boolean) => void
  onCurrentZoneChange: (zone: RoomId) => void
}

const PLAYER_RADIUS = 0.36
const WALK_SPEED = 4.6

function collidesAt(x: number, z: number, footY: number): boolean {
  // Keep within plinth + balcony bounds
  if (x < -14.0 || x > 14.0 || z < -9.75 || z > 17.0) return true

  const activeFloor: 0 | 1 = footY >= 2.3 ? 1 : 0
  for (const box of COLLIDERS) {
    if (box.floor !== 'both' && box.floor !== activeFloor) continue
    if (
      x + PLAYER_RADIUS > box.minX &&
      x - PLAYER_RADIUS < box.maxX &&
      z + PLAYER_RADIUS > box.minZ &&
      z - PLAYER_RADIUS < box.maxZ
    ) {
      return true
    }
  }

  // Prevent walking off open first-floor edges outside balconies/rooms
  if (activeFloor === 1) {
    const inCourtyardVoid = x > -3.5 && x < 3.5 && z > -3.5 && z < 3.5
    const inFoyerVoid = x > -5.45 && x < 5.45 && z > 5.5 && z < 10.0
    if (inCourtyardVoid || inFoyerVoid) return true
  }

  return false
}

function resolveFloorHeight(x: number, z: number, currentFootY: number): number {
  // Mid-landing
  if (
    x >= STAIR_MID_LANDING.minX &&
    x <= STAIR_MID_LANDING.maxX &&
    z >= STAIR_MID_LANDING.minZ &&
    z <= STAIR_MID_LANDING.maxZ
  ) {
    return STAIR_MID_LANDING.y
  }

  // Stair flights
  for (const flight of STAIR_FLIGHTS) {
    if (x >= flight.minX && x <= flight.maxX && z >= flight.minZ && z <= flight.maxZ) {
      const t = THREE.MathUtils.clamp((z - flight.startZ) / (flight.endZ - flight.startZ), 0, 1)
      return THREE.MathUtils.lerp(flight.startY, flight.endY, t)
    }
  }

  return currentFootY >= 2.6 ? FIRST_FLOOR_Y : 0
}

function detectCurrentZone(x: number, z: number, footY: number): RoomId {
  if (z > 10.2 && footY < 2.2) return 'exterior'
  if (footY >= 3.2) {
    // Private balconies
    if (z > 10.0 || x < -12.0 || x > 12.0) return 'balconies'
    if (x < -5.5 && z >= 0.5) return 'bedroom1'
    if (x < -5.5 && z < 0.5) return 'bedroom2'
    if (x > 5.5 && z >= 0.5) return 'bedroom3'
    if (x > 5.5 && z < 0.5) return 'bedroom4'
    return 'corridor'
  }
  if (z < -5.4 && x > -4.3 && x < 4.3) return 'staircase'
  if (x > -3.6 && x < 3.6 && z > -3.6 && z < 3.6) return 'courtyard'
  if (x < -5.5 && z >= 0.5) return 'living'
  if (x < -5.5 && z < 0.5) return 'kitchen'
  if (x > 5.5) return 'room2'
  if (z > 4.2) return 'entrance'
  return 'courtyard'
}

export function CameraAndWalkthrough({
  navMode,
  cameraRequest,
  onPointerLockChange,
  onCurrentZoneChange,
}: CameraAndWalkthroughProps) {
  const { camera, gl } = useThree()
  const orbitRef = useRef<OrbitControlsImpl | null>(null)

  // Smooth camera glide state
  const glideRef = useRef<{
    active: boolean
    pos: THREE.Vector3
    target: THREE.Vector3
    via?: THREE.Vector3
    viaDone?: boolean
    walkYaw?: number
  }>({
    active: false,
    pos: new THREE.Vector3(21, 14, 24),
    target: new THREE.Vector3(0, 3.2, 0),
  })

  // First-person walkthrough state
  const keysRef = useRef<Set<string>>(new Set())
  const yawRef = useRef(0)
  const pitchRef = useRef(0)
  const footYRef = useRef(0)
  const dragLookRef = useRef(false)
  const lastPointerRef = useRef({ x: 0, y: 0 })
  const lastZoneRef = useRef<RoomId>('exterior')

  // Apply incoming camera target requests
  useEffect(() => {
    if (!cameraRequest) return
    glideRef.current = {
      active: true,
      pos: new THREE.Vector3(...cameraRequest.position),
      target: new THREE.Vector3(...cameraRequest.target),
      via: cameraRequest.viaPosition ? new THREE.Vector3(...cameraRequest.viaPosition) : undefined,
      viaDone: false,
      walkYaw: cameraRequest.walkYaw,
    }
    if (navMode === 'walkthrough') {
      footYRef.current = Math.max(0, cameraRequest.position[1] - EYE_HEIGHT)
      if (typeof cameraRequest.walkYaw === 'number') {
        yawRef.current = cameraRequest.walkYaw
        pitchRef.current = 0
      }
    }
  }, [cameraRequest, navMode])

  // Keyboard, PointerLock & Drag-Look listeners in Walkthrough mode
  useEffect(() => {
    if (navMode !== 'walkthrough') {
      if (document.pointerLockElement === gl.domElement) {
        document.exitPointerLock?.()
      }
      onPointerLockChange(false)
      keysRef.current.clear()
      return
    }

    const dom = gl.domElement

    const onKeyDown = (e: KeyboardEvent) => {
      keysRef.current.add(e.code)
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault()
      }
    }
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.code)
    }

    const onPointerLock = () => {
      onPointerLockChange(document.pointerLockElement === dom)
    }

    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return
      dragLookRef.current = true
      lastPointerRef.current = { x: e.clientX, y: e.clientY }
    }
    const onMouseUp = () => {
      dragLookRef.current = false
    }
    const onMouseMove = (e: MouseEvent) => {
      if (document.pointerLockElement === dom) {
        yawRef.current -= e.movementX * 0.0022
        pitchRef.current = THREE.MathUtils.clamp(
          pitchRef.current - e.movementY * 0.002,
          -Math.PI * 0.42,
          Math.PI * 0.42
        )
      } else if (dragLookRef.current) {
        const dx = e.clientX - lastPointerRef.current.x
        const dy = e.clientY - lastPointerRef.current.y
        lastPointerRef.current = { x: e.clientX, y: e.clientY }
        yawRef.current -= dx * 0.0038
        pitchRef.current = THREE.MathUtils.clamp(
          pitchRef.current - dy * 0.0035,
          -Math.PI * 0.42,
          Math.PI * 0.42
        )
      }
    }

    const onDoubleClick = () => {
      if (document.pointerLockElement !== dom) {
        dom.requestPointerLock?.()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    document.addEventListener('pointerlockchange', onPointerLock)
    dom.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)
    window.addEventListener('mousemove', onMouseMove)
    dom.addEventListener('dblclick', onDoubleClick)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      document.removeEventListener('pointerlockchange', onPointerLock)
      dom.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      window.removeEventListener('mousemove', onMouseMove)
      dom.removeEventListener('dblclick', onDoubleClick)
    }
  }, [navMode, gl.domElement, onPointerLockChange])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)

    // Handle smooth glide transitions
    if (glideRef.current.active) {
      const g = glideRef.current
      if (g.via && !g.viaDone) {
        camera.position.lerp(g.via, 1 - Math.exp(-5.5 * dt))
        if (camera.position.distanceTo(g.via) < 0.35) {
          g.viaDone = true
        }
      } else {
        camera.position.lerp(g.pos, 1 - Math.exp(-6.0 * dt))
        if (navMode === 'orbit' && orbitRef.current) {
          orbitRef.current.target.lerp(g.target, 1 - Math.exp(-6.5 * dt))
          orbitRef.current.update()
        }
        if (camera.position.distanceTo(g.pos) < 0.08) {
          camera.position.copy(g.pos)
          if (navMode === 'orbit' && orbitRef.current) {
            orbitRef.current.target.copy(g.target)
            orbitRef.current.update()
          }
          g.active = false
        }
      }

      if (navMode === 'walkthrough') {
        const euler = new THREE.Euler(pitchRef.current, yawRef.current, 0, 'YXZ')
        camera.quaternion.setFromEuler(euler)
      }
      return
    }

    if (navMode !== 'walkthrough') return

    // Apply look orientation
    const euler = new THREE.Euler(pitchRef.current, yawRef.current, 0, 'YXZ')
    camera.quaternion.setFromEuler(euler)

    // Compute horizontal WASD / Arrow movement vector
    const keys = keysRef.current
    const forwardInput =
      (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) -
      (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0)
    const strafeInput =
      (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) -
      (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0)

    if (forwardInput !== 0 || strafeInput !== 0) {
      const forward = new THREE.Vector3(-Math.sin(yawRef.current), 0, -Math.cos(yawRef.current))
      const right = new THREE.Vector3(Math.cos(yawRef.current), 0, -Math.sin(yawRef.current))
      const move = new THREE.Vector3()
        .addScaledVector(forward, forwardInput)
        .addScaledVector(right, strafeInput)
        .normalize()
        .multiplyScalar(WALK_SPEED * dt)

      const curX = camera.position.x
      const curZ = camera.position.z
      const nextX = curX + move.x
      const nextZ = curZ + move.z

      if (!collidesAt(nextX, curZ, footYRef.current)) {
        camera.position.x = nextX
      }
      if (!collidesAt(camera.position.x, nextZ, footYRef.current)) {
        camera.position.z = nextZ
      }
    }

    // Update stair / floor elevation smoothly
    const targetFootY = resolveFloorHeight(camera.position.x, camera.position.z, footYRef.current)
    footYRef.current = THREE.MathUtils.lerp(footYRef.current, targetFootY, 1 - Math.exp(-12 * dt))
    camera.position.y = footYRef.current + EYE_HEIGHT

    // Notify current room/zone when changed
    const zone = detectCurrentZone(camera.position.x, camera.position.z, footYRef.current)
    if (zone !== lastZoneRef.current) {
      lastZoneRef.current = zone
      onCurrentZoneChange(zone)
    }
  })

  if (navMode === 'walkthrough') {
    return null
  }

  return (
    <OrbitControls
      ref={orbitRef}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      minDistance={3.2}
      maxDistance={44}
      maxPolarAngle={Math.PI * 0.492}
      target={[0, 3.2, 0]}
      onStart={() => {
        glideRef.current.active = false
      }}
    />
  )
}
