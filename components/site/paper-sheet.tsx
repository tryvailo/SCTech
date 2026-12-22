import type { ReactNode } from "react"

interface PaperSheetProps {
  colour: string
  children: ReactNode
}

/** A document on the desk, with two carbon copies underneath. */
export function PaperSheet({ colour, children }: PaperSheetProps) {
  return (
    <div className="sheet" style={{ "--slip": colour } as React.CSSProperties}>
      <span className="copy copy-back" aria-hidden="true" />
      <span className="copy copy-front" aria-hidden="true" />
      <div className="sheet-paper">{children}</div>
    </div>
  )
}
