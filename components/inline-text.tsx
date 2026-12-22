import Link from "next/link"
import { parseInlineLinks } from "@/lib/insights"

interface InlineTextProps {
  text: string
}

/** Renders copy that contains internal links written as [label](/path). */
export function InlineText({ text }: InlineTextProps) {
  return (
    <>
      {parseInlineLinks(text).map((segment, index) =>
        segment.href ? (
          <Link
            key={`${segment.href}-${index}`}
            href={segment.href}
            className="inline-link"
          >
            {segment.text}
          </Link>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </>
  )
}
