import { ogSize, renderOgCard } from "@/lib/og-card"

export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return renderOgCard({
    label: "SmartCore Technologies",
    eyebrow: "UK and US",
    title: "Turn repetitive operations into reliable AI workflows.",
  })
}
