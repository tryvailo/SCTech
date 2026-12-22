"use client"

import { useEffect, useRef, useState } from "react"

export interface JobStage {
  title: string
  timing: string
  text: string
  points?: readonly string[]
}

interface JobCardProps {
  stages: readonly JobStage[]
  measures?: readonly string[]
}

type StampState = "still" | "waiting" | "stamped"

/** The project plan as a paper form. Its dates are stamped on when it scrolls into view. */
export function JobCard({ stages, measures }: JobCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<StampState>("still")

  useEffect(() => {
    const card = cardRef.current
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setState((current) => (current === "still" ? "waiting" : current))
          return
        }
        setState("stamped")
        observer.disconnect()
      },
      { threshold: 0.25 },
    )
    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="job-card" ref={cardRef} data-state={state}>
      <ol>
        {stages.map((stage, index) => (
          <li key={stage.title}>
            <h3>{stage.title}</h3>
            <p className="stamp" style={{ "--turn": `${[-5, 3, -3][index % 3]}deg`, "--wait": `${index * 260}ms` } as React.CSSProperties}>
              {stage.timing}
            </p>
            <p>{stage.text}</p>
            {stage.points && (
              <ul>
                {stage.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
      {measures && (
        <p className="measures">
          <strong>What we measure</strong>
          {measures.map((measure) => (
            <span key={measure}>{measure}</span>
          ))}
        </p>
      )}
    </div>
  )
}
