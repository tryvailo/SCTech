import { renderOgCard } from "@/lib/og-card"

export const alt = "SmartCore AI workflow automation services"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function Image() {
  return renderOgCard({
    label: "SmartCore",
    eyebrow: "Audit, pilot, run",
    title: "AI workflow automation services for operations teams",
  })
}
