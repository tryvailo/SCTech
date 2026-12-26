import type { Insight, InsightReviewer } from "@/lib/insights"

const sources = {
  openAiProductFeed: {
    title: "OpenAI Developers: product feed schema for ChatGPT",
    url: "https://developers.openai.com/commerce/specs/file-upload/products",
  },
  googleDataQuality: {
    title: "Google Cloud: AI Commerce Search data quality",
    url: "https://docs.cloud.google.com/gemini-enterprise-cx/ai-commerce-search/data-quality",
  },
  shopifyCategoryMetafields: {
    title: "Shopify Help Center: category metafields and product attributes",
    url: "https://help.shopify.com/en/manual/custom-data/metafields/category-metafields",
  },
  gs1QualityData: {
    title: "GS1: quality data for complete, consistent, compliant product information",
    url: "https://www.gs1.org/public-policy/priorities/quality-data",
  },
}

const reviewer: InsightReviewer = {
  name: "SmartCore Technologies editorial review",
  affiliation: "SmartCore Technologies",
}

export const productDataInsights: Insight[] = [
  {
    slug: "product-data-cleanup-automation",
    title: "Product Data Enrichment: Why an Empty Field Beats a Good Guess",
    seoTitle: "Product Data Enrichment With AI: A Guide",
    description:
      "How to enrich product data with AI without filling your catalogue with believable mistakes: sources, proof, review and a first project you can measure.",
    seoDescription:
      "Product data enrichment with AI, without the guesses. Which sources to trust, what a reviewer should see, how to start with one category and what to measure.",
    category: "Automation Example",
    publishedAt: "2026-07-23",
    updatedAt: "2026-12-26",
    targetQuery: "product data enrichment",
    searchIntent: "Commercial Investigation",
    keywords: [
      "product data enrichment",
      "AI product data enrichment",
      "ecommerce product data enrichment",
      "catalogue data enrichment",
      "product data quality",
      "product data cleanup",
      "PIM data quality",
      "product attribute extraction",
      "product data management",
      "product feed optimization",
      "catalog management",
    ],
    summary:
      "An empty field tells your team that something is missing. A wrong value looks finished, so nobody questions it until a customer returns the product. AI can fill gaps in a catalogue very quickly, and that is exactly why it needs one strict rule: no source, no value.",
    answerBox: {
      heading: "What is product data enrichment?",
      paragraphs: [
        "Product data enrichment adds missing details to product records, such as size, material, compatibility or category. AI finds candidate values in supplier files, images and existing copy. A person approves them before customers see them.",
      ],
      bullets: [
        "Start with one category and one attribute that customers use to choose.",
        "Every suggested value needs a source.",
        "If sources disagree, a person decides.",
      ],
    },
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies as a guide for e-commerce and catalogue teams. Examples are illustrative.",
    takeaways: [
      "Completeness alone is a bad target. It rewards guessing.",
      "Fix the attributes customers filter by before the ones that only fill the page.",
      "Safety, health and compatibility claims always need a document and a person.",
      "Keep the reasons for rejected suggestions. They become your rules.",
    ],
    sections: [
      {
        heading: "How bad product data shows up",
        paragraphs: [
          "Customers do not complain about attributes. They leave, ask support or send the product back. Look for these signs before you plan a project, because each one points to a different fix.",
        ],
        table: {
          columns: ["What you see", "Likely cause", "Start with"],
          rows: [
            ["A filter hides half of the range", "The attribute is empty on many products", "Enrich that attribute in one category"],
            ["Returns with 'not as described'", "Size, colour or material is wrong or vague", "Check these values against the supplier's data"],
            ["Support keeps answering the same question", "The product page does not say it", "Add the detail customers ask about"],
            ["Marketplaces reject products", "Missing or badly formatted required fields", "Map your fields to their list"],
            ["New products take weeks to publish", "People copy data from supplier files by hand", "Automate reading, keep the approval"],
          ],
        },
      },
      {
        heading: "Enrichment, cleanup or governance?",
        paragraphs: [
          "These three jobs are often sold as one. Most shops need a little of each, in this order: clean what is wrong, add what is missing, then agree how to keep it right.",
        ],
        table: {
          columns: ["Job", "What it changes", "Example"],
          rows: [
            ["Cleanup", "Values you already have", "'100 percent cotton', 'Cotton' and 'cotton' become one value"],
            ["Enrichment", "Values you do not have", "Sole material added from the supplier's file"],
            ["Governance", "Who decides, and which source wins", "Packaging beats marketing copy for net weight"],
          ],
        },
      },
      {
        heading: "The rule: no source, no value",
        paragraphs: [
          "Ask an AI model for the weight of a jacket and it will usually give you one. It may even be close. Close is not good enough for a parcel, a filter or a safety label. Give every suggestion one of four labels, and let only the first one move forward quickly.",
        ],
        table: {
          columns: ["Label", "Meaning", "What happens"],
          rows: [
            ["Supported", "One trusted source states it", "Quick approval, or a sample check later"],
            ["Conflict", "Two sources disagree", "A person chooses and records why"],
            ["Inferred", "The model concluded it from other details", "Never published without a check"],
            ["Not found", "No source mentions it", "The field stays empty, and the supplier gets a question"],
          ],
        },
      },
      {
        heading: "Which source should win?",
        paragraphs: [
          "Decide this once for each type of attribute, before the first run. Otherwise every conflict becomes a new discussion. The order below is a starting point for your own list.",
        ],
        table: {
          columns: ["Attribute", "Trust first", "Do not rely on"],
          rows: [
            ["Dimensions and weight", "Supplier's technical sheet, or your own measurement", "Marketing copy"],
            ["Material and ingredients", "Label or certificate", "Product photos"],
            ["Colour", "Your own colour list, checked against the photo", "Supplier's colour names"],
            ["Compatibility", "Manufacturer's list", "Similar products, customer reviews"],
            ["Safety and environmental claims", "A valid certificate or test report", "Anything else"],
          ],
        },
      },
      {
        heading: "How AI product data enrichment works",
        paragraphs: [
          "AI is useful here because the details already exist, but in awkward places: a PDF, a table in an email, the side of a box. The steps around it are ordinary rules.",
        ],
        bullets: [
          "Collect the sources for one category: supplier files, current records, labels and photos.",
          "Define each attribute: its meaning, unit and list of accepted values.",
          "Let AI suggest values, with the source text or image for each one.",
          "Apply rules: units, limits, accepted values and conflicts between sources.",
          "Send suggestions to a reviewer, with the riskiest first.",
          "Import approved values, and keep the old ones so that you can go back.",
        ],
      },
      {
        heading: "What the reviewer should see",
        paragraphs: [
          "A spreadsheet full of new values is not a review. The person needs the old value, the new one and the proof in one row. This example is illustrative.",
        ],
        table: {
          columns: ["Product and field", "Now", "Suggested", "Proof"],
          rows: [
            ["Trail shoe, sole", "Empty", "Rubber", "Supplier file, row 14: 'Outsole: rubber'"],
            ["Trail shoe, weight", "Empty", "Leave empty", "No source found"],
            ["Rain jacket, material", "Nylon", "Recycled polyester", "Label photo says polyester, supplier file says nylon: conflict"],
            ["Socks, pack size", "3", "3", "No change"],
          ],
        },
      },
      {
        heading: "Where to start: one category, one attribute",
        paragraphs: [
          "Choose a category with steady sales and an attribute that customers use to decide. Shopify's category metafields are a useful reference, because they show which attributes belong to which type of product. Google's documentation for commerce search also explains how attributes affect search results.",
          "Finish that one attribute across the category before you add another. A filter that works for every product is worth more than ten attributes that are half full. If photos are the bigger problem, start with [image checks](/insights/image-qa-compliance-automation).",
        ],
      },
      {
        heading: "Product data for AI shopping assistants",
        paragraphs: [
          "AI assistants now read product feeds too, so gaps can keep you out of their answers. The same rule applies there. OpenAI's feed guidance asks for one row per variant, and tells you to leave out unknown optional values instead of writing 'n/a'.",
          "The required basics are item ID, title, description, link, brand, seller name, image, availability and price, plus target countries. The guide to [agentic commerce](/insights/agentic-commerce) explains what works today and what can wait.",
        ],
      },
      {
        heading: "How to stop the data from decaying again",
        paragraphs: [
          "Every new supplier file can undo the work. GS1, the organisation behind product barcodes, describes good product data as complete and consistent. That takes rules at the door, not another cleanup next year.",
        ],
        bullets: [
          "Check supplier files on arrival, and return the ones with missing required fields.",
          "Name an owner for each category.",
          "Turn repeated corrections into rules.",
          "Block publication when a required attribute is empty.",
          "Review the list of accepted values every quarter.",
        ],
      },
      {
        heading: "What to measure",
        paragraphs: [
          "Do not measure completeness alone, because a guess also fills a field. Pair it with accuracy, and compare both with your starting point. SmartCore can run this as a [pilot on one category](/ai-workflow-automation#process).",
        ],
        table: {
          columns: ["Measure", "What it tells you"],
          rows: [
            ["Share of products with a supported value", "Real progress, without guesses"],
            ["Share of suggestions rejected, by reason", "Which source or rule needs work"],
            ["Errors found in a random sample", "Whether approval is working"],
            ["Time from supplier file to publication", "Whether the process is faster"],
            ["Returns and questions about that attribute", "Whether customers notice"],
          ],
        },
      },
    ],
    faq: [
      {
        question: "What is the difference between product data enrichment and cleanup?",
        answer:
          "Cleanup corrects values you already have, such as mixed units or duplicates. Enrichment adds values that are missing. Most projects start with some cleanup.",
      },
      {
        question: "Can AI write product attributes without a source?",
        answer:
          "It can, and that is the risk. Treat such values as guesses. Keep the field empty until a supplier file, label, image or measurement supports the value.",
      },
      {
        question: "Can AI read attributes from product photos?",
        answer:
          "It can read labels and see visible features such as colour or the number of pockets. It cannot reliably tell material or weight from a photo.",
      },
      {
        question: "Can AI update our PIM or shop directly?",
        answer:
          "Technically yes. Start with an import file that a person approves. Allow direct updates later, only for attributes that have proved reliable, and keep a way to undo them.",
      },
      {
        question: "Which attribute should we enrich first?",
        answer:
          "The one customers use to choose within your best-selling category, such as size, compatibility or material. Check your site filters and support questions to find it.",
      },
      {
        question: "What product data do AI shopping assistants need?",
        answer:
          "Complete basic fields, one record per variant, correct price and stock, and the attributes people compare. Leave unknown values out.",
      },
    ],
    sources: [
      sources.googleDataQuality,
      sources.shopifyCategoryMetafields,
      sources.openAiProductFeed,
      sources.gs1QualityData,
    ],
    related: [
      "agentic-commerce",
      "image-qa-compliance-automation",
      "ai-in-ecommerce",
      "content-fact-checking-automation",
    ],
  },
]
