import type { Insight, InsightReviewer } from "@/lib/insights"

const sources = {
  mckinseyStateAi: {
    title: "McKinsey: The State of AI in 2026, Global Survey",
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
  },
  anthropicAgents: {
    title: "Anthropic: Building effective agents",
    url: "https://www.anthropic.com/engineering/building-effective-agents",
  },
}

const reviewer: InsightReviewer = {
  name: "SmartCore Technologies editorial review",
  affiliation: "SmartCore Technologies",
}

export const assessmentChecklistInsights: Insight[] = [
  {
    slug: "how-to-know-if-a-workflow-is-worth-automating",
    title: "AI Automation Assessment Checklist: Should You Automate This at All?",
    seoTitle: "AI Automation Assessment Checklist for Workflows",
    description:
      "A checklist for deciding whether to automate a workflow, fix it first or leave it alone, with a 12-point score and two worked examples.",
    seoDescription:
      "Use this AI automation assessment checklist to score a workflow from 0 to 12 and decide whether to automate it, fix it first or leave it manual.",
    category: "Guide",
    publishedAt: "2026-07-23",
    updatedAt: "2026-12-26",
    targetQuery: "AI automation assessment checklist",
    searchIntent: "Implementation",
    keywords: [
      "AI automation assessment checklist",
      "AI automation assessment",
      "workflow automation checklist",
      "workflow audit",
      "which processes to automate",
      "how to automate business processes",
      "automation assessment",
      "automation feasibility checklist",
    ],
    summary:
      "The most useful result of an automation assessment can be 'leave it alone'. Automating a process that nobody owns, or that happens twice a year, creates a second problem on top of the first. This checklist gives you a score from 0 to 12 and one of four answers: automate, fix it first, collect better data, or keep it manual.",
    answerBox: {
      heading: "How do you know if a workflow is worth automating?",
      paragraphs: [
        "It is worth automating when the work happens often, starts from information you can access, has a clear right answer, and allows someone to catch a mistake before it causes harm. If one of these is missing, fix that first.",
      ],
      bullets: [
        "10 to 12 points: test it.",
        "7 to 9: fix the weakest point, then test.",
        "0 to 6: do not automate yet.",
      ],
    },
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies. The Workflow Fit Score is the scoring we use in workflow audits. The scored examples are illustrative.",
    takeaways: [
      "Look for reasons not to automate first. It saves the most money.",
      "A zero for risk or clarity stops the project, whatever the total is.",
      "Score real cases, not the process as the manual describes it.",
      "Many good projects need a fixed rule and no AI at all.",
    ],
    sections: [
      {
        heading: "Five signs that you should not automate yet",
        paragraphs: [
          "Start here. If one of these is true, the checklist can wait, because the better next step is already clear.",
        ],
        table: {
          columns: ["Sign", "Why it matters", "Do this instead"],
          rows: [
            ["Two people do the task in two different ways", "The software would copy the confusion", "Agree on one way of working"],
            ["Nobody owns the result", "No one will fix it when it breaks", "Name an owner, or stop doing the task"],
            ["It happens a few times a year", "Building and maintaining it takes longer than doing it", "Write a one-page guide"],
            ["The process will change soon", "You would build it twice", "Wait for the change"],
            ["Nobody reads the output", "You would automate waste", "Cancel the report and see who asks for it"],
          ],
        },
      },
      {
        heading: "Describe the work in one sentence",
        paragraphs: [
          "If the sentence is hard to write, the idea is not ready to score. Use this form: when [this happens], [someone] turns [this input] into [this result] for [this person].",
        ],
        table: {
          columns: ["Too vague to score", "Ready to score"],
          rows: [
            ["Use AI in customer support", "When a ticket arrives, an agent reads it and sends it to the right queue"],
            ["Automate finance", "When a supplier invoice arrives, finance compares it with the order before approval"],
            ["AI for reporting", "Every Monday, the operations manager turns last week's tickets into a one-page summary for the directors"],
          ],
        },
      },
      {
        heading: "The checklist: score six questions",
        paragraphs: [
          "This is the SmartCore Workflow Fit Score. Give 0, 1 or 2 points for each question. Score it together with the person who does the work, because managers often remember the process as it was designed.",
        ],
        table: {
          columns: ["Question", "0 points", "1 point", "2 points"],
          rows: [
            ["How often does it happen?", "A few times a year", "Every month, or unevenly", "Every week or more"],
            ["Can you get the information it needs?", "It is missing or locked away", "It exists but is messy", "You have real examples ready to use"],
            ["Is the right answer clear?", "People disagree", "Mostly clear", "Two people would give the same answer"],
            ["Can someone check the result?", "Errors appear much later", "Some cases can be checked", "Seconds to check, before it is used"],
            ["What happens when it is wrong?", "Serious harm, hard to undo", "Costly but repairable", "Easy to correct"],
            ["What is it worth?", "Little would change", "Some benefit, not measured", "Clear cost in time, errors or delay"],
          ],
        },
      },
      {
        heading: "How to read your score",
        paragraphs: [
          "Add the points. Then look at the lowest answer, because it usually matters more than the total. A zero for 'Is the right answer clear?' or 'What happens when it is wrong?' means stop, even if the other questions score well.",
        ],
        table: {
          columns: ["Score", "What it means", "Next step"],
          rows: [
            ["10 to 12", "A good candidate", "Test it on past cases"],
            ["7 to 9", "Promising, with a weak point", "Fix the lowest answer first, then score again"],
            ["4 to 6", "The process needs work", "Simplify it, name an owner or collect better data"],
            ["0 to 3", "Not worth it now", "Keep it manual and look at another process"],
          ],
        },
      },
      {
        heading: "Three examples, scored",
        paragraphs: [
          "These examples are illustrative. The supplier negotiation is important to the company and still a poor candidate. Importance and fit are different things.",
        ],
        table: {
          columns: ["Question", "Supplier invoices", "Weekly report", "Yearly supplier negotiation"],
          rows: [
            ["How often", "2", "2", "0"],
            ["Information", "2", "1", "1"],
            ["Clear answer", "2", "1", "0"],
            ["Can be checked", "2", "2", "1"],
            ["When it is wrong", "1", "2", "0"],
            ["Worth", "2", "1", "2"],
            ["Total", "11: test it", "9: clean the data first", "4, with two stops: keep it manual"],
          ],
        },
      },
      {
        heading: "Does it need AI, or only a rule?",
        paragraphs: [
          "A high score says that the work can be automated. It does not say that you need AI. Anthropic gives the same advice to people who build with its models: find the simplest solution, and add complexity only when it is needed.",
        ],
        table: {
          columns: ["The work is mostly", "Use", "Example"],
          rows: [
            ["Moving known data between systems", "A fixed rule", "Copy paid orders to the finance system"],
            ["Comparing numbers", "A fixed rule", "[3-way matching](/insights/3-way-matching) of order, receipt and invoice"],
            ["Reading text, documents or images", "AI with a check", "Sort emails, read certificates"],
            ["Finding an answer in many documents", "AI with links to sources", "An [AI knowledge base](/insights/ai-knowledge-base) for support"],
            ["Deciding with no clear right answer", "A person", "Hiring, pricing strategy, complaints"],
          ],
        },
      },
      {
        heading: "Collect 20 real cases before you decide",
        paragraphs: [
          "Process documents show how work should happen. Real cases show how it does. Take the last 20, without choosing the tidy ones, and note what happened to each.",
        ],
        bullets: [
          "How many followed the normal path from start to finish?",
          "Where did someone stop to ask a question?",
          "Which information was missing or wrong?",
          "How often was the result changed later?",
          "What did the person know that is not written down anywhere?",
        ],
      },
      {
        heading: "What to do with each answer",
        paragraphs: [
          "McKinsey's 2026 survey found that nearly three-quarters of the companies that get the most from AI had fundamentally redesigned workflows, compared with a quarter of the others. 'Fix it first' is often the most valuable answer on this list.",
        ],
        table: {
          columns: ["Answer", "What you do", "What you do not do"],
          rows: [
            ["Automate", "Run a small test on past cases, then on live work with a person checking", "Start with the whole department"],
            ["Fix it first", "Remove steps, agree on one way, name an owner", "Buy software to hide the problem"],
            ["Collect better data", "Agree the fields and clean the source", "Expect AI to repair missing information"],
            ["Keep it manual", "Write a short guide and review it in six months", "Feel that you have failed"],
          ],
        },
      },
      {
        heading: "Before you go live",
        paragraphs: [
          "Agree these points before the test starts, so that the result cannot be explained away afterwards. A [one to two week workflow audit](/ai-workflow-automation#process) can answer them with your own data. If you have a long list of ideas, rank them first with the guide to [AI use cases](/insights/ai-use-case-prioritization).",
        ],
        bullets: [
          "The figure that must improve, and by how much.",
          "Which cases always go to a person.",
          "Who checks the results, and how much time they have.",
          "How to switch it off and go back to the manual process.",
          "Who looks after it in three months.",
        ],
      },
    ],
    faq: [
      {
        question: "What is an AI automation assessment?",
        answer:
          "It is a short review of one workflow to decide whether to automate it, fix it first, improve the data or keep it manual. It looks at frequency, information, clarity, checking, risk and value.",
      },
      {
        question: "Which processes should be automated first?",
        answer:
          "Frequent work with a clear right answer that someone can check quickly, such as sorting tickets, checking invoices or preparing a weekly report.",
      },
      {
        question: "When should you not automate a process?",
        answer:
          "When it is rare, has no owner, is about to change, or has no agreed right answer. Also wait if a mistake would cause serious harm before anyone could notice.",
      },
      {
        question: "How many examples do we need for an assessment?",
        answer:
          "About 20 recent cases are enough to see how the work really happens. You will need more for testing, including the unusual and difficult ones.",
      },
      {
        question: "Is this the same as an AI readiness assessment?",
        answer:
          "No. This checklist scores one workflow. An [AI readiness assessment](/insights/ai-readiness-assessment) looks at the whole organisation: skills, data, risk and ownership.",
      },
    ],
    sources: [sources.mckinseyStateAi, sources.anthropicAgents],
    related: [
      "ai-use-case-prioritization",
      "ai-workflow-automation-examples",
      "ai-automation-consulting-tool-or-custom-workflow",
      "ai-readiness-assessment",
    ],
  },
]
