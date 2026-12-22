// Eight sample documents drawn once into a texture atlas (4 columns x 2 rows).
// The paper is white here: each sheet gets its colour from an instance tint.
import * as THREE from "three"

type Random = () => number
type Pen = CanvasRenderingContext2D
type DrawDocument = (c: Pen, r: Random) => void

export const COLS = 4
export const ROWS = 2
const W = 512
const H = 724
const INK = "#1b2833"
const SOFT = "#7b888f"
let font = "Arial"

function rng(seed: number): Random {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

function bars(c: Pen, x: number, y: number, widths: number[], gap = 21, h = 7, color = SOFT): void {
  c.fillStyle = color
  widths.forEach((w, i) => c.fillRect(x, y + i * gap, w, h))
}

function title(c: Pen, text: string, ref: string): void {
  c.fillStyle = INK
  c.font = `700 50px ${font}, Arial, sans-serif`
  c.fillText(text, 42, 92)
  c.font = `500 23px ${font}, Arial, sans-serif`
  c.fillStyle = SOFT
  c.fillText(ref, 42, 128)
}

function table(c: Pen, r: Random, y: number, rows: number): void {
  c.fillStyle = INK
  c.fillRect(42, y, 428, 4)
  for (let i = 0; i < rows; i++) {
    const yy = y + 30 + i * 40
    c.fillStyle = SOFT
    c.fillRect(42, yy, 120 + r() * 110, 8)
    c.fillRect(330, yy, 34, 8)
    c.fillStyle = INK
    c.fillRect(412, yy, 58, 8)
    c.fillStyle = "#1b283322"
    c.fillRect(42, yy + 22, 428, 2)
  }
}

const docs: DrawDocument[] = [
  (c, r) => { title(c, "Support ticket", "Where is my order?"); for (let i = 0; i < 3; i++) { const y = 170 + i * 162, x = i % 2 ? 122 : 42; c.fillStyle = "#1b283316"; c.fillRect(x, y, 348, 138); bars(c, x + 20, y + 24, [300, 270 - r() * 60, 290, 120 + r() * 90], 26) } },
  (c, r) => { title(c, "Return request", "Reason: too small"); bars(c, 42, 176, [420, 400, 410, 380, 290], 27); c.strokeStyle = INK; c.lineWidth = 4; for (let i = 0; i < 5; i++) { c.strokeRect(42, 350 + i * 56, 26, 26); c.fillStyle = SOFT; c.fillRect(90, 359 + i * 56, 140 + r() * 180, 8) } c.beginPath(); c.moveTo(47, 474); c.lineTo(54, 484); c.lineTo(72, 456); c.stroke() },
  (c, r) => { title(c, "Invoice", "Supplier copy"); bars(c, 42, 168, [180, 150, 164]); table(c, r, 260, 8); c.fillStyle = INK; c.fillRect(330, 622, 140, 16) },
  (c, r) => { title(c, "Purchase order", "Goods in"); bars(c, 42, 168, [210, 130]); table(c, r, 232, 10) },
  (c, r) => { title(c, "Product sheet", "Trail shoe, black"); c.fillStyle = "#1b28331c"; c.fillRect(42, 160, 428, 236); c.fillStyle = INK; c.beginPath(); c.moveTo(118, 326); c.lineTo(126, 246); c.quadraticCurveTo(168, 270, 206, 238); c.quadraticCurveTo(262, 296, 350, 300); c.quadraticCurveTo(398, 306, 396, 334); c.lineTo(118, 334); c.fill(); table(c, r, 430, 6) },
  (c, r) => { title(c, "Size guide", "EU, UK and US"); c.strokeStyle = "#1b283366"; c.lineWidth = 2; for (let i = 0; i <= 10; i++) { c.beginPath(); c.moveTo(42, 170 + i * 48); c.lineTo(470, 170 + i * 48); c.stroke() } for (let j = 0; j <= 4; j++) { c.beginPath(); c.moveTo(42 + j * 107, 170); c.lineTo(42 + j * 107, 650); c.stroke() } c.fillStyle = INK; for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) c.fillRect(74 + j * 107, 190 + i * 48, 26 + r() * 22, 9) },
  (c, r) => { title(c, "Weekly report", "Operations"); c.fillStyle = INK; for (let i = 0; i < 9; i++) { const h = 50 + r() * 190; c.fillRect(46 + i * 48, 420 - h, 30, h) } c.fillRect(42, 424, 428, 4); bars(c, 42, 470, [420, 390, 410, 400, 220, 0, 410, 380], 24) },
  (c, r) => { title(c, "Stock report", "By warehouse"); c.strokeStyle = INK; c.lineWidth = 7; c.lineJoin = "round"; c.beginPath(); for (let i = 0; i < 10; i += 1) c.lineTo(46 + i * 46, 350 - r() * 150 - i * 6); c.stroke(); c.fillStyle = INK; c.fillRect(42, 390, 428, 4); table(c, r, 430, 6) },
]

export function makeAtlas(maxAnisotropy: number, fontFamily: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas")
  canvas.width = W * COLS
  canvas.height = H * ROWS
  const c = canvas.getContext("2d")
  if (!c) throw new Error("Canvas 2D is not available.")
  font = fontFamily
  const r = rng(77)
  docs.forEach((draw, i) => {
    c.save()
    c.translate((i % COLS) * W, Math.floor(i / COLS) * H)
    c.beginPath(); c.rect(0, 0, W, H); c.clip()
    c.fillStyle = "#fff"
    c.fillRect(0, 0, W, H)
    // Short, faint fibres keep large flat areas from looking like plastic.
    for (let k = 0; k < 900; k++) {
      c.strokeStyle = r() > 0.5 ? "rgba(20,33,43,.035)" : "rgba(255,255,255,.5)"
      const x = r() * W, y = r() * H, a = r() * 6.28, l = 5 + r() * 16
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke()
    }
    draw(c, r)
    c.restore()
  })
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = Math.min(8, maxAnisotropy)
  return tex
}
