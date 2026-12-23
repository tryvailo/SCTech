import { NextResponse } from "next/server"
import { insights, getInsightUrl } from "@/lib/insights"
import { insightTopics, getInsightTopicUrl } from "@/lib/insight-topics"
import { siteConfig } from "@/lib/seo"

export const dynamic = "force-static"

export function GET() {
  const topicHubs = insightTopics
    .map((topic) => `- [${topic.title}](${getInsightTopicUrl(topic.slug)}): ${topic.description}`)
    .join("\n")

  const prioritySlugs = [
    "ai-transformation-roadmap",
    "ai-adoption-framework",
    "ai-use-case-prioritization",
    "fractional-chief-ai-officer",
    "what-is-ai-enablement",
    "fractional-ai-officer-vs-interim-head-of-ai",
    "ai-readiness-assessment",
    "ai-governance-framework-for-adoption",
    "shadow-ai",
    "customer-service-automation-with-ai",
    "what-is-ai-workflow-automation",
    "ai-agents-for-business",
    "human-in-the-loop-ai",
    "ai-in-ecommerce",
    "agentic-commerce",
    "ai-knowledge-base",
    "3-way-matching",
    "reporting-coordination-automation",
    "ai-workflow-automation-examples",
    "ai-workflow-automation-tools",
    "zapier-make-n8n-vs-custom-ai-automation",
    "ai-automation-consulting-tool-or-custom-workflow",
    "ai-automation-agency-vs-consultant",
    "ai-automation-consultant-us-uk-operations-teams",
    "invoice-processing-automation",
    "market-competitor-monitoring-automation",
    "product-data-cleanup-automation",
    "document-processing-data-extraction-automation",
    "review-intelligence-automation",
    "how-to-know-if-a-workflow-is-worth-automating",
  ]

  const priorityInsights = prioritySlugs
    .map((slug) => insights.find((insight) => insight.slug === slug))
    .filter((insight): insight is (typeof insights)[number] => Boolean(insight))
    .map((insight) => `- [${insight.title}](${getInsightUrl(insight.slug)}): ${insight.description}`)
    .join("\n")

  const content = `# ${siteConfig.name}

> ${siteConfig.description}

SmartCore Technologies automates operational workflows for UK and US teams. Fractional and interim AI leadership is a second service for companies that need someone to own AI.

1. AI workflow automation (main service): workflow audit (1–2 weeks: process, systems, metric and expected return), hands-on pilot on real data with human review (3–6 weeks), then a monthly run-and-improve plan or handover. Areas: customer support and feedback, documents and back office, product data and catalogue, reporting and decision support. Built with n8n, LLMs and the client's systems via API. Measured by hours saved, response time, error rate and cost per case.
2. Fractional and interim AI leadership: a fractional AI lead (1–3 days a week) or interim head of AI cover (3–12 months) who owns AI priorities, the roadmap, vendor decisions, governance and regulation readiness (ICO, EU AI Act). First 90 days: diagnose (weeks 1–4), first pilot live (by day 60), measured result and roadmap (by day 90). Can start with a 2–4 week AI Opportunity Sprint.

Sectors: e-commerce and marketplaces, B2B SaaS, retail tech, and document-heavy operations (logistics, insurance, professional services).

## Core Pages

- [Home](${siteConfig.url}/): AI workflow automation (audit, pilot, run), plus fractional or interim AI leadership.
- [AI Workflow Automation Services](${siteConfig.url}/ai-workflow-automation): What we automate, how the audit, pilot and run stages work, what we need from clients, safeguards and common questions.
- [Insights](${siteConfig.url}/insights): Practical guides for AI transformation roadmaps, AI adoption frameworks, use-case prioritization, AI enablement, readiness, governance, workflow automation (support, documents, product data, reporting) and market monitoring.
- [Contact](${siteConfig.url}/#contact): Discuss a workflow to automate or fractional or interim AI leadership.
- [Privacy Notice](${siteConfig.url}/privacy): How enquiry data is handled.
- [Aleksandr Tryvailo, PhD](${siteConfig.experts.alexTryvailo.url}): SmartCore author and AI enablement lead for AI transformation, adoption, governance, workflow automation, LLM evaluation and data quality. LinkedIn: ${siteConfig.experts.alexTryvailo.linkedin}
- [RSS Feed](${siteConfig.url}/feed.xml): Latest SmartCore insights.

## Topic Hubs

${topicHubs}

## Methodology in Brief

- AI transformation runs on two tracks: a central track that automates the few cross-system workflows big enough to matter, and a team enablement track that helps each team remove its own friction with approved tools.
- The first 90 days aim for one measured workflow in production; months 4 to 12 scale by function and transfer ownership to named internal leads.
- Use cases are scored on frequency and pain, value, feasibility, risk, ownership and time to evidence, then pressure-tested with five questions (function, contradiction, resources, separation, complexity check) before anything is built.
- Adoption is measured by reused workflows and redesigned processes, not licences or training attendance.

## Priority Resources

${priorityInsights}

## Technical Discovery

- [Sitemap](${siteConfig.indexing.sitemapUrl})
- [Robots](${siteConfig.indexing.robotsUrl})
`

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  })
}
