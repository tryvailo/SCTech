import type { Insight, InsightReviewer } from "@/lib/insights"

const sources = {
  googleTrendsFaq: {
    title: "Google Trends Help: FAQ about Google Trends data",
    url: "https://support.google.com/trends/answer/4365533?hl=en",
  },
  googleTrendsStart: {
    title: "Google Search Central: get started with Google Trends",
    url: "https://developers.google.com/search/docs/monitor-debug/trends-start",
  },
}

const reviewer: InsightReviewer = {
  name: "SmartCore Technologies editorial review",
  affiliation: "SmartCore Technologies",
}

export const competitiveIntelligenceInsights: Insight[] = [
  {
    slug: "market-competitor-monitoring-automation",
    title: "Competitive Intelligence Tools: Which Type You Need, and When To Build a Workflow",
    seoTitle: "Competitive Intelligence Tools: Which Type Fits?",
    description:
      "The main types of competitive intelligence tools, what each one tracks, and how an AI workflow turns competitor changes into briefs people act on.",
    seoDescription:
      "Compare competitive intelligence tools by type: CI platforms, search, page-change and price monitoring. See when a custom AI workflow fits better.",
    category: "Automation Example",
    publishedAt: "2026-07-23",
    updatedAt: "2026-12-23",
    targetQuery: "competitive intelligence tools",
    searchIntent: "Commercial Investigation",
    keywords: [
      "competitive intelligence tools",
      "competitive intelligence software",
      "competitor monitoring tools",
      "competitor price monitoring",
      "competitor tracking tools",
      "AI competitor analysis",
      "AI competitive intelligence",
      "competitor monitoring automation",
      "market intelligence automation",
    ],
    summary:
      "Competitive intelligence tools track what competitors publish, sell, charge and rank for. They save time on collection, but someone still has to decide what matters. Choose the type that feeds one decision you already make. Build a workflow when several teams need short, sourced briefs from the same information.",
    answerBox: {
      heading: "Which competitive intelligence tool do you need?",
      paragraphs: [
        "Start from the decision, not from the product list. A pricing team needs matched products and prices. A sales team needs talking points. A product team needs to know what changed and whether customers care.",
      ],
      bullets: [
        "Only alerts: a page-change monitor is often enough.",
        "Sales talking points: a competitive intelligence platform.",
        "Price decisions: a price tracker with product matching.",
        "Different briefs for several teams: a custom workflow.",
      ],
    },
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies. Products are named as examples of each type. No vendor paid for placement.",
    outcome: {
      value: "5.5% to 74.4%",
      label: "of available category reviews analysed",
      detail:
        "A prior e-commerce workflow used public reviews as a market signal, with confidence labels and human review kept in place.",
    },
    takeaways: [
      "Collection is the easy part. Most monitoring fails because nobody owns the decision that follows.",
      "Five competitors and one weekly brief is a better start than fifty sources and daily alerts.",
      "Every statement in a brief should link to a dated source, with facts kept apart from opinions.",
      "A sudden change can be a data problem. Check the source before you react.",
    ],
    sections: [
      {
        heading: "Types of competitive intelligence tools",
        paragraphs: [
          "Competitive intelligence tools fall into five groups. Few teams need all of them. The products are examples, not recommendations.",
        ],
        table: {
          columns: ["Type", "What it tracks", "Examples", "Who uses it"],
          rows: [
            ["Competitive intelligence platforms", "News, websites, sales battlecards", "Crayon, Klue", "Product marketing, sales"],
            ["Search and traffic tools", "Keywords, rankings, estimated visits, ads", "Semrush, Similarweb, Google Trends", "Marketing"],
            ["Page-change monitors", "Edits to chosen web pages", "Visualping", "Product, legal, operations"],
            ["Price trackers", "Prices and stock for matched products", "Prisync", "E-commerce, merchandising"],
            ["Custom AI workflow", "Only the approved sources you choose, sorted by your own categories", "n8n with an AI model and a review step", "Teams that need briefs with evidence"],
          ],
        },
      },
      {
        heading: "Tool or custom workflow?",
        paragraphs: [
          "Buy a tool when standard alerts and dashboards answer the question. Consider a workflow when people copy the alerts into documents, explain them again for each team, or stop reading them.",
        ],
        table: {
          columns: ["What to compare", "A tool is enough when", "A workflow fits when"],
          rows: [
            ["Sources", "They are common websites, search, news or social channels", "You need a specific, approved list, including your own data"],
            ["Categories", "The built-in labels make sense to your team", "Changes must map to your products, markets or owners"],
            ["Evidence", "A link in the alert is enough", "You need the earlier version, the date and a confidence label"],
            ["Result", "People read a dashboard or an email", "Each team needs a different short brief, ticket or report"],
          ],
        },
      },
      {
        heading: "Competitor price monitoring: what makes it reliable",
        paragraphs: [
          "Price monitoring looks simple and goes wrong in the details. The price on a page can differ because of a bundle, a voucher, a region or a missing size. Before you compare prices, make sure that you compare the same product.",
          "Do not let a workflow change your own prices without limits. One wrong competitor price can spread across the range. Let the system suggest, and keep minimum margins and daily limits as fixed rules.",
        ],
        bullets: [
          "Match products by barcode or manufacturer code where you can, and review the uncertain matches.",
          "Save the date, the page and the delivery cost with every price.",
          "Mark out-of-stock items, because their prices mean little.",
          "Check the website's terms before you collect anything automatically.",
        ],
      },
      {
        heading: "What to track first",
        paragraphs: [
          "Choose signals that are public, repeat over time and connect to a decision. Two or three types are enough for a first brief.",
        ],
        table: {
          columns: ["Signal", "What to look for", "Decision it can support"],
          rows: [
            ["Positioning", "New claims, target customers, offers on key pages", "Sales messages, landing pages"],
            ["Products", "Launches, discontinued items, new features", "Roadmap and range planning"],
            ["Customer reviews", "Repeated complaints and praise", "Product fixes, comparison pages"],
            ["Search interest", "Rising topics and seasonal changes", "Content and campaign timing"],
            ["Prices and stock", "Lasting changes on matched products", "Pricing review"],
          ],
        },
      },
      {
        heading: "How an AI monitoring workflow runs",
        paragraphs: [
          "AI is useful here for comparing versions, grouping repeated themes and writing a first draft. It cannot tell you what a competitor intends, so keep that judgement with a person. The drafting and approval steps are the same as in [reporting automation](/insights/reporting-coordination-automation).",
        ],
        bullets: [
          "Collect: visit the approved pages on a schedule and save a dated copy.",
          "Compare: find what changed since the last copy, and ignore layout changes.",
          "Label: add the type of change, the product area and a confidence level.",
          "Draft: write a short brief with links to both versions.",
          "Review: a person removes noise, adds the meaning and names an owner.",
          "Learn: rejected alerts improve the rules for the next run.",
        ],
      },
      {
        heading: "What a useful brief contains",
        paragraphs: ["One page a week is enough. If an item has no owner or next step, leave it out."],
        table: {
          columns: ["Part", "Example"],
          rows: [
            ["What changed", "Competitor A now offers free returns on all orders"],
            ["Evidence", "Links to the page before and after, with dates"],
            ["Confidence", "High: the change is on the main returns page"],
            ["Possible meaning", "They may be answering complaints about return costs (opinion)"],
            ["Owner and next step", "Head of customer experience: compare with our policy by Friday"],
          ],
        },
      },
      {
        heading: "Example: public reviews as a market signal",
        paragraphs: [
          "In a prior e-commerce workflow, public reviews were used to see which problems were growing across a product category. Before automation, people read a small sample. Coverage rose from 5.5% of the available reviews to 74.4%, the review cycle became about 95% shorter, and throughput rose roughly 37-fold.",
          "Speed was not the main lesson. The output became useful when it changed from a spreadsheet to a short view with risks, positive themes, confidence labels and links to the original reviews. The guide to [voice of customer analysis](/insights/review-intelligence-automation) explains the method.",
        ],
      },
      {
        heading: "How to tell a signal from noise",
        paragraphs: [
          "A sudden drop in reviews can be a broken page, a small sample or a real event. Label the confidence of every finding by sample size. The limits below are a starting point.",
          "Know what each source measures. Google Trends, for example, shows relative interest on a scale from 0 to 100, not the number of searches.",
        ],
        table: {
          columns: ["Observations behind a finding", "How to treat it"],
          rows: [
            ["300 or more", "High confidence. Keep the link to the source"],
            ["100 to 299", "Medium confidence. Compare with earlier periods"],
            ["30 to 99", "Low confidence. Show a warning"],
            ["Fewer than 30", "Leave out of the conclusions until someone checks the source"],
          ],
        },
      },
      {
        heading: "How to test it in four weeks",
        paragraphs: [
          "Run four weekly briefs with a short list of sources. Ask readers to mark each item as useful, noise or already known. Keep going only if some briefs led to a real decision.",
          "SmartCore builds monitoring briefs as part of its [reporting and decision support work](/ai-workflow-automation).",
        ],
        bullets: [
          "Share of items that readers marked as useful.",
          "Share of items that were noise or duplicates.",
          "Important changes that the workflow missed.",
          "Review time per brief, compared with manual research.",
          "Decisions or actions that came from a brief.",
        ],
      },
    ],
    faq: [
      {
        question: "What are competitive intelligence tools?",
        answer:
          "They collect and organise public information about competitors, such as website changes, prices, search rankings, reviews and announcements. Some only send alerts. Others add summaries, battlecards or dashboards for sales and product teams.",
      },
      {
        question: "How often should we monitor competitors?",
        answer:
          "Weekly is a good start for most teams. Check more often only when a change needs a quick reaction, such as prices in a competitive category.",
      },
      {
        question: "Can AI do competitor analysis?",
        answer:
          "AI can compare pages, group review themes and draft a summary. It cannot know a competitor's plans, so a person should decide what a change means.",
      },
      {
        question: "Is it legal to monitor competitor websites?",
        answer:
          "Reading public pages is normal business practice, but automated collection can be limited by website terms, copyright and data protection law. Use approved sources, avoid personal data and take legal advice if you are unsure.",
      },
      {
        question: "When do we need a competitor price monitoring tool?",
        answer:
          "When you sell comparable products, can match them reliably and have someone who acts on confirmed changes. Without all three, price alerts mostly create noise.",
      },
    ],
    sources: [sources.googleTrendsFaq, sources.googleTrendsStart],
    related: [
      "review-intelligence-automation",
      "reporting-coordination-automation",
      "ai-automation-consulting-tool-or-custom-workflow",
      "ai-workflow-automation-examples",
    ],
  },
]
