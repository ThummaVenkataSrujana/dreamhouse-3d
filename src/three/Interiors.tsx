import { useMemo } from 'react'
import * as THREE from 'three'
import {
  CeilingLight,
  Chandelier,
  GlassBalustrade,
  IndoorPlant,
  PALETTE,
  WallPainting,
} from './ArchitecturePrimitives'
import { FIRST_FLOOR_Y } from '../data/villaLayout'
import { getFoyerMarbleTexture, getWoodTexture } from './textures'

function AreaRug({
  position,
  size,
  color,
  borderColor = PALETTE.brass,
}: {
  position: [number, number, number]
  size: [number, number]
  color: string
  borderColor?: string
}) {
  return (
    <group position={position}>
      <mesh receiveShadow>
        <boxGeometry args={[size[0], 0.02, size[1]]} />
        <meshStandardMaterial color={borderColor} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.005, 0]} receiveShadow>
        <boxGeometry args={[size[0] - 0.35, 0.02, size[1] - 0.35]} />
        <meshStandardMaterial color={color} roughness={0.92} />
      </mesh>
    </group>
  )
}

function BedSuite({
  position,
  rotationY = 0,
  accentColor,
}: {
  position: [number, number, number]
  rotationY?: number
  accentColor: string
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Teak platform frame */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.15, 0.44, 2.35]} />
        <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.55} />
      </mesh>
      {/* Carved headboard */}
      <mesh position={[0, 0.88, -1.08]} castShadow>
        <boxGeometry args={[2.22, 1.35, 0.14]} />
        <meshStandardMaterial color={PALETTE.walnut} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.9, -1.0]} castShadow>
        <boxGeometry args={[1.95, 1.05, 0.06]} />
        <meshStandardMaterial color={accentColor} roughness={0.82} />
      </mesh>
      {/* Mattress */}
      <mesh position={[0, 0.56, 0.05]} castShadow receiveShadow>
        <boxGeometry args={[1.96, 0.3, 2.08]} />
        <meshStandardMaterial color="#f6f0e6" roughness={0.85} />
      </mesh>
      {/* Accent throw blanket */}
      <mesh position={[0, 0.72, 0.52]} castShadow>
        <boxGeometry args={[2.0, 0.06, 0.95]} />
        <meshStandardMaterial color={accentColor} roughness={0.82} />
      </mesh>
      {/* Pillows */}
      {[-0.48, 0.48].map((px) => (
        <mesh key={px} position={[px, 0.78, -0.72]} rotation={[0.25, 0, 0]} castShadow>
          <boxGeometry args={[0.72, 0.16, 0.42]} />
          <meshStandardMaterial color="#fff8ef" roughness={0.8} />
        </mesh>
      ))}
      {/* Matching nightstands & warm lamps */}
      {[-1.38, 1.38].map((nx) => (
        <group key={nx} position={[nx, 0, -0.82]}>
          <mesh position={[0, 0.3, 0]} castShadow>
            <boxGeometry args={[0.52, 0.6, 0.48]} />
            <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.72, 0]}>
            <cylinderGeometry args={[0.05, 0.08, 0.24, 12]} />
            <meshStandardMaterial color={PALETTE.brass} metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.9, 0]}>
            <cylinderGeometry args={[0.14, 0.19, 0.22, 16]} />
            <meshStandardMaterial
              color="#fff0d2"
              emissive="#ffca7a"
              emissiveIntensity={0.9}
              roughness={0.5}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function WardrobeAndVanity({
  position,
  rotationY = 0,
}: {
  position: [number, number, number]
  rotationY?: number
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Teak & brass wardrobe */}
      <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.0, 2.7, 0.62]} />
        <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.52} />
      </mesh>
      {[-0.5, 0.5].map((x) => (
        <mesh key={x} position={[x, 1.35, 0.32]}>
          <boxGeometry args={[0.92, 2.48, 0.03]} />
          <meshStandardMaterial color={PALETTE.walnut} roughness={0.48} />
        </mesh>
      ))}
      {[-0.08, 0.08].map((x) => (
        <mesh key={x} position={[x, 1.32, 0.35]}>
          <cylinderGeometry args={[0.015, 0.015, 0.42, 8]} />
          <meshStandardMaterial color={PALETTE.brass} metalness={0.85} roughness={0.2} />
        </mesh>
      ))}
      {/* Adjacent marble vanity / dressing unit */}
      <group position={[1.75, 0, 0]}>
        <mesh position={[0, 0.44, 0]} castShadow>
          <boxGeometry args={[1.25, 0.88, 0.56]} />
          <meshStandardMaterial color={PALETTE.warmOchre} roughness={0.62} />
        </mesh>
        <mesh position={[0, 0.9, 0]}>
          <boxGeometry args={[1.3, 0.06, 0.6]} />
          <meshStandardMaterial color="#f2ece2" roughness={0.22} />
        </mesh>
        {/* Ceramic basin */}
        <mesh position={[0, 0.96, 0.02]}>
          <cylinderGeometry args={[0.24, 0.18, 0.1, 20]} />
          <meshStandardMaterial color="#ffffff" roughness={0.18} />
        </mesh>
        {/* Brass-framed dressing mirror */}
        <mesh position={[0, 1.68, -0.22]}>
          <boxGeometry args={[0.92, 1.12, 0.04]} />
          <meshStandardMaterial color={PALETTE.brass} metalness={0.82} roughness={0.22} />
        </mesh>
        <mesh position={[0, 1.68, -0.19]}>
          <planeGeometry args={[0.8, 1.0]} />
          <meshStandardMaterial color="#cfe0df" metalness={0.85} roughness={0.1} />
        </mesh>
      </group>
    </group>
  )
}

function PatioSeating({
  position,
  rotationY = 0,
}: {
  position: [number, number, number]
  rotationY?: number
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {[-0.65, 0.65].map((x) => (
        <group key={x} position={[x, 0, 0]} rotation={[0, x < 0 ? 0.3 : -0.3, 0]}>
          <mesh position={[0, 0.24, 0]} castShadow>
            <boxGeometry args={[0.62, 0.42, 0.62]} />
            <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.48, 0.02]}>
            <boxGeometry args={[0.56, 0.1, 0.54]} />
            <meshStandardMaterial color="#efe6d8" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.66, -0.24]}>
            <boxGeometry args={[0.58, 0.44, 0.1]} />
            <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.58} />
          </mesh>
        </group>
      ))}
      {/* Round brass tea table */}
      <mesh position={[0, 0.28, 0.25]} castShadow>
        <cylinderGeometry args={[0.28, 0.16, 0.48, 16]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.75} roughness={0.28} />
      </mesh>
    </group>
  )
}

export function GrandStaircase() {
  const centralSteps = 11
  const returnSteps = 11

  return (
    <group>
      {/* Central lower flight: Z from -5.45 (y=0) to -8.0 (y=2.15) */}
      {Array.from({ length: centralSteps }, (_, i) => {
        const y = ((i + 0.5) / centralSteps) * 2.15
        const z = -5.45 - ((i + 0.5) / centralSteps) * 2.55
        return (
          <group key={`cs-${i}`} position={[0, y, z]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[2.68, 0.19, 0.26]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#efe4d2' : '#e1ceb3'} roughness={0.48} />
            </mesh>
            <mesh position={[0, 0.095, 0.12]}>
              <boxGeometry args={[2.68, 0.02, 0.04]} />
              <meshStandardMaterial color={PALETTE.brass} metalness={0.75} roughness={0.25} />
            </mesh>
          </group>
        )
      })}

      {/* Grand Mid-Landing at Y = 2.15 */}
      <mesh position={[0, 2.05, -8.92]} castShadow receiveShadow>
        <boxGeometry args={[8.1, 0.22, 1.85]} />
        <meshStandardMaterial color="#e8d6be" roughness={0.45} />
      </mesh>

      {/* Left & Right Return Flights: Z from -8.0 (y=2.15) to -5.45 (y=4.3) */}
      {[-2.95, 2.95].map((rx) =>
        Array.from({ length: returnSteps }, (_, i) => {
          const y = 2.15 + ((i + 0.5) / returnSteps) * 2.15
          const z = -8.0 + ((i + 0.5) / returnSteps) * 2.55
          return (
            <group key={`rs-${rx}-${i}`} position={[rx, y, z]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[1.95, 0.19, 0.26]} />
                <meshStandardMaterial color={i % 2 === 0 ? '#efe4d2' : '#e1ceb3'} roughness={0.48} />
              </mesh>
              <mesh position={[0, 0.095, -0.12]}>
                <boxGeometry args={[1.95, 0.02, 0.04]} />
                <meshStandardMaterial color={PALETTE.brass} metalness={0.75} roughness={0.25} />
              </mesh>
            </group>
          )
        })
      )}

      {/* Sloped brass & teak handrails for central flight */}
      {[-1.36, 1.36].map((hx) => (
        <mesh key={hx} position={[hx, 1.65, -6.72]} rotation={[0.7, 0, 0]} castShadow>
          <boxGeometry args={[0.08, 0.08, 3.45]} />
          <meshStandardMaterial color={PALETTE.brass} metalness={0.8} roughness={0.25} />
        </mesh>
      ))}
      {/* Return flight inner handrails */}
      {[-1.96, 1.96].map((hx) => (
        <mesh key={hx} position={[hx, 3.8, -6.72]} rotation={[-0.7, 0, 0]} castShadow>
          <boxGeometry args={[0.08, 0.08, 3.45]} />
          <meshStandardMaterial color={PALETTE.brass} metalness={0.8} roughness={0.25} />
        </mesh>
      ))}

      {/* Back landing balustrade */}
      <GlassBalustrade position={[0, 2.16, -9.75]} length={7.9} height={0.95} />
    </group>
  )
}

export function GroundFloorInteriors() {
  const woodTex = useMemo(() => getWoodTexture(4, 5), [])
  const foyerTex = useMemo(() => getFoyerMarbleTexture(), [])

  return (
    <group>
      {/* --- Hardwood Floors in West & East Wings --- */}
      <mesh position={[-8.75, 0.04, 0]} receiveShadow>
        <boxGeometry args={[6.4, 0.08, 19.7]} />
        <meshStandardMaterial map={woodTex} roughness={0.46} />
      </mesh>
      <mesh position={[8.75, 0.04, 0]} receiveShadow>
        <boxGeometry args={[6.4, 0.08, 19.7]} />
        <meshStandardMaterial map={woodTex} roughness={0.46} />
      </mesh>
      {/* North Verandah & Stairwell Floor */}
      <mesh position={[0, 0.04, -7.7]} receiveShadow>
        <boxGeometry args={[11.1, 0.08, 4.4]} />
        <meshStandardMaterial color="#e6d4bc" roughness={0.5} />
      </mesh>
      {/* Double-Height Entrance Foyer Marble Mandala Floor */}
      <mesh position={[0, 0.045, 6.75]} receiveShadow>
        <boxGeometry args={[10.9, 0.08, 6.4]} />
        <meshStandardMaterial map={foyerTex} roughness={0.32} />
      </mesh>

      {/* --- Grand Double-Height Entrance Foyer --- */}
      <Chandelier position={[0, 7.35, 7.2]} scale={1.55} lightIntensity={2.6} />
      <IndoorPlant position={[-4.6, 0.08, 9.1]} scale={1.2} />
      <IndoorPlant position={[4.6, 0.08, 9.1]} scale={1.2} />
      {/* Foyer console tables */}
      {[-4.4, 4.4].map((x) => (
        <group key={x} position={[x, 0.08, 7.6]}>
          <mesh position={[0, 0.42, 0]} castShadow>
            <boxGeometry args={[0.6, 0.84, 1.5]} />
            <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.48} />
          </mesh>
          <mesh position={[0, 0.92, 0]}>
            <cylinderGeometry args={[0.2, 0.12, 0.16, 16]} />
            <meshStandardMaterial color={PALETTE.brass} metalness={0.82} roughness={0.22} />
          </mesh>
        </group>
      ))}

      {/* --- Living / Room 1 (South-West: X[-12..-5.5], Z[0.5..10]) --- */}
      <AreaRug position={[-9.2, 0.09, 4.4]} size={[4.2, 4.8]} color={PALETTE.peacock} />
      {/* Plush Ivory Sofa */}
      <group position={[-9.5, 0.08, 5.8]}>
        <mesh position={[0, 0.24, 0]} castShadow>
          <boxGeometry args={[2.5, 0.42, 1.0]} />
          <meshStandardMaterial color="#efe7da" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.56, 0.38]} castShadow>
          <boxGeometry args={[2.5, 0.56, 0.24]} />
          <meshStandardMaterial color="#e5dac8" roughness={0.85} />
        </mesh>
        {[-1.15, 1.15].map((ax) => (
          <mesh key={ax} position={[ax, 0.45, 0]} castShadow>
            <boxGeometry args={[0.2, 0.5, 1.0]} />
            <meshStandardMaterial color="#dfd1bc" roughness={0.8} />
          </mesh>
        ))}
        {/* Accent cushions */}
        {[-0.7, 0, 0.7].map((cx, idx) => (
          <mesh key={cx} position={[cx, 0.56, 0.16]} rotation={[-0.2, 0, 0]}>
            <boxGeometry args={[0.38, 0.34, 0.14]} />
            <meshStandardMaterial color={idx === 1 ? PALETTE.brass : '#b85046'} roughness={0.8} />
          </mesh>
        ))}
      </group>
      {/* Teak & Marble Coffee Table */}
      <group position={[-9.3, 0.08, 4.0]}>
        <mesh position={[0, 0.26, 0]} castShadow>
          <boxGeometry args={[1.6, 0.08, 0.9]} />
          <meshStandardMaterial color="#f3ece0" roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.12, 0]} castShadow>
          <boxGeometry args={[1.35, 0.2, 0.65]} />
          <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.5} />
        </mesh>
      </group>
      {/* Media Credenza & Art on West Wall */}
      <mesh position={[-11.3, 0.42, 4.0]} castShadow>
        <boxGeometry args={[0.62, 0.7, 3.0]} />
        <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.52} />
      </mesh>
      <mesh position={[-11.65, 1.75, 4.0]}>
        <boxGeometry args={[0.06, 1.05, 1.85]} />
        <meshStandardMaterial color="#16181c" roughness={0.25} metalness={0.4} />
      </mesh>
      <WallPainting position={[-8.8, 2.2, 9.8]} rotation={[0, Math.PI, 0]} variant={0} />
      <IndoorPlant position={[-11.2, 0.08, 8.8]} />
      <Chandelier position={[-8.8, 3.55, 5.2]} scale={0.95} lightIntensity={1.5} />

      {/* --- Kitchen & Dining Studio (North-West: X[-12..-5.5], Z[-10..0.5]) --- */}
      {/* L-shaped Teak Cabinets & Marble Countertops */}
      <mesh position={[-11.35, 0.52, -6.1]} castShadow receiveShadow>
        <boxGeometry args={[0.85, 0.9, 7.0]} />
        <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.5} />
      </mesh>
      <mesh position={[-11.35, 1.0, -6.1]} castShadow>
        <boxGeometry args={[0.92, 0.07, 7.08]} />
        <meshStandardMaterial color="#f5efe6" roughness={0.2} />
      </mesh>
      <mesh position={[-9.3, 0.52, -9.35]} castShadow receiveShadow>
        <boxGeometry args={[4.6, 0.9, 0.85]} />
        <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.5} />
      </mesh>
      <mesh position={[-9.3, 1.0, -9.35]} castShadow>
        <boxGeometry args={[4.68, 0.07, 0.92]} />
        <meshStandardMaterial color="#f5efe6" roughness={0.2} />
      </mesh>
      {/* Upper Wall Cabinets & Range Hood */}
      <mesh position={[-11.45, 2.55, -7.2]} castShadow>
        <boxGeometry args={[0.55, 1.15, 4.4]} />
        <meshStandardMaterial color={PALETTE.walnut} roughness={0.48} />
      </mesh>
      <mesh position={[-9.3, 2.35, -9.45]} castShadow>
        <coneGeometry args={[0.58, 0.72, 4]} />
        <meshStandardMaterial color={PALETTE.brass} metalness={0.78} roughness={0.28} />
      </mesh>
      {/* Double-Door Refrigerator */}
      <mesh position={[-6.4, 1.15, -9.3]} castShadow>
        <boxGeometry args={[1.05, 2.15, 0.82]} />
        <meshStandardMaterial color="#3c4347" metalness={0.65} roughness={0.28} />
      </mesh>
      {/* Central Marble Kitchen Island + Bar Stools */}
      <mesh position={[-9.1, 0.52, -5.4]} castShadow receiveShadow>
        <boxGeometry args={[1.25, 0.92, 2.15]} />
        <meshStandardMaterial color={PALETTE.peacock} roughness={0.55} />
      </mesh>
      <mesh position={[-9.1, 1.01, -5.4]} castShadow>
        <boxGeometry args={[1.38, 0.08, 2.28]} />
        <meshStandardMaterial color="#f8f4ed" roughness={0.18} />
      </mesh>
      {[-6.1, -5.4, -4.7].map((sz) => (
        <group key={sz} position={[-8.1, 0.08, sz]}>
          <mesh position={[0, 0.34, 0]}>
            <cylinderGeometry args={[0.04, 0.16, 0.64, 12]} />
            <meshStandardMaterial color={PALETTE.brass} metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.68, 0]}>
            <cylinderGeometry args={[0.2, 0.18, 0.1, 16]} />
            <meshStandardMaterial color="#e8dccb" roughness={0.8} />
          </mesh>
        </group>
      ))}
      {/* Teak Dining Table & 4 Chairs */}
      <group position={[-9.1, 0.08, -1.4]}>
        <mesh position={[0, 0.76, 0]} castShadow>
          <boxGeometry args={[2.3, 0.08, 1.25]} />
          <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.42} />
        </mesh>
        {[-0.95, 0.95].map((lx) =>
          [-0.48, 0.48].map((lz) => (
            <mesh key={`${lx}-${lz}`} position={[lx, 0.38, lz]}>
              <cylinderGeometry args={[0.045, 0.04, 0.74, 10]} />
              <meshStandardMaterial color={PALETTE.walnut} roughness={0.5} />
            </mesh>
          ))
        )}
        {[-0.55, 0.55].map((cx) =>
          [-0.82, 0.82].map((cz) => (
            <mesh key={`ch-${cx}-${cz}`} position={[cx, 0.42, cz]} castShadow>
              <boxGeometry args={[0.46, 0.48, 0.46]} />
              <meshStandardMaterial color="#c9785d" roughness={0.78} />
            </mesh>
          ))
        )}
      </group>
      <CeilingLight position={[-9.1, 3.92, -5.4]} intensity={1.4} />
      <CeilingLight position={[-9.1, 3.92, -1.4]} intensity={1.2} />

      {/* --- Room 2: East Heritage Lounge & Library (X[+5.5..+12], Z[-10..+10]) --- */}
      <AreaRug position={[9.4, 0.09, 1.6]} size={[4.2, 5.2]} color="#8b3b34" />
      {/* Carved Diwan Daybed */}
      <group position={[10.0, 0.08, 3.05]}>
        <mesh position={[0, 0.25, 0]} castShadow>
          <boxGeometry args={[2.35, 0.44, 1.1]} />
          <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.52, 0]}>
          <boxGeometry args={[2.2, 0.16, 0.96]} />
          <meshStandardMaterial color="#f0e4d2" roughness={0.82} />
        </mesh>
        {[-0.95, 0.95].map((bx) => (
          <mesh key={bx} position={[bx, 0.68, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.14, 0.84, 16]} />
            <meshStandardMaterial color={PALETTE.peacock} roughness={0.78} />
          </mesh>
        ))}
      </group>
      {/* Brass & Marble Center Table */}
      <mesh position={[9.6, 0.36, 0.25]} castShadow>
        <boxGeometry args={[1.4, 0.48, 0.9]} />
        <meshStandardMaterial color={PALETTE.warmOchre} roughness={0.55} />
      </mesh>
      {/* Floor-to-Ceiling Heritage Library Bookcase */}
      <group position={[11.3, 0.08, -5.5]}>
        <mesh position={[0, 1.45, 0]} castShadow>
          <boxGeometry args={[0.62, 2.9, 3.6]} />
          <meshStandardMaterial color={PALETTE.deepTeak} roughness={0.52} />
        </mesh>
        {[0.55, 1.15, 1.75, 2.35].map((sy) => (
          <mesh key={sy} position={[-0.12, sy, 0]}>
            <boxGeometry args={[0.42, 0.34, 3.2]} />
            <meshStandardMaterial color={sy % 1.2 < 0.7 ? '#a35642' : '#2e6f6a'} roughness={0.75} />
          </mesh>
        ))}
      </group>
      <WallPainting position={[8.8, 2.2, 9.8]} rotation={[0, Math.PI, 0]} variant={1} />
      <WallPainting position={[8.8, 2.2, -9.8]} rotation={[0, 0, 0]} variant={2} />
      <IndoorPlant position={[11.1, 0.08, 8.6]} />
      <IndoorPlant position={[6.5, 0.08, -8.8]} />
      <Chandelier position={[9.2, 3.55, 1.8]} scale={0.95} lightIntensity={1.5} />
      <CeilingLight position={[9.2, 3.92, -5.5]} intensity={1.1} />

      <GrandStaircase />
    </group>
  )
}

export function FirstFloorInteriors({ hideSouthBalconies = false }: { hideSouthBalconies?: boolean }) {
  const woodTex = useMemo(() => getWoodTexture(4, 5), [])

  return (
    <group position={[0, FIRST_FLOOR_Y, 0]}>
      {/* Hardwood flooring in all 4 bedroom suites */}
      <mesh position={[-8.75, 0.03, 0]} receiveShadow>
        <boxGeometry args={[6.4, 0.06, 19.7]} />
        <meshStandardMaterial map={woodTex} roughness={0.46} />
      </mesh>
      <mesh position={[8.75, 0.03, 0]} receiveShadow>
        <boxGeometry args={[6.4, 0.06, 19.7]} />
        <meshStandardMaterial map={woodTex} roughness={0.46} />
      </mesh>

      {/* --- Bedroom 1 (South-West: X[-12..-5.5], Z[0.5..10]) --- */}
      <AreaRug position={[-9.5, 0.07, 5.2]} size={[3.6, 3.8]} color={PALETTE.peacock} />
      <BedSuite position={[-10.4, 0.06, 5.3]} rotationY={Math.PI / 2} accentColor={PALETTE.peacock} />
      <WardrobeAndVanity position={[-7.2, 0.06, 1.0]} />
      <WallPainting position={[-11.82, 2.0, 5.3]} rotation={[0, Math.PI / 2, 0]} variant={0} />
      <IndoorPlant position={[-6.3, 0.06, 8.9]} />
      <Chandelier position={[-8.8, 3.45, 5.4]} scale={0.85} lightIntensity={1.3} />

      {/* --- Bedroom 2 (North-West: X[-12..-5.5], Z[-10..0.5]) --- */}
      <AreaRug position={[-9.5, 0.07, -6.5]} size={[3.6, 3.8]} color="#9d4c40" />
      <BedSuite position={[-10.4, 0.06, -6.7]} rotationY={Math.PI / 2} accentColor="#9d4c40" />
      <WardrobeAndVanity position={[-7.2, 0.06, -9.45]} />
      <WallPainting position={[-11.82, 2.0, -6.7]} rotation={[0, Math.PI / 2, 0]} variant={1} />
      <IndoorPlant position={[-6.3, 0.06, -1.0]} />
      <Chandelier position={[-8.8, 3.45, -5.5]} scale={0.85} lightIntensity={1.3} />

      {/* --- Bedroom 3 (South-East: X[5.5..12], Z[0.5..10]) --- */}
      <AreaRug position={[9.5, 0.07, 5.2]} size={[3.6, 3.8]} color="#8c4e68" />
      <BedSuite position={[10.4, 0.06, 5.3]} rotationY={-Math.PI / 2} accentColor="#8c4e68" />
      <WardrobeAndVanity position={[7.2, 0.06, 1.0]} />
      <WallPainting position={[11.82, 2.0, 5.3]} rotation={[0, -Math.PI / 2, 0]} variant={2} />
      <IndoorPlant position={[6.3, 0.06, 8.9]} />
      <Chandelier position={[8.8, 3.45, 5.4]} scale={0.85} lightIntensity={1.3} />

      {/* --- Bedroom 4 (North-East: X[5.5..12], Z[-10..0.5]) --- */}
      <AreaRug position={[9.5, 0.07, -6.5]} size={[3.6, 3.8]} color="#3a7254" />
      <BedSuite position={[10.4, 0.06, -6.7]} rotationY={-Math.PI / 2} accentColor="#3a7254" />
      <WardrobeAndVanity position={[7.2, 0.06, -9.45]} />
      <WallPainting position={[11.82, 2.0, -6.7]} rotation={[0, -Math.PI / 2, 0]} variant={0} />
      <IndoorPlant position={[6.3, 0.06, -1.0]} />
      <Chandelier position={[8.8, 3.45, -5.5]} scale={0.85} lightIntensity={1.3} />

      {/* --- 4 Private Attached Exterior Balconies --- */}
      {!hideSouthBalconies && (
        <>
          {/* Balcony 1 (South-West) */}
          <group position={[-8.7, 0, 11.1]}>
            <mesh position={[0, -0.1, 0]} castShadow receiveShadow>
              <boxGeometry args={[5.5, 0.22, 2.3]} />
              <meshStandardMaterial color={PALETTE.warmOchre} roughness={0.62} />
            </mesh>
            <GlassBalustrade position={[0, 0, 1.1]} length={5.45} />
            <GlassBalustrade position={[-2.72, 0, 0]} rotation={[0, Math.PI / 2, 0]} length={2.2} />
            <GlassBalustrade position={[2.72, 0, 0]} rotation={[0, Math.PI / 2, 0]} length={2.2} />
            <PatioSeating position={[1.15, 0, -0.1]} rotationY={Math.PI} />
            <IndoorPlant position={[-2.15, 0, 0.55]} scale={0.85} />
          </group>

          {/* Balcony 3 (South-East) */}
          <group position={[8.7, 0, 11.1]}>
            <mesh position={[0, -0.1, 0]} castShadow receiveShadow>
              <boxGeometry args={[5.5, 0.22, 2.3]} />
              <meshStandardMaterial color={PALETTE.warmOchre} roughness={0.62} />
            </mesh>
            <GlassBalustrade position={[0, 0, 1.1]} length={5.45} />
            <GlassBalustrade position={[-2.72, 0, 0]} rotation={[0, Math.PI / 2, 0]} length={2.2} />
            <GlassBalustrade position={[2.72, 0, 0]} rotation={[0, Math.PI / 2, 0]} length={2.2} />
            <PatioSeating position={[-1.15, 0, -0.1]} rotationY={Math.PI} />
            <IndoorPlant position={[2.15, 0, 0.55]} scale={0.85} />
          </group>
        </>
      )}

      {/* Balcony 2 (North-West) */}
      <group position={[-13.1, 0, -5.75]}>
        <mesh position={[0, -0.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.3, 0.22, 6.6]} />
          <meshStandardMaterial color={PALETTE.warmOchre} roughness={0.62} />
        </mesh>
        <GlassBalustrade position={[-1.1, 0, 0]} rotation={[0, Math.PI / 2, 0]} length={6.55} />
        <GlassBalustrade position={[0, 0, -3.25]} length={2.2} />
        <GlassBalustrade position={[0, 0, 3.25]} length={2.2} />
        <PatioSeating position={[0.1, 0, 1.55]} rotationY={-Math.PI / 2} />
        <IndoorPlant position={[-0.55, 0, -2.55]} scale={0.85} />
      </group>

      {/* Balcony 4 (North-East) */}
      <group position={[13.1, 0, -5.75]}>
        <mesh position={[0, -0.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.3, 0.22, 6.6]} />
          <meshStandardMaterial color={PALETTE.warmOchre} roughness={0.62} />
        </mesh>
        <GlassBalustrade position={[1.1, 0, 0]} rotation={[0, Math.PI / 2, 0]} length={6.55} />
        <GlassBalustrade position={[0, 0, -3.25]} length={2.2} />
        <GlassBalustrade position={[0, 0, 3.25]} length={2.2} />
        <PatioSeating position={[-0.1, 0, 1.55]} rotationY={Math.PI / 2} />
        <IndoorPlant position={[0.55, 0, -2.55]} scale={0.85} />
      </group>
    </group>
  )
}
