import Link from "next/link"
import { prioritySafaris } from "@/lib/priority-safaris"
import type { Tour } from "@/lib/sanity"

export function PrioritySafariLinks({ tours, destination, article }: {
  tours: Tour[]
  destination?: string
  article?: string
}) {
  const matches = tours.filter(({ slug }) => {
    const priority = prioritySafaris[slug]
    return priority && (!destination || priority.destination === destination) && (!article || priority.article === article)
  })
  if (!matches.length) return null

  return <nav className="detail-block" aria-label="Recommended safari itineraries">
    <h2>Recommended safari itineraries</h2>
    <ul>{matches.map(({ _id, slug }) =>
      <li key={_id}><Link className="text-link" href={`/tour-packages/${encodeURIComponent(slug)}`}>{prioritySafaris[slug]?.title}</Link></li>
    )}</ul>
  </nav>
}
