// Each formation answers one question: where does sheet i sit, inside this stage, at this time?
// Units: 1 world unit = 100 CSS pixels on the z = 0 plane, so sheets line up with the page.
import * as THREE from "three"

/** Divisible by the 4 service trays, the 6 guide trays and the 90 days of the leadership plan. */
export const COUNT = 180
export const PAPER = { white: 0xfbfbf8, yellow: 0xf7dc62, pink: 0xf3a5b4, blue: 0x93c5ea } as const

export type FormationName = "loose" | "sorted" | "line" | "fan" | "days" | "done"

export interface Box {
  left: number
  top: number
  w: number
  h: number
  x: number
  y: number
  tint?: THREE.Color
}

export interface Stage extends Box {
  form: FormationName
  /** Scroll position at which this stage is fully composed. */
  at: number
  k: number
  eye: number
  trays: Box[]
  avoid: Box | null
  lift: number[]
}

export interface Slot {
  x: number
  y: number
  z: number
  s: number
  bend: number
  q: THREE.Quaternion
  tint: THREE.Color
}

const paper = [PAPER.white, PAPER.yellow, PAPER.pink, PAPER.blue].map((hex) => new THREE.Color(hex))
const kindTints = [paper[1], paper[0], paper[2], paper[3]]
const X = new THREE.Vector3(1, 0, 0)
const Z = new THREE.Vector3(0, 0, 1)
const TILT = 0.98
const UP = new THREE.Vector3(0, Math.sin(TILT), Math.cos(TILT)) // stacking direction of a tilted pile
const tilt = new THREE.Quaternion().setFromAxisAngle(X, -TILT)
const qa = new THREE.Quaternion()
const e = new THREE.Euler()

export const clamp = (v: number, a = 0, b = 1): number => Math.min(b, Math.max(a, v))
export const smooth = (value: number): number => {
  const v = clamp(value)
  return v * v * (3 - 2 * v)
}

function rand(i: number, k: number): number {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453
  return v - Math.floor(v)
}
export const seeds = Array.from({ length: COUNT }, (_, i) => Array.from({ length: 8 }, (_, k) => rand(i + 1, k + 1)))

/** Printed documents come in four kinds: support, accounts, product, reports. */
export const kindOf = (i: number): number => i % 4

function pile(o: Slot, x: number, y: number, height: number, yaw: number, scale: number): void {
  o.x = x + UP.x * height
  o.y = y + UP.y * height
  o.z = UP.z * height
  o.q.copy(tilt).multiply(qa.setFromAxisAngle(Z, yaw))
  o.s = scale
}

// ---- The review scene: a fan of waiting work and two piles of decided work. ----
export type Place = "fan" | "approved" | "returned"
/** Twelve sheets start on each pile, so both read as piles before the first decision. */
export const startPlace = (i: number): Place => (i % 15 === 7 ? "approved" : i % 15 === 11 ? "returned" : "fan")

const fanScale = (st: Stage): number => Math.min(1.5, st.w * 0.17, st.h * 0.4)

export function fanSheet(o: Slot, i: number, st: Stage, t: number): void {
  const f = i / (COUNT - 1)
  const s = fanScale(st)
  const a = 1.25 - f * 2.5 + Math.sin(t * 0.5) * 0.012
  o.x = st.x - st.w * 0.5 + s * 1.85 - Math.sin(a) * s * 1.02
  o.y = st.y - st.h * 0.24 + Math.cos(a) * s * 1.02
  o.z = f * 0.9
  e.set(0, 0, a)
  o.q.setFromEuler(e)
  o.s = s
  o.bend = 0
  o.tint.copy(paper[Math.floor(f * 3.999)])
}

export function decidedSheet(o: Slot, i: number, st: Stage, place: Place, level: number): void {
  const s = fanScale(st) * 0.82
  const approved = place === "approved"
  const r = seeds[i]
  const x = st.x + st.w * (approved ? 0.17 : 0.41)
  pile(o, x + (approved ? 0 : (r[1] - 0.5) * 0.2), st.y - st.h * 0.2, level * 0.024 * s, approved ? 0.4 : 0.4 + (r[3] - 0.5) * 1.3, s)
  o.bend = approved ? 0 : (r[4] - 0.5) * 0.25
  o.tint.copy(paper[Math.floor((i / (COUNT - 1)) * 3.999)])
}

type Formation = (o: Slot, i: number, st: Stage, t: number) => void

export const formations: Record<FormationName, Formation> = {
  // Loose paper in a draught. It streams around the headline block and never crosses it.
  loose(o, i, st, t) {
    const r = seeds[i]
    const c = st.avoid ?? st
    const turn = (((r[0] + t * (0.006 + 0.005 * r[1])) % 1) + 1) % 1
    const a = 2.02 - turn * 2.75 // from above the headline, over its corner, down its right side
    const far = Math.pow(r[2], 1.35)
    const cos = Math.cos(a)
    const sin = Math.sin(a)
    const z = -0.55 + far * 1.2 + r[5] * 1.6
    const shrink = 1 - z / st.eye // undo perspective so the clearance holds on screen
    o.x = (c.x - c.w / 2 + Math.sign(cos) * Math.sqrt(Math.abs(cos)) * (c.w + 0.75 * st.k + far * 3.4 * st.k * st.k)) * shrink + Math.sin(t * 0.4 + r[3] * 9) * 0.1
    o.y = (c.y - c.h / 2 + Math.sign(sin) * Math.sqrt(Math.abs(sin)) * (c.h + 0.75 * st.k + far * 3.6 * st.k)) * shrink + Math.cos(t * 0.5 + r[4] * 9) * 0.1
    o.z = z
    e.set(r[3] * 6.28 + t * (r[4] - 0.5) * 0.5, r[6] * 6.28 + t * (r[1] - 0.5) * 0.6, r[7] * 6.28)
    o.q.setFromEuler(e)
    o.s = (0.56 + r[6] * 0.16) * st.k
    o.bend = 0.55 * Math.sin(t * 1.3 + r[0] * 6.28)
    o.tint.copy(kindTints[kindOf(i)])
  },

  // One pile per tray on the page. st.lift[n] fans a pile open while its text is hovered or focused.
  sorted(o, i, st) {
    const trays = st.trays.length || 1
    const n = i % trays
    const tray = st.trays[n] ?? st
    const r = seeds[i]
    const level = Math.floor(i / trays)
    const f = level / (COUNT / trays - 1)
    const lift = st.lift[n] ?? 0
    const s = Math.min(1.35, tray.w * 0.5, tray.h * 0.34)
    pile(o, tray.x, tray.y - tray.h * 0.27, level * 0.021 * s + lift * f * s * 1.05, 0.5 + (r[3] - 0.5) * 0.09 + lift * (f - 0.5) * 1.1, s)
    o.bend = lift * 0.1
    o.tint.copy(tray.tint ?? kindTints[n % 4])
  },

  // A messy heap feeds a reader. Most sheets leave squared up, some visit a person first.
  line(o, i, st, t) {
    const r = seeds[i]
    const p = (i / COUNT + t * 0.012) % 1
    const s = Math.min(1.02, st.w * 0.115, st.h * 0.22)
    const inX = st.x - st.w * 0.5 + s * 0.95
    const outX = st.x + st.w * 0.5 - s * 0.95
    const base = st.y - st.h * 0.26
    const high = 76 * 0.021 * s
    const A = 0.42
    const B = 0.58
    if (p < A) {
      const f = p / A
      pile(o, inX + (r[1] - 0.5) * s * 0.55, base + (r[2] - 0.5) * s * 0.3, f * high * 1.15, r[3] * 6.28, s)
      o.bend = (r[4] - 0.5) * 0.35
    } else if (p < B) {
      const f = (p - A) / (B - A)
      const readX = st.x - st.w * 0.06
      const xs = inX + (outX - inX) * f
      const tidy = smooth((xs - readX) / (s * 1.1) + 0.5)
      const over = i % 7 === 3 ? Math.sin(Math.PI * clamp((xs - readX) / (outX - readX))) : 0
      o.x = xs
      o.y = base + high * 0.95 + Math.sin(Math.PI * f) * st.h * 0.07 + (1 - tidy) * (r[2] - 0.5) * st.h * 0.16 + over * st.h * 0.2
      o.z = 0.6 + Math.sin(Math.PI * f) * 0.5
      o.q.setFromEuler(e.set(-0.5, 0.12, r[3] * 6.28))
      o.q.slerp(qa.setFromEuler(e.set(-0.42, -0.2, 0.06)), tidy)
      o.q.slerp(tilt, smooth((f - 0.82) / 0.18))
      o.s = s * (1 + 0.12 * over)
      o.bend = (1 - tidy) * 0.4 * Math.sin(t * 2 + r[0] * 6)
    } else {
      pile(o, outX, base, (1 - (p - B) / (1 - B)) * high, 0, s)
      o.bend = 0
    }
    o.tint.copy(kindTints[kindOf(i)])
  },

  fan: fanSheet,

  // Ninety days, seven rows to a week. Colour marks the stage of the engagement.
  days(o, i, st, t) {
    const d = i % 90
    const second = i >= 90
    const wide = st.w > st.h * 1.25
    const cols = wide ? 13 : 9
    const rows = wide ? 7 : 10
    const col = wide ? Math.floor(d / 7) : d % 9
    const row = wide ? d % 7 : Math.floor(d / 9)
    const cw = st.w / cols
    const ch = st.h / rows
    const sweep = Math.exp(-Math.pow(((t * 9) % 130) - 15 - d, 2) / 18)
    o.x = st.x - st.w / 2 + cw * (col + 0.5) + (second ? 0.03 : 0)
    o.y = st.y + st.h / 2 - ch * (row + 0.5) - (second ? 0.03 : 0)
    o.z = (second ? 0 : 0.05) + sweep * 0.5
    o.q.setFromEuler(e.set(sweep * -0.45, 0, (seeds[i][3] - 0.5) * 0.05))
    o.s = Math.min(cw * 0.86, (ch * 0.86) / 1.414)
    o.bend = sweep * 0.25
    o.tint.copy(d < 28 ? paper[0] : d < 60 ? paper[1] : paper[3])
  },

  // One squared-off stack: the work is done.
  done(o, i, st, t) {
    const s = Math.min(2.1, st.w * 0.36, st.h * 0.44)
    pile(o, st.x - st.w * 0.12, st.y - st.h * 0.3, i * 0.0072 * s, 0.42 + Math.sin(t * 0.25) * 0.02, s)
    o.bend = 0
    o.tint.copy(paper[Math.floor((i / COUNT) * 4)])
  },
}
