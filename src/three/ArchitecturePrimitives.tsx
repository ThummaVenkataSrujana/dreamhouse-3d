import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { getJaliTexture, getPaintingTexture, getWallTexture, getWoodTexture } from './textures'

export const PALETTE = {
  sandstone: '#efe0cb',
  terracotta: '#c9785d',
  warmOchre: '#dfb88d',
  deepTeak: '#5a3320',
  walnut: '#3f2418',
  brass: '#d4a857',
  peacock: '#1e6b68',
  ivory: '#f8f2e8',
  plinth: '#8c7258',
}

interface WallProps {
  position: [number, number, number]
  size: [number, number, number]
  color?: string
  trim?: boolean
}

export function WallBlock({ position, size, color = PALETTE.sandstone, trim = true }: WallProps) {
  const tex = useMemo(() => getWallTexture(color, Math.max(1, Math.round(size[0] / 3)), 2), [color, size])
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial map={tex} color={color} roughness={0.78} metalness={0.04} />
      </mesh>
      {trim && (
        <mesh position={[0, -size[1] / 2 + 0.08, 0]} receiveShadow>
          <boxGeometry args={[size[0] + 0.03, 0.16, size[2] + 0.03]} />
          <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.55} />
        </mesh>
      )}
    </group>
  )
}

export function CarvedPillar({
  position,
  height = 3.9,
  radius = 0.17,
}: {
  position: [number, number, number]
  height?: number
  radius?: number
}) {
  return (
    <group position={position}>
      {/* Octagonal stone plinth */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius * 1.45, radius * 1.65, 0.28, 8]} />
        <meshStandardMaterial color={PALETTE.warmOchre} roughness={0.65} />
      </mesh>
      {/* Brass collar */}
      <mesh position={[0, 0.32, 0]}>
        <cylinderGeometry args={[radius * 1.25, radius * 1.35, 0.08, 16]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.75} roughness={0.28} />
      </mesh>
      {/* Fluted sandstone shaft */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius * 0.9, radius * 1.05, height - 0.56, 16]} />
        <meshStandardMaterial color={PALETTE.sandstone} roughness={0.62} />
      </mesh>
      {/* Capital brass ring & lotus bell */}
      <mesh position={[0, height - 0.28, 0]}>
        <cylinderGeometry args={[radius * 1.3, radius * 0.95, 0.14, 16]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.75} roughness={0.28} />
      </mesh>
      <mesh position={[0, height - 0.1, 0]} castShadow>
        <boxGeometry args={[radius * 2.8, 0.2, radius * 2.8]} />
        <meshStandardMaterial color={PALETTE.warmOchre} roughness={0.6} />
      </mesh>
    </group>
  )
}

export function CuspedArch({
  position,
  rotation = [0, 0, 0],
  width = 2.4,
  height = 0.95,
  depth = 0.26,
  color = PALETTE.warmOchre,
}: {
  position: [number, number, number]
  rotation?: [number, number, number]
  width?: number
  height?: number
  depth?: number
  color?: string
}) {
  const geometry = useMemo(() => {
    const hw = width / 2
    const shape = new THREE.Shape()
    shape.moveTo(-hw, 0)
    shape.lineTo(-hw, height)
    shape.lineTo(hw, height)
    shape.lineTo(hw, 0)

    // Scalloped Indian arch underside
    const lobes = 5
    const step = width / lobes
    for (let i = 0; i < lobes; i++) {
      const x1 = hw - i * step
      const x2 = x1 - step
      const xm = (x1 + x2) / 2
      const archCurve = Math.sin(((i + 0.5) / lobes) * Math.PI) * (height * 0.52)
      shape.quadraticCurveTo(xm, archCurve + 0.16, x2, archCurve * 0.65)
    }
    shape.lineTo(-hw, 0)

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    })
    geo.translate(0, 0, -depth / 2)
    return geo
  }, [width, height, depth])

  return (
    <mesh position={position} rotation={rotation} geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial color={color} roughness={0.62} />
    </mesh>
  )
}

export function MainEntranceDoors({
  position,
  isOpen,
}: {
  position: [number, number, number]
  isOpen: boolean
}) {
  const leftPivot = useRef<THREE.Group>(null)
  const rightPivot = useRef<THREE.Group>(null)
  const openRef = useRef(isOpen ? 1 : 0)
  const woodTex = useMemo(() => getWoodTexture(1, 2), [])

  useFrame((_, delta) => {
    const target = isOpen ? 1 : 0
    openRef.current = THREE.MathUtils.lerp(openRef.current, target, Math.min(1, delta * 4.5))
    const angle = openRef.current * (Math.PI * 0.48)
    if (leftPivot.current) leftPivot.current.rotation.y = -angle
    if (rightPivot.current) rightPivot.current.rotation.y = angle
  })

  return (
    <group position={position}>
      {/* Carved Teak Double-Height Outer Portal Frame */}
      <mesh position={[-2.12, 3.65, 0]} castShadow>
        <boxGeometry args={[0.28, 7.3, 0.42]} />
        <meshStandardMaterial map={woodTex} color={PALETTE.deepTeak} roughness={0.5} />
      </mesh>
      <mesh position={[2.12, 3.65, 0]} castShadow>
        <boxGeometry args={[0.28, 7.3, 0.42]} />
        <meshStandardMaterial map={woodTex} color={PALETTE.deepTeak} roughness={0.5} />
      </mesh>
      {/* Brass & Wood Transom Divider at 3.85m */}
      <mesh position={[0, 3.85, 0]} castShadow>
        <boxGeometry args={[4.4, 0.22, 0.38]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.7} roughness={0.28} />
      </mesh>
      {/* Top Pediment */}
      <mesh position={[0, 7.38, 0.06]} castShadow>
        <boxGeometry args={[4.75, 0.34, 0.56]} />
        <meshStandardMaterial color={PALETTE.warmOchre} roughness={0.58} />
      </mesh>

      {/* Upper Double-Height Glass Transom with Brass Mandala Mullions */}
      <mesh position={[0, 5.58, 0]}>
        <boxGeometry args={[3.95, 3.25, 0.05]} />
        <meshPhysicalMaterial
          color="#b9e2df"
          transparent
          opacity={0.34}
          roughness={0.08}
          metalness={0.1}
          transmission={0.55}
        />
      </mesh>
      {[-1.0, 0, 1.0].map((x) => (
        <mesh key={x} position={[x, 5.58, 0]}>
          <boxGeometry args={[0.06, 3.28, 0.09]} />
          <meshStandardMaterial color={PALETTE.brass} metalness={0.75} roughness={0.25} />
        </mesh>
      ))}
      <mesh position={[0, 5.58, 0]}>
        <boxGeometry args={[3.96, 0.07, 0.09]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.75} roughness={0.25} />
      </mesh>

      {/* Left Door Leaf (hinged at X = -1.96) */}
      <group ref={leftPivot} position={[-1.96, 0, 0]}>
        <DoorLeaf side="left" woodTex={woodTex} />
      </group>

      {/* Right Door Leaf (hinged at X = +1.96) */}
      <group ref={rightPivot} position={[1.96, 0, 0]}>
        <DoorLeaf side="right" woodTex={woodTex} />
      </group>
    </group>
  )
}

function DoorLeaf({ side, woodTex }: { side: 'left' | 'right'; woodTex: THREE.CanvasTexture }) {
  const dir = side === 'left' ? 1 : -1
  return (
    <group position={[dir * 0.97, 1.88, 0]}>
      {/* Outer solid teak stile & rails */}
      <mesh castShadow>
        <boxGeometry args={[1.92, 3.72, 0.1]} />
        <meshStandardMaterial map={woodTex} color={PALETTE.deepTeak} roughness={0.48} />
      </mesh>
      {/* Inset vertical glass panel */}
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[1.24, 2.55, 0.12]} />
        <meshPhysicalMaterial
          color="#a8d8d4"
          transparent
          opacity={0.4}
          roughness={0.08}
          metalness={0.12}
        />
      </mesh>
      {/* Brass lattice crossbars */}
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[0.06, 2.56, 0.14]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.78} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[1.25, 0.06, 0.14]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.78} roughness={0.25} />
      </mesh>
      {/* Brass pull handle */}
      <mesh position={[dir * 0.72, -0.05, 0.11]}>
        <cylinderGeometry args={[0.03, 0.03, 0.65, 12]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[dir * 0.72, -0.05, -0.11]}>
        <cylinderGeometry args={[0.03, 0.03, 0.65, 12]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.85} roughness={0.2} />
      </mesh>
    </group>
  )
}

export function LuxuryWindow({
  position,
  rotation = [0, 0, 0],
  width = 2.1,
  height = 2.0,
}: {
  position: [number, number, number]
  rotation?: [number, number, number]
  width?: number
  height?: number
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Teak outer frame */}
      <mesh castShadow>
        <boxGeometry args={[width, height, 0.14]} />
        <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.5} />
      </mesh>
      {/* Reflective low-E glass */}
      <mesh position={[0, 0, 0.01]}>
        <boxGeometry args={[width - 0.22, height - 0.22, 0.06]} />
        <meshPhysicalMaterial
          color="#9ad0cd"
          transparent
          opacity={0.44}
          roughness={0.06}
          metalness={0.18}
        />
      </mesh>
      {/* Brass mullions */}
      <mesh position={[0, 0, 0.02]}>
        <boxGeometry args={[0.05, height - 0.2, 0.1]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.75} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.18, 0.02]}>
        <boxGeometry args={[width - 0.2, 0.05, 0.1]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.75} roughness={0.28} />
      </mesh>
      {/* Sandstone sill & top cornice */}
      <mesh position={[0, -height / 2 - 0.06, 0.08]} castShadow>
        <boxGeometry args={[width + 0.24, 0.12, 0.34]} />
        <meshStandardMaterial color={PALETTE.warmOchre} roughness={0.62} />
      </mesh>
      <mesh position={[0, height / 2 + 0.08, 0.1]} castShadow>
        <boxGeometry args={[width + 0.3, 0.14, 0.38]} />
        <meshStandardMaterial color={PALETTE.terracotta} roughness={0.6} />
      </mesh>
    </group>
  )
}

export function GlassBalustrade({
  position,
  rotation = [0, 0, 0],
  length = 4.0,
  height = 1.05,
}: {
  position: [number, number, number]
  rotation?: [number, number, number]
  length?: number
  height?: number
}) {
  const postCount = Math.max(2, Math.floor(length / 1.45) + 1)
  return (
    <group position={position} rotation={rotation}>
      {/* Glass panel */}
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[length - 0.08, height - 0.14, 0.04]} />
        <meshPhysicalMaterial
          color="#bfe7e3"
          transparent
          opacity={0.32}
          roughness={0.05}
          metalness={0.12}
        />
      </mesh>
      {/* Top teak + brass handrail */}
      <mesh position={[0, height, 0]} castShadow>
        <boxGeometry args={[length + 0.06, 0.08, 0.11]} />
        <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.45} />
      </mesh>
      {/* Brass stanchion posts */}
      {Array.from({ length: postCount }, (_, i) => {
        const x = -length / 2 + (i * length) / (postCount - 1)
        return (
          <mesh key={i} position={[x, height / 2, 0]} castShadow>
            <cylinderGeometry args={[0.032, 0.038, height, 10]} />
            <meshStandardMaterial color={PALETTE.brass} metalness={0.8} roughness={0.25} />
          </mesh>
        )
      })}
    </group>
  )
}

export function JaliScreen({
  position,
  rotation = [0, 0, 0],
  width = 2.2,
  height = 2.6,
}: {
  position: [number, number, number]
  rotation?: [number, number, number]
  width?: number
  height?: number
}) {
  const alphaMap = useMemo(() => getJaliTexture(), [])
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width, height, 0.08]} />
        <meshStandardMaterial
          color={PALETTE.warmOchre}
          alphaMap={alphaMap}
          transparent
          alphaTest={0.5}
          side={THREE.DoubleSide}
          roughness={0.65}
        />
      </mesh>
      {/* Brass surround */}
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[width + 0.1, 0.08, 0.12]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.75} roughness={0.28} />
      </mesh>
      <mesh position={[0, -height / 2, 0]}>
        <boxGeometry args={[width + 0.1, 0.08, 0.12]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.75} roughness={0.28} />
      </mesh>
    </group>
  )
}

export function Chandelier({
  position,
  scale = 1,
  lightIntensity = 1.8,
}: {
  position: [number, number, number]
  scale?: number
  lightIntensity?: number
}) {
  const bulbs = 6
  return (
    <group position={position} scale={scale}>
      {/* Suspension rod */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.9, 10]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Main brass ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.55, 0.035, 12, 32]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Inner tier ring */}
      <mesh position={[0, -0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.3, 0.025, 10, 24]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.85} roughness={0.2} />
      </mesh>
      {Array.from({ length: bulbs }, (_, i) => {
        const a = (i / bulbs) * Math.PI * 2
        return (
          <group key={i} position={[Math.cos(a) * 0.55, 0.06, Math.sin(a) * 0.55]}>
            <mesh>
              <sphereGeometry args={[0.075, 12, 12]} />
              <meshStandardMaterial
                color="#fff2d2"
                emissive="#ffcf7d"
                emissiveIntensity={2.2}
                roughness={0.2}
              />
            </mesh>
          </group>
        )
      })}
      <pointLight position={[0, -0.15, 0]} color="#ffd595" intensity={lightIntensity} distance={10} decay={2} />
    </group>
  )
}

export function CeilingLight({
  position,
  intensity = 1.1,
}: {
  position: [number, number, number]
  intensity?: number
}) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.24, 0.28, 0.08, 20]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.19, 0.19, 0.05, 20]} />
        <meshStandardMaterial color="#fff3da" emissive="#ffcf82" emissiveIntensity={1.6} />
      </mesh>
      <pointLight position={[0, -0.25, 0]} color="#ffe1b0" intensity={intensity} distance={8} decay={2} />
    </group>
  )
}

export function WallPainting({
  position,
  rotation = [0, 0, 0],
  variant = 0,
  size = [1.3, 1.05],
}: {
  position: [number, number, number]
  rotation?: [number, number, number]
  variant?: 0 | 1 | 2
  size?: [number, number]
}) {
  const artTex = useMemo(() => getPaintingTexture(variant), [variant])
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <boxGeometry args={[size[0] + 0.14, size[1] + 0.14, 0.06]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.75} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.035]}>
        <planeGeometry args={size} />
        <meshStandardMaterial map={artTex} roughness={0.45} />
      </mesh>
    </group>
  )
}

export function IndoorPlant({
  position,
  scale = 1,
}: {
  position: [number, number, number]
  scale?: number
}) {
  return (
    <group position={position} scale={scale}>
      {/* Brass-rimmed terracotta planter */}
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.28, 0.2, 0.56, 16]} />
        <meshStandardMaterial color={PALETTE.terracotta} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.54, 0]}>
        <cylinderGeometry args={[0.295, 0.295, 0.06, 16]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Foliage fronds */}
      {Array.from({ length: 7 }, (_, i) => {
        const a = (i / 7) * Math.PI * 2
        const tilt = 0.35 + (i % 2) * 0.22
        return (
          <group key={i} position={[0, 0.58, 0]} rotation={[Math.cos(a) * tilt, a, Math.sin(a) * tilt]}>
            <mesh position={[0, 0.36, 0]} castShadow>
              <coneGeometry args={[0.14, 0.72, 6]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#2f6e3f' : '#43854a'} roughness={0.68} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

export function ChhatriPavilion({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Plinth */}
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.24, 2.3]} />
        <meshStandardMaterial color={PALETTE.warmOchre} roughness={0.65} />
      </mesh>
      {/* 4 slender corner pillars */}
      {[
        [-0.85, -0.85],
        [0.85, -0.85],
        [-0.85, 0.85],
        [0.85, 0.85],
      ].map(([x, z], idx) => (
        <CarvedPillar key={idx} position={[x, 0.24, z]} height={1.75} radius={0.08} />
      ))}
      {/* Overhanging chhajja cornice */}
      <mesh position={[0, 2.02, 0]} castShadow>
        <boxGeometry args={[2.55, 0.14, 2.55]} />
        <meshStandardMaterial color={PALETTE.terracotta} roughness={0.58} />
      </mesh>
      {/* Sandstone dome */}
      <mesh position={[0, 2.15, 0]} castShadow>
        <sphereGeometry args={[0.92, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={PALETTE.sandstone} roughness={0.55} />
      </mesh>
      {/* Gold lotus kalash finial */}
      <mesh position={[0, 3.16, 0]}>
        <coneGeometry args={[0.1, 0.36, 12]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.85} roughness={0.2} />
      </mesh>
      <pointLight position={[0, 1.75, 0]} color="#ffcf88" intensity={0.8} distance={6} decay={2} />
    </group>
  )
}
