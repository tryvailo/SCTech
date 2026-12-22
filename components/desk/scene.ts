import * as THREE from "three"
import type { CaseTarget, DeskHandle } from "./desk-store"
import { COUNT, clamp, decidedSheet, formations, kindOf, seeds, smooth, startPlace } from "./formations"
import type { Box, FormationName, Place, Slot, Stage } from "./formations"
import { COLS, ROWS, makeAtlas } from "./papers"

const UNIT = 100
const FOV = 32
/** Paper starts travelling to the next stage at most this many screen heights before it arrives. */
const TRAVEL = 0.95

interface DeskOptions {
  reduced: boolean
  fontFamily: string
}

interface Traveller {
  sheet: number
  phase: "deal" | "hold" | "file"
  t: number
  target: CaseTarget
  onLanded: () => void
}

const slot = (): Slot => ({ x: 0, y: 0, z: 0, s: 1, bend: 0, q: new THREE.Quaternion(), tint: new THREE.Color() })

const BEND = "transformed.z += aBend * (position.x * position.x * 1.6 + position.x * position.y * 0.5);"

function patchBend(shader: THREE.WebGLProgramParametersWithUniforms): void {
  shader.vertexShader = shader.vertexShader
    .replace("#include <common>", "#include <common>\nattribute float aBend;\nattribute vec2 aCell;")
    .replace("#include <begin_vertex>", `vec3 transformed = position;\n${BEND}`)
}

/** Bends each sheet, prints it, gives it a plain back and a darker rim so stacked sheets stay readable. */
function patchPaper(shader: THREE.WebGLProgramParametersWithUniforms): void {
  patchBend(shader)
  shader.vertexShader = shader.vertexShader
    .replace("#include <beginnormal_vertex>", "vec3 objectNormal = normalize(vec3(-aBend * (3.2 * position.x + 0.5 * position.y), -aBend * 0.5 * position.x, 1.0));")
    .replace("#include <uv_vertex>", `#include <uv_vertex>\nvMapUv = (uv + aCell) / vec2(${COLS}.0, ${ROWS}.0);\nvSheet = uv;`)
    .replace("void main() {", "varying vec2 vSheet;\nvoid main() {")
  shader.fragmentShader = shader.fragmentShader.replace("void main() {", "varying vec2 vSheet;\nvoid main() {").replace(
    "#include <map_fragment>",
    `vec4 ink = texture2D(map, vMapUv);
if (!gl_FrontFacing) ink = vec4(0.93, 0.93, 0.93, 1.0);
vec2 rim = min(vSheet, 1.0 - vSheet) * vec2(1.0, 1.414);
ink.rgb *= mix(0.72, 1.0, smoothstep(0.0, 0.018, min(rim.x, rim.y)));
diffuseColor *= ink;`,
  )
}

/** Picks sheets whose colour and printed document match the three sample cases. */
const caseSheets = (["blue", "pink", "yellow"] as const).map((band, n) => {
  const [from, to] = { blue: [0.78, 0.98], pink: [0.54, 0.72], yellow: [0.29, 0.47] }[band]
  const kind = [1, 2, 0][n]
  const found = seeds.findIndex((r, i) => {
    const f = i / (COUNT - 1)
    const firstVersion = r[6] <= 0.5 // invoice, support ticket and product sheet are the first version of each kind
    return f > from && f < to && kindOf(i) === kind && firstVersion && startPlace(i) === "fan"
  })
  return found < 0 ? 100 + n : found
})

export function createDesk(canvas: HTMLCanvasElement, { reduced, fontFamily }: DeskOptions): DeskHandle {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.VSMShadowMap
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100)

  const sun = new THREE.DirectionalLight(0xfff3dc, 1.85)
  sun.castShadow = true
  sun.shadow.mapSize.set(1536, 1536)
  sun.shadow.radius = 7
  sun.shadow.blurSamples = 12
  sun.shadow.bias = -0.0004
  sun.shadow.normalBias = 0.02
  sun.position.set(-4.5, 7.5, 13)
  scene.add(new THREE.HemisphereLight(0xffffff, 0xdddccf, 2), sun, sun.target)

  const wallGeometry = new THREE.PlaneGeometry(80, 80)
  const wallMaterial = new THREE.ShadowMaterial({ color: 0x1f2419, opacity: 0.2, depthWrite: false })
  const wall = new THREE.Mesh(wallGeometry, wallMaterial)
  wall.position.z = -1
  wall.receiveShadow = true
  scene.add(wall)

  const geometry = new THREE.PlaneGeometry(1, 1.414, 8, 8)
  const bends = new THREE.InstancedBufferAttribute(new Float32Array(COUNT), 1).setUsage(THREE.DynamicDrawUsage)
  const cells = new Float32Array(COUNT * 2)
  for (let i = 0; i < COUNT; i += 1) {
    const doc = kindOf(i) * 2 + (seeds[i][6] > 0.5 ? 1 : 0)
    cells.set([doc % COLS, ROWS - 1 - Math.floor(doc / COLS)], i * 2)
  }
  geometry.setAttribute("aBend", bends)
  geometry.setAttribute("aCell", new THREE.InstancedBufferAttribute(cells, 2))
  const map = makeAtlas(renderer.capabilities.getMaxAnisotropy(), fontFamily)
  const material = new THREE.MeshStandardMaterial({ map, side: THREE.DoubleSide, roughness: 0.92 })
  material.onBeforeCompile = patchPaper
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide })
  depth.onBeforeCompile = patchBend
  const sheets = new THREE.InstancedMesh(geometry, material, COUNT)
  sheets.customDepthMaterial = depth
  sheets.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  sheets.castShadow = true
  sheets.receiveShadow = true
  sheets.frustumCulled = false
  const tint = new THREE.Color(1, 1, 1)
  for (let i = 0; i < COUNT; i += 1) sheets.setColorAt(i, tint)
  scene.add(sheets)

  // Stages are measured from the page, so every composition follows the real layout.
  let vw = 1
  let vh = 1
  let stages: Stage[] = []
  const lift = [0, 0, 0, 0, 0, 0]
  let activeTray = -1

  const box = (el: Element, scroll: number): Box => {
    const r = el.getBoundingClientRect()
    const hex = el instanceof HTMLElement ? el.dataset.tint : undefined
    return { left: r.left + r.width / 2, top: r.top + scroll + r.height / 2, w: r.width / UNIT, h: r.height / UNIT, x: 0, y: 0, tint: hex ? new THREE.Color(hex) : undefined }
  }

  function measure(): void {
    vw = document.documentElement.clientWidth
    vh = window.innerHeight
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, vw < 860 ? 1.5 : 1.75))
    renderer.setSize(vw, vh, false)
    camera.aspect = vw / vh
    camera.position.z = vh / UNIT / 2 / Math.tan((FOV * Math.PI) / 360)
    camera.updateProjectionMatrix()
    const half = Math.max(vw, vh) / UNIT / 2 + 1.5
    Object.assign(sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 1, far: 40 })
    sun.shadow.camera.updateProjectionMatrix()
    const scroll = window.scrollY
    const limit = Math.max(1, document.documentElement.scrollHeight - vh)
    let previous = -1
    stages = [...document.querySelectorAll<HTMLElement>("[data-stage]")].map((el) => {
      const base = box(el, scroll)
      const section = el.closest("section") ?? el
      const head = section.getBoundingClientRect().top + scroll + parseFloat(getComputedStyle(section).paddingTop) - 96
      const at = Math.max(previous + 1, clamp(Math.min(base.top - vh * 0.52, head), 0, limit))
      previous = at
      const avoid = document.querySelector("[data-avoid]")
      return {
        ...base,
        form: el.dataset.stage as FormationName,
        at,
        lift,
        k: clamp(vw / 1300, 0.62, 1.15),
        eye: camera.position.z,
        trays: [...el.querySelectorAll("[data-tray]")].map((node) => box(node, scroll)),
        avoid: avoid ? box(avoid, scroll) : null,
      }
    })
  }

  const place = (b: Box, scroll: number): void => {
    b.x = (b.left - vw / 2) / UNIT
    b.y = (vh / 2 - (b.top - scroll)) / UNIT
  }

  function progress(scroll: number): number {
    for (let k = 0; k < stages.length - 1; k += 1) {
      const a = stages[k].at
      const b = stages[k + 1].at
      if (scroll >= b) continue
      const start = Math.max(a + (b - a) * 0.18, b - vh * TRAVEL)
      const end = b - (b - start) * 0.12
      return k + clamp((scroll - start) / Math.max(1, end - start))
    }
    return Math.max(0, stages.length - 1)
  }

  // ---- Review cases ----
  const places: Place[] = Array.from({ length: COUNT }, (_, i) => startPlace(i))
  const levels = new Map<number, number>()
  const pileSize: Record<Exclude<Place, "fan">, number> = { approved: 0, returned: 0 }
  let traveller: Traveller | null = null
  let fanSettled = false

  function putOnPile(i: number, where: Exclude<Place, "fan">): void {
    places[i] = where
    levels.set(i, pileSize[where])
    pileSize[where] += 1
  }
  function resetCases(): void {
    pileSize.approved = 0
    pileSize.returned = 0
    levels.clear()
    traveller = null
    for (let i = 0; i < COUNT; i += 1) {
      const where = startPlace(i)
      places[i] = where
      if (where !== "fan") putOnPile(i, where)
    }
  }
  resetCases()

  function sheetInFan(o: Slot, i: number, st: Stage): void {
    const where = places[i]
    if (where === "fan") formations.fan(o, i, st, clock)
    else decidedSheet(o, i, st, where, levels.get(i) ?? 0)
  }

  const cardSlot = slot()
  const flatten = new THREE.Quaternion()
  function sheetOnCard(target: CaseTarget): Slot {
    const r = target.rect()
    const z = 1.6
    const near = 1 - z / camera.position.z
    cardSlot.x = ((r.left + r.width / 2 - vw / 2) / UNIT) * near
    cardSlot.y = ((vh / 2 - (r.top + r.height / 2)) / UNIT) * near
    cardSlot.z = z
    cardSlot.s = Math.min(r.width * 0.96, r.height / 1.45) / UNIT * near // the sheet hides behind the card once it lands
    cardSlot.bend = 0
    cardSlot.q.copy(flatten)
    return cardSlot
  }

  // Pointer movement works like a draught: it pushes nearby sheets, and springs bring them back.
  const push = new Float32Array(COUNT * 4)
  const pointer = { x: 0, y: 0, vx: 0, vy: 0, seen: false }
  const onMove = (event: PointerEvent): void => {
    if (event.pointerType === "touch") return
    const x = (event.clientX - vw / 2) / UNIT
    const y = (vh / 2 - event.clientY) / UNIT
    if (pointer.seen) {
      pointer.vx += (x - pointer.x) * 0.5
      pointer.vy += (y - pointer.y) * 0.5
    }
    Object.assign(pointer, { x, y, seen: true })
  }

  const A = slot()
  const B = slot()
  const matrix = new THREE.Matrix4()
  const pos = new THREE.Vector3()
  const scale = new THREE.Vector3()
  const spin = new THREE.Quaternion()
  const axis = new THREE.Vector3()
  let shown: number | null = null
  let clock = 3
  let last = 0
  let frame = 0
  let intro = reduced ? 1 : 0
  let blank = false

  const evaluate = (o: Slot, i: number, st: Stage): void => {
    if (st.form === "fan") sheetInFan(o, i, st)
    else formations[st.form](o, i, st, clock)
  }

  /** Moves towards slot `to` along a small arc. */
  function travel(to: Slot, u: number, r: number[], loft: number): void {
    const air = Math.sin(Math.PI * u)
    pos.x += (to.x - pos.x) * u + air * (r[1] - 0.5) * 2.2 * loft
    pos.y += (to.y - pos.y) * u + air * (r[2] - 0.3) * 1.3 * loft
    pos.z += (to.z - pos.z) * u + air * (0.5 + r[4] * 1.5) * loft
    spin.slerp(to.q, u)
    axis.set(r[1] - 0.5, r[2] - 0.5, r[3] - 0.5).normalize()
    spin.multiply(flatten.setFromAxisAngle(axis, air * 1.5 * loft))
    flatten.identity()
  }

  function draw(dt: number): void {
    if (stages.length === 0) return
    const scroll = window.scrollY
    const goal = reduced ? Math.round(progress(scroll)) : progress(scroll)
    shown = shown === null || reduced ? goal : shown + (goal - shown) * (1 - Math.exp(-dt * 6))
    if (Math.abs(goal - shown) < 0.0004) shown = goal
    intro = Math.min(1, intro + dt / 1.7)
    for (let n = 0; n < lift.length; n += 1) lift[n] = reduced ? 0 : lift[n] + ((n === activeTray ? 1 : 0) - lift[n]) * (1 - Math.exp(-dt * 7))

    const k = Math.min(stages.length - 1, Math.floor(shown))
    const next = Math.min(stages.length - 1, k + 1)
    const t = shown - k
    for (const n of [k, next]) {
      place(stages[n], scroll)
      stages[n].trays.forEach((b) => place(b, scroll))
      const { avoid } = stages[n]
      if (avoid) place(avoid, scroll)
    }

    // Nothing to paint while every sheet is off screen, for example behind a long text section.
    const reach = (vh / UNIT) * 0.95
    const near = (st: Stage): boolean => Math.abs(st.y) < reach + st.h / 2
    const idle = t < 0.0005 && !near(stages[k])
    if (idle && blank) return
    blank = idle

    const current = stages[k]
    fanSettled = current.form === "fan" && t < 0.25
    const damp = Math.exp(-dt * 4.2)
    pointer.vx *= Math.exp(-dt * 9)
    pointer.vy *= Math.exp(-dt * 9)

    for (let i = 0; i < COUNT; i += 1) {
      const r = seeds[i]
      evaluate(A, i, current)
      pos.set(A.x, A.y, A.z)
      tint.copy(A.tint)
      spin.copy(A.q)
      let s = A.s
      let bend = A.bend
      if (t > 0.0005 && next !== k) {
        evaluate(B, i, stages[next])
        const u = smooth(t * 1.55 - r[5] * 0.55)
        travel(B, u, r, 1)
        s += (B.s - s) * u
        bend += (B.bend - bend) * u + Math.sin(Math.PI * u) * 0.5 * (r[7] - 0.4)
        tint.lerp(B.tint, u)
      }
      if (intro < 1 && k === 0) {
        const u = smooth(intro * 1.5 - r[5] * 0.5)
        pos.x = pos.x * u + (stages[0].x + (r[1] - 0.5)) * (1 - u)
        pos.y = pos.y * u + (-vh / UNIT / 2 - 1.6) * (1 - u)
        s *= 0.4 + 0.6 * u
      }
      const j = i * 4
      if (!reduced) {
        const dx = pos.x + push[j] - pointer.x
        const dy = pos.y + push[j + 1] - pointer.y
        const close = Math.exp(-(dx * dx + dy * dy) / 1.5)
        push[j + 2] = (push[j + 2] + pointer.vx * close * 50 * dt - push[j] * 26 * dt) * damp
        push[j + 3] = (push[j + 3] + pointer.vy * close * 50 * dt - push[j + 1] * 26 * dt) * damp
        push[j] += push[j + 2] * dt
        push[j + 1] += push[j + 3] * dt
        bend += (push[j] - push[j + 1]) * 0.35
        pos.x += push[j]
        pos.y += push[j + 1]
        pos.z += Math.min(0.6, Math.hypot(push[j], push[j + 1]) * 0.5)
      }
      if (traveller?.sheet === i && current.form === "fan") {
        const card = sheetOnCard(traveller.target)
        const u = traveller.phase === "deal" ? smooth(traveller.t) : traveller.phase === "hold" ? 1 : 1 - smooth(traveller.t)
        travel(card, u, r, 0.45)
        s += (card.s - s) * u
        bend += Math.sin(Math.PI * u) * 0.35
        if (traveller.phase === "hold") s = 0.0001 // the card has taken over
      }
      sheets.setMatrixAt(i, matrix.compose(pos, spin, scale.setScalar(s)))
      sheets.setColorAt(i, tint)
      bends.array[i] = bend
    }

    if (traveller && (traveller.phase !== "deal" || fanSettled)) {
      const active = traveller
      if (active.phase !== "hold") active.t += dt / (active.phase === "deal" ? 0.8 : 0.75)
      if (active.t >= 1) {
        if (active.phase === "deal") {
          active.phase = "hold"
          active.t = 0
          active.onLanded()
        } else if (active.phase === "file") traveller = null
      }
    }

    sheets.instanceMatrix.needsUpdate = true
    if (sheets.instanceColor) sheets.instanceColor.needsUpdate = true
    bends.needsUpdate = true
    renderer.render(scene, camera)
  }

  function tick(now: number): void {
    frame = requestAnimationFrame(tick)
    const dt = Math.min(0.033, (now - last) / 1000 || 0.016)
    last = now
    clock += dt
    draw(dt)
  }
  const start = (): void => {
    if (frame || reduced || document.hidden) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }
  const stop = (): void => {
    cancelAnimationFrame(frame)
    frame = 0
  }
  const still = (): void => {
    if (reduced) requestAnimationFrame(() => draw(0.016))
  }
  const remeasure = (): void => {
    measure()
    blank = false
    still()
  }
  const onVisibility = (): void => (document.hidden ? stop() : start())
  const onLost = (event: Event): void => {
    event.preventDefault()
    stop()
  }

  measure()
  const observer = new ResizeObserver(remeasure)
  observer.observe(document.body)
  window.addEventListener("resize", remeasure)
  window.addEventListener("scroll", still, { passive: true })
  window.addEventListener("pointermove", onMove, { passive: true })
  document.addEventListener("visibilitychange", onVisibility)
  canvas.addEventListener("webglcontextlost", onLost)
  canvas.addEventListener("webglcontextrestored", start)
  start()
  still()

  return {
    openTray: (index) => {
      activeTray = index
    },
    dealCase: (index, target, onLanded) => {
      const sheet = caseSheets[index]
      if (reduced) {
        onLanded()
        return
      }
      traveller = { sheet, phase: "deal", t: 0, target, onLanded }
    },
    fileCase: (approved) => {
      const sheet = traveller?.sheet
      if (sheet === undefined) return
      putOnPile(sheet, approved ? "approved" : "returned")
      if (traveller) Object.assign(traveller, { phase: "file", t: 0 })
      still()
    },
    resetCases: () => {
      resetCases()
      still()
    },
    dispose: () => {
      stop()
      observer.disconnect()
      window.removeEventListener("resize", remeasure)
      window.removeEventListener("scroll", still)
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("visibilitychange", onVisibility)
      canvas.removeEventListener("webglcontextlost", onLost)
      canvas.removeEventListener("webglcontextrestored", start)
      ;[geometry, wallGeometry, material, depth, wallMaterial, map, sheets, renderer].forEach((resource) => resource.dispose())
    },
  }
}
