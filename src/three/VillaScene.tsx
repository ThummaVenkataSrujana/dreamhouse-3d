import { ContactShadows, Environment } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { CameraAndWalkthrough, CameraTargetRequest } from './CameraAndWalkthrough'
import { DreamHouseModel } from './DreamHouseModel'
import { ArchitectureViewMode, NavigationMode, RoomId } from '../types/villa'

interface VillaSceneProps {
  navMode: NavigationMode
  viewMode: ArchitectureViewMode
  showRoof: boolean
  brightLighting: boolean
  doorsOpen: boolean
  cameraRequest: CameraTargetRequest | null
  onPointerLockChange: (locked: boolean) => void
  onCurrentZoneChange: (zone: RoomId) => void
}

export default function VillaScene({
  navMode,
  viewMode,
  showRoof,
  brightLighting,
  doorsOpen,
  cameraRequest,
  onPointerLockChange,
  onCurrentZoneChange,
}: VillaSceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [21, 14, 24], fov: 44, near: 0.1, far: 160 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={['#000000']} />
      <fog attach="fog" args={['#000000', 48, 95]} />

      <ambientLight intensity={brightLighting ? 0.55 : 0.3} />
      <hemisphereLight
        color={brightLighting ? '#fff4e0' : '#b7c7e8'}
        groundColor="#2c1d13"
        intensity={brightLighting ? 0.65 : 0.35}
      />
      <directionalLight
        position={[18, 28, 16]}
        intensity={brightLighting ? 2.15 : 1.05}
        color={brightLighting ? '#fff1da' : '#dbe5ff'}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={2}
        shadow-camera-far={75}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-22}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-16, 14, -14]} intensity={0.45} color="#ffd8ad" />

      <DreamHouseModel viewMode={viewMode} showRoof={showRoof} doorsOpen={doorsOpen} />
      <Environment preset="sunset" environmentIntensity={brightLighting ? 0.42 : 0.25} />
      <ContactShadows position={[0, -0.44, 0]} opacity={0.75} scale={42} blur={2.4} far={12} />

      <CameraAndWalkthrough
        navMode={navMode}
        cameraRequest={cameraRequest}
        onPointerLockChange={onPointerLockChange}
        onCurrentZoneChange={onCurrentZoneChange}
      />
    </Canvas>
  )
}
