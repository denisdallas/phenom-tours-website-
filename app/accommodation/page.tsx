import Link from "next/link"
import { ArrowRight, BedDouble, Leaf, Sparkles } from "lucide-react"
import { PageIntro } from "@/components/content"

export const metadata = { title: "Safari Accommodation", description: "Explore budget, mid-range and luxury accommodation preferences for a personalised Uganda or East Africa safari.", alternates: { canonical: "/accommodation" } }

const options = [
  { title: "Budget", value: "budget", icon: Leaf, text: "A practical choice for travellers prioritising the safari experience and keeping accommodation costs in mind." },
  { title: "Mid-range", value: "midrange", icon: BedDouble, text: "A comfortable middle option for travellers looking to balance amenities, location and price." },
  { title: "Luxury", value: "luxury", icon: Sparkles, text: "For travellers seeking a higher level of comfort and service. Lodge features vary by property and destination." },
]

export default function AccommodationPage() {
  return <main><PageIntro eyebrow="PLAN YOUR STAY" title="Safari Accommodation" description="Choose a comfort level for your journey. Our team can confirm specific lodges, room arrangements and availability in your personalised quote." />
    <section className="content-section"><div className="container"><div className="accommodation-grid">{options.map(({ title, value, icon: Icon, text }) => <article className="accommodation-card" key={value}>
      <Icon size={29} aria-hidden="true" /><h2>{title}</h2><p>{text}</p><Link className="text-link" href={`/tour-packages?accommodation=${value}`}>Explore matching packages <ArrowRight size={17} aria-hidden="true" /></Link>
    </article>)}</div><div className="center-action"><Link className="button button-orange" href="/contact">Request accommodation options</Link></div></div></section>
  </main>
}
