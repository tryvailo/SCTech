import type { Metadata } from "next"
import Link from "next/link"
import { PaperSheet } from "@/components/site/paper-sheet"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main className="paper-page">
      <PaperSheet colour="#f3a5b4">
        <header className="sheet-head">
          <h1>This page is not in the file</h1>
          <p className="stamp stamp-stop stamp-head">Not found</p>
          <p className="lead">The address may have changed, or it was typed with a mistake.</p>
          <div className="actions">
            <Link className="btn" href="/">
              Go to the home page
            </Link>
            <Link className="link" href="/insights">
              Browse the guides
            </Link>
          </div>
        </header>
      </PaperSheet>
    </main>
  )
}
