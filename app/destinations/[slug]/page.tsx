import { destinationSearch, searchMetadata } from "@/lib/search-metadata"
import { PrioritySafariLinks } from "@/components/priority-safari-links"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { DestinationCard, PageIntro, TourGrid } from "@/components/content"
import { getDestinationSlug, getDestinations, getSanityImageUrl, getTours, type Tour } from "@/lib/sanity"

export async function generateStaticParams() {
  const destinations = await getDestinations({ requireAvailable: true })
  return destinations.map(destination => ({ slug: getDestinationSlug(destination) }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const destination = (await getDestinations({ requireAvailable: true })).find(item => getDestinationSlug(item) === slug)
  if (!destination) return { title: "East Africa Destination" }
  const name = destination.country.trim()
  const search = destinationSearch[name.toLowerCase()]
  return searchMetadata({
    title: search?.title || `${name} Safaris`,
    description: search?.description || `Explore ${name} with Phenom Tours & Travel. Plan a personalised safari around your dates and interests.`,
    path: `/destinations/${encodeURIComponent(slug)}`,
    image: getSanityImageUrl(destination.featuredImage),
  })
}

export default async function DestinationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [destinations, tours] = await Promise.all([getDestinations({ requireAvailable: true }), getTours()])
  const destination = destinations.find(item => getDestinationSlug(item) === slug)
  if (!destination) notFound()

  const name = destination.country.trim()
  const selectedTours = (destination.relatedTours ?? []).filter((tour): tour is Tour => tour !== null)
  const relatedTours = selectedTours.length > 0
    ? selectedTours
    : tours.filter(tour => tour.country.trim().toLowerCase() === name.toLowerCase())
  const otherDestinations = destinations.filter(item => getDestinationSlug(item) !== slug)
  const image = getSanityImageUrl(destination.featuredImage, 1800)

  return (
    <main>
      <PageIntro eyebrow="EAST AFRICA" title={`${name} Safaris`} description={destination.description} />
      <section className="destination-detail content-section">
        <div className="container">
          {image && <img className="destination-detail-image" src={image} alt={destination.featuredImage?.alt || `${name} safari landscape`} />}
          <div className="destination-detail-copy">
            <span className="eyebrow">DISCOVER {name.toUpperCase()}</span>
            <h2>Travel deeper into {name}</h2>
            <p>{destination.description || `Plan a personal journey through ${name} with Phenom Tours & Travel.`}</p>
            <p>{destinationSearch[name.toLowerCase()]?.planning || "Our team can help shape your route, accommodation and activities around your travel dates, group size and interests."}</p>
            <p><Link className="text-link" href="/guides/planning-an-east-africa-safari-from-abroad">Read our guide to planning from abroad <span aria-hidden="true">→</span></Link></p>
            <Link className="button button-orange" href={`/contact?destination=${encodeURIComponent(name)}`}>Plan a {name} safari</Link>
          </div>
        </div>
      </section>
      <div className="container"><PrioritySafariLinks tours={relatedTours} destination={slug} /></div>
      {relatedTours.length > 0 && <section className="section section-soft"><div className="container"><div className="section-heading"><div><span className="eyebrow">EXPLORE {name.toUpperCase()}</span><h2>{name} Tour Packages</h2><p>Start with one of these itineraries, then ask us to tailor it to your trip.</p></div><Link className="text-link" href={`/tour-packages?country=${encodeURIComponent(name)}`}>All {name} tours <span aria-hidden="true">→</span></Link></div><TourGrid tours={relatedTours} /></div></section>}
      {otherDestinations.length > 0 && <section className="content-section"><div className="container"><div className="section-heading"><div><span className="eyebrow">MORE TO EXPLORE</span><h2>Other East Africa Destinations</h2></div></div><div className="destination-grid">{otherDestinations.map(item => <DestinationCard key={item._id} destination={item} />)}</div></div></section>}
    </main>
  )
}
