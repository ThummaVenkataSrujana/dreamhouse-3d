import { useMemo } from 'react'
import {
  CarvedPillar,
  ChhatriPavilion,
  CuspedArch,
  GlassBalustrade,
  JaliScreen,
  LuxuryWindow,
  MainEntranceDoors,
  PALETTE,
  WallBlock,
} from './ArchitecturePrimitives'
import { FirstFloorInteriors, GroundFloorInteriors } from './Interiors'
import { LotusCourtyard } from './LotusCourtyard'
import { FIRST_FLOOR_Y, FLOOR_HEIGHT, ROOF_Y } from '../data/villaLayout'
import { ArchitectureViewMode } from '../types/villa'
import { getCourtyardStoneTexture } from './textures'

interface DreamHouseModelProps {
  viewMode: ArchitectureViewMode
  showRoof: boolean
  doorsOpen: boolean
}

export function DreamHouseModel({ viewMode, showRoof, doorsOpen }: DreamHouseModelProps) {
  const showGround = viewMode !== 'first'
  const showFirst = viewMode !== 'ground'
  const isCutaway = viewMode === 'cutaway'
  const showRoofGeometry = showRoof && viewMode !== 'ground' && viewMode !== 'first'

  const plinthTex = useMemo(() => getCourtyardStoneTexture(8, 7), [])

  return (
    <group>
      {/* --- Ground Plinth & Grand Entrance Steps --- */}
      <mesh position={[0, -0.22, 0]} receiveShadow>
        <boxGeometry args={[27.2, 0.44, 23.4]} />
        <meshStandardMaterial map={plinthTex} color="#bca183" roughness={0.78} />
      </mesh>
      {/* Front wide grand steps */}
      {[0, 1, 2].map((s) => (
        <mesh key={s} position={[0, -0.34 + s * 0.12, 11.4 - s * 0.55]} receiveShadow castShadow>
          <boxGeometry args={[6.2 - s * 0.35, 0.14, 0.72]} />
          <meshStandardMaterial color={PALETTE.warmOchre} roughness={0.62} />
        </mesh>
      ))}

      {/* ===================================================================== */}
      {/* GROUND FLOOR (y = 0 .. 4.0)                                           */}
      {/* ===================================================================== */}
      {showGround && (
        <group>
          <LotusCourtyard isGroundVisible />

          {/* Perimeter Walls */}
          {/* North Wall (Z = -10) */}
          <WallBlock position={[0, 2.0, -10.0]} size={[24.2, FLOOR_HEIGHT, 0.3]} />
          {/* West Wall (X = -12) */}
          <WallBlock position={[-12.0, 2.0, 0]} size={[0.3, FLOOR_HEIGHT, 20.2]} color="#e9cbb0" />
          {/* East Wall (X = +12) */}
          <WallBlock position={[12.0, 2.0, 0]} size={[0.3, FLOOR_HEIGHT, 20.2]} color="#e9cbb0" />

          {/* South Front Wall (hidden in cutaway so interior opens cleanly) */}
          {!isCutaway && (
            <>
              <WallBlock position={[-7.0, 2.0, 10.0]} size={[10.0, FLOOR_HEIGHT, 0.3]} />
              <WallBlock position={[7.0, 2.0, 10.0]} size={[10.0, FLOOR_HEIGHT, 0.3]} />
              <MainEntranceDoors position={[0, 0, 10.0]} isOpen={doorsOpen} />
            </>
          )}

          {/* Ground Interior Partitions with Real Arched Doorways */}
          {/* West Wing Partition (X = -5.5): gaps at Z[-4.2..-2.0] and Z[4.5..6.8] */}
          <WallBlock position={[-5.5, 2.0, -7.1]} size={[0.26, FLOOR_HEIGHT, 5.8]} />
          <WallBlock position={[-5.5, 2.0, 1.25]} size={[0.26, FLOOR_HEIGHT, 6.5]} />
          {!isCutaway && <WallBlock position={[-5.5, 2.0, 8.4]} size={[0.26, FLOOR_HEIGHT, 3.2]} />}
          <CuspedArch position={[-5.5, 3.05, -3.1]} rotation={[0, Math.PI / 2, 0]} width={2.2} height={0.95} />
          <CuspedArch position={[-5.5, 3.05, 5.65]} rotation={[0, Math.PI / 2, 0]} width={2.3} height={0.95} />

          {/* Divider between Living/Room 1 & Kitchen (Z = +0.5): gap at X[-9.8..-7.4] */}
          <WallBlock position={[-10.9, 2.0, 0.5]} size={[2.2, FLOOR_HEIGHT, 0.24]} />
          <WallBlock position={[-6.45, 2.0, 0.5]} size={[1.9, FLOOR_HEIGHT, 0.24]} />
          <CuspedArch position={[-8.6, 3.05, 0.5]} width={2.4} height={0.95} />

          {/* East Wing Partition (X = +5.5): gaps at Z[-4.2..-2.0] and Z[4.5..6.8] */}
          <WallBlock position={[5.5, 2.0, -7.1]} size={[0.26, FLOOR_HEIGHT, 5.8]} />
          <WallBlock position={[5.5, 2.0, 1.25]} size={[0.26, FLOOR_HEIGHT, 6.5]} />
          {!isCutaway && <WallBlock position={[5.5, 2.0, 8.4]} size={[0.26, FLOOR_HEIGHT, 3.2]} />}
          <CuspedArch position={[5.5, 3.05, -3.1]} rotation={[0, Math.PI / 2, 0]} width={2.2} height={0.95} />
          <CuspedArch position={[5.5, 3.05, 5.65]} rotation={[0, Math.PI / 2, 0]} width={2.3} height={0.95} />

          {/* Courtyard Colonnade Pillars & Cusped Arches */}
          {[
            [-3.5, -3.5],
            [0, -3.5],
            [3.5, -3.5],
            [-3.5, 0],
            [3.5, 0],
            [-3.5, 3.5],
            [0, 3.5],
            [3.5, 3.5],
          ].map(([x, z], idx) => (
            <CarvedPillar key={`cc-${idx}`} position={[x, 0, z]} height={FLOOR_HEIGHT} radius={0.16} />
          ))}
          {/* Courtyard Arches */}
          <CuspedArch position={[-1.75, 3.05, 3.5]} width={3.2} height={0.95} />
          <CuspedArch position={[1.75, 3.05, 3.5]} width={3.2} height={0.95} />
          <CuspedArch position={[-1.75, 3.05, -3.5]} width={3.2} height={0.95} />
          <CuspedArch position={[1.75, 3.05, -3.5]} width={3.2} height={0.95} />
          <CuspedArch position={[-3.5, 3.05, -1.75]} rotation={[0, Math.PI / 2, 0]} width={3.2} height={0.95} />
          <CuspedArch position={[-3.5, 3.05, 1.75]} rotation={[0, Math.PI / 2, 0]} width={3.2} height={0.95} />
          <CuspedArch position={[3.5, 3.05, -1.75]} rotation={[0, Math.PI / 2, 0]} width={3.2} height={0.95} />
          <CuspedArch position={[3.5, 3.05, 1.75]} rotation={[0, Math.PI / 2, 0]} width={3.2} height={0.95} />

          {/* Ground Floor Exterior Decorative Pillars */}
          {[-11.8, -6.2, -2.6, 2.6, 6.2, 11.8].map((x) => (
            <CarvedPillar key={`gfb-${x}`} position={[x, 0, -10.25]} height={FLOOR_HEIGHT} />
          ))}
          {!isCutaway &&
            [-11.8, -6.2, -2.6, 2.6, 6.2, 11.8].map((x) => (
              <CarvedPillar key={`gff-${x}`} position={[x, 0, 10.25]} height={FLOOR_HEIGHT} />
            ))}
          {[-8.0, -2.5, 2.5, 8.0].map((z) => (
            <CarvedPillar key={`gfl-${z}`} position={[-12.25, 0, z]} height={FLOOR_HEIGHT} />
          ))}
          {[-8.0, -2.5, 2.5, 8.0].map((z) => (
            <CarvedPillar key={`gfr-${z}`} position={[12.25, 0, z]} height={FLOOR_HEIGHT} />
          ))}

          {/* Ground Floor Windows & Jali Screens */}
          <LuxuryWindow position={[-12.16, 2.1, 6.4]} rotation={[0, -Math.PI / 2, 0]} width={2.3} />
          <LuxuryWindow position={[-12.16, 2.1, -5.8]} rotation={[0, -Math.PI / 2, 0]} width={2.3} />
          <LuxuryWindow position={[12.16, 2.1, 5.8]} rotation={[0, Math.PI / 2, 0]} width={2.3} />
          <LuxuryWindow position={[12.16, 2.1, -5.8]} rotation={[0, Math.PI / 2, 0]} width={2.3} />
          <LuxuryWindow position={[-8.8, 2.1, -10.16]} rotation={[0, Math.PI, 0]} width={2.2} />
          <LuxuryWindow position={[8.8, 2.1, -10.16]} rotation={[0, Math.PI, 0]} width={2.2} />
          {!isCutaway && (
            <>
              <LuxuryWindow position={[-8.8, 2.1, 10.16]} width={2.4} />
              <LuxuryWindow position={[8.8, 2.1, 10.16]} width={2.4} />
            </>
          )}
          {/* Stair Atrium Carved Jali Lattice Backdrop */}
          <JaliScreen position={[-2.2, 3.6, -9.8]} width={2.0} height={3.4} />
          <JaliScreen position={[2.2, 3.6, -9.8]} width={2.0} height={3.4} />
          <JaliScreen position={[0, 5.2, -9.8]} width={2.2} height={2.4} />

          <GroundFloorInteriors />
        </group>
      )}

      {/* ===================================================================== */}
      {/* FIRST FLOOR (y = 4.3 .. 8.1)                                          */}
      {/* ===================================================================== */}
      {showFirst && (
        <group>
          {/* Segmented First Floor Slab with REAL Courtyard, Foyer & Stairwell Voids */}
          {[
            { pos: [-8.75, 4.15, 0] as [number, number, number], size: [6.5, 0.3, 20.0] as [number, number, number] },
            { pos: [8.75, 4.15, 0] as [number, number, number], size: [6.5, 0.3, 20.0] as [number, number, number] },
            { pos: [-4.5, 4.15, 0] as [number, number, number], size: [2.0, 0.3, 11.0] as [number, number, number] },
            { pos: [4.5, 4.15, 0] as [number, number, number], size: [2.0, 0.3, 11.0] as [number, number, number] },
            { pos: [-4.85, 4.15, -7.75] as [number, number, number], size: [1.3, 0.3, 4.5] as [number, number, number] },
            { pos: [4.85, 4.15, -7.75] as [number, number, number], size: [1.3, 0.3, 4.5] as [number, number, number] },
            { pos: [0, 4.15, -4.5] as [number, number, number], size: [8.4, 0.3, 2.0] as [number, number, number] },
            { pos: [0, 4.15, 4.5] as [number, number, number], size: [7.0, 0.3, 2.0] as [number, number, number] },
          ].map((slab, idx) => (
            <mesh key={`slab-${idx}`} position={slab.pos} castShadow receiveShadow>
              <boxGeometry args={slab.size} />
              <meshStandardMaterial color={PALETTE.warmOchre} roughness={0.62} />
            </mesh>
          ))}

          {/* Upper Glass Corridor Balustrades overlooking Courtyard, Foyer & Stairwell */}
          <GlassBalustrade position={[-3.5, FIRST_FLOOR_Y, 0]} rotation={[0, Math.PI / 2, 0]} length={7.0} />
          <GlassBalustrade position={[3.5, FIRST_FLOOR_Y, 0]} rotation={[0, Math.PI / 2, 0]} length={7.0} />
          <GlassBalustrade position={[0, FIRST_FLOOR_Y, -3.5]} length={7.0} />
          <GlassBalustrade position={[0, FIRST_FLOOR_Y, 3.5]} length={7.0} />
          {/* South Corridor Glass Bridge Overlooking Double-Height Foyer */}
          <GlassBalustrade position={[0, FIRST_FLOOR_Y, 5.5]} length={11.0} />
          {/* North Corridor Railing between Stair Return Landings */}
          <GlassBalustrade position={[0, FIRST_FLOOR_Y, -5.5]} length={3.9} />

          {/* Upper Courtyard Pillars */}
          {[
            [-3.5, -3.5],
            [0, -3.5],
            [3.5, -3.5],
            [-3.5, 0],
            [3.5, 0],
            [-3.5, 3.5],
            [0, 3.5],
            [3.5, 3.5],
          ].map(([x, z], idx) => (
            <CarvedPillar key={`ucc-${idx}`} position={[x, FIRST_FLOOR_Y, z]} height={3.8} radius={0.13} />
          ))}

          {/* First Floor Perimeter Walls */}
          <WallBlock position={[0, FIRST_FLOOR_Y + 1.9, -10.0]} size={[24.2, 3.8, 0.3]} />
          {/* West Wall with Balcony 2 Portal at Z[-6.5..-4.5] */}
          <WallBlock position={[-12.0, FIRST_FLOOR_Y + 1.9, -8.25]} size={[0.3, 3.8, 3.5]} color="#e9cbb0" />
          <WallBlock position={[-12.0, FIRST_FLOOR_Y + 1.9, 2.75]} size={[0.3, 3.8, 14.5]} color="#e9cbb0" />
          <CuspedArch position={[-12.0, FIRST_FLOOR_Y + 2.9, -5.5]} rotation={[0, Math.PI / 2, 0]} width={2.0} height={0.9} />

          {/* East Wall with Balcony 4 Portal at Z[-6.5..-4.5] */}
          <WallBlock position={[12.0, FIRST_FLOOR_Y + 1.9, -8.25]} size={[0.3, 3.8, 3.5]} color="#e9cbb0" />
          <WallBlock position={[12.0, FIRST_FLOOR_Y + 1.9, 2.75]} size={[0.3, 3.8, 14.5]} color="#e9cbb0" />
          <CuspedArch position={[12.0, FIRST_FLOOR_Y + 2.9, -5.5]} rotation={[0, Math.PI / 2, 0]} width={2.0} height={0.9} />

          {/* South First-Floor Front Walls (hidden in cutaway) */}
          {!isCutaway && (
            <>
              {/* Bedroom 1 Front Wall with Balcony 1 Portal at X[-9.5..-7.5] */}
              <WallBlock position={[-10.75, FIRST_FLOOR_Y + 1.9, 10.0]} size={[2.5, 3.8, 0.3]} />
              <WallBlock position={[-6.45, FIRST_FLOOR_Y + 1.9, 10.0]} size={[2.1, 3.8, 0.3]} />
              <CuspedArch position={[-8.5, FIRST_FLOOR_Y + 2.9, 10.0]} width={2.0} height={0.9} />

              {/* Bedroom 3 Front Wall with Balcony 3 Portal at X[7.5..9.5] */}
              <WallBlock position={[6.45, FIRST_FLOOR_Y + 1.9, 10.0]} size={[2.1, 3.8, 0.3]} />
              <WallBlock position={[10.75, FIRST_FLOOR_Y + 1.9, 10.0]} size={[2.5, 3.8, 0.3]} />
              <CuspedArch position={[8.5, FIRST_FLOOR_Y + 2.9, 10.0]} width={2.0} height={0.9} />

              {/* Double-height Foyer Upper Front Facade (above entrance doors) */}
              <WallBlock position={[-3.75, FIRST_FLOOR_Y + 1.9, 10.0]} size={[3.5, 3.8, 0.3]} />
              <WallBlock position={[3.75, FIRST_FLOOR_Y + 1.9, 10.0]} size={[3.5, 3.8, 0.3]} />
              <WallBlock position={[0, FIRST_FLOOR_Y + 3.4, 10.0]} size={[4.2, 0.8, 0.3]} />
            </>
          )}

          {/* First Floor Bedroom Corridor Partitions (with Bedroom Doorways) */}
          {/* West Partition (X = -5.5): gaps at Z[-4.5..-2.5] and Z[2.5..4.5] */}
          <WallBlock position={[-5.5, FIRST_FLOOR_Y + 1.9, -7.25]} size={[0.26, 3.8, 5.5]} />
          <WallBlock position={[-5.5, FIRST_FLOOR_Y + 1.9, 0]} size={[0.26, 3.8, 5.0]} />
          {!isCutaway && <WallBlock position={[-5.5, FIRST_FLOOR_Y + 1.9, 7.25]} size={[0.26, 3.8, 5.5]} />}
          <CuspedArch position={[-5.5, FIRST_FLOOR_Y + 2.9, -3.5]} rotation={[0, Math.PI / 2, 0]} width={2.0} height={0.9} />
          <CuspedArch position={[-5.5, FIRST_FLOOR_Y + 2.9, 3.5]} rotation={[0, Math.PI / 2, 0]} width={2.0} height={0.9} />
          {/* Divider between Bedroom 1 & Bedroom 2 */}
          <WallBlock position={[-8.75, FIRST_FLOOR_Y + 1.9, 0.5]} size={[6.5, 3.8, 0.24]} />

          {/* East Partition (X = +5.5): gaps at Z[-4.5..-2.5] and Z[2.5..4.5] */}
          <WallBlock position={[5.5, FIRST_FLOOR_Y + 1.9, -7.25]} size={[0.26, 3.8, 5.5]} />
          <WallBlock position={[5.5, FIRST_FLOOR_Y + 1.9, 0]} size={[0.26, 3.8, 5.0]} />
          {!isCutaway && <WallBlock position={[5.5, FIRST_FLOOR_Y + 1.9, 7.25]} size={[0.26, 3.8, 5.5]} />}
          <CuspedArch position={[5.5, FIRST_FLOOR_Y + 2.9, -3.5]} rotation={[0, Math.PI / 2, 0]} width={2.0} height={0.9} />
          <CuspedArch position={[5.5, FIRST_FLOOR_Y + 2.9, 3.5]} rotation={[0, Math.PI / 2, 0]} width={2.0} height={0.9} />
          {/* Divider between Bedroom 3 & Bedroom 4 */}
          <WallBlock position={[8.75, FIRST_FLOOR_Y + 1.9, 0.5]} size={[6.5, 3.8, 0.24]} />

          {/* First Floor Exterior Pillars */}
          {[-11.8, -6.2, -2.6, 2.6, 6.2, 11.8].map((x) => (
            <CarvedPillar key={`ffb-${x}`} position={[x, FIRST_FLOOR_Y, -10.25]} height={3.8} />
          ))}
          {!isCutaway &&
            [-11.8, -6.2, -2.6, 2.6, 6.2, 11.8].map((x) => (
              <CarvedPillar key={`fff-${x}`} position={[x, FIRST_FLOOR_Y, 10.25]} height={3.8} />
            ))}
          {[-8.0, -2.5, 2.5, 8.0].map((z) => (
            <CarvedPillar key={`ffl-${z}`} position={[-12.25, FIRST_FLOOR_Y, z]} height={3.8} />
          ))}
          {[-8.0, -2.5, 2.5, 8.0].map((z) => (
            <CarvedPillar key={`ffr-${z}`} position={[12.25, FIRST_FLOOR_Y, z]} height={3.8} />
          ))}

          {/* First Floor Windows */}
          <LuxuryWindow position={[-12.16, FIRST_FLOOR_Y + 1.95, 5.3]} rotation={[0, -Math.PI / 2, 0]} width={2.4} />
          <LuxuryWindow position={[12.16, FIRST_FLOOR_Y + 1.95, 5.3]} rotation={[0, Math.PI / 2, 0]} width={2.4} />
          <LuxuryWindow position={[-8.8, FIRST_FLOOR_Y + 1.95, -10.16]} rotation={[0, Math.PI, 0]} width={2.4} />
          <LuxuryWindow position={[8.8, FIRST_FLOOR_Y + 1.95, -10.16]} rotation={[0, Math.PI, 0]} width={2.4} />
          <LuxuryWindow position={[-12.16, FIRST_FLOOR_Y + 1.95, -1.5]} rotation={[0, -Math.PI / 2, 0]} width={1.9} />
          <LuxuryWindow position={[12.16, FIRST_FLOOR_Y + 1.95, -1.5]} rotation={[0, Math.PI / 2, 0]} width={1.9} />

          <FirstFloorInteriors hideSouthBalconies={isCutaway} />
        </group>
      )}

      {/* ===================================================================== */}
      {/* ROOF, CHHAJJA EAVES & CHHATRI PAVILIONS (Open Center Courtyard!)      */}
      {/* ===================================================================== */}
      {showRoofGeometry && (
        <group>
          {/* North Roof Wing (always shown when roof is on) */}
          <mesh position={[0, ROOF_Y + 0.15, -6.75]} castShadow receiveShadow>
            <boxGeometry args={[24.6, 0.3, 6.5]} />
            <meshStandardMaterial color="#e6ccb0" roughness={0.62} />
          </mesh>
          {/* West Roof Wing */}
          <mesh position={[-7.9, ROOF_Y + 0.15, 0]} castShadow receiveShadow>
            <boxGeometry args={[8.8, 0.3, 7.0]} />
            <meshStandardMaterial color="#e6ccb0" roughness={0.62} />
          </mesh>
          {/* East Roof Wing */}
          <mesh position={[7.9, ROOF_Y + 0.15, 0]} castShadow receiveShadow>
            <boxGeometry args={[8.8, 0.3, 7.0]} />
            <meshStandardMaterial color="#e6ccb0" roughness={0.62} />
          </mesh>
          {/* South Roof Wing (cut away in cutaway mode to expose upper suites & foyer!) */}
          {!isCutaway && (
            <mesh position={[0, ROOF_Y + 0.15, 6.75]} castShadow receiveShadow>
              <boxGeometry args={[24.6, 0.3, 6.5]} />
              <meshStandardMaterial color="#e6ccb0" roughness={0.62} />
            </mesh>
          )}

          {/* Terracotta Chhajja Overhanging Cornices & Parapets */}
          <mesh position={[0, ROOF_Y + 0.36, -10.2]} castShadow>
            <boxGeometry args={[25.4, 0.28, 0.85]} />
            <meshStandardMaterial color={PALETTE.terracotta} roughness={0.55} />
          </mesh>
          <mesh position={[-12.35, ROOF_Y + 0.36, isCutaway ? -3.5 : 0]} castShadow>
            <boxGeometry args={[0.85, 0.28, isCutaway ? 14.0 : 21.2]} />
            <meshStandardMaterial color={PALETTE.terracotta} roughness={0.55} />
          </mesh>
          <mesh position={[12.35, ROOF_Y + 0.36, isCutaway ? -3.5 : 0]} castShadow>
            <boxGeometry args={[0.85, 0.28, isCutaway ? 14.0 : 21.2]} />
            <meshStandardMaterial color={PALETTE.terracotta} roughness={0.55} />
          </mesh>
          {!isCutaway && (
            <mesh position={[0, ROOF_Y + 0.36, 10.2]} castShadow>
              <boxGeometry args={[25.4, 0.28, 0.85]} />
              <meshStandardMaterial color={PALETTE.terracotta} roughness={0.55} />
            </mesh>
          )}

          {/* Courtyard Inner Roof Skylight Parapet Rim (keeps center open to the sky!) */}
          {[
            { pos: [0, ROOF_Y + 0.38, -3.55] as [number, number, number], size: [7.4, 0.32, 0.3] as [number, number, number] },
            { pos: [-3.55, ROOF_Y + 0.38, 0] as [number, number, number], size: [0.3, 0.32, 7.1] as [number, number, number] },
            { pos: [3.55, ROOF_Y + 0.38, 0] as [number, number, number], size: [0.3, 0.32, 7.1] as [number, number, number] },
            ...(!isCutaway
              ? [{ pos: [0, ROOF_Y + 0.38, 3.55] as [number, number, number], size: [7.4, 0.32, 0.3] as [number, number, number] }]
              : []),
          ].map((rim, idx) => (
            <mesh key={`cr-${idx}`} position={rim.pos} castShadow>
              <boxGeometry args={rim.size} />
              <meshStandardMaterial color={PALETTE.brass} metalness={0.68} roughness={0.3} />
            </mesh>
          ))}

          {/* Heritage Rooftop Chhatri Cupola Pavilions */}
          <ChhatriPavilion position={[-10.4, ROOF_Y + 0.3, -8.4]} />
          <ChhatriPavilion position={[10.4, ROOF_Y + 0.3, -8.4]} />
          {!isCutaway && (
            <>
              <ChhatriPavilion position={[-10.4, ROOF_Y + 0.3, 8.4]} />
              <ChhatriPavilion position={[10.4, ROOF_Y + 0.3, 8.4]} />
            </>
          )}
        </group>
      )}
    </group>
  )
}
