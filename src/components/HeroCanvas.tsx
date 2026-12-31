import { useEffect, useRef } from 'react'

/**
 * Static isometric architectural blueprint canvas depicting DRS Group's
 * three-layer operating model (no cursor tracking, no floating motion).
 */
export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const iso = (
      x: number,
      y: number,
      z: number,
      ox: number,
      oy: number,
      scale: number
    ): [number, number] => {
      const cos30 = 0.8660254
      const sin30 = 0.5
      return [ox + (x - y) * cos30 * scale, oy + (x + y) * sin30 * scale - z * scale]
    }

    const drawBox = (
      x: number,
      y: number,
      z: number,
      dx: number,
      dy: number,
      dz: number,
      ox: number,
      oy: number,
      scale: number,
      colors: { top: string; left: string; right: string; stroke?: string; lw?: number }
    ) => {
      const p = (px: number, py: number, pz: number) => iso(px, py, pz, ox, oy, scale)
      const t0 = p(x, y, z + dz)
      const t1 = p(x + dx, y, z + dz)
      const t2 = p(x + dx, y + dy, z + dz)
      const t3 = p(x, y + dy, z + dz)
      const b1 = p(x + dx, y, z)
      const b2 = p(x + dx, y + dy, z)
      const b3 = p(x, y + dy, z)

      const stroke = colors.stroke ?? '#14120F'
      const lw = colors.lw ?? 1

      ctx.beginPath()
      ctx.moveTo(t3[0], t3[1])
      ctx.lineTo(t2[0], t2[1])
      ctx.lineTo(b2[0], b2[1])
      ctx.lineTo(b3[0], b3[1])
      ctx.closePath()
      ctx.fillStyle = colors.left
      ctx.fill()
      ctx.strokeStyle = stroke
      ctx.lineWidth = lw
      ctx.lineJoin = 'round'
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(t1[0], t1[1])
      ctx.lineTo(t2[0], t2[1])
      ctx.lineTo(b2[0], b2[1])
      ctx.lineTo(b1[0], b1[1])
      ctx.closePath()
      ctx.fillStyle = colors.right
      ctx.fill()
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(t0[0], t0[1])
      ctx.lineTo(t1[0], t1[1])
      ctx.lineTo(t2[0], t2[1])
      ctx.lineTo(t3[0], t3[1])
      ctx.closePath()
      ctx.fillStyle = colors.top
      ctx.fill()
      ctx.stroke()
    }

    const drawGridOnSlab = (
      x: number,
      y: number,
      z: number,
      size: number,
      steps: number,
      ox: number,
      oy: number,
      scale: number,
      stroke: string
    ) => {
      ctx.strokeStyle = stroke
      ctx.lineWidth = 0.75
      for (let i = 1; i < steps; i++) {
        const d = (size / steps) * i
        const a = iso(x + d, y, z, ox, oy, scale)
        const b = iso(x + d, y + size, z, ox, oy, scale)
        ctx.beginPath()
        ctx.moveTo(a[0], a[1])
        ctx.lineTo(b[0], b[1])
        ctx.stroke()

        const c = iso(x, y + d, z, ox, oy, scale)
        const e = iso(x + size, y + d, z, ox, oy, scale)
        ctx.beginPath()
        ctx.moveTo(c[0], c[1])
        ctx.lineTo(e[0], e[1])
        ctx.stroke()
      }
    }

    const drawCallout = (
      px: number,
      py: number,
      ex: number,
      ey: number,
      label: string,
      sub: string,
      align: 'left' | 'right',
      accent = false
    ) => {
      ctx.save()
      ctx.strokeStyle = accent ? '#B8361A' : 'rgba(20, 18, 15, 0.35)'
      ctx.lineWidth = accent ? 1.2 : 0.9
      ctx.beginPath()
      ctx.moveTo(px, py)
      const elbowX = align === 'right' ? ex - 8 : ex + 8
      ctx.lineTo(elbowX, ey)
      ctx.lineTo(ex, ey)
      ctx.stroke()

      ctx.beginPath()
      ctx.rect(px - 3, py - 3, 6, 6)
      ctx.fillStyle = accent ? '#B8361A' : '#14120F'
      ctx.fill()

      ctx.font = '500 10.5px "DM Mono", monospace'
      const l1w = ctx.measureText(label).width
      ctx.font = '400 10px "DM Mono", monospace'
      const l2w = ctx.measureText(sub).width
      const boxW = Math.max(l1w, l2w) + 10
      const tx = align === 'right' ? ex + 6 : ex - 6
      const bx = align === 'right' ? tx - 5 : tx - boxW + 5

      ctx.fillStyle = 'rgba(232, 233, 229, 0.94)'
      ctx.fillRect(bx, ey - 13, boxW, 28)

      ctx.font = '500 10.5px "DM Mono", monospace'
      ctx.fillStyle = accent ? '#B8361A' : '#14120F'
      ctx.textAlign = align === 'right' ? 'left' : 'right'
      ctx.fillText(label, tx, ey - 2)

      ctx.font = '400 10px "DM Mono", monospace'
      ctx.fillStyle = 'rgba(20, 18, 15, 0.68)'
      ctx.fillText(sub, tx, ey + 11)
      ctx.restore()
    }

    const render = () => {
      const rect = canvas.getBoundingClientRect()
      const width = rect.width
      const height = rect.height
      if (width === 0 || height === 0) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const hasCallouts = width >= 500
      const ox = width * 0.5
      const oy = height * 0.6
      const scale = Math.min(width / (hasCallouts ? 8.2 : 6.4), height / 6.2)

      // Datum circle
      ctx.save()
      ctx.strokeStyle = 'rgba(20, 18, 15, 0.08)'
      ctx.lineWidth = 1
      ctx.setLineDash([4, 6])
      ctx.beginPath()
      ctx.arc(ox, oy - scale * 1.15, scale * 3.05, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([])
      ctx.restore()

      // Soft ground shadow
      const sh = iso(0, 0, -0.78, ox, oy, scale)
      ctx.fillStyle = 'rgba(20, 18, 15, 0.055)'
      ctx.beginPath()
      ctx.ellipse(sh[0], sh[1] + 20, scale * 2.4, scale * 1.08, 0, 0, Math.PI * 2)
      ctx.fill()

      // Layer 01: Pan-India site footprint
      const z1 = -0.3
      drawBox(-1.95, -1.95, z1, 3.9, 3.9, 0.3, ox, oy, scale, {
        top: '#F4F5F2',
        left: '#D9DCD6',
        right: '#E6E8E3',
      })
      drawGridOnSlab(-1.95, -1.95, z1 + 0.305, 3.9, 4, ox, oy, scale, 'rgba(20, 18, 15, 0.12)')

      drawBox(-1.38, -1.35, z1 + 0.3, 0.68, 0.68, 0.34, ox, oy, scale, {
        top: '#E8E9E5',
        left: '#CFD2CC',
        right: '#DCDED9',
      })
      drawBox(0.66, -1.32, z1 + 0.3, 0.6, 0.94, 0.28, ox, oy, scale, {
        top: '#E8E9E5',
        left: '#CFD2CC',
        right: '#DCDED9',
      })
      drawBox(-1.34, 0.72, z1 + 0.3, 0.86, 0.6, 0.22, ox, oy, scale, {
        top: '#E8E9E5',
        left: '#CFD2CC',
        right: '#DCDED9',
      })

      // Vertical spine connector guides
      const z2 = 1.05
      const z3 = 2.4
      const spineCoords: [number, number][] = [
        [-1.78, -1.78],
        [1.78, -1.78],
        [1.78, 1.78],
        [-1.78, 1.78],
      ]
      ctx.save()
      ctx.strokeStyle = 'rgba(20, 18, 15, 0.22)'
      ctx.lineWidth = 0.8
      ctx.setLineDash([3, 4])
      spineCoords.forEach(([sx, sy]) => {
        const b = iso(sx, sy, z1 + 0.3, ox, oy, scale)
        const t = iso(sx, sy, z3, ox, oy, scale)
        ctx.beginPath()
        ctx.moveTo(b[0], b[1])
        ctx.lineTo(t[0], t[1])
        ctx.stroke()
      })
      ctx.setLineDash([])
      ctx.restore()

      // Central terracotta spine
      const coreBottom = iso(0, 0, z1 + 0.3, ox, oy, scale)
      const coreTop = iso(0, 0, z3 + 0.72, ox, oy, scale)
      ctx.strokeStyle = '#B8361A'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(coreBottom[0], coreBottom[1])
      ctx.lineTo(coreTop[0], coreTop[1])
      ctx.stroke()

      // Layer 02: Smart Solutions engineering plane
      drawBox(-1.66, -1.66, z2, 3.32, 3.32, 0.23, ox, oy, scale, {
        top: '#F4F5F2',
        left: '#D9DCD6',
        right: '#E6E8E3',
      })
      drawGridOnSlab(-1.66, -1.66, z2 + 0.235, 3.32, 4, ox, oy, scale, 'rgba(20, 18, 15, 0.1)')

      drawBox(-1.24, -1.18, z2 + 0.23, 0.98, 0.74, 0.56, ox, oy, scale, {
        top: '#F4F5F2',
        left: '#C7CAC3',
        right: '#DCDED9',
      })
      drawBox(-0.98, -0.9, z2 + 0.79, 0.22, 0.22, 0.13, ox, oy, scale, {
        top: '#C94426',
        left: '#8E2A14',
        right: '#B8361A',
        stroke: '#14120F',
        lw: 0.75,
      })

      drawBox(0.32, -1.16, z2 + 0.23, 0.88, 1.38, 0.68, ox, oy, scale, {
        top: '#2A2621',
        left: '#14120F',
        right: '#201C17',
      })
      for (let i = 1; i <= 3; i++) {
        const lStart = iso(1.2, -0.98, z2 + 0.23 + i * 0.16, ox, oy, scale)
        const lEnd = iso(1.2, 0.04, z2 + 0.23 + i * 0.16, ox, oy, scale)
        ctx.strokeStyle = 'rgba(232, 233, 229, 0.35)'
        ctx.lineWidth = 0.75
        ctx.beginPath()
        ctx.moveTo(lStart[0], lStart[1])
        ctx.lineTo(lEnd[0], lEnd[1])
        ctx.stroke()
      }

      // Layer 03: Consultancy and governance slab
      drawBox(-1.3, -1.3, z3, 2.6, 2.6, 0.19, ox, oy, scale, {
        top: '#F4F5F2',
        left: '#D9DCD6',
        right: '#E6E8E3',
      })
      drawGridOnSlab(-1.3, -1.3, z3 + 0.195, 2.6, 3, ox, oy, scale, 'rgba(20, 18, 15, 0.11)')

      drawBox(-0.32, -0.32, z3 + 0.19, 0.64, 0.64, 0.38, ox, oy, scale, {
        top: '#C94426',
        left: '#8E2A14',
        right: '#B8361A',
        stroke: '#14120F',
        lw: 0.95,
      })

      // Dimension baseline
      const cA = iso(-1.95, 1.95, z1, ox, oy, scale)
      const cB = iso(1.95, 1.95, z1, ox, oy, scale)
      ctx.strokeStyle = 'rgba(20, 18, 15, 0.28)'
      ctx.lineWidth = 0.85
      ctx.beginPath()
      ctx.moveTo(cA[0], cA[1] + 16)
      ctx.lineTo(cB[0], cB[1] + 16)
      ctx.stroke()
      ctx.font = '400 10px "DM Mono", monospace'
      ctx.fillStyle = 'rgba(20, 18, 15, 0.56)'
      ctx.textAlign = 'center'
      ctx.fillText('PAN-INDIA: 3 INTEGRATED DIVISIONS', ox, Math.max(cA[1], cB[1]) + 34)

      if (hasCallouts) {
        const rightAnchor = Math.min(width - 132, ox + scale * 2.2)
        const leftAnchor = Math.max(132, ox - scale * 2.2)

        const ptCore = iso(0.32, 0.0, z3 + 0.42, ox, oy, scale)
        drawCallout(
          ptCore[0],
          ptCore[1],
          rightAnchor,
          Math.max(40, ptCore[1] - 28),
          'DRS Core',
          'Consultancy & CSR',
          'right',
          true
        )

        const ptUps = iso(1.18, -0.45, z2 + 0.62, ox, oy, scale)
        drawCallout(
          ptUps[0],
          ptUps[1],
          rightAnchor,
          ptUps[1] + 24,
          'Power & UPS',
          'Backup continuity',
          'right',
          false
        )

        const ptHvac = iso(-1.12, 0.15, z2 + 0.56, ox, oy, scale)
        drawCallout(
          ptHvac[0],
          ptHvac[1],
          leftAnchor,
          Math.max(58, ptHvac[1] - 66),
          'HVAC: 18,000 TR',
          '20-25% optimization',
          'left',
          false
        )

        const ptBase = iso(1.55, 1.55, z1 + 0.25, ox, oy, scale)
        drawCallout(
          ptBase[0],
          ptBase[1],
          rightAnchor,
          Math.min(height - 52, ptBase[1] + 20),
          'Multi-Site Model',
          'Banks & Data Centres',
          'right',
          false
        )
      }
    }

    render()
    window.addEventListener('resize', render)
    return () => {
      window.removeEventListener('resize', render)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-label="Isometric blueprint showing DRS Consultancy, Smart Solutions, and Pan-India infrastructure layers"
      className="w-full h-full block"
    />
  )
}
