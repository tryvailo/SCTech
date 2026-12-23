import Link from "next/link"
import { getReadingTime, type Insight } from "@/lib/insights"

interface GuideListProps {
  guides: readonly Insight[]
  detailed?: boolean
}

export function GuideList({ guides, detailed = false }: GuideListProps) {
  return (
    <ul className="guide-list">
      {guides.map((guide) => (
        <li key={guide.slug}>
          <Link href={`/insights/${guide.slug}`}>
            <span>{guide.title}</span>
            {detailed && <small>{guide.seoDescription}</small>}
            {detailed && <small className="guide-time">{getReadingTime(guide)}</small>}
          </Link>
        </li>
      ))}
    </ul>
  )
}
