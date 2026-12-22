import { InlineText } from "@/components/inline-text"
import type { InsightFaq } from "@/lib/insights"

interface FaqListProps {
  items: readonly InsightFaq[]
}

export function FaqList({ items }: FaqListProps) {
  return (
    <div className="faq-list">
      {items.map((item) => (
        <div key={item.question}>
          <h3>{item.question}</h3>
          <p>
            <InlineText text={item.answer} />
          </p>
        </div>
      ))}
    </div>
  )
}
