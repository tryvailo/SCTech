"use client"

import Link from "next/link"
import { getDesk } from "@/components/desk/desk-store"

interface TopicTray {
  slug: string
  title: string
  text: string
  count: number
  colour: string
}

interface TopicTraysProps {
  topics: readonly TopicTray[]
}

export function TopicTrays({ topics }: TopicTraysProps) {
  return (
    <ul className="trays trays-topics" data-stage="sorted">
      {topics.map((topic, index) => (
        <li key={topic.slug} style={{ "--slip": topic.colour } as React.CSSProperties}>
          <Link
            href={`/insights/${topic.slug}`}
            className="tray"
            onPointerEnter={() => getDesk()?.openTray(index)}
            onPointerLeave={() => getDesk()?.openTray(-1)}
            onFocus={() => getDesk()?.openTray(index)}
            onBlur={() => getDesk()?.openTray(-1)}
          >
            <span className="tray-stage" data-tray data-tint={topic.colour} />
            <h3>{topic.title}</h3>
            <p>{topic.text}</p>
            <p className="gain">{topic.count} guides</p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
