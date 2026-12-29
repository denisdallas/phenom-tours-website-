import { PrioritySafariLinks } from "@/components/priority-safari-links"
import { WhatsAppLink } from "@/components/whatsapp-link"
import Link from "next/link"
import { getTours } from "@/lib/sanity"
import { PageIntro, TourGrid } from "@/components/content"

export const metadata = {
  title: "East Africa Safari Packages",
  description: "Compare Uganda, Rwanda, Kenya and Tanzania safari itineraries by destination, duration, experience and price.",
  alternates: { canonical: "/tour-packages" },
}

type Filters = { q?: string; country?: string; duration?: string; experience?: string; budget?: string; accommodation?: string }
const interests: Record<string, string[]> = {
  gorilla: ["gorilla"], chimpanzee: ["chimpanzee", "chimps"], birding: ["bird", "shoebill"],
  wildlife: ["wildlife", "game drive", "lions", "rhino"], community: ["community", "cultural"],
}

export default async function TourPackagesPage({ searchParams }: { searchParams: Promise<Filters> }) {
  const [raw, tours] = await Promise.all([searchParams, getTours()])
  const filters = Object.fromEntries(Object.entries(raw).map(([key, value]) => [key, typeof value === "string" ? value.trim().slice(0, 100) : ""])) as Filters
  const { q = "", country = "", duration = "", experience = "", budget = "", accommodation = "" } = filters
  const countries = Array.from(new Set(tours.map(tour => tour.country.trim()).filter(Boolean))).sort()
  const filtered = tours.filter(tour => {
    const text = [tour.title, tour.country, tour.destination, tour.shortDescription].join(" ").toLowerCase()
    const days = Number(tour.duration?.match(/\d+/)?.[0] || 0)
    const matchesDuration = !duration || (duration === "short" && days > 0 && days <= 5) || (duration === "week" && days >= 6 && days <= 9) || (duration === "long" && days >= 10)
    const matchesBudget = !budget || (tour.price != null && ((budget === "under" && tour.price < 2000) || (budget === "middle" && tour.price >= 2000 && tour.price < 4000) || (budget === "upper" && tour.price >= 4000)))
    return (!q || text.includes(q.toLowerCase())) && (!country || tour.country.toLowerCase() === country.toLowerCase()) &&
      matchesDuration && matchesBudget && (!experience || interests[experience]?.some(word => text.includes(word))) &&
      (!accommodation || text.includes(accommodation.toLowerCase()))
  })
  const active = Boolean(q || country || duration || experience || budget || accommodation)
  return <main>
    <PageIntro eyebrow="SAFARI PACKAGES" title="Find your next safari" description="Compare real East African itineraries, then ask our Uganda-based team to tailor the route to your plans." />
    <section className="content-section"><div className="container">
      <form className="tour-filters" action="/tour-packages" method="get" aria-label="Filter safari packages">
        <div className="search-controls catalogue-filters">
          <label>Search tours<input type="search" name="q" defaultValue={q} maxLength={100} placeholder="Tour or destination" /></label>
          <label>Country<select name="country" defaultValue={country}><option value="">All countries</option>{countries.map(item => <option key={item} value={item}>{item}</option>)}</select></label>
          <label>Duration<select name="duration" defaultValue={duration}><option value="">Any duration</option><option value="short">1–5 days</option><option value="week">6–9 days</option><option value="long">10+ days</option></select></label>
          <label>Experience<select name="experience" defaultValue={experience}><option value="">All experiences</option><option value="gorilla">Gorillas</option><option value="chimpanzee">Chimpanzees</option><option value="birding">Birding</option><option value="wildlife">Wildlife</option><option value="community">Community</option></select></label>
          <label>Price per person<select name="budget" defaultValue={budget}><option value="">Any price</option><option value="under">Under USD 2,000</option><option value="middle">USD 2,000–3,999</option><option value="upper">USD 4,000+</option></select></label>
          <label>Accommodation<select name="accommodation" defaultValue={accommodation}><option value="">Any level</option><option value="budget">Budget</option><option value="midrange">Mid-range</option><option value="luxury">Luxury</option></select></label>
        </div>
        <div className="filter-actions"><button type="submit" className="button button-green">Apply filters</button>{active && <Link className="text-link" href="/tour-packages">Clear filters</Link>}</div>
      </form>
      {!active && <PrioritySafariLinks tours={tours} />}
      <p className="result-count">{filtered.length} {filtered.length === 1 ? "safari" : "safaris"} found</p>
      {filtered.length ? <TourGrid tours={filtered} /> : <div className="empty-state">No safaris match these filters. <Link className="text-link" href="/tour-packages">Clear filters</Link> or <Link className="text-link" href="/contact">request a custom trip</Link>.</div>}
      <p><Link className="text-link" href="/guides/planning-an-east-africa-safari-from-abroad">Planning from abroad? Read our safari guide <span aria-hidden="true">→</span></Link></p>
      <div className="center-action"><Link className="button button-orange" href="/contact">Request a tailor-made quote</Link> <WhatsAppLink className="text-link" href="https://wa.me/256764388326" target="_blank" rel="noreferrer">WhatsApp us</WhatsAppLink></div>
    </div></section>
  </main>
}
