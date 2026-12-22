"use client"

import { useRef, useState, type FormEvent } from "react"

const interests = [
  { value: "automation", label: "Automate a workflow", placeholder: "Which process is slow, manual or hard to scale? Rough volumes help." },
  { value: "leadership", label: "AI leadership", placeholder: "What should the AI lead own, how many days a week, and from when?" },
  { value: "unsure", label: "Not sure yet", placeholder: "What are you trying to improve?" },
] as const

type Interest = (typeof interests)[number]["value"]
type Status = "idle" | "sending" | "sent" | "failed" | "incomplete"

const statusText: Record<Status, string> = {
  idle: "",
  sending: "",
  sent: "Thanks, we'll be in touch soon.",
  failed: "Something went wrong. Please try again in a few minutes.",
  incomplete: "Please check the highlighted fields.",
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [interest, setInterest] = useState<Interest>("automation")
  const [status, setStatus] = useState<Status>("idle")
  const active = interests.find((item) => item.value === interest) ?? interests[0]

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]")]
    fields.forEach((field) => field.setAttribute("aria-invalid", String(!field.checkValidity())))
    const firstInvalid = fields.find((field) => !field.checkValidity())
    if (firstInvalid) {
      setStatus("incomplete")
      firstInvalid.focus()
      return
    }

    setStatus("sending")
    const data = new FormData(form)
    const params = new URLSearchParams(window.location.search)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(data.entries()),
          pageUrl: window.location.href,
          referrer: document.referrer,
          utmSource: params.get("utm_source") || "",
          utmMedium: params.get("utm_medium") || "",
          utmCampaign: params.get("utm_campaign") || "",
          utmTerm: params.get("utm_term") || "",
          utmContent: params.get("utm_content") || "",
        }),
      })
      if (!response.ok) throw new Error(`Contact request failed with HTTP ${response.status}`)
      formRef.current?.reset()
      setInterest("automation")
      setStatus("sent")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <form className="slip" ref={formRef} onSubmit={handleSubmit} noValidate>
      <fieldset>
        <legend>What do you need?</legend>
        {interests.map((item) => (
          <label key={item.value} className="pick">
            <input
              type="radio"
              name="interest"
              value={item.value}
              checked={interest === item.value}
              onChange={() => setInterest(item.value)}
            />
            <span>{item.label}</span>
          </label>
        ))}
      </fieldset>
      <label>
        Name
        <input type="text" name="name" autoComplete="name" required />
      </label>
      <label>
        Work email
        <input type="email" name="email" autoComplete="email" required />
      </label>
      <label>
        Company (optional)
        <input type="text" name="company" autoComplete="organization" />
      </label>
      <label>
        Message
        <textarea name="message" rows={3} required placeholder={active.placeholder} />
      </label>
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Start the conversation"}
      </button>
      <p className="note" role="status" data-bad={status === "failed" || status === "incomplete"}>
        {statusText[status]}
      </p>
      <p className="small">
        By sending this form, you acknowledge that we process your enquiry data to respond to your request. See{" "}
        <a href="/privacy">Privacy Notice</a>.
      </p>
    </form>
  )
}
