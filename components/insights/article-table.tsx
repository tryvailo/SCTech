import { InlineText } from "@/components/inline-text"
import type { InsightSection } from "@/lib/insights"

interface ArticleTableProps {
  heading: string
  table: NonNullable<InsightSection["table"]>
}

/**
 * On a phone each row becomes its own block, with the column name above each value.
 * The explicit roles keep it a table for screen readers when CSS changes the display.
 */
export function ArticleTable({ heading, table }: ArticleTableProps) {
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label={`Table: ${heading}`}>
      <table role="table">
        <thead role="rowgroup">
          <tr role="row">
            {table.columns.map((column, index) => (
              <th key={`${column}-${index}`} scope="col" role="columnheader">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {table.rows.map((row) => (
            <tr key={row.join("|")} role="row">
              {row.map((cell, index) => (
                <td key={`${index}-${cell}`} role="cell" data-label={table.columns[index] || undefined}>
                  <InlineText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
