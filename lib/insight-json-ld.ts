import { getArticlePlainText, getInsightUrl, stripInlineLinks, type Insight } from "@/lib/insights"
import { getInsightTopicUrl, getPrimaryTopicForInsight, type InsightTopic } from "@/lib/insight-topics"
import { siteConfig } from "@/lib/seo"

function toIsoDate(value: string): string {
  return `${value}T00:00:00+00:00`
}

export function buildArticleJsonLd(insight: Insight, articleUrl: string) {
  const articleBody = getArticlePlainText(insight)

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${articleUrl}#article`,
    url: articleUrl,
    headline: insight.title,
    description: insight.seoDescription,
    image: [`${articleUrl}/opengraph-image`],
    articleSection: insight.category,
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    articleBody,
    wordCount: articleBody.split(/\s+/).filter(Boolean).length,
    keywords: insight.keywords,
    datePublished: toIsoDate(insight.publishedAt),
    dateModified: toIsoDate(insight.updatedAt),
    mainEntityOfPage: {
      "@id": `${articleUrl}#webpage`,
    },
    author: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    about: {
      "@type": "Thing",
      name: insight.targetQuery,
    },
    inLanguage: "en-GB",
  }
}

export function buildWebPageJsonLd(insight: Insight, articleUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${articleUrl}#webpage`,
    url: articleUrl,
    name: `${insight.seoTitle} | SmartCore`,
    description: insight.seoDescription,
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    breadcrumb: {
      "@id": `${articleUrl}#breadcrumb`,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${articleUrl}/opengraph-image`,
    },
    datePublished: toIsoDate(insight.publishedAt),
    dateModified: toIsoDate(insight.updatedAt),
    ...(insight.reviewer
      ? {
          reviewedBy: {
            "@id": `${siteConfig.url}/#organization`,
          },
          lastReviewed: insight.updatedAt,
        }
      : {}),
    inLanguage: "en-GB",
  }
}

export function buildFaqJsonLd(insight: Insight, articleUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${articleUrl}#faq`,
    mainEntity: insight.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: stripInlineLinks(item.answer),
      },
    })),
  }
}

export function buildBreadcrumbJsonLd(insight: Insight, articleUrl: string) {
  const primaryTopic = getPrimaryTopicForInsight(insight.slug)
  const trail = [
    { name: "Home", item: siteConfig.url },
    { name: "Insights", item: `${siteConfig.url}/insights` },
    ...(primaryTopic ? [{ name: primaryTopic.title, item: getInsightTopicUrl(primaryTopic.slug) }] : []),
    { name: insight.title, item: articleUrl },
  ]

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${articleUrl}#breadcrumb`,
    itemListElement: trail.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  }
}

export function buildTopicJsonLd(topic: InsightTopic, topicUrl: string, topicInsights: Insight[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${topicUrl}#collection`,
    url: topicUrl,
    name: topic.title,
    headline: topic.title,
    description: topic.seoDescription,
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    about: {
      "@type": "Thing",
      name: topic.targetQuery,
    },
    dateModified: toIsoDate(topic.updatedAt),
    inLanguage: "en-GB",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: topicInsights.map((topicInsight, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: getInsightUrl(topicInsight.slug),
        name: topicInsight.title,
        description: topicInsight.seoDescription,
      })),
    },
  }
}

export function buildTopicBreadcrumbJsonLd(topic: InsightTopic, topicUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${topicUrl}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Insights",
        item: `${siteConfig.url}/insights`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: topic.title,
        item: topicUrl,
      },
    ],
  }
}
