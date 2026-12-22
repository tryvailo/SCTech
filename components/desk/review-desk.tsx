"use client"

import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"
import { reviewCases, type ReviewCase } from "@/lib/review-cases"
import { getDesk, whenDeskReady } from "./desk-store"

type Decision = "approved" | "returned"
/** "away": the sheet is still in the air, so the card is hidden until it lands. */
type CardState = "away" | "open" | "decided" | "finished"

const filingTime = 760

export function ReviewDesk() {
  const cardRef = useRef<HTMLDivElement>(null)
  const actionRef = useRef<HTMLButtonElement>(null)
  const startedRef = useRef(false)
  const [index, setIndex] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [state, setState] = useState<CardState>("open")
  const [decision, setDecision] = useState<Decision | null>(null)

  const deal = useCallback((next: number, focus: boolean) => {
    const card = cardRef.current
    const desk = getDesk()
    setDecision(null)
    setIndex(next)
    const land = () => {
      setState("open")
      if (focus) requestAnimationFrame(() => actionRef.current?.focus({ preventScroll: true }))
    }
    if (!card || !desk) {
      land()
      return
    }
    setState("away")
    desk.dealCase(next, { rect: () => card.getBoundingClientRect() }, land)
  }, [])

  // The first document leaves the fan once the visitor reaches this section.
  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    let observer: IntersectionObserver | undefined
    const cancel = whenDeskReady(() => {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting || startedRef.current) return
          startedRef.current = true
          observer?.disconnect()
          deal(0, false)
        },
        { threshold: 0.35 },
      )
      observer.observe(card)
    })
    return () => {
      cancel()
      observer?.disconnect()
    }
  }, [deal])

  const decide = (next: Decision) => {
    setDecision(next)
    setState("decided")
    if ((next === "approved") === reviewCases[index].isCorrect) setCorrect((value) => value + 1)
    requestAnimationFrame(() => actionRef.current?.focus({ preventScroll: true }))
  }

  const advance = () => {
    const desk = getDesk()
    const next = index + 1
    const isLast = next >= reviewCases.length
    desk?.fileCase(decision === "approved")
    if (!isLast) {
      setState(desk ? "away" : "open")
      window.setTimeout(() => deal(next, true), desk ? filingTime : 0)
      return
    }
    setState("away")
    window.setTimeout(() => setState("finished"), desk ? filingTime : 0)
  }

  const restart = () => {
    getDesk()?.resetCases()
    setCorrect(0)
    deal(0, true)
  }

  const item = reviewCases[index]

  return (
    <div className="case-wrap">
      <div className="case" ref={cardRef} data-state={state} style={{ "--slip": item.colour } as React.CSSProperties} aria-live="polite">
        {state === "finished" ? (
          <>
            <p className="case-top">
              <span>Finished</span>
              <span>Sample data</span>
            </p>
            <h3>
              You got {correct} of {reviewCases.length} right
            </h3>
            <p className="verdict">
              Each check was quick because the source sat next to the answer. That is how we design review: people see only
              the cases that break a rule, look unusual or carry real risk.
            </p>
            <div className="actions">
              <Link className="btn" href="/#contact">
                Discuss a workflow
              </Link>
              <button type="button" className="btn btn-line" onClick={restart}>
                Start again
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="case-top">
              <span>{item.kind}</span>
              <span>
                {index + 1} of {reviewCases.length}, sample data
              </span>
            </p>
            <h3>{item.question}</h3>
            <div className="pair">
              <Panel className="source" {...item.source} />
              <Panel className="result" {...item.result} />
            </div>
            <p className="verdict">{decision && `${(decision === "approved") === item.isCorrect ? "Good call." : "Look again."} ${item.reason}`}</p>
            <div className="actions">
              {decision ? (
                <button type="button" ref={actionRef} className="btn" onClick={advance}>
                  {index === reviewCases.length - 1 ? "See the result" : "Next one"}
                </button>
              ) : (
                <>
                  <button type="button" ref={actionRef} className="btn" onClick={() => decide("approved")}>
                    Approve
                  </button>
                  <button type="button" className="btn btn-line" onClick={() => decide("returned")}>
                    Send back
                  </button>
                </>
              )}
            </div>
            {decision && (
              <span className={`stamp stamp-large ${decision === "returned" ? "stamp-stop" : ""}`} aria-hidden="true">
                {decision === "approved" ? "Approved" : "Sent back"}
              </span>
            )}
          </>
        )}
      </div>
    </div>
  )
}

function Panel({ className, title, rows }: ReviewCase["source"] & { className: string }) {
  return (
    <div className={className}>
      <h4>{title}</h4>
      <dl>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
