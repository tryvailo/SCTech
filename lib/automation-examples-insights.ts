import type { Insight, InsightReviewer } from "@/lib/insights"

const sources = {
  generativeAiAtWork: {
    title: "Quarterly Journal of Economics: Generative AI at Work (2025)",
    url: "https://doi.org/10.1093/qje/qjae044",
  },
  googleDocumentAi: {
    title: "Google Cloud: Document AI custom extractor with generative AI",
    url: "https://docs.cloud.google.com/document-ai/docs/ce-with-genai",
  },
  atlassianReleaseNotes: {
    title: "Atlassian Support: create release notes",
    url: "https://support.atlassian.com/jira-cloud-administration/docs/create-release-notes/",
  },
  factChecking: {
    title: "Show Me the Work: Fact-Checkers' Requirements for Explainable Automated Fact-Checking",
    url: "https://arxiv.org/html/2502.09083v1",
  },
}

const reviewer: InsightReviewer = {
  name: "SmartCore Technologies editorial review",
  affiliation: "SmartCore Technologies",
}

export const automationExamplesInsights: Insight[] = [
  {
    slug: "ai-workflow-automation-examples",
    title: "12 AI Automation Examples for Operations Teams",
    seoTitle: "12 AI Automation Examples for Operations Teams",
    description:
      "Twelve AI automation examples from support, back office, product data and reporting, each with what AI does, what a person checks and what to measure.",
    seoDescription:
      "12 AI automation examples from support, documents, product data and reporting. For each one: what AI does, what a person checks and what to measure.",
    category: "Guide",
    publishedAt: "2026-07-23",
    updatedAt: "2026-12-23",
    targetQuery: "AI automation examples",
    searchIntent: "Informational",
    keywords: [
      "AI automation examples",
      "AI workflow automation examples",
      "workflow automation examples",
      "business process automation examples",
      "process automation examples",
      "AI workflow examples",
      "AI automation use cases",
      "AI automation ideas",
      "AI automation for small business",
    ],
    summary:
      "Good AI automation examples have the same shape: work arrives, AI reads or sorts it, rules check the result, and a person decides the unusual cases. The twelve below come from four areas where operations teams repeat the most work: customer support, back office, product data and reporting.",
    answerBox: {
      heading: "What are the best AI automation examples to start with?",
      paragraphs: [
        "Start with support ticket triage, invoice intake, product attributes or a recurring report. They happen often, the right answer is easy to check, and you can compare the result with the manual process within weeks.",
      ],
      bullets: [
        "Easiest to measure: ticket triage and invoice intake.",
        "Easiest to test safely: weekly reports, because a person already reads them.",
        "Leave for later: refunds, price changes and decisions about people.",
      ],
    },
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies. The examples describe common patterns and do not refer to specific clients.",
    takeaways: [
      "In every example AI does one narrow job, and a person or a rule checks it.",
      "If the input is always in the same format, a fixed rule is enough and you do not need AI.",
      "Choose by how often the work happens and how easily you can check it. The most impressive demo is rarely the best start.",
      "Measure the manual process first, or you will not be able to show that anything improved.",
    ],
    sections: [
      {
        heading: "All 12 AI automation examples at a glance",
        paragraphs: [
          "The table shows how each workflow starts and ends. Details follow, grouped by area.",
        ],
        table: {
          columns: ["Example", "What comes in", "What comes out"],
          rows: [
            ["1. Support ticket triage", "New tickets and emails", "Labelled tickets in the right queue"],
            ["2. Reply drafting", "A customer question", "A draft with links to the source"],
            ["3. Customer feedback analysis", "Reviews, surveys, tickets", "A ranked list of problems with quotes"],
            ["4. Invoice intake", "Supplier invoices", "Checked records ready for approval"],
            ["5. Order entry from email", "Orders in free text or PDF", "A prepared order for a person to confirm"],
            ["6. Supplier onboarding", "Forms and certificates", "A complete file and a list of gaps"],
            ["7. Product attributes", "Supplier files and pages", "Suggested values with evidence"],
            ["8. Product image checks", "Catalogue images", "A queue of images to fix"],
            ["9. Content fact-checking", "Draft pages", "Claims marked as supported or not"],
            ["10. Weekly reports", "Tickets, spreadsheets, updates", "A draft report for the owner"],
            ["11. Competitor monitoring", "Approved public pages", "A short brief on what changed"],
            ["12. Data quality checks", "Records from your systems", "A correction list"],
          ],
        },
      },
      {
        heading: "Customer support: examples 1 to 3",
        paragraphs: [
          "Support is a popular starting point because volume is high and results are easy to measure. In a large field study published in 2025, agents with an AI assistant were about 15 per cent more productive on average. The biggest gains went to less experienced staff.",
          "All three workflows can run on the helpdesk you already use. The guide to [customer service automation](/insights/customer-service-automation-with-ai) has a six-week pilot plan, and [voice of customer analysis](/insights/review-intelligence-automation) covers the third example.",
        ],
        table: {
          columns: ["Example", "What AI does", "What a person checks", "What to measure"],
          rows: [
            ["1. Ticket triage", "Reads the message and labels topic, urgency and language", "Uncertain labels, complaints, legal topics", "Time to first response, wrong routing"],
            ["2. Reply drafting", "Finds the approved article in an [AI knowledge base](/insights/ai-knowledge-base) and drafts an answer", "Every reply before it is sent", "Handling time, share of drafts sent with small edits"],
            ["3. Feedback analysis", "Groups comments by cause and keeps the quotes", "The categories and any surprising finding", "Share of feedback read, fixes made"],
          ],
        },
      },
      {
        heading: "Documents and back office: examples 4 to 6",
        paragraphs: [
          "People in the back office spend much of their time retyping information from one document into another system. Current document tools need less preparation than they used to. Google's custom extractor, for example, can start from a list of fields without training documents, although accuracy improves when you add examples.",
          "Reading the document is the easy part. The value comes from the checks that follow. See [invoice processing automation](/insights/invoice-processing-automation) and [intelligent document processing](/insights/document-processing-data-extraction-automation).",
        ],
        table: {
          columns: ["Example", "What AI does", "What a person checks", "What to measure"],
          rows: [
            ["4. Invoice intake", "Reads supplier, lines, tax and totals", "Mismatches found by [3-way matching](/insights/3-way-matching), new suppliers, bank details", "Share of invoices passed without retyping"],
            ["5. Order entry from email", "Turns free text into order lines and matches product codes", "Unknown products, unusual quantities", "Time from email to confirmed order"],
            ["6. Supplier onboarding", "Extracts company details and expiry dates, lists what is missing", "Certificates and risk decisions", "Time to a complete file"],
          ],
        },
      },
      {
        heading: "Product data and content: examples 7 to 9",
        paragraphs: [
          "Catalogue work is repetitive, and mistakes are visible to customers. The rule for all three examples is the same: AI suggests and shows its source, and an empty field is better than a guess.",
          "Read more about [product data enrichment](/insights/product-data-cleanup-automation), [image checks](/insights/image-qa-compliance-automation) and [content fact-checking](/insights/content-fact-checking-automation). Research with professional fact-checkers shows why evidence matters: they need to see how a verdict was reached before they can rely on it.",
        ],
        table: {
          columns: ["Example", "What AI does", "What a person checks", "What to measure"],
          rows: [
            ["7. Product attributes", "Takes size, material and compatibility from supplier files", "Conflicts, safety and compatibility claims", "Share of products with complete data"],
            ["8. Image checks", "Flags watermarks, old packaging and the wrong product", "The flagged images", "Problems missed, false alarms"],
            ["9. Content fact-checking", "Lists each claim and compares it with approved sources", "Claims without support", "Wrong claims that reached publication"],
          ],
        },
      },
      {
        heading: "Reporting and monitoring: examples 10 to 12",
        paragraphs: [
          "Reports take a long time to prepare because the information is scattered. AI can collect and draft, and the owner still signs off the facts. Release notes are a simple version of the same idea: Atlassian's Jira already builds them from the work items in a release.",
          "See [reporting automation](/insights/reporting-coordination-automation) and [competitive intelligence tools](/insights/market-competitor-monitoring-automation) for full guides.",
        ],
        table: {
          columns: ["Example", "What AI does", "What a person checks", "What to measure"],
          rows: [
            ["10. Weekly reports", "Groups updates, explains changes, marks missing information", "All facts before sending", "Preparation time, late reports"],
            ["11. Competitor monitoring", "Compares pages with the last version and describes the change", "What the change means", "Share of alerts that led to an action"],
            ["12. Data quality checks", "Finds likely duplicates and values that look wrong", "Every correction before it is saved", "Errors found later by customers or finance"],
          ],
        },
      },
      {
        heading: "Workflow automation examples that do not need AI",
        paragraphs: [
          "Many processes improve with plain rules. They are cheaper to run and always give the same result. Add AI only for the step where someone has to read, look or interpret.",
        ],
        bullets: [
          "Send an approval request when a purchase is above a set amount.",
          "Create a customer record when a contract is signed.",
          "Remind the account owner before a renewal date.",
          "Copy paid orders from the shop to the finance system.",
          "Send a report that contains only numbers from one system.",
        ],
      },
      {
        heading: "How to choose your first example",
        paragraphs: [
          "Pick two or three examples that match complaints you already hear, then compare them with these questions. The [automation assessment checklist](/insights/how-to-know-if-a-workflow-is-worth-automating) turns them into a score.",
        ],
        bullets: [
          "Does it happen at least every week?",
          "Can someone tell in seconds whether the result is right?",
          "Do you have past cases to test with?",
          "Can you undo a mistake before it reaches a customer?",
          "Does one person want to own it?",
        ],
      },
      {
        heading: "What to measure in the first weeks",
        paragraphs: [
          "Record the manual process before you change it. Then track the same few figures as percentages of that starting point, so that a busy week does not hide the result.",
          "These examples match the [four areas SmartCore automates](/ai-workflow-automation). We begin with one process, a measured starting point and a pilot on real data.",
        ],
        table: {
          columns: ["Measure", "What it tells you"],
          rows: [
            ["Time per case, compared with before", "Whether the work is really faster, including review"],
            ["Share of results corrected", "Whether people can trust the output"],
            ["Share of cases sent to a person", "Whether the rules are too strict or too loose"],
            ["Errors found later", "What the whole process let through"],
            ["Share of the team using it", "Whether it helps in practice"],
          ],
        },
      },
    ],
    faq: [
      {
        question: "What is an example of AI automation?",
        answer:
          "A supplier invoice arrives by email. AI reads the fields, rules compare them with the purchase order, and matching invoices go to approval. If something does not match, a finance colleague sees the difference and decides.",
      },
      {
        question: "What is a good first AI automation for a small business?",
        answer:
          "Sorting enquiries, reading invoices or preparing a weekly report. Try the AI features in your current software first, and build a workflow only if the task crosses several apps.",
      },
      {
        question: "What is the difference between workflow automation and AI automation?",
        answer:
          "Workflow automation follows fixed rules and moves data between systems. AI automation adds steps that read, sort, extract or draft. Most useful processes combine both.",
      },
      {
        question: "Which processes should not be automated first?",
        answer:
          "Avoid work that is rare, has no clear right answer, or can cause harm before anyone notices. Refunds, price changes and decisions about people need strict rules and a person.",
      },
      {
        question: "Which tools are used for these examples?",
        answer:
          "Usually a workflow platform such as n8n, Make, Zapier or Power Automate, an AI model, and the systems you already use. The guide to [AI automation tools](/insights/ai-workflow-automation-tools) compares the types.",
      },
    ],
    sources: [sources.generativeAiAtWork, sources.googleDocumentAi, sources.factChecking, sources.atlassianReleaseNotes],
    related: [
      "how-to-know-if-a-workflow-is-worth-automating",
      "what-is-ai-workflow-automation",
      "customer-service-automation-with-ai",
      "ai-workflow-automation-tools",
    ],
  },
]
