/** Lets page components talk to the paper scene without re-rendering React. */
export interface CaseTarget {
  /** Screen rectangle of the case card, in CSS pixels. */
  readonly rect: () => DOMRect
}

export interface DeskHandle {
  openTray: (index: number) => void
  /** Pulls the sheet for a case out of the fan and flies it to the card. */
  dealCase: (index: number, target: CaseTarget, onLanded: () => void) => void
  /** Sends the current sheet from the card to one of the two piles. */
  fileCase: (approved: boolean) => void
  resetCases: () => void
  dispose: () => void
}

let handle: DeskHandle | null = null
const waiting = new Set<(desk: DeskHandle) => void>()

export function setDesk(next: DeskHandle | null): void {
  handle = next
  if (next) {
    waiting.forEach((callback) => callback(next))
    waiting.clear()
  }
}

export function getDesk(): DeskHandle | null {
  return handle
}

export function whenDeskReady(callback: (desk: DeskHandle) => void): () => void {
  if (handle) callback(handle)
  else waiting.add(callback)
  return () => waiting.delete(callback)
}
