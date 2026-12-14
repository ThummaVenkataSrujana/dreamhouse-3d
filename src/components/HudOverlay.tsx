import { useState } from 'react'
import {
  Building2,
  Compass,
  DoorOpen,
  Eye,
  Footprints,
  Home,
  Layers,
  LogOut,
  Maximize2,
  Minimize2,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Scissors,
  Sun,
  Moon,
} from 'lucide-react'
import { ROOM_PRESETS } from '../data/villaLayout'
import { ArchitectureViewMode, NavigationMode, RoomId } from '../types/villa'

interface HudOverlayProps {
  navMode: NavigationMode
  viewMode: ArchitectureViewMode
  showRoof: boolean
  brightLighting: boolean
  activeRoom: RoomId
  currentZone: RoomId
  pointerLocked: boolean
  isFullscreen: boolean
  onEnterHouse: () => void
  onExitHouse: () => void
  onToggleNavMode: () => void
  onSelectRoom: (roomId: RoomId) => void
  onSelectViewMode: (mode: ArchitectureViewMode) => void
  onToggleRoof: () => void
  onToggleLighting: () => void
  onResetCamera: () => void
  onToggleFullscreen: () => void
}

export function HudOverlay({
  navMode,
  viewMode,
  showRoof,
  brightLighting,
  activeRoom,
  currentZone,
  pointerLocked,
  isFullscreen,
  onEnterHouse,
  onExitHouse,
  onToggleNavMode,
  onSelectRoom,
  onSelectViewMode,
  onToggleRoof,
  onToggleLighting,
  onResetCamera,
  onToggleFullscreen,
}: HudOverlayProps) {
  const [roomsOpen, setRoomsOpen] = useState(true)

  const activePreset = ROOM_PRESETS.find((r) => r.id === (navMode === 'walkthrough' ? currentZone : activeRoom))

  return (
    <div className="hud-layer" data-walkthrough={navMode === 'walkthrough'}>
      {/* Top Bar */}
      <header className="hud-topbar">
        <div className="brand-block">
          <span className="brand-emblem" aria-hidden="true">✦</span>
          <div>
            <h1 className="brand-title">
              DREAMHOUSE <span>3D</span>
            </h1>
            <p className="brand-subtitle">Lotus Courtyard Villa</p>
          </div>
          <span className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            {navMode === 'walkthrough' ? 'Interior Walkthrough' : `360° ${viewMode.toUpperCase()}`}
          </span>
        </div>

        <div className="top-actions" role="toolbar" aria-label="Primary camera and view actions">
          {navMode === 'orbit' ? (
            <button type="button" className="btn-primary" onClick={onEnterHouse}>
              <DoorOpen size={15} aria-hidden="true" />
              <span>Enter House</span>
            </button>
          ) : (
            <button type="button" className="btn-primary btn-exit" onClick={onExitHouse}>
              <LogOut size={15} aria-hidden="true" />
              <span>Exit to Exterior</span>
            </button>
          )}

          <button
            type="button"
            className="btn-glass"
            aria-pressed={navMode === 'walkthrough'}
            onClick={onToggleNavMode}
          >
            {navMode === 'walkthrough' ? (
              <>
                <Compass size={15} aria-hidden="true" />
                <span>Exterior View</span>
              </>
            ) : (
              <>
                <Footprints size={15} aria-hidden="true" />
                <span>Interior Mode</span>
              </>
            )}
          </button>

          <button type="button" className="btn-glass" onClick={onResetCamera} aria-label="Reset camera position">
            <RotateCcw size={15} aria-hidden="true" />
            <span className="hide-sm">Reset</span>
          </button>

          <button
            type="button"
            className="btn-glass"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            aria-pressed={isFullscreen}
          >
            {isFullscreen ? <Minimize2 size={15} aria-hidden="true" /> : <Maximize2 size={15} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {/* Left Room Selection Panel */}
      <aside className={`room-drawer ${roomsOpen ? 'open' : 'collapsed'}`}>
        <div className="drawer-header">
          <button
            type="button"
            className="drawer-toggle"
            onClick={() => setRoomsOpen((v) => !v)}
            aria-expanded={roomsOpen}
            aria-controls="room-nav-list"
          >
            {roomsOpen ? <PanelLeftClose size={15} aria-hidden="true" /> : <PanelLeftOpen size={15} aria-hidden="true" />}
            <span>Spaces &amp; Rooms</span>
          </button>
        </div>

        {roomsOpen && (
          <nav id="room-nav-list" className="room-nav" aria-label="Room selection">
            <ul className="room-list">
              {ROOM_PRESETS.map((room) => {
                const isSelected =
                  navMode === 'walkthrough' ? currentZone === room.id : activeRoom === room.id
                return (
                  <li key={room.id}>
                    <button
                      type="button"
                      className={`room-item ${isSelected ? 'active' : ''}`}
                      aria-current={isSelected ? 'location' : undefined}
                      onClick={() => onSelectRoom(room.id)}
                    >
                      <span className={`room-tag tag-${room.shortTag.toLowerCase()}`}>{room.shortTag}</span>
                      <span className="room-label">{room.label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}
      </aside>

      {/* Center Reticle + Walkthrough Guide */}
      {navMode === 'walkthrough' && (
        <>
          <div className={`crosshair ${pointerLocked ? 'locked' : ''}`} aria-hidden="true" />
          <div className="walkthrough-banner" role="status" aria-live="polite">
            <div>
              <strong>{activePreset?.label ?? 'Inside Villa'}</strong>
              <span>
                WASD / Arrow keys to walk · Drag mouse (or double-click for Pointer Lock) to look · Walk up the North staircase to reach First Floor &amp; Balconies
              </span>
            </div>
          </div>
        </>
      )}

      {/* Room Caption (Orbit Mode) */}
      {navMode === 'orbit' && activePreset && (
        <div className="scene-caption">
          <span className="caption-tag">{activePreset.shortTag}</span>
          <div>
            <strong>{activePreset.label}</strong>
            <p>{activePreset.description}</p>
          </div>
        </div>
      )}

      {/* Bottom Architecture Viewing Modes Dock */}
      <footer className="hud-bottom">
        <div className="modes-dock" role="toolbar" aria-label="Architecture viewing modes">
          <button
            type="button"
            className={`mode-btn ${viewMode === 'full' && navMode === 'orbit' ? 'active' : ''}`}
            aria-pressed={viewMode === 'full' && navMode === 'orbit'}
            onClick={() => onSelectViewMode('full')}
          >
            <Home size={14} aria-hidden="true" />
            <span>Full House</span>
          </button>

          <button
            type="button"
            className={`mode-btn ${showRoof ? 'active' : ''}`}
            aria-pressed={showRoof}
            onClick={onToggleRoof}
          >
            <Layers size={14} aria-hidden="true" />
            <span>{showRoof ? 'Roof On' : 'Roof Off'}</span>
          </button>

          <button
            type="button"
            className={`mode-btn ${viewMode === 'top' ? 'active' : ''}`}
            aria-pressed={viewMode === 'top'}
            onClick={() => onSelectViewMode('top')}
          >
            <Compass size={14} aria-hidden="true" />
            <span>Top View</span>
          </button>

          <button
            type="button"
            className={`mode-btn ${viewMode === 'ground' ? 'active' : ''}`}
            aria-pressed={viewMode === 'ground'}
            onClick={() => onSelectViewMode('ground')}
          >
            <Building2 size={14} aria-hidden="true" />
            <span>Ground Floor</span>
          </button>

          <button
            type="button"
            className={`mode-btn ${viewMode === 'first' ? 'active' : ''}`}
            aria-pressed={viewMode === 'first'}
            onClick={() => onSelectViewMode('first')}
          >
            <Building2 size={14} aria-hidden="true" />
            <span>First Floor</span>
          </button>

          <button
            type="button"
            className={`mode-btn ${viewMode === 'cutaway' ? 'active' : ''}`}
            aria-pressed={viewMode === 'cutaway'}
            onClick={() => onSelectViewMode('cutaway')}
          >
            <Scissors size={14} aria-hidden="true" />
            <span>Cutaway</span>
          </button>

          <button
            type="button"
            className={`mode-btn ${navMode === 'walkthrough' ? 'active' : ''}`}
            aria-pressed={navMode === 'walkthrough'}
            onClick={onEnterHouse}
          >
            <Eye size={14} aria-hidden="true" />
            <span>Interior Exploration</span>
          </button>

          <button
            type="button"
            className="mode-btn"
            aria-pressed={brightLighting}
            onClick={onToggleLighting}
            aria-label={brightLighting ? 'Switch to evening warm lighting' : 'Switch to daylight illumination'}
          >
            {brightLighting ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
            <span className="hide-sm">{brightLighting ? 'Daylight' : 'Evening'}</span>
          </button>
        </div>
      </footer>
    </div>
  )
}
