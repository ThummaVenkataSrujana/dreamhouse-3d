import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { HudOverlay } from './components/HudOverlay'
import { ROOM_PRESETS } from './data/villaLayout'
import type { CameraTargetRequest } from './three/CameraAndWalkthrough'
import { ArchitectureViewMode, NavigationMode, RoomId } from './types/villa'

const VillaScene = lazy(() => import('./three/VillaScene'))

function LoadingScreen({ label = 'Preparing Lotus Courtyard Villa' }: { label?: string }) {
  return (
    <div className="loader-overlay" role="status" aria-live="polite">
      <div className="loader-card">
        <div className="loader-spinner" aria-hidden="true" />
        <p className="loader-title">DREAMHOUSE 3D</p>
        <p className="loader-sub">{label}</p>
      </div>
    </div>
  )
}

export default function App() {
  const [navMode, setNavMode] = useState<NavigationMode>('orbit')
  const [viewMode, setViewMode] = useState<ArchitectureViewMode>('full')
  const [showRoof, setShowRoof] = useState(true)
  const [brightLighting, setBrightLighting] = useState(true)
  const [doorsOpen, setDoorsOpen] = useState(false)
  const [activeRoom, setActiveRoom] = useState<RoomId>('exterior')
  const [currentZone, setCurrentZone] = useState<RoomId>('exterior')
  const [pointerLocked, setPointerLocked] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [cameraRequest, setCameraRequest] = useState<CameraTargetRequest | null>(null)
  const reqIdRef = useRef(1)

  const issueCamera = useCallback(
    (
      position: [number, number, number],
      target: [number, number, number],
      walkYaw?: number,
      viaPosition?: [number, number, number]
    ) => {
      reqIdRef.current += 1
      setCameraRequest({
        id: reqIdRef.current,
        position,
        target,
        walkYaw,
        viaPosition,
      })
    },
    []
  )

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  const handleEnterHouse = useCallback(() => {
    setNavMode('walkthrough')
    setViewMode('full')
    setShowRoof(true)
    setDoorsOpen(true)
    setActiveRoom('entrance')
    setCurrentZone('entrance')
    issueCamera([0, 1.65, 7.6], [0, 1.65, 0], 0, [0, 1.65, 13.0])
  }, [issueCamera])

  const handleExitHouse = useCallback(() => {
    setNavMode('orbit')
    setDoorsOpen(false)
    setActiveRoom('exterior')
    issueCamera([21, 14, 24], [0, 3.2, 0])
  }, [issueCamera])

  const handleToggleNavMode = useCallback(() => {
    if (navMode === 'walkthrough') {
      handleExitHouse()
    } else {
      handleEnterHouse()
    }
  }, [navMode, handleEnterHouse, handleExitHouse])

  const handleSelectRoom = useCallback(
    (roomId: RoomId) => {
      const preset = ROOM_PRESETS.find((r) => r.id === roomId)
      if (!preset) return

      setActiveRoom(roomId)

      if (navMode === 'walkthrough') {
        setDoorsOpen(true)
        setCurrentZone(roomId)
        issueCamera(preset.walkPos, [0, preset.walkPos[1], 0], preset.walkYaw)
        return
      }

      if (preset.recommendedView) {
        setViewMode(preset.recommendedView)
        if (preset.recommendedView === 'full') {
          setShowRoof(true)
        }
      }
      setDoorsOpen(roomId === 'entrance' || roomId === 'courtyard')
      issueCamera(preset.orbitPos, preset.orbitTarget)
    },
    [navMode, issueCamera]
  )

  const handleSelectViewMode = useCallback(
    (mode: ArchitectureViewMode) => {
      if (navMode === 'walkthrough') {
        setNavMode('orbit')
      }
      setViewMode(mode)

      if (mode === 'top') {
        setShowRoof(false)
        setActiveRoom('courtyard')
        issueCamera([0, 34, 0.05], [0, 1.0, 0])
      } else if (mode === 'ground') {
        setActiveRoom('courtyard')
        issueCamera([16, 12, 18], [0, 1.5, 0])
      } else if (mode === 'first') {
        setActiveRoom('corridor')
        issueCamera([16, 15, 18], [0, 5.2, 0])
      } else if (mode === 'cutaway') {
        setShowRoof(true)
        setDoorsOpen(false)
        setActiveRoom('living')
        issueCamera([3, 10.5, 24], [0, 3.6, 0])
      } else {
        setShowRoof(true)
        setDoorsOpen(false)
        setActiveRoom('exterior')
        issueCamera([21, 14, 24], [0, 3.2, 0])
      }
    },
    [navMode, issueCamera]
  )

  const handleToggleRoof = useCallback(() => {
    setShowRoof((prev) => !prev)
  }, [])

  const handleResetCamera = useCallback(() => {
    if (navMode === 'walkthrough') {
      issueCamera([0, 1.65, 8.2], [0, 1.65, 0], 0)
      setCurrentZone('entrance')
      return
    }
    setViewMode('full')
    setShowRoof(true)
    setDoorsOpen(false)
    setActiveRoom('exterior')
    issueCamera([21, 14, 24], [0, 3.2, 0])
  }, [navMode, issueCamera])

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {})
    } else {
      document.exitFullscreen?.().catch(() => {})
    }
  }, [])

  return (
    <main className="app-shell">
      <div className="canvas-stage">
        <Suspense fallback={<LoadingScreen label="Loading 3D Architectural Environment…" />}>
          <VillaScene
            navMode={navMode}
            viewMode={viewMode}
            showRoof={showRoof}
            brightLighting={brightLighting}
            doorsOpen={doorsOpen}
            cameraRequest={cameraRequest}
            onPointerLockChange={setPointerLocked}
            onCurrentZoneChange={setCurrentZone}
          />
        </Suspense>
      </div>

      <HudOverlay
        navMode={navMode}
        viewMode={viewMode}
        showRoof={showRoof}
        brightLighting={brightLighting}
        activeRoom={activeRoom}
        currentZone={currentZone}
        pointerLocked={pointerLocked}
        isFullscreen={isFullscreen}
        onEnterHouse={handleEnterHouse}
        onExitHouse={handleExitHouse}
        onToggleNavMode={handleToggleNavMode}
        onSelectRoom={handleSelectRoom}
        onSelectViewMode={handleSelectViewMode}
        onToggleRoof={handleToggleRoof}
        onToggleLighting={() => setBrightLighting((v) => !v)}
        onResetCamera={handleResetCamera}
        onToggleFullscreen={handleToggleFullscreen}
      />
    </main>
  )
}
