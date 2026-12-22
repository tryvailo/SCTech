"use client"

import Link from "next/link"
import { getDesk } from "./desk-store"

export interface Tray {
  title: string
  text: string
  note: string
  colour: string
  href: string
  linkLabel: string
}

interface ServiceTraysProps {
  trays: readonly Tray[]
}

/** The paper scene stacks one pile above each item and fans it open on hover or focus. */
export function ServiceTrays({ trays }: ServiceTraysProps) {
  return (
    <ul className="trays" data-stage="sorted" data-count={trays.length}>
      {trays.map((tray, index) => (
        <li
          key={tray.title}
          className="tray"
          style={{ "--slip": tray.colour } as React.CSSProperties}
          onPointerEnter={() => getDesk()?.openTray(index)}
          onPointerLeave={() => getDesk()?.openTray(-1)}
          onFocus={() => getDesk()?.openTray(index)}
          onBlur={() => getDesk()?.openTray(-1)}
        >
          <div className="tray-stage" data-tray data-tint={tray.colour} />
          <h3>{tray.title}</h3>
          <p>{tray.text}</p>
          <p className="gain">{tray.note}</p>
          <Link href={tray.href} className="tray-link">
            {tray.linkLabel}
          </Link>
        </li>
      ))}
    </ul>
  )
}
