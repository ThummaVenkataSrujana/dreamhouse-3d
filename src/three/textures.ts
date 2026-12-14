import * as THREE from 'three'

const cache = new Map<string, THREE.CanvasTexture>()

function makeCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  return [canvas, ctx]
}

function finalizeTexture(
  key: string,
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  srgb = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(repeatX, repeatY)
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace
  tex.anisotropy = 4
  tex.needsUpdate = true
  cache.set(key, tex)
  return tex
}

export function getWoodTexture(repeatX = 3, repeatY = 3): THREE.CanvasTexture {
  const key = `wood-${repeatX}-${repeatY}`
  if (cache.has(key)) return cache.get(key)!

  const [canvas, ctx] = makeCanvas(512, 512)
  ctx.fillStyle = '#6c3e24'
  ctx.fillRect(0, 0, 512, 512)

  const plankHeight = 64
  for (let row = 0; row < 8; row++) {
    const y = row * plankHeight
    const shade = (row % 3) * 8 - 8
    ctx.fillStyle = `rgb(${108 + shade}, ${62 + Math.floor(shade * 0.6)}, ${36 + Math.floor(shade * 0.4)})`
    ctx.fillRect(0, y, 512, plankHeight - 2)

    // Wood grain streaks
    for (let i = 0; i < 45; i++) {
      const gy = y + Math.random() * (plankHeight - 4)
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(42, 22, 12, 0.28)' : 'rgba(164, 108, 66, 0.16)'
      ctx.lineWidth = 1 + Math.random() * 1.6
      ctx.beginPath()
      ctx.moveTo(0, gy)
      ctx.bezierCurveTo(170, gy + (Math.random() - 0.5) * 6, 340, gy + (Math.random() - 0.5) * 6, 512, gy)
      ctx.stroke()
    }

    // Plank joints
    ctx.fillStyle = 'rgba(28, 14, 8, 0.55)'
    ctx.fillRect(0, y + plankHeight - 2, 512, 2)
    const offset = (row % 2) * 256 + 110
    ctx.fillRect(offset % 512, y, 2, plankHeight)
  }

  return finalizeTexture(key, canvas, repeatX, repeatY)
}

export function getCourtyardStoneTexture(repeatX = 4, repeatY = 4): THREE.CanvasTexture {
  const key = `stone-${repeatX}-${repeatY}`
  if (cache.has(key)) return cache.get(key)!

  const [canvas, ctx] = makeCanvas(512, 512)
  ctx.fillStyle = '#d8be9a'
  ctx.fillRect(0, 0, 512, 512)

  const size = 128
  for (let gx = 0; gx < 4; gx++) {
    for (let gy = 0; gy < 4; gy++) {
      const x = gx * size
      const y = gy * size
      const delta = ((gx + gy) % 2 === 0 ? 6 : -6) + ((gx * 3 + gy) % 5) * 2
      ctx.fillStyle = `rgb(${216 + delta}, ${188 + delta}, ${152 + delta})`
      ctx.fillRect(x + 3, y + 3, size - 6, size - 6)

      // Subtle mineral flecks
      for (let s = 0; s < 35; s++) {
        ctx.fillStyle = s % 2 === 0 ? 'rgba(130, 96, 64, 0.12)' : 'rgba(255, 244, 226, 0.18)'
        ctx.fillRect(x + 6 + Math.random() * (size - 12), y + 6 + Math.random() * (size - 12), 3, 2)
      }

      // Corner brass/terracotta diamond inlay
      ctx.strokeStyle = 'rgba(168, 120, 68, 0.35)'
      ctx.lineWidth = 2
      ctx.strokeRect(x + 12, y + 12, size - 24, size - 24)
    }
  }

  return finalizeTexture(key, canvas, repeatX, repeatY)
}

export function getWallTexture(baseHex = '#efe0cb', repeatX = 2, repeatY = 2): THREE.CanvasTexture {
  const key = `wall-${baseHex}-${repeatX}-${repeatY}`
  if (cache.has(key)) return cache.get(key)!

  const [canvas, ctx] = makeCanvas(256, 256)
  ctx.fillStyle = baseHex
  ctx.fillRect(0, 0, 256, 256)

  for (let i = 0; i < 420; i++) {
    const x = Math.random() * 256
    const y = Math.random() * 256
    const r = 4 + Math.random() * 16
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 248, 236, 0.06)' : 'rgba(140, 98, 66, 0.05)'
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }

  return finalizeTexture(key, canvas, repeatX, repeatY)
}

export function getFoyerMarbleTexture(): THREE.CanvasTexture {
  const key = 'foyer-marble'
  if (cache.has(key)) return cache.get(key)!

  const [canvas, ctx] = makeCanvas(512, 512)
  ctx.fillStyle = '#efe5d6'
  ctx.fillRect(0, 0, 512, 512)

  // Soft marble veining
  for (let i = 0; i < 18; i++) {
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(188, 160, 126, 0.25)' : 'rgba(255, 255, 255, 0.45)'
    ctx.lineWidth = 1.5 + Math.random() * 2
    ctx.beginPath()
    ctx.moveTo(Math.random() * 512, 0)
    ctx.bezierCurveTo(
      Math.random() * 512,
      170,
      Math.random() * 512,
      340,
      Math.random() * 512,
      512
    )
    ctx.stroke()
  }

  // Central gold & terracotta mandala medallion
  ctx.save()
  ctx.translate(256, 256)
  ctx.strokeStyle = '#c4964c'
  ctx.lineWidth = 5
  ctx.beginPath()
  ctx.arc(0, 0, 195, 0, Math.PI * 2)
  ctx.stroke()

  ctx.strokeStyle = '#9c4c3a'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.arc(0, 0, 172, 0, Math.PI * 2)
  ctx.stroke()

  for (let i = 0; i < 12; i++) {
    ctx.save()
    ctx.rotate((i * Math.PI) / 6)
    ctx.fillStyle = i % 2 === 0 ? 'rgba(196, 150, 76, 0.6)' : 'rgba(42, 114, 108, 0.55)'
    ctx.beginPath()
    ctx.moveTo(0, -34)
    ctx.quadraticCurveTo(38, -95, 0, -162)
    ctx.quadraticCurveTo(-38, -95, 0, -34)
    ctx.fill()
    ctx.restore()
  }

  ctx.fillStyle = '#d4a857'
  ctx.beginPath()
  ctx.arc(0, 0, 26, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  return finalizeTexture(key, canvas, 1, 1)
}

export function getJaliTexture(): THREE.CanvasTexture {
  const key = 'jali-alpha'
  if (cache.has(key)) return cache.get(key)!

  const [canvas, ctx] = makeCanvas(256, 256)
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, 256, 256)

  const cell = 64
  ctx.fillStyle = '#000000'
  for (let gx = 0; gx < 4; gx++) {
    for (let gy = 0; gy < 4; gy++) {
      const cx = gx * cell + cell / 2
      const cy = gy * cell + cell / 2
      // Cutout diamond + 4 petal holes
      ctx.beginPath()
      ctx.moveTo(cx, cy - 18)
      ctx.lineTo(cx + 18, cy)
      ctx.lineTo(cx, cy + 18)
      ctx.lineTo(cx - 18, cy)
      ctx.closePath()
      ctx.fill()

      ctx.beginPath()
      ctx.arc(cx - 22, cy - 22, 6, 0, Math.PI * 2)
      ctx.arc(cx + 22, cy - 22, 6, 0, Math.PI * 2)
      ctx.arc(cx - 22, cy + 22, 6, 0, Math.PI * 2)
      ctx.arc(cx + 22, cy + 22, 6, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  return finalizeTexture(key, canvas, 3, 3, false)
}

export function getPaintingTexture(variant: 0 | 1 | 2): THREE.CanvasTexture {
  const key = `painting-${variant}`
  if (cache.has(key)) return cache.get(key)!

  const [canvas, ctx] = makeCanvas(256, 256)

  if (variant === 0) {
    // Peacock teal with golden lotus
    const grad = ctx.createLinearGradient(0, 0, 0, 256)
    grad.addColorStop(0, '#164b4b')
    grad.addColorStop(1, '#296e67')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 256, 256)

    ctx.strokeStyle = '#e5bd73'
    ctx.lineWidth = 4
    ctx.strokeRect(16, 16, 224, 224)

    ctx.translate(128, 148)
    for (let i = -3; i <= 3; i++) {
      ctx.save()
      ctx.rotate(i * 0.28)
      ctx.fillStyle = i === 0 ? '#f6b3c6' : '#e887a7'
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.quadraticCurveTo(28, -55, 0, -96)
      ctx.quadraticCurveTo(-28, -55, 0, 0)
      ctx.fill()
      ctx.restore()
    }
    ctx.fillStyle = '#f3d07a'
    ctx.beginPath()
    ctx.arc(0, -108, 12, 0, Math.PI * 2)
    ctx.fill()
  } else if (variant === 1) {
    // Terracotta arch & sunset palace silhouette
    const grad = ctx.createLinearGradient(0, 0, 0, 256)
    grad.addColorStop(0, '#c86a4b')
    grad.addColorStop(0.65, '#ebae72')
    grad.addColorStop(1, '#4c261d')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 256, 256)

    ctx.fillStyle = '#fff0cb'
    ctx.beginPath()
    ctx.arc(128, 108, 46, 0, Math.PI * 2)
    ctx.fill()

    // Palace dome silhouette
    ctx.fillStyle = '#331a15'
    ctx.fillRect(36, 165, 184, 72)
    ctx.beginPath()
    ctx.arc(128, 165, 38, Math.PI, 0)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(64, 175, 20, Math.PI, 0)
    ctx.arc(192, 175, 20, Math.PI, 0)
    ctx.fill()
  } else {
    // Ivory & gold sunburst mandala
    ctx.fillStyle = '#241a18'
    ctx.fillRect(0, 0, 256, 256)
    ctx.translate(128, 128)
    for (let r = 96; r >= 24; r -= 24) {
      ctx.strokeStyle = r % 48 === 0 ? '#dfb36a' : '#b86852'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.arc(0, 0, r, 0, Math.PI * 2)
      ctx.stroke()
    }
    for (let i = 0; i < 16; i++) {
      ctx.save()
      ctx.rotate((i * Math.PI) / 8)
      ctx.fillStyle = i % 2 === 0 ? '#e5be78' : '#3a847c'
      ctx.beginPath()
      ctx.moveTo(0, -24)
      ctx.lineTo(12, -88)
      ctx.lineTo(-12, -88)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }
  }

  return finalizeTexture(key, canvas, 1, 1)
}
