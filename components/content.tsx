import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PortableText } from "@portabletext/react"
import type { Destination, Post, Tour } from "@/lib/sanity"
import { getDestinationSlug, getSanityImageUrl } from "@/lib/sanity"

export function PageIntro({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return <section className="page-intro"><div className="container"><span className="eyebrow">{eyebrow || "PHENOM TOURS & TRAVEL"}</span><h1>{title}</h1>{description && <p>{description}</p>}</div></section>
}

export function TourCard({ tour, compact = false }: { tour: Tour; compact?: boolean }) {
  return <article className={"tour-card" + (compact ? " tour-card-compact" : "")}>
    <Link className="card-image" href={`/tour-packages/${encodeURIComponent(tour.slug)}`} aria-label={`View ${tour.title.trim()}`}>
      {getSanityImageUrl(tour.featuredImage) && <img src={getSanityImageUrl(tour.featuredImage, 640)} srcSet={[360, 640, 900].map(width => `${getSanityImageUrl(tour.featuredImage, width)} ${width}w`).join(", ")} sizes="(max-width: 650px) 94vw, (max-width: 900px) 46vw, 400px" alt={tour.featuredImage?.alt || tour.title.trim()} loading="lazy" />}
      {compact && <span className="card-photo-meta">{tour.duration} · {tour.country}</span>}
    </Link>
    <div className="card-body">
      {!compact && <p className="card-meta">{tour.duration || "Tailor-made safari"} · {tour.country}</p>}
      <h3><Link href={`/tour-packages/${encodeURIComponent(tour.slug)}`}>{tour.title.trim()}</Link></h3>
      {!compact && <p>{tour.shortDescription}</p>}
      {tour.price ? <p className="tour-price">{tour.priceDescription?.trim() || `USD ${tour.price.toLocaleString("en-US")} per person`}</p> : null}
      {compact && tour.price ? <small className="price-note">Listed price · confirm with our team</small> : null}
      <Link className="text-link" href={`/tour-packages/${encodeURIComponent(tour.slug)}`}>View itinerary <ArrowRight size={16} aria-hidden="true" /></Link>

    </div>
  </article>
}

export function TourGrid({ tours }: { tours: Tour[] }) {
  if (!tours.length) return <div className="empty-state">Tour packages are being updated. Please contact us for a tailor-made itinerary.</div>
  return <div className="tour-grid">{tours.map(tour => <TourCard key={tour._id} tour={tour} />)}</div>
}

export function DestinationCard({ destination }: { destination: Destination }) {
  return <article className="destination-card">
    <Link className="card-image" href={`/destinations/${encodeURIComponent(getDestinationSlug(destination))}`} aria-label={`Explore ${destination.country}`}>
      {getSanityImageUrl(destination.featuredImage) && <img src={getSanityImageUrl(destination.featuredImage)} alt={`${destination.country} safari landscape`} loading="lazy" />}
    </Link>
    <div className="destination-card-copy"><p className="eyebrow">EAST AFRICA</p><h3>{destination.country}</h3><p>{destination.description}</p><Link className="text-link" href={`/destinations/${encodeURIComponent(getDestinationSlug(destination))}`}>Explore {destination.country} <ArrowRight size={16} aria-hidden="true" /></Link></div>
  </article>
}

export function PostCard({ post }: { post: Post }) {
  return <article className="post-card">
    <Link className="card-image" href={`/blog/${encodeURIComponent(post.slug)}`} aria-label={`Read ${post.title}`}>
      {getSanityImageUrl(post.featuredImage) && <img src={getSanityImageUrl(post.featuredImage)} alt={post.featuredImage?.alt || post.title} loading="lazy" />}
    </Link>
    <div className="card-body"><p className="card-meta">{post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "PHENOM BLOG"}</p><h2><Link href={`/blog/${encodeURIComponent(post.slug)}`}>{post.title}</Link></h2><p>{post.excerpt}</p><Link className="text-link" href={`/blog/${encodeURIComponent(post.slug)}`}>Read article <ArrowRight size={16} aria-hidden="true" /></Link></div>
  </article>
}

function internalHref(href?: string) {
  if (!href || !/^(?:https?:)?\/\//i.test(href)) return href

  const url = URL.parse(href, "https://phenomtoursandtravel.net")
  if (!url || !["phenomtoursandtravel.net", "www.phenomtoursandtravel.net"].includes(url.host)) return href

  if (url.pathname.startsWith("//")) return href
  return `${url.pathname}${url.search}${url.hash}`
}

export function PortableBody({ value }: { value?: unknown[] }) {
  if (!value?.length) return null
  return <div className="portable-body"><PortableText value={value as never} components={{ block: { h1: ({ children }) => <h2>{children}</h2>, h2: ({ children }) => <h2>{children}</h2>, h3: ({ children }) => <h3>{children}</h3>, normal: ({ children }) => <p>{children}</p> }, list: { bullet: ({ children }) => <ul>{children}</ul>, number: ({ children }) => <ol>{children}</ol> }, marks: { link: ({ children, value }) => <a href={internalHref(value?.href)} target={value?.blank ? "_blank" : undefined} rel={value?.blank ? "noreferrer" : undefined}>{children}</a> } }} /></div>
}
