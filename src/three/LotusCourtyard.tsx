import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshReflectorMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { IndoorPlant, PALETTE } from './ArchitecturePrimitives'
import { getCourtyardStoneTexture } from './textures'

interface LotusSpec {
  x: number
  z: number
  scale: number
  isWhite: boolean
  padRadius: number
  rot: number
}

const LOTUS_SPECS: LotusSpec[] = [
  { x: -1.15, z: -0.85, scale: 1.05, isWhite: false, padRadius: 0.36, rot: 0.4 },
  { x: 0.95, z: -1.1, scale: 0.92, isWhite: true, padRadius: 0.32, rot: 1.5 },
  { x: -0.45, z: 0.25, scale: 1.15, isWhite: false, padRadius: 0.38, rot: 2.3 },
  { x: 0.65, z: 0.55, scale: 1.0, isWhite: true, padRadius: 0.34, rot: 0.9 },
  { x: -1.25, z: 1.15, scale: 0.88, isWhite: true, padRadius: 0.3, rot: 3.1 },
  { x: 1.35, z: -0.15, scale: 0.96, isWhite: false, padRadius: 0.33, rot: 4.2 },
  { x: 0.1, z: -1.35, scale: 0.85, isWhite: false, padRadius: 0.29, rot: 5.0 },
  { x: 1.2, z: 1.25, scale: 0.9, isWhite: false, padRadius: 0.31, rot: 2.7 },
  { x: -0.15, z: 1.25, scale: 0.95, isWhite: true, padRadius: 0.33, rot: 1.1 },
]

function LotusFlower({ spec, index }: { spec: LotusSpec; index: number }) {
  const ref = useRef<THREE.Group>(null)
  const petalOuter = spec.isWhite ? '#fff7f0' : '#ef7fa5'
  const petalInner = spec.isWhite ? '#ffeaf0' : '#f7b2ca'

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime()
    ref.current.position.y = 0.24 + Math.sin(t * 1.4 + index * 0.9) * 0.008
    ref.current.rotation.z = Math.sin(t * 0.9 + index) * 0.025
  })

  return (
    <group ref={ref} position={[spec.x, 0.24, spec.z]} rotation={[0, spec.rot, 0]} scale={spec.scale}>
      {/* Notched green lily pad */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[spec.padRadius, 24, 0, Math.PI * 1.84]} />
        <meshStandardMaterial
          color={index % 2 === 0 ? '#3b7c46' : '#4f9151'}
          roughness={0.55}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Secondary companion lily pad */}
      <mesh
        position={[spec.padRadius * 0.85, -0.004, spec.padRadius * 0.4]}
        rotation={[-Math.PI / 2, 0, 1.4]}
      >
        <circleGeometry args={[spec.padRadius * 0.62, 18, 0, Math.PI * 1.85]} />
        <meshStandardMaterial color="#346b3e" roughness={0.6} side={THREE.DoubleSide} />
      </mesh>

      {/* Outer ring of 8 lotus petals */}
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2
        return (
          <group key={`o-${i}`} rotation={[0, a, 0]}>
            <mesh position={[0.085, 0.045, 0]} rotation={[0, 0, -0.95]}>
              <sphereGeometry args={[0.068, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
              <meshStandardMaterial color={petalOuter} roughness={0.42} side={THREE.DoubleSide} />
            </mesh>
          </group>
        )
      })}

      {/* Inner ring of 6 upright petals */}
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2 + 0.25
        return (
          <group key={`i-${i}`} rotation={[0, a, 0]}>
            <mesh position={[0.048, 0.068, 0]} rotation={[0, 0, -0.52]}>
              <sphereGeometry args={[0.052, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
              <meshStandardMaterial color={petalInner} roughness={0.38} side={THREE.DoubleSide} />
            </mesh>
          </group>
        )
      })}

      {/* Golden lotus seed pod */}
      <mesh position={[0, 0.072, 0]}>
        <cylinderGeometry args={[0.036, 0.02, 0.045, 12]} />
        <meshStandardMaterial color="#f2c44e" emissive="#4f3505" emissiveIntensity={0.3} roughness={0.45} />
      </mesh>
    </group>
  )
}

function CourtyardLantern({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[0.32, 0.56, 0.32]} />
        <meshStandardMaterial color={PALETTE.warmOchre} roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.16, 0.26, 6]} />
        <meshStandardMaterial color="#ffe2a8" emissive="#ffbe5c" emissiveIntensity={1.6} />
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <coneGeometry args={[0.18, 0.18, 6]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.8} roughness={0.25} />
      </mesh>
      <pointLight position={[0, 0.72, 0]} color="#ffc778" intensity={1.1} distance={6.5} decay={2} />
    </group>
  )
}

export function LotusCourtyard({ isGroundVisible }: { isGroundVisible: boolean }) {
  const stoneTex = useMemo(() => getCourtyardStoneTexture(5, 5), [])

  if (!isGroundVisible) return null

  return (
    <group position={[0, 0, 0]}>
      {/* Decorative inlaid sandstone courtyard paving */}
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <boxGeometry args={[11.0, 0.04, 11.0]} />
        <meshStandardMaterial map={stoneTex} roughness={0.68} />
      </mesh>

      {/* Dark recessed pond basin */}
      <mesh position={[0, 0.09, 0]} receiveShadow>
        <boxGeometry args={[4.25, 0.12, 4.25]} />
        <meshStandardMaterial color="#123031" roughness={0.85} />
      </mesh>

      {/* Reflective water surface */}
      <mesh position={[0, 0.225, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.15, 4.15]} />
        <MeshReflectorMaterial
          blur={[240, 80]}
          resolution={512}
          mixBlur={0.75}
          mixStrength={1.6}
          roughness={0.22}
          depthScale={0.4}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.25}
          color="#1e6f6c"
          metalness={0.35}
          mirror={0.62}
        />
      </mesh>

      {/* Carved pond coping rim */}
      {[
        { pos: [0, 0.19, 2.2] as [number, number, number], size: [4.68, 0.34, 0.28] as [number, number, number] },
        { pos: [0, 0.19, -2.2] as [number, number, number], size: [4.68, 0.34, 0.28] as [number, number, number] },
        { pos: [2.2, 0.19, 0] as [number, number, number], size: [0.28, 0.34, 4.12] as [number, number, number] },
        { pos: [-2.2, 0.19, 0] as [number, number, number], size: [0.28, 0.34, 4.12] as [number, number, number] },
      ].map((rim, i) => (
        <group key={i} position={rim.pos}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={rim.size} />
            <meshStandardMaterial color={PALETTE.warmOchre} roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.18, 0]}>
            <boxGeometry args={[rim.size[0] + 0.04, 0.04, rim.size[2] + 0.04]} />
            <meshStandardMaterial color={PALETTE.brass} metalness={0.7} roughness={0.28} />
          </mesh>
        </group>
      ))}

      {/* Floating pink & white lotus flowers + lily pads */}
      {LOTUS_SPECS.map((spec, idx) => (
        <LotusFlower key={idx} spec={spec} index={idx} />
      ))}

      {/* Subtle warm underwater pond glow */}
      <pointLight position={[0, 0.9, 0]} color="#6ee0d5" intensity={1.3} distance={8} decay={2} />

      {/* Four courtyard corner plants & warm lanterns */}
      <IndoorPlant position={[-3.05, 0.04, -3.05]} scale={1.15} />
      <IndoorPlant position={[3.05, 0.04, -3.05]} scale={1.15} />
      <IndoorPlant position={[-3.05, 0.04, 3.05]} scale={1.1} />
      <IndoorPlant position={[3.05, 0.04, 3.05]} scale={1.1} />

      <CourtyardLantern position={[-2.55, 0.04, -2.55]} />
      <CourtyardLantern position={[2.55, 0.04, -2.55]} />
      <CourtyardLantern position={[-2.55, 0.04, 2.55]} />
      <CourtyardLantern position={[2.55, 0.04, 2.55]} />
    </group>
  )
}
