export interface AutomationArea {
  title: string
  description: string
  metric: string
  /** Slug of the matching guide hub. */
  topic: string
}

export const automationAreas: readonly AutomationArea[] = [
  {
    title: "Customer support and feedback",
    description: "Faster ticket handling, wider QA coverage and recurring issues spotted early.",
    metric: "Faster handling, broader QA",
    topic: "customer-support-automation",
  },
  {
    title: "Documents and back office",
    description: "Inboxes, PDFs, orders and invoices turned into validated records.",
    metric: "Less rework, faster processing",
    topic: "document-processing-automation",
  },
  {
    title: "Product data and catalogue",
    description: "Attributes enriched, images checked, updates ready for your PIM or store.",
    metric: "Fewer errors, faster publishing",
    topic: "product-data-enrichment",
  },
  {
    title: "Reporting and decision support",
    description: "Evidence-linked reports and summaries, without the manual preparation.",
    metric: "Less preparation, clearer decisions",
    topic: "market-intelligence-automation",
  },
]
