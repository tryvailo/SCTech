import type { Insight, InsightReviewer } from "@/lib/insights"

const sources = {
  nvidiaRetail: {
    title: "NVIDIA: State of AI in Retail and CPG, 2026 survey",
    url: "https://blogs.nvidia.com/blog/ai-in-retail-cpg-survey-2026/",
  },
  mckinseyStateAi: {
    title: "McKinsey: The State of AI in 2026, Global Survey",
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
  },
  happyReturns: {
    title: "Happy Returns: Returns Happen 2026 report (PDF)",
    url: "https://static1.squarespace.com/static/5e1c37cf9b245f360f07ee55/t/6acfc2a86393970b519c3ac3/1792000680839/Returns+Happen+2026+-+REPORT+-+Happy+Returns.pdf",
  },
  openAiFeed: {
    title: "OpenAI Developers: product feed schema for ChatGPT",
    url: "https://developers.openai.com/commerce/specs/file-upload/products",
  },
  googleUcp: {
    title: "Google for Developers: Universal Commerce Protocol guide",
    url: "https://developers.google.com/merchant/ucp",
  },
  googleProductData: {
    title: "Google Merchant Center Help: product data specification",
    url: "https://support.google.com/merchants/answer/7052112?hl=en",
  },
  shopifyAgentic: {
    title: "Shopify: agentic-ready product data",
    url: "https://www.shopify.com/enterprise/blog/agentic-ready-product-data",
  },
  euArticle50: {
    title: "EU AI Act, Article 50: Transparency obligations",
    url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50",
  },
  euArticle14: {
    title: "EU AI Act, Article 14: Human oversight",
    url: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14",
  },
  icoSolelyAutomated: {
    title: "ICO: what the UK GDPR says about automated decision-making (December 2026)",
    url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making/what-does-the-uk-gdpr-say-about-adm/",
  },
  biasInTheLoop: {
    title: "Beck, Eckman, Kern and Kreuter: Bias in the Loop, How Humans Evaluate AI-Generated Suggestions",
    url: "https://arxiv.org/abs/2509.08514",
  },
  n8nHumanReview: {
    title: "n8n Docs: human-in-the-loop for tools",
    url: "https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools",
  },
}

const reviewer: InsightReviewer = {
  name: "SmartCore Technologies editorial review",
  affiliation: "SmartCore Technologies",
}

export const aiOperationsInsights: Insight[] = [
  {
    slug: "ai-in-ecommerce",
    title: "AI in E-commerce: Where It Pays Off in Operations",
    seoTitle: "AI in E-commerce: Where It Pays Off",
    description:
      "Where AI helps in e-commerce operations, which process to start with, how to prepare product data for AI shopping assistants, and what to keep under human control.",
    seoDescription:
      "Where AI in e-commerce pays off: support, product data, returns, supplier documents and reviews. How to choose a first project and what to keep manual.",
    category: "Guide",
    readingTime: "10 min read",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-23",
    targetQuery: "AI in ecommerce",
    searchIntent: "Commercial Investigation",
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies, which builds AI workflows for operations teams. Examples are illustrative and do not describe client work.",
    keywords: [
      "AI in ecommerce",
      "AI for ecommerce",
      "ecommerce AI",
      "ecommerce automation",
      "ecommerce workflow automation",
      "AI use cases in ecommerce",
      "AI in ecommerce examples",
      "generative AI in ecommerce",
    ],
    summary:
      "In e-commerce operations, AI pays off first in work that is frequent, full of text or images, and easy to check: order questions, product data, return reasons, supplier documents and reviews. Start with one of these, measure it for a few weeks against the manual process, and leave prices, refunds and product claims under human control.",
    answerBox: {
      heading: "Where should an e-commerce team use AI first?",
      paragraphs: [
        "Pick the process that takes the most hours and has the clearest right answer. For many online shops that is either order questions in support or missing product data. Let AI prepare the work, and let a person approve what customers will see.",
      ],
      bullets: [
        "Good first projects: sorting tickets, filling in product attributes, grouping return reasons.",
        "Good second projects: supplier invoices, image checks, competitor tracking.",
        "Leave for later: automatic refunds, price changes and answers about safety.",
      ],
    },
    takeaways: [
      "Most retailers in NVIDIA's 2026 survey said AI cut their costs, but only 37 per cent put the cut above 10 per cent. Where you apply it matters.",
      "Support, product data and returns are linked. A fix on the product page can reduce both tickets and returns.",
      "AI shopping assistants read your product feed, so complete and correct attributes now matter in one more place.",
      "Never let AI fill a gap in product data with a guess. Leave the field empty and send it to a person.",
      "A first project should show a measured result in about six weeks.",
    ],
    sections: [
      {
        heading: "Where AI helps in e-commerce operations",
        paragraphs: [
          "Most articles about AI in e-commerce talk about recommendations and personalised shops. Your platform probably offers those features already. The work below happens behind the shop, where people still copy, read, sort and check by hand.",
        ],
        table: {
          columns: ["Process", "What AI does", "What a person does", "What to measure"],
          rows: [
            ["Order questions", "Reads the message, finds the order, drafts a reply", "Approves unusual cases", "Handling time, first response time"],
            ["Product data", "Takes attributes from supplier files and suggests values", "Approves changes before they go live", "Share of complete products, errors"],
            ["Returns", "Groups the written reasons by product and cause", "Decides what to fix", "Return rate on the fixed products"],
            ["Supplier documents", "Extracts lines from invoices and compares them with orders", "Handles mismatches", "Minutes per document, errors"],
            ["Catalogue images", "Flags wrong size, background, text or missing angles", "Checks the flagged images", "Time to publish"],
            ["Reviews", "Finds repeated complaints and links them to quotes", "Agrees the action", "Share of reviews read, fixes made"],
            ["Competitor tracking", "Collects public prices and range changes", "Decides whether to react", "Preparation time"],
          ],
        },
        bullets: [
          "We have separate guides for [customer service](/insights/customer-service-automation-with-ai), [product data](/insights/product-data-cleanup-automation), [invoices](/insights/invoice-processing-automation), [image checks](/insights/image-qa-compliance-automation), [customer feedback](/insights/review-intelligence-automation) and [competitor tracking](/insights/market-competitor-monitoring-automation).",
        ],
      },
      {
        heading: "What the surveys say about results",
        paragraphs: [
          "NVIDIA's 2026 survey of retail and consumer goods companies found that 91 per cent were using or assessing AI. Asked about costs, 95 per cent said AI had helped to reduce them, and 37 per cent said the reduction was more than 10 per cent. NVIDIA sells the hardware that AI runs on, so read the first number with care. The second one is more useful: for most companies, the reduction was 10 per cent or less.",
          "McKinsey's 2026 survey covers all industries and points the same way: only 37 per cent of respondents see any effect on company-wide profit. Nearly three-quarters of the companies that get the most from AI say they fundamentally redesigned workflows, compared with a quarter of the rest. So choose one process and change how it runs. Adding AI to ten places at once rarely shows up in the figures.",
        ],
      },
      {
        heading: "Which process should you start with?",
        paragraphs: [
          "Start from the complaint you hear most often inside the company, then check that the basic conditions are in place. If two processes look equal, choose the one with a person who wants to own it. The [automation checklist](/insights/how-to-know-if-a-workflow-is-worth-automating) helps you score each one.",
        ],
        table: {
          columns: ["What you hear", "Start with", "Check first"],
          rows: [
            ["\"Support cannot keep up at peak\"", "Sorting tickets and drafting order replies", "Can the system read live order and courier status?"],
            ["\"New products take weeks to go live\"", "Product attributes from supplier files", "Do you have a list of accepted values?"],
            ["\"We do not know why people send it back\"", "Grouping return reasons", "Do customers write a reason, or only pick from a list?"],
            ["\"Finance retypes supplier invoices\"", "Invoice extraction and matching", "Are purchase orders in one system?"],
            ["\"We learn about problems from bad reviews\"", "Weekly summary of reviews and tickets", "Who will act on it?"],
          ],
        },
      },
      {
        heading: "Example: from return reasons to a better product page",
        paragraphs: [
          "Happy Returns, a returns company, puts the 2026 return rate for online purchases at 18 per cent, against 9 per cent in shops. Some of those returns start with a product page that did not say enough. This illustrative example shows how one small workflow can find them.",
        ],
        bullets: [
          "Collect: each Monday the workflow takes last week's return comments, support messages and reviews, and matches them to product codes.",
          "Group: AI sorts the comments into causes such as size, colour, damage, missing part or wrong item, and keeps the original quotes.",
          "Flag: a rule picks products where one cause appears far more often than usual. One jacket shows 14 comments saying it runs small.",
          "Draft: AI prepares a size note for the product page and lists the quotes behind it.",
          "Approve: a merchandiser checks the garment measurements, edits the note and publishes it.",
          "Measure: compare the return rate for that product over the next four to eight weeks with similar products you did not change.",
        ],
      },
      {
        heading: "Agentic commerce: product data that AI assistants can read",
        paragraphs: [
          "Agentic commerce means that an AI assistant finds, compares and sometimes buys a product for the customer. ChatGPT and Google both accept product feeds for this. Shopify reports that orders referred by AI tools grew nearly 13 times in the year to the first quarter of 2026. That figure shows growth, and it does not tell you the share of total sales, so treat this as preparation.",
          "The good news is that the preparation is ordinary product data work, and it also helps your own search, filters and adverts. Our guide to [agentic commerce](/insights/agentic-commerce) explains the ACP and UCP standards and what works today.",
        ],
        bullets: [
          "Cover the basics. OpenAI's feed asks for nine basic fields: item ID, title, description, link, brand, seller name, image, availability and price. It also needs the target countries and the store country.",
          "Submit each variant as its own item, with its own price, stock and image, and link the variants as one group.",
          "Use literal titles. \"Waterproof trail running shoes, black, size 10\" tells an assistant more than a campaign name.",
          "Leave unknown values out. OpenAI's guidance says to omit them, so do not let AI invent a barcode or a material.",
          "Label AI-written titles. Google Merchant Center asks you to use the structured title attribute for titles made with generative AI.",
          "Reuse what you have. Google's Universal Commerce Protocol, which lets shoppers buy inside its AI search, builds on your existing Merchant Center feeds.",
        ],
      },
      {
        heading: "What to keep under human control",
        paragraphs: [
          "In some tasks a single mistake is expensive. Each one below has a safer version that still saves time. Our guide to [human in the loop AI](/insights/human-in-the-loop-ai) shows how to set up checks that catch mistakes without slowing everyone down.",
          "If you sell to customers in the EU, Article 50 of the EU AI Act has required chatbots to make clear that people are talking to AI since 2 August 2026.",
        ],
        table: {
          columns: ["Task", "What can go wrong", "Safer version"],
          rows: [
            ["Refunds", "Wrong amount, or someone learns to trick the system", "Fixed rules for small, clear cases. A person approves the rest"],
            ["Price changes", "One bad competitor price spreads across the range", "AI suggests, with minimum margin and daily limits set by rules"],
            ["Safety and compatibility claims", "A customer relies on an invented fact", "Only publish values that link to a supplier document"],
            ["Complaints and vulnerable customers", "A tactless automatic reply", "Send to a trained person straight away"],
            ["Customer chatbot", "Confident wrong answers about policy", "Answer only from approved pages, with an easy route to a person"],
          ],
        },
      },
      {
        heading: "A six-week plan for the first project",
        paragraphs: [
          "One process, one category or ticket type, and one owner. That is enough to learn whether the idea works.",
        ],
        table: {
          columns: ["Week", "Action", "Result"],
          rows: [
            ["1", "Measure the manual process: volume, minutes per case, errors", "A baseline you can compare with"],
            ["2", "Collect 50 to 100 past cases with correct answers. Agree access to systems", "A test set"],
            ["3", "Build the workflow and run it on the test set. Fix the common mistakes", "Known accuracy before launch"],
            ["4 to 5", "Run on live work. A person approves every result", "Real time and error figures"],
            ["6", "Compare with the baseline, including running costs and review time", "A decision to expand, adjust or stop"],
          ],
        },
      },
      {
        heading: "Where to start",
        paragraphs: [
          "Choose the process your team complains about most and count how often it happens in a week. If it is several hundred times and the answers are easy to check, it is a good candidate.",
          "SmartCore works with e-commerce and marketplace teams in the UK and US, fully remotely. We start with a [one to two week workflow audit](/ai-workflow-automation#process), then build a pilot on your own data.",
        ],
      },
    ],
    faq: [
      {
        question: "How is AI used in e-commerce?",
        answer:
          "Behind the shop, AI sorts support messages, drafts replies, fills in product attributes, groups return reasons, reads supplier invoices and summarises reviews. In the shop itself, it powers search, recommendations and chat assistants.",
      },
      {
        question: "What is the best first AI project for an online shop?",
        answer:
          "Choose a frequent task with a clear right answer. Sorting support tickets and completing product attributes are common choices, because a person can check the result in seconds and the time saved is easy to measure.",
      },
      {
        question: "What is agentic commerce?",
        answer:
          "Agentic commerce is shopping where an AI assistant finds, compares and sometimes buys products for the customer. To appear there, a shop needs complete product data with correct prices and stock.",
      },
      {
        question: "Can a small e-commerce business use AI?",
        answer:
          "Yes. Start with the AI features already in your shop platform and helpdesk. A custom workflow makes sense when a task takes many hours a week and involves several systems that do not talk to each other.",
      },
      {
        question: "Will AI reduce returns?",
        answer:
          "It can help with returns caused by unclear sizes, descriptions or images, because it finds the pattern in customer comments. The reduction comes from fixing the product page, so someone needs to own that fix.",
      },
    ],
    sources: [
      sources.nvidiaRetail,
      sources.mckinseyStateAi,
      sources.happyReturns,
      sources.openAiFeed,
      sources.googleUcp,
      sources.googleProductData,
      sources.shopifyAgentic,
      sources.euArticle50,
    ],
    related: [
      "product-data-cleanup-automation",
      "customer-service-automation-with-ai",
      "review-intelligence-automation",
      "human-in-the-loop-ai",
    ],
  },
  {
    slug: "human-in-the-loop-ai",
    title: "Human in the Loop AI: Where People Should Check",
    seoTitle: "Human in the Loop AI: Where People Should Check",
    description:
      "What human in the loop AI means, why many human checks do not work, where to place them in a workflow, how to test reviewers and when to check less.",
    seoDescription:
      "What human in the loop AI means, why approvals turn into rubber stamps, where to put human checks in a workflow, and how to know when to check less.",
    category: "Guide",
    readingTime: "10 min read",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    targetQuery: "human in the loop AI",
    searchIntent: "Informational",
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies as a practical guide for operations teams. Examples are illustrative. It is not legal advice.",
    keywords: [
      "human in the loop AI",
      "human in the loop",
      "what is human in the loop",
      "human in the loop meaning",
      "human on the loop",
      "human in the loop workflow",
      "human in the loop examples",
      "human oversight of AI",
      "automation bias",
    ],
    summary:
      "Human in the loop means that an AI system stops at a chosen point and a person decides what happens next. It works only when the person has the evidence, the time and the authority to say no. Put the check where a mistake would be costly or hard to undo, send people the cases that need judgement, and test whether they catch errors.",
    answerBox: {
      heading: "Where should a person check the AI?",
      paragraphs: [
        "Check before anything that moves money, reaches a customer, deletes data or affects someone's rights. For low-risk work that you can undo, check a sample afterwards. If people approve everything in seconds, the check is not working and needs a new design.",
      ],
      bullets: [
        "Before the action: payments, refunds, messages to customers, decisions about people.",
        "After the action, on a sample: ticket labels, internal summaries, draft tags.",
        "Always: cases that break a rule, look new or carry a high value.",
      ],
    },
    takeaways: [
      "A person in the process does not make it safe. The design of the check does.",
      "In a 2,784-person experiment, people who liked AI missed more of its mistakes than people who were sceptical.",
      "Rejecting a result should take as little effort as approving it.",
      "Plant known errors in the queue. The share that reviewers catch tells you if the check works.",
      "The ICO says checking a sample does not count as human involvement in each individual decision about a person.",
    ],
    sections: [
      {
        heading: "What does human in the loop mean?",
        paragraphs: [
          "Human in the loop (HITL) describes a process where AI does part of the work and a person must act before it continues. The term also has an older use in machine learning, where people label data to train a model. This guide covers the first meaning, because that is the one operations teams have to design.",
          "Two related terms are often mixed up with it. The difference is when the person acts.",
        ],
        table: {
          columns: ["Model", "When the person acts", "Example"],
          rows: [
            ["Human in the loop", "Before the result is used. Nothing happens without them", "A support agent approves each drafted refund reply"],
            ["Human on the loop", "While it runs. They watch and can step in", "A team lead watches automatic ticket routing and can pause it"],
            ["Human out of the loop", "Only when something is reported", "Duplicate newsletter sign-ups are merged automatically"],
          ],
        },
      },
      {
        heading: "Why human checks fail",
        paragraphs: [
          "When a system is right most of the time, people stop looking. Researchers call this automation bias. A randomised experiment with 2,784 participants, led by Jacob Beck, tested how people review AI suggestions. Participants who were sceptical of AI caught errors more reliably. Those who liked automation accepted more wrong suggestions.",
          "The same study has a useful lesson for anyone who designs a review screen. When reviewers had to correct each error they flagged, they reported fewer errors and let more wrong suggestions through. They also made fewer unnecessary changes, so overall accuracy stayed about the same. That is little comfort if a missed error costs you more than an unnecessary edit. When saying no creates work, people say yes more often.",
        ],
        bullets: [
          "Warning sign: almost everything is approved, week after week.",
          "Warning sign: an approval takes a few seconds, although reading the case takes a minute.",
          "Warning sign: the reviewer sees the AI answer but not the document it came from.",
          "Warning sign: there is a daily target for approvals, and none for errors found.",
          "Warning sign: nobody can remember the last time a result was rejected.",
        ],
      },
      {
        heading: "Where to place the human check",
        paragraphs: [
          "Ask two questions about each action in the process. How bad is a mistake? Can you undo it before it causes harm? The answers tell you how much checking you need.",
          "Put one good check at the point where the action can no longer be undone. With three weak checks in a row, each person starts to rely on the other two.",
        ],
        table: {
          columns: ["Type of action", "Example", "Human check"],
          rows: [
            ["Easy to undo, low cost", "Labels on tickets, internal tags", "A sample each week"],
            ["Used inside the company", "Report summary, meeting notes", "The person who uses it checks it"],
            ["Seen by customers", "Replies, product descriptions", "Approval first. Move to samples when the results are stable"],
            ["Moves money or changes records", "Refunds, payments, supplier bank details", "Approval every time above a set limit"],
            ["Hard or impossible to undo", "Deleting data, cancelling orders", "Approval every time"],
            ["Affects a person's rights or income", "Hiring, pay, credit", "A real decision by a trained person, plus legal advice"],
          ],
        },
      },
      {
        heading: "Which cases should go to a person?",
        paragraphs: [
          "Once a process runs well, people should see the cases that need them. Use several simple triggers, because no single one catches everything.",
        ],
        bullets: [
          "A rule fails: the invoice total does not match the lines, or the order number does not exist.",
          "The value is high: set an amount above which a person always decides.",
          "The case is new: a new supplier, a new document layout, a language you have not tested.",
          "The topic is sensitive: complaints, health, legal threats, vulnerable customers.",
          "The source is missing: the AI cannot point to the line that supports its answer.",
          "Random sample: a small share of cases that passed every test, so you can find problems you did not expect.",
        ],
      },
      {
        heading: "How much reviewer time will you need?",
        paragraphs: [
          "Work this out before you build, because review time can be the largest running cost. If reviewers do not have these hours, reduce the number of cases the system takes. Do not ask people to check faster.",
          "Here is an illustrative process with 1,000 cases a week and two minutes per review.",
        ],
        table: {
          columns: ["Approach", "Cases reviewed", "Reviewer time per week"],
          rows: [
            ["Check everything", "1,000", "About 33 hours"],
            ["Check the 20 per cent that meet a trigger", "200", "About 7 hours"],
            ["The same, plus 5 per cent of the rest", "240", "8 hours"],
          ],
        },
      },
      {
        heading: "How to design a review people can do well",
        paragraphs: [
          "A good review screen answers one question: is this right, and how do I know? The reviewer should not have to open three other systems to find out.",
        ],
        bullets: [
          "Show the evidence next to the answer: the original email, the line on the invoice, the paragraph in the policy.",
          "Highlight what the AI added or changed.",
          "Say why this case was sent for review.",
          "Offer three actions that take equal effort: approve, edit, or reject with a short reason.",
          "Let people reject without fixing. Someone else, or a later step, can make the correction.",
          "Name a person who answers difficult questions, so reviewers do not guess.",
          "Use the reasons for rejection each week to improve the rules and instructions.",
        ],
      },
      {
        heading: "How to test that the check works",
        paragraphs: [
          "Most teams measure how accurate the AI is. Few measure how well people catch its mistakes. Put a handful of cases with known errors into the queue each month, and tell the team you are doing it. You are testing the process, and the results should never be used to rank people.",
          "The levels below are starting points. Set your own according to what a mistake costs you.",
        ],
        table: {
          columns: ["Measure", "What it tells you", "When to act"],
          rows: [
            ["Planted errors caught", "Whether the check works at all", "Reviewers miss more than one in ten"],
            ["Share of cases rejected or edited", "How often people disagree with the AI", "It falls close to zero while planted errors are missed"],
            ["Time per review", "Whether people read the case", "It drops well below the time needed to read it"],
            ["Agreement between two reviewers", "Whether the rules are clear", "Two people often give different answers"],
            ["Errors found later", "What the whole process let through", "Any serious one"],
          ],
        },
      },
      {
        heading: "When can you check less?",
        paragraphs: [
          "Reducing checks is a decision, so write down the rule in advance. For example: after six weeks with the error rate below the agreed level, and with most planted errors caught, move this type of case from full approval to a sample.",
        ],
        bullets: [
          "Reduce checks for one type of case at a time, never for the whole process.",
          "Do not trust a small sample. If you check 40 cases and find no errors, the real error rate could still be around 7 per cent. Add up several weeks before you decide.",
          "Go back to full checks when you change the model, the instructions or a data source.",
          "Go back when a serious error gets through, until you know the cause.",
          "Some checks stay for good. Large payments and decisions about people belong in this group.",
        ],
      },
      {
        heading: "What UK and EU rules say about human oversight",
        paragraphs: [
          "In the UK, the ICO's December 2026 guidance explains when a decision about a person counts as solely automated. For human involvement to be meaningful, a person should assess the decision before it is applied, and have the discretion and authority to change it. They also need enough time and a realistic chance to disagree. The ICO says that spot checks and sample reviews do not turn unchecked individual decisions into human ones.",
          "In the EU, Article 14 of the AI Act asks for human oversight of high-risk systems. People must be able to override the result, and they must be aware of automation bias. The rules for the high-risk uses listed in Annex III, such as recruitment, apply from 2 December 2027.",
          "Most operational work, such as invoices or product data, is not a significant decision about a person. If yours might be, get legal advice early. The [AI governance framework](/insights/ai-governance-framework-for-adoption) shows how to sort uses by risk.",
        ],
      },
      {
        heading: "How to build it in practice",
        paragraphs: [
          "You do not need a special platform. Workflow tools can pause and wait for a person. In n8n, for example, an approval request can go to Slack, and the workflow continues only after someone answers. The harder part is deciding what to send, to whom, and what they need to see.",
          "If you use [AI agents](/insights/ai-agents-for-business), put the approval on the tools that change something, and let the agent read freely within its access. For simpler processes, start with [what AI workflow automation is](/insights/what-is-ai-workflow-automation).",
          "SmartCore plans review points during the [workflow audit](/ai-workflow-automation#process) and tests them in the pilot, together with the people who will do the checking.",
        ],
      },
    ],
    faq: [
      {
        question: "What is an example of human in the loop AI?",
        answer:
          "AI reads a supplier invoice and fills in the fields. If the total does not match the purchase order, the workflow stops and a finance colleague decides what to do. Nothing is paid until they respond.",
      },
      {
        question: "What is the difference between human in the loop and human on the loop?",
        answer:
          "In the loop, a person must act before the result is used. On the loop, the system runs by itself while a person watches and can stop it. Use the first for costly or permanent actions and the second for low-risk work you can undo.",
      },
      {
        question: "Does human in the loop make AI safe?",
        answer:
          "Only if the check works. People tend to accept suggestions from a system that is usually right. Show reviewers the evidence, give them time, make it easy to reject, and test them with planted errors.",
      },
      {
        question: "Does every AI output need human review?",
        answer:
          "No. Checking everything uses up the time you wanted to save, and people lose attention. Review costly, permanent, new or sensitive cases before they are used, and check a sample of the rest.",
      },
      {
        question: "Is human in the loop required by law?",
        answer:
          "It depends on the use. In the UK, data protection law gives people safeguards when significant decisions about them are fully automated. The EU AI Act requires human oversight for high-risk systems. Many everyday business tasks fall outside both.",
      },
    ],
    sources: [
      sources.biasInTheLoop,
      sources.icoSolelyAutomated,
      sources.euArticle14,
      sources.n8nHumanReview,
    ],
    related: [
      "ai-agents-for-business",
      "what-is-ai-workflow-automation",
      "ai-governance-framework-for-adoption",
      "customer-service-automation-with-ai",
    ],
  },
]
