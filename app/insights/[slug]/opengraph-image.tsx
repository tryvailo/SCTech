import { ImageResponse } from "next/og"
import { getInsight, insights } from "@/lib/insights"
import { getInsightTopic, insightTopics } from "@/lib/insight-topics"

export const alt = "SmartCore Technologies Insights"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export function generateStaticParams(): Array<{ slug: string }> {
  return [...insights, ...insightTopics].map(({ slug }) => ({ slug }))
}

interface ImageProps {
  params: Promise<{ slug: string }>
}

function getImageCopy(slug: string): { eyebrow: string; title: string } {
  const insight = getInsight(slug)
  if (insight) {
    return { eyebrow: insight.category, title: insight.title }
  }

  const topic = getInsightTopic(slug)
  if (topic) {
    return { eyebrow: "Topic hub", title: topic.title }
  }

  return { eyebrow: "Insights", title: "AI workflow automation and AI enablement" }
}

export default async function Image({ params }: ImageProps) {
  const { slug } = await params
  const { eyebrow, title } = getImageCopy(slug)
  const titleSize = title.length > 70 ? 54 : title.length > 45 ? 62 : 72

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#f8fafc",
          backgroundColor: "#0b0b0d",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -220,
            right: -160,
            width: 520,
            height: 520,
            borderRadius: 520,
            backgroundColor: "rgba(18,117,216,0.55)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -180,
            bottom: -260,
            width: 520,
            height: 520,
            borderRadius: 520,
            backgroundColor: "rgba(225,145,54,0.45)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18, position: "relative" }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 12,
              background: "rgba(255,255,255,0.16)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            S
          </div>
          <div style={{ fontSize: 26, fontWeight: 600 }}>SmartCore Insights</div>
          <div
            style={{
              marginLeft: 12,
              padding: "6px 16px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.25)",
              fontSize: 20,
              color: "rgba(248,250,252,0.8)",
            }}
          >
            {eyebrow}
          </div>
        </div>

        <div style={{ position: "relative", display: "flex", flexDirection: "column" }}>
          <div style={{ maxWidth: 1000, fontSize: titleSize, lineHeight: 1.05, letterSpacing: -1.5 }}>{title}</div>
          <div style={{ marginTop: 28, fontSize: 24, color: "rgba(248,250,252,0.7)" }}>
            smartcoretech.co.uk · AI workflow automation and AI leadership for UK and US teams
          </div>
        </div>
      </div>
    ),
    size,
  )
}
