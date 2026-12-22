/** Each area of work keeps one paper colour across the whole site. */
export const topicColours: Record<string, string> = {
  "document-processing-automation": "#fbfbf8",
  "customer-support-automation": "#f7dc62",
  "product-data-enrichment": "#f3a5b4",
  "market-intelligence-automation": "#93c5ea",
  "ai-workflow-automation": "#a8d6a0",
  "ai-enablement": "#c8b5ea",
}

const fallbackColour = "#93c5ea"

export function getTopicColour(slug: string | undefined): string {
  return (slug && topicColours[slug]) || fallbackColour
}
