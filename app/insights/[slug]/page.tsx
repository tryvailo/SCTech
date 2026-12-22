import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArticlePage } from "@/components/insights/article-page"
import { TopicPage } from "@/components/insights/topic-page"
import { getInsight, insights } from "@/lib/insights"
import { getInsightTopic, insightTopics } from "@/lib/insight-topics"
import { siteConfig } from "@/lib/seo"

type PageProps = {
  params: Promise<{
    slug: string
  }>
}

export function generateStaticParams() {
  return [
    ...insights.map((insight) => ({
      slug: insight.slug,
    })),
    ...insightTopics.map((topic) => ({
      slug: topic.slug,
    })),
  ]
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const insight = getInsight(slug)
  const topic = getInsightTopic(slug)

  if (!insight && !topic) {
    return {}
  }

  if (topic) {
    return {
      title: topic.seoTitle,
      description: topic.seoDescription,
      keywords: [topic.targetQuery, ...(topic.keywords ?? [])],
      alternates: {
        canonical: `/insights/${topic.slug}`,
        types: {
          "application/rss+xml": "/feed.xml",
        },
      },
      openGraph: {
        type: "website",
        url: `/insights/${topic.slug}`,
        title: `${topic.seoTitle} | SmartCore`,
        description: topic.seoDescription,
        siteName: siteConfig.name,
        locale: "en_GB",
      },
      twitter: {
        card: "summary_large_image",
        title: `${topic.seoTitle} | SmartCore`,
        description: topic.seoDescription,
      },
    }
  }

  if (!insight) {
    return {}
  }

  const author = siteConfig.experts.alexTryvailo

  return {
    title: insight.seoTitle,
    description: insight.seoDescription,
    keywords: insight.keywords,
    authors: [{ name: author.name, url: author.url }],
    creator: author.name,
    alternates: {
      canonical: `/insights/${insight.slug}`,
      types: {
        "application/rss+xml": "/feed.xml",
      },
    },
    openGraph: {
      type: "article",
      url: `/insights/${insight.slug}`,
      title: `${insight.seoTitle} | SmartCore`,
      description: insight.seoDescription,
      siteName: siteConfig.name,
      locale: "en_GB",
      publishedTime: insight.publishedAt,
      modifiedTime: insight.updatedAt,
      authors: [author.url],
      section: insight.category,
      tags: insight.keywords.slice(0, 6),
    },
    twitter: {
      card: "summary_large_image",
      title: `${insight.seoTitle} | SmartCore`,
      description: insight.seoDescription,
    },
  }
}

export default async function InsightPage({ params }: PageProps) {
  const { slug } = await params
  const topic = getInsightTopic(slug)
  if (topic) return <TopicPage topic={topic} />

  const insight = getInsight(slug)
  if (!insight) notFound()
  return <ArticlePage insight={insight} />
}
