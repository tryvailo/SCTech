import type { Insight, InsightReviewer } from "@/lib/insights"

const sources = {
  anthropicRetrieval: {
    title: "Anthropic: Introducing Contextual Retrieval",
    url: "https://www.anthropic.com/engineering/contextual-retrieval",
  },
  owaspDisclosure: {
    title: "OWASP: LLM02:2026 Sensitive Information Disclosure",
    url: "https://genai.owasp.org/llm2026/llm022026-sensitive-information-disclosure/",
  },
  owaspVectors: {
    title: "OWASP: LLM09:2026 Vector and Embedding Weaknesses",
    url: "https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/",
  },
  euArticle50: {
    title: "EU AI Act, Article 50: Transparency obligations",
    url: "https://artificialintelligenceact.eu/article/50/",
  },
  airCanadaCase: {
    title: "American Bar Association: BC tribunal confirms companies remain liable for information provided by an AI chatbot",
    url: "https://www.americanbar.org/groups/business_law/resources/business-law-today/2024-february/bc-tribunal-confirms-companies-remain-liable-information-provided-ai-chatbot/",
  },
}

const reviewer: InsightReviewer = {
  name: "SmartCore Technologies editorial review",
  affiliation: "SmartCore Technologies",
}

export const aiKnowledgeBaseInsights: Insight[] = [
  {
    slug: "ai-knowledge-base",
    title: "AI Knowledge Base: How It Works and How To Build One People Trust",
    seoTitle: "AI Knowledge Base: How It Works, How To Build",
    description:
      "What an AI knowledge base is, how it finds answers, how to prepare your content, how to protect restricted information and how to test it before launch.",
    seoDescription:
      "What is an AI knowledge base? How it finds answers in your documents, how to prepare content, control access, test accuracy and launch one in six weeks.",
    category: "Guide",
    readingTime: "7 min read",
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-23",
    targetQuery: "AI knowledge base",
    searchIntent: "Commercial Investigation",
    keywords: [
      "AI knowledge base",
      "AI knowledge management",
      "AI powered knowledge base",
      "AI knowledge base software",
      "how to build an AI knowledge base",
      "internal AI knowledge base",
      "AI knowledge base for customer service",
      "knowledge base automation",
      "RAG knowledge base",
    ],
    summary:
      "An AI knowledge base answers questions in plain language, using your own approved documents, and shows where each answer came from. The technology is the easier part. Most poor answers come from articles that are old, missing or contradict each other, so start with the content for one team and its 50 most common questions.",
    answerBox: {
      heading: "What is an AI knowledge base?",
      paragraphs: [
        "It is a collection of approved content with an AI layer on top. When someone asks a question, the system finds the relevant passages, writes a short answer from them and links to the source. If it finds nothing suitable, it should say so and pass the question to a person.",
      ],
      bullets: [
        "Good first use: helping support agents find answers.",
        "Main requirement: one owner for every article.",
        "Main risk: a confident answer from an old or restricted document.",
      ],
    },
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies as a guide for support and operations teams. The examples are illustrative and do not describe client work. It is not legal advice.",
    takeaways: [
      "Start with one team and its most common questions, not with every document in the company.",
      "Let your own staff use it first. Open it to customers when the test results are stable.",
      "Every answer needs a source link. Without one, nobody can check it.",
      "Check access rights before the search runs. Hiding an answer afterwards is too late.",
      "Unanswered questions are useful. They show which article to write next.",
    ],
    sections: [
      {
        heading: "How an AI knowledge base works",
        paragraphs: [
          "Most systems use a method called retrieval-augmented generation, or RAG. The model does not learn your documents. It receives the relevant passages together with the question, and it is told to answer from them only.",
          "A small collection may not need this. Anthropic's 2024 guidance says that a knowledge base of up to about 500 pages can be given to the model in full, with no search step. Try the simple version first if your content is that small.",
        ],
        bullets: [
          "Prepare: split approved articles into passages, and keep the title, date and access rights with each one.",
          "Search: find the passages that fit the question, by meaning and by exact words such as product codes.",
          "Answer: write a short reply from those passages, with links.",
          "Refuse: if the passages do not contain the answer, say so and offer a person.",
          "Record: save the question, the sources and the feedback.",
        ],
      },
      {
        heading: "AI knowledge base, help centre or chatbot?",
        paragraphs: [
          "The three work together. The help centre holds the content, the knowledge base finds and explains it, and a chatbot is one place where people can ask. A chatbot without good content behind it only gives wrong answers faster.",
        ],
        table: {
          columns: ["", "Help centre", "AI knowledge base", "Chatbot"],
          rows: [
            ["What the user does", "Searches and reads", "Asks and gets an answer with sources", "Has a conversation"],
            ["Works well for", "People who know what to look for", "Questions that need several articles", "Simple requests and actions"],
            ["What it needs", "Clear articles", "Clear articles, access rights and tests", "All of that, plus rules for handing over to a person"],
            ["Typical failure", "Nobody finds the right page", "An answer from an outdated page", "A confident reply that is wrong"],
          ],
        },
      },
      {
        heading: "Which team should start?",
        paragraphs: [
          "Support is usually the best place. Questions repeat, agents can judge the answers, and past tickets show what people really ask. An internal assistant for agents carries less risk than one that talks to customers. The guide to [customer service automation](/insights/customer-service-automation-with-ai) shows where it fits among other support projects.",
        ],
        table: {
          columns: ["Team", "Typical questions", "What to watch"],
          rows: [
            ["Customer support", "Returns, delivery, product use, warranty", "Policies that differ by country or date"],
            ["Operations", "How do we handle this exception?", "Know-how that exists only in someone's head"],
            ["Sales", "Does the product do this? What did we promise?", "Old presentations with wrong claims"],
            ["HR and IT", "Leave, expenses, access, devices", "Personal data and different rules for different groups"],
          ],
        },
      },
      {
        heading: "How to prepare the content",
        paragraphs: [
          "Take the 50 most common questions from the last three months. For each one, find the article that should answer it. You will quickly see what is missing, what is out of date and where two articles disagree. Fix those before you connect any AI.",
        ],
        bullets: [
          "One topic per article, with the question in the title.",
          "Put the answer first, then the details and exceptions.",
          "Write the conditions into the text: country, product version, dates.",
          "Give every article an owner and a review date.",
          "Archive old versions, so that the search cannot find them.",
          "Turn important tables and screenshots into text, because these are often misread.",
        ],
      },
      {
        heading: "How to protect restricted information",
        paragraphs: [
          "An AI search can bring up a document that nobody would have found by hand. OWASP's 2026 guidance for AI applications is clear about the order: check permission before the search, not after the answer. Once a restricted passage reaches the model, filtering the reply cannot undo it.",
        ],
        table: {
          columns: ["Risk", "What to do"],
          rows: [
            ["Staff see content meant for another group", "Store access rights with each passage, and apply them in the search itself"],
            ["Customers see internal notes", "Keep a separate collection for public content"],
            ["Personal data ends up in the index", "Remove it before indexing. Do not index raw tickets"],
            ["Someone hides instructions in a document", "Index approved sources only, and treat document text as information, never as commands"],
            ["Your data leaves the company", "Check which providers process it, where, and whether they may train on it"],
          ],
        },
      },
      {
        heading: "You are responsible for the answers",
        paragraphs: [
          "In 2024, a tribunal in British Columbia ordered Air Canada to compensate a passenger who had relied on wrong information from the airline's website chatbot. The airline argued that it could not be held liable for what the chatbot said. The tribunal rejected that.",
          "It was a small claim under Canadian law, and the practical lesson applies widely. Treat an AI answer like any other page on your website. In the EU, customers must also be told that they are talking to an AI system, unless it is obvious.",
        ],
        bullets: [
          "For policies, refunds and prices, show the exact text from the approved page.",
          "Send questions about safety, health, legal matters and complaints to a person.",
          "Keep a record of the answer and the version of the article behind it.",
        ],
      },
      {
        heading: "How to test an AI knowledge base before launch",
        paragraphs: [
          "Write a test set of about 100 real questions with approved answers. Include some that your content cannot answer, because a good system must be able to say 'I do not know'. Run the test again after every change to the content, the model or the settings.",
          "When an answer is wrong, find out which part failed. If the right passage was not found, work on the search or the article. If it was found and the answer is still wrong, work on the instructions. Anthropic reported that better search preparation and ranking cut failed searches by 67 per cent in its tests, so the search step deserves attention.",
        ],
        table: {
          columns: ["Measure", "What it tells you"],
          rows: [
            ["Right passage found", "Whether the search works"],
            ["Answer supported by the source", "Whether the model stays with your content"],
            ["Correct refusals", "Whether it admits when it does not know"],
            ["Wrong answers given with confidence", "The most important number. Look at every case"],
            ["Restricted content shown", "Must be zero"],
          ],
        },
      },
      {
        heading: "How to keep it accurate",
        paragraphs: [
          "Most knowledge projects fail a few months after launch, when articles become outdated. AI can help with the maintenance too: it can group unanswered questions, find articles that contradict each other and draft an update from resolved tickets. A person approves every change.",
        ],
        bullets: [
          "Each week: review unanswered questions and low ratings, and assign the top three.",
          "Each month: check articles that are used most and those past their review date.",
          "With every policy or product change: update the article first, then announce the change.",
        ],
      },
      {
        heading: "Buy or build an AI knowledge base?",
        paragraphs: [
          "Check your helpdesk first. Many support platforms include AI search over their own help centre, and that is enough if your content is in one place. A custom workflow makes sense when answers come from several systems, access rules are complex or answers must feed another process.",
        ],
        table: {
          columns: ["Your situation", "Start with"],
          rows: [
            ["All content is in one help centre", "The AI feature in that product"],
            ["Content is in shared drives, a wiki and tickets", "A tool that connects to them and respects existing access rights"],
            ["Answers need live data, such as order status", "A workflow that combines search with your systems"],
            ["Fewer than 50 repeated questions", "Better articles. You may not need AI yet"],
          ],
        },
      },
      {
        heading: "A six-week plan",
        paragraphs: [
          "One team, one language and one set of approved articles are enough to learn whether it helps.",
          "SmartCore builds knowledge workflows on the helpdesk you already use, starting with a [short audit and a pilot](/ai-workflow-automation#process) with your own questions.",
        ],
        table: {
          columns: ["Week", "Action", "Result"],
          rows: [
            ["1", "Collect the most common questions and record how long answers take today", "A starting point"],
            ["2 to 3", "Fix, merge or write the articles behind them. Name the owners", "Content you can trust"],
            ["4", "Connect the AI, set access rights and run the test set", "Known accuracy"],
            ["5", "Let a small group of agents use it, with a button to report problems", "Real feedback"],
            ["6", "Compare with the starting point. Decide to extend, fix or stop", "A decision based on results"],
          ],
        },
      },
    ],
    faq: [
      {
        question: "What is the difference between an AI knowledge base and a normal one?",
        answer:
          "A normal knowledge base gives you a list of articles. An AI knowledge base reads the relevant passages and writes a direct answer with links to the sources. Both depend on the same good articles.",
      },
      {
        question: "Does an AI knowledge base train a model on our data?",
        answer:
          "Usually not. Most systems look up your content for each question and pass the relevant text to the model. Check the provider's terms to confirm that your data is not used for training.",
      },
      {
        question: "How do we stop it from making things up?",
        answer:
          "Tell it to answer only from the passages it found, require a source link, and test it with questions that your content cannot answer. This reduces the risk but does not remove it, so keep a person on sensitive topics.",
      },
      {
        question: "What is AI knowledge management?",
        answer:
          "It is the wider job of keeping company knowledge useful with the help of AI: finding answers, spotting gaps, noticing outdated articles and drafting updates. The knowledge base is one part of it.",
      },
      {
        question: "How many articles do we need to start?",
        answer:
          "Enough to answer the 50 questions people ask most. A small, correct collection works better than thousands of unchecked documents.",
      },
    ],
    sources: [sources.anthropicRetrieval, sources.owaspDisclosure, sources.owaspVectors, sources.airCanadaCase, sources.euArticle50],
    related: [
      "customer-service-automation-with-ai",
      "human-in-the-loop-ai",
      "ai-agents-for-business",
      "review-intelligence-automation",
    ],
  },
]
