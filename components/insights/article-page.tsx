import Link from "next/link"
import { InlineText } from "@/components/inline-text"
import { ArticleTable } from "@/components/insights/article-table"
import { GuideList } from "@/components/insights/guide-list"
import { HeadingText } from "@/components/insights/heading-text"
import { WorkflowFitCalculator } from "@/components/insights/workflow-fit-calculator"
import { ClosingCall } from "@/components/site/closing-call"
import { FaqList } from "@/components/site/faq-list"
import { JsonLd } from "@/components/site/json-ld"
import { PaperSheet } from "@/components/site/paper-sheet"
import { formatDate } from "@/lib/format-date"
import { buildArticleJsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd, buildWebPageJsonLd } from "@/lib/insight-json-ld"
import { getPrimaryTopicForInsight } from "@/lib/insight-topics"
import { getInsightUrl, getReadingTime, getRelatedInsights, type Insight, type InsightSection } from "@/lib/insights"
import { siteConfig } from "@/lib/seo"
import { getSheetColour } from "@/lib/topic-colours"

const author = siteConfig.experts.alexTryvailo

/** Titles above this length are set smaller so they do not push the summary off the first screen. */
const LONG_TITLE = 70

const toAnchor = (heading: string): string =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

interface ArticlePageProps {
  insight: Insight
}

export function ArticlePage({ insight }: ArticlePageProps) {
  const url = getInsightUrl(insight.slug)
  const topic = getPrimaryTopicForInsight(insight.slug)
  const related = getRelatedInsights(insight)

  return (
    <main className="paper-page">
      <JsonLd data={buildArticleJsonLd(insight, url)} />
      <JsonLd data={buildWebPageJsonLd(insight, url)} />
      <JsonLd data={buildFaqJsonLd(insight, url)} />
      <JsonLd data={buildBreadcrumbJsonLd(insight, url)} />

      <PaperSheet colour={getSheetColour(topic?.slug)}>
        <article>
          <header className="sheet-head">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/insights">Insights</Link>
              {topic && <Link href={`/insights/${topic.slug}`}>{topic.groupTitle}</Link>}
            </nav>
            <h1 className={insight.title.length > LONG_TITLE ? "long" : undefined}>
              <HeadingText text={insight.title} />
            </h1>
            <p className="byline">
              By{" "}
              <Link href="/about/alex-tryvailo" rel="author">
                {author.name}
              </Link>
              , {getReadingTime(insight)}
            </p>
            <p className="stamp stamp-head">
              {insight.reviewer ? "Reviewed" : "Updated"} {formatDate(insight.updatedAt)}
            </p>
            <p className="lead">{insight.summary}</p>
          </header>

          {insight.answerBox && <AnswerSlip box={insight.answerBox} />}

          <details className="contents-small">
            <summary>On this page</summary>
            <nav aria-label="On this page">
              <ContentsList sections={insight.sections} />
            </nav>
          </details>

          <div className="sheet-body">
            <div className="prose">
              <section className="takeaways">
                <h2>Key points</h2>
                <ul className="ticks">
                  {insight.takeaways.map((takeaway) => (
                    <li key={takeaway}>{takeaway}</li>
                  ))}
                </ul>
                {insight.outcome && (
                  <p className="outcome">
                    <strong>{insight.outcome.value}</strong> {insight.outcome.label}. <small>{insight.outcome.detail}</small>
                  </p>
                )}
              </section>

              {insight.sections.map((section) => (
                <ArticleSection key={section.heading} section={section} />
              ))}

              <section id="common-questions">
                <h2>Common questions</h2>
                <FaqList items={insight.faq} />
              </section>

              <section>
                <h2>Sources</h2>
                <ul className="source-list">
                  {insight.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noreferrer">
                        {source.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2>About the author</h2>
                <p>
                  <Link href="/about/alex-tryvailo" rel="author">
                    {author.name}
                  </Link>
                  , {author.role} at {siteConfig.shortName}.{" "}
                  <a href={author.linkedin} target="_blank" rel="author me noreferrer">
                    LinkedIn
                  </a>
                </p>
                {insight.editorialNote && <p className="small">{insight.editorialNote}</p>}
              </section>
            </div>

            <aside className="sheet-side contents">
              <nav aria-label="On this page">
                <h2>On this page</h2>
                <ContentsList sections={insight.sections} />
              </nav>
            </aside>
          </div>
        </article>
      </PaperSheet>

      {related.length > 0 && (
        <section className="related">
          <h2>Read next</h2>
          <GuideList guides={related} detailed />
        </section>
      )}
      <ClosingCall title="Have a workflow like this?" text="Tell us how it runs today. We will say whether it is worth automating." />
    </main>
  )
}

function ContentsList({ sections }: { sections: readonly InsightSection[] }) {
  return (
    <ol>
      {sections.map((section) => (
        <li key={section.heading}>
          <a href={`#${toAnchor(section.heading)}`}>{section.heading}</a>
        </li>
      ))}
      <li>
        <a href="#common-questions">Common questions</a>
      </li>
    </ol>
  )
}

function AnswerSlip({ box }: { box: NonNullable<Insight["answerBox"]> }) {
  return (
    <section className="answer">
      <h2>{box.heading}</h2>
      {box.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {box.bullets && (
        <ul>
          {box.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
    </section>
  )
}

function ArticleSection({ section }: { section: InsightSection }) {
  return (
    <section id={toAnchor(section.heading)}>
      <h2>
        <HeadingText text={section.heading} />
      </h2>
      {section.paragraphs.map((paragraph) => (
        <p key={paragraph}>
          <InlineText text={paragraph} />
        </p>
      ))}
      {section.bullets && (
        <ul className="bullets">
          {section.bullets.map((bullet) => (
            <li key={bullet}>
              <InlineText text={bullet} />
            </li>
          ))}
        </ul>
      )}
      {section.tool === "workflow-fit-score" && <WorkflowFitCalculator />}
      {section.table && <ArticleTable heading={section.heading} table={section.table} />}
    </section>
  )
}
