import Link from "next/link"
import { InlineText } from "@/components/inline-text"
import { GuideList } from "@/components/insights/guide-list"
import { ClosingCall } from "@/components/site/closing-call"
import { JsonLd } from "@/components/site/json-ld"
import { PaperSheet } from "@/components/site/paper-sheet"
import { formatDate } from "@/lib/format-date"
import { buildTopicBreadcrumbJsonLd, buildTopicJsonLd } from "@/lib/insight-json-ld"
import { getInsightTopicUrl, getSupportingInsights, getTopicInsights, type InsightTopic } from "@/lib/insight-topics"
import { getTopicColour } from "@/lib/topic-colours"

interface TopicPageProps {
  topic: InsightTopic
}

export function TopicPage({ topic }: TopicPageProps) {
  const guides = getTopicInsights(topic)
  const supporting = getSupportingInsights(topic)
  const url = getInsightTopicUrl(topic.slug)

  return (
    <main className="paper-page">
      <JsonLd data={buildTopicJsonLd(topic, url, guides)} />
      <JsonLd data={buildTopicBreadcrumbJsonLd(topic, url)} />

      <PaperSheet colour={getTopicColour(topic.slug)}>
        <header className="sheet-head">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/insights">Insights</Link>
          </nav>
          <h1>{topic.title}</h1>
          <p className="stamp stamp-head">Updated {formatDate(topic.updatedAt)}</p>
          {topic.intro.map((paragraph) => (
            <p key={paragraph} className="lead">
              <InlineText text={paragraph} />
            </p>
          ))}
        </header>

        <section className="answer">
          <h2>Guides in this topic</h2>
          <GuideList guides={guides} detailed />
        </section>

        <div className="sheet-columns">
          <section>
            <h2>Best fit</h2>
            <ul className="ticks">
              {topic.fit.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Questions to answer first</h2>
            <ul className="questions">
              {topic.decisionQuestions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="sheet-columns">
          <section>
            <h2>What to do next</h2>
            <ul className="guide-list">
              {topic.nextSteps.map((step) => (
                <li key={step.href}>
                  <Link href={step.href}>
                    <span>{step.label}</span>
                    <small>{step.detail}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          {supporting.length > 0 && (
            <section>
              <h2>Useful before you start</h2>
              <GuideList guides={supporting} />
            </section>
          )}
        </div>
      </PaperSheet>
      <ClosingCall title="Have a workflow in mind?" text="Tell us how it runs today. We will say whether it is worth automating." label={topic.primaryCta} />
    </main>
  )
}
