"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { BrandMark } from "@/components/site/brand-mark"

const links = [
  { href: "/ai-workflow-automation", label: "Automation" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#ai-leadership", label: "AI leadership" },
  { href: "/insights", label: "Insights" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const menuRef = useRef<HTMLDetailsElement>(null)

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false
  }

  useEffect(closeMenu, [pathname])

  const renderLinks = () =>
    links.map((link) => {
      const isCurrent = !link.href.includes("#") && pathname.startsWith(link.href)
      return (
        <Link key={link.href} href={link.href} onClick={closeMenu} aria-current={isCurrent ? "page" : undefined}>
          {link.label}
        </Link>
      )
    })

  return (
    <header className="site-header">
      <Link href="/" className="brand">
        <BrandMark size={34} />
        SmartCore
      </Link>
      <nav className="nav-wide" aria-label="Main">
        {renderLinks()}
      </nav>
      <Link href="/#contact" className="btn btn-small">
        <span className="label-wide">Discuss a workflow</span>
        <span className="label-narrow">Contact</span>
      </Link>
      <details className="nav-small" ref={menuRef}>
        <summary>Menu</summary>
        <nav aria-label="Main, small screens">{renderLinks()}</nav>
      </details>
    </header>
  )
}
