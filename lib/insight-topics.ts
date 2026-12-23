import { insights, type Insight } from "@/lib/insights"
import { siteConfig } from "@/lib/seo"

export interface InsightTopic {
  slug: string
  title: string
  /** Short group name used on the Insights index. */
  groupTitle: string
  groupDescription: string
  seoTitle: string
  description: string
  seoDescription: string
  eyebrow: string
  targetQuery: string
  keywords?: string[]
  updatedAt: string
  category: "Topic Hub"
  primaryCta: string
  intro: string[]
  fit: string[]
  decisionQuestions: string[]
  /** Articles that belong to this hub. Every article sits in exactly one hub. */
  articleSlugs: string[]
  /** Helpful articles from other hubs, shown separately. */
  supportingSlugs: string[]
  nextSteps: Array<{
    label: string
    detail: string
    href: string
  }>
}

export const insightTopics: InsightTopic[] = [
  {
    slug: "customer-support-automation",
    title: "Customer Support and Feedback Automation",
    groupTitle: "Customer support and feedback",
    groupDescription: "Faster replies, wider quality checks and feedback you can act on.",
    seoTitle: "Customer Support Automation Guides",
    description:
      "Guides to automating ticket triage, reply drafts, quality checks and voice of customer analysis, while people keep the decisions.",
    seoDescription:
      "Guides to customer support automation with AI: ticket triage, agent assist, quality checks and voice of customer analysis, with human review built in.",
    eyebrow: "Topic hub",
    targetQuery: "customer support automation",
    keywords: [
      "customer support automation",
      "customer service automation",
      "voice of customer analysis",
      "ticket triage automation",
      "support quality assurance automation",
    ],
    updatedAt: "2026-12-23",
    category: "Topic Hub",
    primaryCta: "Assess one support workflow",
    intro: [
      "Support teams handle the same questions every day, and the answers hold clues about what to fix. [Customer service automation](/insights/customer-service-automation-with-ai) takes on sorting, routing and drafting. [Voice of customer analysis](/insights/review-intelligence-automation) turns the same conversations into a list of problems worth solving.",
      "Start with work that helps agents, such as labelling tickets and drafting replies. Leave automatic answers to customers until you have measured the quality.",
    ],
    fit: [
      "Support teams with a steady volume of similar tickets, chats or emails.",
      "Teams that check the quality of only a small sample of conversations.",
      "Product and operations leaders who want to know why customers contact support.",
    ],
    decisionQuestions: [
      "Which ticket types are frequent, low risk and easy to check?",
      "What must always go to a person, such as complaints, refunds and vulnerable customers?",
      "Who will act on the problems that customer feedback shows?",
    ],
    articleSlugs: [
      "customer-service-automation-with-ai",
      "ai-knowledge-base",
      "review-intelligence-automation",
    ],
    supportingSlugs: [
      "human-in-the-loop-ai",
      "ai-in-ecommerce",
      "ai-agents-for-business",
      "how-to-know-if-a-workflow-is-worth-automating",
    ],
    nextSteps: [
      {
        label: "Plan a support pilot",
        detail: "Follow a six-week plan that starts with agent assistance on one queue.",
        href: "/insights/customer-service-automation-with-ai",
      },
      {
        label: "Learn from feedback",
        detail: "Combine reviews, tickets and surveys, and test the AI labels before you trust a chart.",
        href: "/insights/review-intelligence-automation",
      },
      {
        label: "See how we deliver it",
        detail: "A short audit, then a pilot on your own tickets with human review.",
        href: "/ai-workflow-automation",
      },
    ],
  },
  {
    slug: "document-processing-automation",
    title: "Document Processing Automation",
    groupTitle: "Documents and back office",
    groupDescription: "Invoices, orders and forms turned into checked records.",
    seoTitle: "Document Processing Automation Hub",
    description:
      "A practical hub for invoice processing, document extraction, validation controls, exception queues, and reviewable structured data.",
    seoDescription:
      "Compare document processing automation, invoice extraction, validation workflows, review queues, and production controls for operations teams.",
    eyebrow: "Topic hub",
    targetQuery: "document processing automation",
    updatedAt: "2026-12-23",
    category: "Topic Hub",
    primaryCta: "Assess one document workflow",
    intro: [
      "Document automation becomes useful when extraction, validation, exceptions, and downstream export are designed as one workflow.",
      "This hub helps teams move from generic OCR or document AI demos to reviewable document-processing systems that preserve source evidence.",
    ],
    fit: [
      "Finance, operations, logistics, supplier, or admin teams handling repeated document families.",
      "Teams extracting fields from invoices, forms, PDFs, tables, emails, scans, or supplier files.",
      "Workflows where reviewers need confidence, page references, correction history, and audit trails.",
    ],
    decisionQuestions: [
      "Which document family is frequent and structured enough to test first?",
      "What fields need extraction, validation, review, and export?",
      "Which exceptions should block automation before downstream systems are updated?",
    ],
    articleSlugs: [
      "invoice-processing-automation",
      "3-way-matching",
      "document-processing-data-extraction-automation",
    ],
    supportingSlugs: [
      "how-to-know-if-a-workflow-is-worth-automating",
      "ai-workflow-automation-tools",
      "ai-automation-consulting-tool-or-custom-workflow",
    ],
    nextSteps: [
      {
        label: "Start with invoice controls",
        detail: "Map capture, extraction, validation, exception routing, and approval.",
        href: "/insights/invoice-processing-automation",
      },
      {
        label: "Design extraction review",
        detail: "Define field-level confidence, source evidence, and reviewer actions.",
        href: "/insights/document-processing-data-extraction-automation",
      },
      {
        label: "Choose the delivery path",
        detail: "Decide whether a tool, custom workflow, or consultant should lead.",
        href: "/insights/ai-automation-consulting-tool-or-custom-workflow",
      },
    ],
  },
  {
    slug: "product-data-enrichment",
    title: "Product Data Enrichment",
    groupTitle: "E-commerce and product data",
    groupDescription: "Where AI helps an online shop, from attributes and images to returns.",
    seoTitle: "Product Data Enrichment Automation Hub",
    description:
      "Guides for product data cleanup, enrichment, PIM workflows, catalogue image QA, attributes, validation, and reviewable imports.",
    seoDescription:
      "Explore product data enrichment, PIM cleanup, catalogue image QA, attribute validation, and review workflows for ecommerce teams.",
    eyebrow: "Topic hub",
    targetQuery: "product data automation",
    updatedAt: "2026-12-23",
    category: "Topic Hub",
    primaryCta: "Assess one product data workflow",
    intro: [
      "Product data enrichment is not just filling missing fields. It is an operating loop for source priority, accepted values, validation, review, and import control.",
      "Use this hub to connect product attributes, image QA, catalogue compliance, ecommerce search quality, and PIM operations into a controlled workflow.",
    ],
    fit: [
      "Ecommerce, merchandising, catalogue, and PIM teams with repeated product-data maintenance work.",
      "Teams cleaning supplier feeds, attributes, taxonomy values, image issues, compatibility notes, or compliance fields.",
      "Workflows where AI suggestions need source evidence and reviewer approval before publishing.",
    ],
    decisionQuestions: [
      "Which attribute family or catalogue segment should be enriched first?",
      "Which sources are allowed, trusted, and easy for reviewers to verify?",
      "How will corrections become validation rules rather than one-off fixes?",
    ],
    articleSlugs: [
      "ai-in-ecommerce",
      "agentic-commerce",
      "product-data-cleanup-automation",
      "image-qa-compliance-automation",
    ],
    supportingSlugs: [
      "ai-workflow-automation-examples",
      "how-to-know-if-a-workflow-is-worth-automating",
      "content-fact-checking-automation",
    ],
    nextSteps: [
      {
        label: "Start with enrichment",
        detail: "Map missing, stale, duplicate, inconsistent, and source-backed fields.",
        href: "/insights/product-data-cleanup-automation",
      },
      {
        label: "Add visual QA",
        detail: "Route catalogue image issues into reviewable exception queues.",
        href: "/insights/image-qa-compliance-automation",
      },
      {
        label: "Score workflow fit",
        detail: "Check frequency, source readiness, reviewability, and import risk.",
        href: "/insights/how-to-know-if-a-workflow-is-worth-automating",
      },
    ],
  },
  {
    slug: "market-intelligence-automation",
    title: "Reporting and Market Intelligence Automation",
    groupTitle: "Reporting and market intelligence",
    groupDescription: "Reports, competitor tracking and fact checks with evidence attached.",
    seoTitle: "Reporting and Market Intelligence Automation",
    description:
      "Guides to automated reporting, competitive intelligence tools, public market signals and fact checks, with evidence people can inspect.",
    seoDescription:
      "Guides to reporting automation and market intelligence: competitor tracking, price and public signals, fact checks and briefs that link back to evidence.",
    eyebrow: "Topic hub",
    targetQuery: "market intelligence automation",
    updatedAt: "2026-12-17",
    category: "Topic Hub",
    primaryCta: "Assess one monitoring workflow",
    intro: [
      "Reports and market updates usually need the same work: collect from several places, check, summarise and send to the right person. [Reporting automation](/insights/reporting-coordination-automation) handles internal updates, and [competitive intelligence](/insights/market-competitor-monitoring-automation) does the same for the market.",
      "Market intelligence automation is useful when source monitoring, classification, confidence, anomaly review, and decision briefs are designed together.",
    ],
    fit: [
      "Product, CX, marketing, ecommerce, operations, and leadership teams tracking public signals.",
      "Teams monitoring reviews, competitor pages, price changes, content movement, product claims, or category shifts.",
      "Workflows where a summary must preserve evidence, sample confidence, and source checks before decisions are made.",
    ],
    decisionQuestions: [
      "Which public sources are approved and worth monitoring?",
      "Which signals should trigger review before being treated as market truth?",
      "How should review data, competitor changes, and decision briefs stay traceable?",
    ],
    articleSlugs: [
      "reporting-coordination-automation",
      "market-competitor-monitoring-automation",
      "content-fact-checking-automation",
    ],
    supportingSlugs: [
      "review-intelligence-automation",
      "ai-workflow-automation-examples",
      "how-to-know-if-a-workflow-is-worth-automating",
    ],
    nextSteps: [
      {
        label: "Start with one report",
        detail: "Pick a recurring report, agree the sources and measure the preparation time.",
        href: "/insights/reporting-coordination-automation",
      },
      {
        label: "Compare monitoring tools",
        detail: "Compare the types of competitive intelligence tools with a custom decision workflow.",
        href: "/insights/market-competitor-monitoring-automation",
      },
      {
        label: "Define evidence controls",
        detail: "Preserve source links, confidence labels, anomaly checks, and reviewer decisions.",
        href: "/insights/content-fact-checking-automation",
      },
    ],
  },
  {
    slug: "ai-workflow-automation",
    title: "AI Workflow Automation Guides",
    groupTitle: "Choosing your approach",
    groupDescription: "Agent or workflow, tool or custom build, in-house or a partner.",
    seoTitle: "AI Workflow Automation Guides for Ops Teams",
    description:
      "Guides, examples, buying questions, and implementation controls for teams evaluating AI workflow automation.",
    seoDescription:
      "AI workflow automation guides for operations teams: definitions, examples, support and reporting automation, tools, services, checklists and review controls.",
    eyebrow: "Topic hub",
    targetQuery: "AI workflow automation guides",
    updatedAt: "2026-12-17",
    category: "Topic Hub",
    primaryCta: "Assess one workflow",
    intro: [
      "[AI workflow automation](/insights/what-is-ai-workflow-automation) is strongest when a team starts with one recurring operational loop, such as support triage, document intake, product data or a weekly report, and measures it against a baseline.",
      "To see how SmartCore delivers this work, read about our [AI workflow automation services](/ai-workflow-automation). Use this hub to compare AI automation services, workflow automation tools, consultants, custom workflows, review controls, and first-pilot criteria before choosing a build path.",
    ],
    fit: [
      "Operations teams with repeated document, data, reporting, feedback, or monitoring work.",
      "Leaders comparing AI automation tools, agencies, consultants, and internal delivery.",
      "Teams that need evidence, confidence labels, review queues, and workflow ownership before production.",
    ],
    decisionQuestions: [
      "Which workflow should be automated first?",
      "Is this a tool configuration, custom workflow, or consulting problem?",
      "Where should human review, evidence, and monitoring sit in the operating loop?",
    ],
    articleSlugs: [
      "what-is-ai-workflow-automation",
      "ai-agents-for-business",
      "human-in-the-loop-ai",
      "how-to-know-if-a-workflow-is-worth-automating",
      "ai-workflow-automation-examples",
      "ai-workflow-automation-tools",
      "zapier-make-n8n-vs-custom-ai-automation",
      "ai-automation-consulting-tool-or-custom-workflow",
      "ai-workflow-automation-services",
      "ai-automation-agency-vs-consultant",
      "ai-automation-consultant-us-uk-operations-teams",
    ],
    supportingSlugs: [
      "ai-use-case-prioritization",
      "customer-service-automation-with-ai",
    ],
    nextSteps: [
      {
        label: "Understand the basics",
        detail: "How AI workflow automation differs from rule-based automation and AI agents, and how a controlled workflow runs.",
        href: "/insights/what-is-ai-workflow-automation",
      },
      {
        label: "Decide between an agent and a workflow",
        detail: "Use five questions to see whether a process needs an AI agent or a simpler workflow.",
        href: "/insights/ai-agents-for-business",
      },
      {
        label: "Start with examples",
        detail: "Scan repeatable workflow patterns before picking a tool or vendor.",
        href: "/insights/ai-workflow-automation-examples",
      },
      {
        label: "Score one candidate",
        detail: "Use the checklist to decide whether a workflow is ready for AI automation.",
        href: "/insights/how-to-know-if-a-workflow-is-worth-automating",
      },
      {
        label: "Compare build paths",
        detail: "Separate tool fit, consulting fit, custom workflow fit, and internal ownership.",
        href: "/insights/ai-automation-consulting-tool-or-custom-workflow",
      },
      {
        label: "Choose the stack",
        detail: "Compare Zapier, Make, n8n, Power Automate, and custom workflow control.",
        href: "/insights/zapier-make-n8n-vs-custom-ai-automation",
      },
    ],
  },
  {
    slug: "ai-enablement",
    title: "AI Enablement and Transformation",
    groupTitle: "AI leadership and adoption",
    groupDescription: "Who owns AI, what to do first, and how to keep it safe.",
    seoTitle: "AI Enablement and AI Transformation Guides",
    description:
      "Practical guidance for moving from scattered AI experiments to a roadmap, prioritised use cases, proportionate governance, adoption and measurable delivery.",
    seoDescription:
      "Guides to AI enablement, AI transformation roadmaps, AI adoption frameworks, use-case prioritization, readiness, governance and fractional AI leadership.",
    eyebrow: "Topic hub",
    targetQuery: "AI enablement and transformation",
    keywords: [
      "AI enablement",
      "AI transformation",
      "AI transformation roadmap",
      "AI adoption framework",
      "AI maturity model",
      "AI use case prioritization",
      "AI readiness assessment",
      "AI governance framework",
      "shadow AI",
      "AI operating model",
    ],
    updatedAt: "2026-12-17",
    category: "Topic Hub",
    primaryCta: "Discuss an enablement programme",
    intro: [
      "[AI enablement](/insights/what-is-ai-enablement) is the operating capability that turns AI interest into repeatable business outcomes. [AI transformation](/insights/ai-transformation-roadmap) is what happens when that capability changes how work is actually done, one workflow at a time.",
      "Use this hub to plan a 12-month roadmap, place teams on an adoption maturity model, choose and pressure-test use cases, set practical guardrails and decide who should own AI after the first programme.",
    ],
    fit: [
      "Mid-sized organisations with several AI experiments but no shared roadmap, intake, prioritisation, governance or measurement.",
      "Business and operations leaders who need usable workflows, not a research-heavy machine-learning programme.",
      "Companies that need a fractional or interim AI lead plus access to automation, product, data and change-delivery capability.",
    ],
    decisionQuestions: [
      "Which business problems are valuable, feasible and safe enough to address first?",
      "What minimum guardrails let teams move quickly without unmanaged data, legal or operational risk?",
      "Who owns use-case intake, delivery, adoption, measurement and continuous improvement after the first programme?",
    ],
    articleSlugs: [
      "what-is-ai-enablement",
      "ai-transformation-roadmap",
      "ai-adoption-framework",
      "ai-use-case-prioritization",
      "ai-readiness-assessment",
      "ai-governance-framework-for-adoption",
      "shadow-ai",
      "fractional-chief-ai-officer",
      "fractional-ai-officer-vs-interim-head-of-ai",
    ],
    supportingSlugs: [
      "human-in-the-loop-ai",
      "how-to-know-if-a-workflow-is-worth-automating",
      "ai-agents-for-business",
    ],
    nextSteps: [
      {
        label: "Plan the first 12 months",
        detail: "Sequence a 90-day start, two delivery tracks and the operating model that keeps AI work owned.",
        href: "/insights/ai-transformation-roadmap",
      },
      {
        label: "Choose the engagement model",
        detail: "Compare fractional leadership, an interim appointment, a permanent hire, and a defined consultancy mandate.",
        href: "/insights/fractional-ai-officer-vs-interim-head-of-ai",
      },
      {
        label: "Understand the operating model",
        detail: "Separate AI enablement from training, strategy-only consulting, and standalone implementation.",
        href: "/insights/what-is-ai-enablement",
      },
      {
        label: "Assess readiness",
        detail: "Score business value, data, workflow, risk, ownership, skills, and adoption before funding pilots.",
        href: "/insights/ai-readiness-assessment",
      },
      {
        label: "Design practical guardrails",
        detail: "Create tiered governance that matches controls to the consequence of each use case.",
        href: "/insights/ai-governance-framework-for-adoption",
      },
      {
        label: "Find unapproved AI use",
        detail: "Run a 30-day review that closes the risky cases and gives staff a safe, approved option.",
        href: "/insights/shadow-ai",
      },
      {
        label: "Choose the first workflow",
        detail: "Turn the programme into a bounded delivery plan with evidence, review, and measurable outcomes.",
        href: "/insights/how-to-know-if-a-workflow-is-worth-automating",
      },
    ],
  },
]

export function getInsightTopic(slug: string) {
  return insightTopics.find((topic) => topic.slug === slug)
}

export function getInsightTopicUrl(slug: string) {
  return `${siteConfig.url}/insights/${slug}`
}

export function getTopicInsights(topic: InsightTopic): Insight[] {
  return topic.articleSlugs
    .map((slug) => insights.find((insight) => insight.slug === slug))
    .filter((insight): insight is Insight => Boolean(insight))
}

export function getSupportingInsights(topic: InsightTopic): Insight[] {
  return topic.supportingSlugs
    .map((slug) => insights.find((insight) => insight.slug === slug))
    .filter((insight): insight is Insight => Boolean(insight))
}

export function getPrimaryTopicForInsight(insightSlug: string): InsightTopic | undefined {
  return insightTopics.find((topic) => topic.articleSlugs.includes(insightSlug))
}

export function getTopicsForInsight(insightSlug: string): InsightTopic[] {
  return insightTopics.filter((topic) => topic.articleSlugs.includes(insightSlug))
}
