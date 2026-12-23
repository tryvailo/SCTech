import type { Insight, InsightReviewer } from "@/lib/insights"

const sources = {
  acpSite: {
    title: "Agentic Commerce Protocol: official site",
    url: "https://www.agenticcommerce.dev/",
  },
  acpRepository: {
    title: "GitHub: Agentic Commerce Protocol specification",
    url: "https://github.com/agentic-commerce-protocol/agentic-commerce-protocol",
  },
  openAiMerchants: {
    title: "OpenAI: ChatGPT for merchants",
    url: "https://chatgpt.com/merchants",
  },
  openAiPayments: {
    title: "OpenAI Developers: accept payments with ChatGPT Wallet",
    url: "https://developers.openai.com/commerce/guides/accept-payments",
  },
  openAiFeed: {
    title: "OpenAI Developers: product feed schema for ChatGPT",
    url: "https://developers.openai.com/commerce/specs/file-upload/products",
  },
  cnbcInstantCheckout: {
    title: "CNBC: OpenAI's first crack at online shopping stumbled (March 2026)",
    url: "https://www.cnbc.com/2026/03/20/open-ai-agentic-shopping-etsy-shopify-walmart-amazon.html",
  },
  googleUcp: {
    title: "Google for Developers: Universal Commerce Protocol guide",
    url: "https://developers.google.com/merchant/ucp",
  },
  googleUcpHelp: {
    title: "Google Merchant Center Help: UCP-powered checkout",
    url: "https://support.google.com/merchants/answer/16837055?hl=en",
  },
  ucpSite: {
    title: "Universal Commerce Protocol: official site",
    url: "https://ucp.dev/",
  },
  ap2Site: {
    title: "Agent Payments Protocol (AP2): official site",
    url: "https://ap2-protocol.org/",
  },
  shopifyAgentic: {
    title: "Shopify: agentic-ready product data",
    url: "https://www.shopify.com/enterprise/blog/agentic-ready-product-data",
  },
}

const reviewer: InsightReviewer = {
  name: "SmartCore Technologies editorial review",
  affiliation: "SmartCore Technologies",
}

export const agenticCommerceInsights: Insight[] = [
  {
    slug: "agentic-commerce",
    title: "What Is Agentic Commerce? ACP, UCP and What Your Shop Should Do Now",
    seoTitle: "What Is Agentic Commerce? ACP and UCP Explained",
    description:
      "What agentic commerce means, how the Agentic Commerce Protocol and Universal Commerce Protocol differ, what works today and how an online shop should prepare.",
    seoDescription:
      "What is agentic commerce? A plain guide to the Agentic Commerce Protocol (ACP) and Universal Commerce Protocol (UCP), what works today, and how to prepare.",
    category: "Guide",
    readingTime: "7 min read",
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-23",
    targetQuery: "what is agentic commerce",
    searchIntent: "Informational",
    keywords: [
      "what is agentic commerce",
      "agentic commerce",
      "agentic commerce protocol",
      "universal commerce protocol",
      "ACP vs UCP",
      "agentic commerce examples",
      "agentic shopping",
      "ChatGPT product feed",
      "Google UCP",
      "agent payments protocol",
    ],
    summary:
      "Agentic commerce is shopping where an AI assistant does part of the work for the customer: it finds products, compares them and sometimes completes the purchase. Two open standards, ACP and UCP, connect assistants to shops. For most shops the right step today is to fix product data. Checkout inside an assistant can wait until it is open in your market.",
    answerBox: {
      heading: "What should an online shop do about agentic commerce now?",
      paragraphs: [
        "Make your product data complete and correct, and send it to the assistants that accept feeds. Measure the visits and orders they bring. Build checkout integrations only when the channel is open in your country and brings enough orders to justify the work.",
      ],
      bullets: [
        "Now: product feeds, accurate stock and prices, clear returns information.",
        "Next: track orders that start in an AI assistant.",
        "Later: checkout through ACP or UCP, ideally through your shop platform.",
      ],
    },
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies. The position described is from December 2026. This area changes quickly, so check the linked official pages before you build.",
    takeaways: [
      "An assistant can only recommend what it can read. Missing attributes can keep a product out of the answer.",
      "OpenAI has moved away from a standalone Instant Checkout in ChatGPT, so older guides about it are out of date.",
      "In Google's version, the shop stays the merchant of record. You still handle the order and the customer.",
      "Google's checkout is rolling out in the US first. UK shops have time to prepare the data.",
    ],
    sections: [
      {
        heading: "What is agentic commerce?",
        paragraphs: [
          "Agentic commerce, also called agentic shopping, means that a software agent acts for the buyer. A customer writes 'find waterproof trail shoes, size 10, that arrive by Friday'. The assistant searches, compares offers and shows a few options. With permission, it may also place the order.",
          "It helps to separate three levels, because news articles often mix them. Most of what happens today is on the first level.",
        ],
        table: {
          columns: ["Level", "What the assistant does", "What the shop needs"],
          rows: [
            ["Discovery", "Finds and compares products, then sends the customer to your site", "Complete product data and a page that loads well"],
            ["Assisted purchase", "Prepares the basket, and the customer approves and pays", "Live stock and prices, and a supported checkout"],
            ["Delegated purchase", "Buys within limits the customer has set", "Trusted payment permission and clear rules for returns and disputes"],
          ],
        },
      },
      {
        heading: "What is the Agentic Commerce Protocol (ACP)?",
        paragraphs: [
          "The Agentic Commerce Protocol is an open standard for connecting shops to AI assistants. OpenAI and Stripe developed it and maintain it. It covers the basket, product feeds, orders, sign-in and passing payment permission. The specification is published under the Apache 2.0 licence and is still marked as beta.",
          "ACP is not the same thing as buying inside ChatGPT. OpenAI launched Instant Checkout in autumn 2025 and confirmed in March 2026 that it was ending it. Its merchant page now says that OpenAI is prioritising product discovery and checkout owned by the merchant.",
          "OpenAI's current payment guide describes ChatGPT Wallet. The customer approves the purchase in ChatGPT, and your own checkout processes the payment.",
        ],
      },
      {
        heading: "What is the Universal Commerce Protocol (UCP)?",
        paragraphs: [
          "The Universal Commerce Protocol is an open standard that Google announced in January 2026. Shopify says that it developed UCP together with Google. The project site also names Etsy, Wayfair, Target and Walmart among its partners. It describes how an agent finds out what a shop can do, builds a basket and completes a checkout.",
          "On Google, UCP can add a checkout button to eligible products in AI Mode in Search and in Gemini. The shop remains the merchant of record. Google's help page says that onboarding is rolling out gradually in the US, with Australia and Canada to follow. It does not give a date for the UK.",
        ],
      },
      {
        heading: "ACP vs UCP: the main differences",
        paragraphs: [
          "You do not have to choose a winner. Both are open, both expect clean product data, and a shop platform may support both for you. A third standard, the Agent Payments Protocol (AP2), covers proof that the customer really authorised a payment. It works as an extension to UCP.",
        ],
        table: {
          columns: ["", "ACP", "UCP"],
          rows: [
            ["Started by", "OpenAI and Stripe", "Google, with Shopify and other retailers"],
            ["Main place it is used", "ChatGPT", "Google AI Mode and Gemini"],
            ["Status in December 2026", "Specification in beta", "Rolling out to approved merchants, US first"],
            ["Who takes the payment", "Your own checkout, with the customer's approval in ChatGPT", "You remain the merchant of record"],
            ["First practical step", "Send OpenAI a product feed", "Improve your Merchant Center feed, then join the waitlist"],
          ],
        },
      },
      {
        heading: "How big is agentic commerce today?",
        paragraphs: [
          "Growth is fast and the starting point is small. Shopify reports that orders referred by AI tools grew nearly 13 times in the year to the first quarter of 2026. It also says that these visitors convert at rates nearly 50 per cent higher than visitors from organic search.",
          "Shopify sells commerce software, and it does not give the share of all orders in the same place. Use your own analytics before you plan a budget. If AI assistants bring one order in a hundred, improve the feed and leave the checkout project for later.",
        ],
      },
      {
        heading: "How to prepare product data for AI assistants",
        paragraphs: [
          "This is ordinary catalogue work, and it also helps your own search, filters and adverts. OpenAI's feed has nine required basic fields: item ID, title, description, link, brand, seller name, image, availability and price. It also needs target countries. The guide to [product data enrichment](/insights/product-data-cleanup-automation) explains how to fill gaps safely.",
        ],
        table: {
          columns: ["Check", "Why an assistant cares"],
          rows: [
            ["Literal titles: product, material, colour, size", "It matches them with the words the customer used"],
            ["One record for each variant, linked as a group", "It can offer the exact size that is in stock"],
            ["Price and stock that match your site", "A wrong price loses the sale and the customer's trust"],
            ["Attributes that people compare, such as weight or fit", "Comparison is most of the assistant's job"],
            ["Unknown values left out", "OpenAI asks you not to send placeholders such as 'n/a'"],
            ["Clear delivery and returns information", "Customers ask about both before they buy"],
          ],
        },
      },
      {
        heading: "Where AI can help you prepare",
        paragraphs: [
          "AI can read supplier files and suggest missing attributes, find titles that say too little, and flag products where the feed and the page disagree. Keep one rule: every suggested value needs a source, and a person approves claims about safety, health and compatibility.",
          "Start with the products that sell most. A complete record for your top products is worth more than a half-finished record for the whole range. The article on [AI in e-commerce](/insights/ai-in-ecommerce) compares this with other first projects.",
        ],
      },
      {
        heading: "Risks to settle before you allow agents to buy",
        paragraphs: ["Discovery carries little risk. Purchases need answers to the questions below."],
        bullets: [
          "Wrong orders: who pays for the return when the assistant chose the wrong size?",
          "Fraud: how do you know that the customer approved the purchase?",
          "Price errors: what limits stop an agent from ordering 100 items at a wrong price?",
          "Customer contact: who gets the email address, and may you use it for marketing?",
          "Support: can your team see that an order came from an assistant?",
          "Dependence: how much of your revenue may depend on rules that another company can change?",
        ],
      },
      {
        heading: "A 60-day plan for an online shop",
        paragraphs: [
          "The plan needs no new checkout and no developer team. Each step is useful even if AI assistants stay a small channel for you.",
          "SmartCore can take the data part from an [audit to a pilot](/ai-workflow-automation#process) on one category of your catalogue.",
        ],
        table: {
          columns: ["When", "What to do", "Result"],
          rows: [
            ["Weeks 1 to 2", "Mark traffic and orders from AI assistants in your analytics. Ask ten typical customer questions in ChatGPT and Google, and note which shops appear", "A starting point"],
            ["Weeks 3 to 5", "Complete the data for your best-selling products, with a person approving the changes", "A category you can trust"],
            ["Weeks 6 to 7", "Check the feed in Google Merchant Center and submit a feed to OpenAI if it is open to you", "Products that assistants can read"],
            ["Week 8", "Ask the same ten questions again and compare. Check what your shop platform offers for ACP and UCP", "A decision to extend or wait"],
          ],
        },
      },
    ],
    faq: [
      {
        question: "What is agentic commerce in simple terms?",
        answer:
          "It is shopping with the help of an AI assistant that acts for you. It finds and compares products and, with your permission, may place the order.",
      },
      {
        question: "What is the difference between ACP and UCP?",
        answer:
          "ACP was developed by OpenAI and Stripe and is used with ChatGPT. UCP was announced by Google, with Shopify and other retailers, and is used in Google's AI Mode and Gemini. Both are open standards that connect shops with AI agents.",
      },
      {
        question: "Can customers still buy directly inside ChatGPT?",
        answer:
          "OpenAI has moved away from the standalone Instant Checkout. Its current guide describes ChatGPT Wallet, where the customer approves in ChatGPT and the shop's own checkout processes the payment. Check OpenAI's merchant page for the current options.",
      },
      {
        question: "Is agentic commerce available in the UK?",
        answer:
          "UK customers can already use AI assistants to find and compare products. Google's UCP checkout is rolling out in the US first, and its help page gives no UK date as of December 2026.",
      },
      {
        question: "Do I need a developer to prepare my shop?",
        answer:
          "Not for the first steps. Most of the work is completing product data and checking feeds. You may need one later for a checkout integration, unless your shop platform provides it.",
      },
    ],
    sources: [
      sources.acpSite,
      sources.acpRepository,
      sources.openAiMerchants,
      sources.openAiPayments,
      sources.openAiFeed,
      sources.cnbcInstantCheckout,
      sources.googleUcp,
      sources.googleUcpHelp,
      sources.ucpSite,
      sources.ap2Site,
      sources.shopifyAgentic,
    ],
    related: [
      "ai-in-ecommerce",
      "product-data-cleanup-automation",
      "ai-agents-for-business",
      "image-qa-compliance-automation",
    ],
  },
]
