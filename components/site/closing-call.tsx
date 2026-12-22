import Link from "next/link"

interface ClosingCallProps {
  title: string
  text: string
  label?: string
}

export function ClosingCall({ title, text, label = "Discuss a workflow" }: ClosingCallProps) {
  return (
    <section className="closing-call">
      <h2>{title}</h2>
      <div>
        <p className="lead">{text}</p>
        <Link className="btn" href="/#contact">
          {label}
        </Link>
      </div>
    </section>
  )
}
