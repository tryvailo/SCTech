"use client"

import { useEffect, useRef } from "react"
import { setDesk } from "./desk-store"

/**
 * One fixed canvas behind the page. Elements marked with data-stage tell it where the paper goes.
 * The page is complete without it: if WebGL or the script fails, only the paper is missing.
 */
export function DeskCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false
    let dispose: (() => void) | undefined

    async function boot(target: HTMLCanvasElement) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      const fontFamily = getComputedStyle(document.body).fontFamily.split(",")[0]
      const [{ createDesk }] = await Promise.all([
        import("./scene"),
        Promise.race([document.fonts.load(`700 50px ${fontFamily}`), new Promise((resolve) => setTimeout(resolve, 1500))]),
      ])
      if (cancelled) return
      const desk = createDesk(target, { reduced, fontFamily })
      dispose = desk.dispose
      setDesk(desk)
    }

    boot(canvas).catch((error: unknown) => {
      console.warn("Paper scene unavailable:", error instanceof Error ? error.message : "unknown error")
    })

    return () => {
      cancelled = true
      setDesk(null)
      dispose?.()
    }
  }, [])

  return <canvas ref={canvasRef} className="desk-canvas" aria-hidden="true" />
}
