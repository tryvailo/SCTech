import { getInsight, insights } from "@/lib/insights"
import { getInsightTopic, getPrimaryTopicForInsight, insightTopics } from "@/lib/insight-topics"
import { renderOgCard } from "@/lib/og-card"
import { getTopicColour } from "@/lib/topic-colours"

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

  const topicSlug = getInsightTopic(slug)?.slug ?? getPrimaryTopicForInsight(slug)?.slug

  return renderOgCard({ label: "SmartCore Insights", eyebrow, title, colour: getTopicColour(topicSlug) })
}
