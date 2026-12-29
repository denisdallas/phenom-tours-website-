"use client"

import { useState } from "react"
import Link from "next/link"
import { Plus } from "lucide-react"
import { faqCategories, type SafariFaq } from "@/lib/faqs"

export function SafariFaqs({ items, limit, searchable = false }: { items: SafariFaq[]; limit?: number; searchable?: boolean }) {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All categories")
  const term = search.trim().toLowerCase()
  const visible = (limit ? items.slice(0, limit) : items).filter(item =>
    (!searchable || category === "All categories" || item.category === category) &&
    (!term || (item.question + " " + item.answer + " " + item.category).toLowerCase().includes(term))
  )

  return <div className="faq-section">
    {searchable && <div className="faq-tools">
      <label>Search questions<input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search safari FAQs" /></label>
      <label>Category<select value={category} onChange={event => setCategory(event.target.value)}>
        <option>All categories</option>{faqCategories.map(value => <option key={value}>{value}</option>)}
      </select></label>
    </div>}
    {searchable && <p role="status">{visible.length} {visible.length === 1 ? "question" : "questions"}</p>}
    <div className="faq-list">{visible.map(item => <details key={item._key}>
      <summary>{item.question}<Plus size={19} aria-hidden="true" /></summary>
      <p>{item.answer}</p>
      {item.link?.startsWith("/") && !item.link.startsWith("//") && <Link className="text-link faq-related" href={item.link}>Explore related information</Link>}
    </details>)}</div>
    {!visible.length && <p>We couldn’t find a matching question. Try another search or contact our team.</p>}
  </div>
}
