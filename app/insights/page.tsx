import type { Metadata } from "next"
import Link from "next/link"
import { DeskCanvas } from "@/components/desk/desk-canvas"
import { GuideList } from "@/components/insights/guide-list"
import { TopicTrays } from "@/components/insights/topic-trays"
import { ClosingCall } from "@/components/site/closing-call"
import { JsonLd } from "@/components/site/json-ld"
import { insights } from "@/lib/insights"
import { getTopicInsights, insightTopics } from "@/lib/insight-topics"
import { siteConfig } from "@/lib/seo"
import { getTopicColour } from "@/lib/topic-colours"

const pageDescription =
  "Practical guides on AI transformation, AI adoption, AI enablement, governance and AI workflow automation for UK and US operations teams."

export const metadata: Metadata = {
  title: "AI Transformation and Workflow Automation Guides",
  description: pageDescription,
  keywords: [
    "AI workflow automation",
    "AI transformation",
    "AI transformation roadmap",
    "AI adoption framework",
    "AI use cases",
    "AI automation examples",
    "custom AI solutions",
    "AI enablement",
    "AI readiness assessment",
    "AI governance framework",
    "AI adoption strategy",
    "AI automation services",
    "workflow automation tools",
    "workflow automation services",
    "AI automation agency",
    "AI consultant",
    "operational workflow automation",
    "product data automation",
    "review intelligence automation",
    "AI fact checking",
    "AI reporting automation",
  ],
  alternates: {
    canonical: "/insights",
  },
  openGraph: {
    type: "website",
    url: "/insights",
    title: "AI Transformation and Workflow Automation Guides | SmartCore",
    description: pageDescription,
    siteName: siteConfig.name,
    locale: "en_GB",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Transformation and Workflow Automation Guides | SmartCore",
    description: pageDescription,
    images: ["/twitter-image"],
  },
}

const representativeOutcomes = [
  {
    value: "95%",
    label: "shorter review cycle time",
    detail: "end-to-end cycle in a prior review-intelligence workflow",
  },
  {
    value: "37x",
    label: "higher review throughput",
    detail: "same workflow, with confidence labels and human review kept in the loop",
  },
  {
    value: "5.5% → 74.4%",
    label: "review signal coverage",
    detail: "share of available category reviews analysed instead of manual samples",
  },
  {
    value: "Up to 96%",
    label: "lower image-production overhead",
    detail: "time and effort per item in a prior visual workflow",
  },
]

const editorialStandards = [
  "Guides describe methods SmartCore uses in its own work. They do not name clients or publish confidential data.",
  "Facts and statistics link to their original source. Where a study has a small sample, the guide says so.",
  "No vendor pays for placement. Tools are named because they are used in practice.",
  "Each guide shows when it was last reviewed, and is revisited when tools, regulation or practice change.",
]

const readerPaths = [
  {
    eyebrow: "Improve a workflow",
    title: "Start with a measurable operating problem",
    description: "Find repeatable work where speed, quality, capacity, or decision-making can improve within weeks.",
    slugs: [
      "what-is-ai-workflow-automation",
      "ai-agents-for-business",
      "customer-service-automation-with-ai",
      "how-to-know-if-a-workflow-is-worth-automating",
    ],
  },
  {
    eyebrow: "Choose a delivery path",
    title: "Decide how the work should be delivered",
    description: "Compare leadership models, service providers, tools, and custom delivery against the mandate you have.",
    slugs: [
      "fractional-chief-ai-officer",
      "fractional-ai-officer-vs-interim-head-of-ai",
      "ai-automation-agency-vs-consultant",
      "ai-automation-consulting-tool-or-custom-workflow",
    ],
  },
  {
    eyebrow: "Set direction",
    title: "Build an AI programme worth funding",
    description: "Clarify readiness, priorities, controls, and ownership before expanding disconnected experiments.",
    slugs: ["ai-transformation-roadmap", "ai-adoption-framework", "ai-use-case-prioritization", "shadow-ai"],
  },
]

export default function InsightsPage() {
  const paths = readerPaths.map((path) => ({
    ...path,
    resources: path.slugs
      .map((slug) => insights.find((insight) => insight.slug === slug))
      .filter((insight): insight is (typeof insights)[number] => Boolean(insight)),
  }))

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteConfig.url}/insights#collection`,
    url: `${siteConfig.url}/insights`,
    name: "SmartCore Insights",
    description: pageDescription,
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    inLanguage: "en-GB",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [
        ...insightTopics.map((topic, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${siteConfig.url}/insights/${topic.slug}`,
          name: topic.title,
          description: topic.seoDescription,
        })),
        ...insights.map((insight, index) => ({
          "@type": "ListItem",
          position: insightTopics.length + index + 1,
          url: `${siteConfig.url}/insights/${insight.slug}`,
          name: insight.title,
          description: insight.seoDescription,
        })),
      ],
    },
  }

  return (
    <main className="insights">
      <JsonLd data={collectionJsonLd} />
      <DeskCanvas />

      <section className="page-head">
        <h1>Find the right path from AI interest to business value.</h1>
        <p className="lead">
          Start with the decision you need to make. Improve one measurable workflow, choose who should build it, or set the
          direction for AI. Each path leads to a focused set of practical guides.
        </p>
      </section>

      <section className="cabinet" aria-labelledby="areas-title">
        <div className="head">
          <h2 id="areas-title">Browse by area of work</h2>
          <p>{insights.length} guides in {insightTopics.length} areas.</p>
        </div>
        <TopicTrays
          topics={insightTopics.map((topic) => ({
            slug: topic.slug,
            title: topic.groupTitle,
            text: topic.groupDescription,
            count: topic.articleSlugs.length,
            colour: getTopicColour(topic.slug),
          }))}
        />
      </section>

      <section className="paths" aria-labelledby="paths-title">
        <h2 id="paths-title">What decision are you making?</h2>
        <div className="path-grid">
          {paths.map((path) => (
            <article key={path.title}>
              <h3>{path.title}</h3>
              <p>{path.description}</p>
              <GuideList guides={path.resources} />
            </article>
          ))}
        </div>
      </section>

      <section className="all-guides" aria-labelledby="all-title">
        <h2 id="all-title">All guides</h2>
        <div className="guide-groups">
          {insightTopics.map((topic) => (
            <div key={topic.slug} className="guide-group" style={{ "--slip": getTopicColour(topic.slug) } as React.CSSProperties}>
              <h3>
                <Link href={`/insights/${topic.slug}`}>{topic.groupTitle}</Link>
              </h3>
              <GuideList guides={getTopicInsights(topic)} />
            </div>
          ))}
        </div>
      </section>

      <section className="outcomes" aria-labelledby="outcomes-title">
        <h2 id="outcomes-title">What this work can change</h2>
        <dl>
          {representativeOutcomes.map((outcome) => (
            <div key={outcome.label}>
              <dt>{outcome.label}</dt>
              <dd>
                <strong>{outcome.value}</strong>
                {outcome.detail}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="signs standards" aria-labelledby="standards-title">
        <h2 id="standards-title">How these guides are written</h2>
        <ul className="ticks">
          {editorialStandards.map((standard) => (
            <li key={standard}>{standard}</li>
          ))}
        </ul>
      </section>

      <ClosingCall title="Have a workflow in mind?" text="Start with the operating problem. We will tell you whether it is worth automating." />
    </main>
  )
}
