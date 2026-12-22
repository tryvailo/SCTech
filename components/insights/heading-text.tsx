import { Fragment } from "react"

const LONGEST_KEPT_WORD = 14

/** Keeps short hyphenated words such as "Mid-Sized" on one line in large headings. */
export function HeadingText({ text }: { text: string }) {
  return text.split(/(\S+-\S+)/).map((part, index) =>
    index % 2 === 1 && part.length <= LONGEST_KEPT_WORD ? (
      <span key={index} className="keep">
        {part}
      </span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  )
}
