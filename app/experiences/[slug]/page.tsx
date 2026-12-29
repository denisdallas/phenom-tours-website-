import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { PageIntro, TourGrid } from "@/components/content"
import { searchMetadata } from "@/lib/search-metadata"
import { experiences, toursForExperience } from "@/lib/experiences"
import { getPosts, getTours } from "@/lib/sanity"

type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return experiences.map(item => ({ slug: item.slug })) }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = experiences.find(experience => experience.slug === slug)
  if (!item) return { title: "Safari experience" }
  const titles: Record<string, string> = {
    "gorilla-trekking-uganda": "Uganda Gorilla Trekking Safaris",
    "chimpanzee-trekking-uganda": "Uganda Chimpanzee Tracking in Kibale",
    "uganda-birding-safaris": "Uganda Birding Safaris & Shoebill Watching",
    "uganda-wildlife-safaris": "Uganda Wildlife Safaris & Game Drives",
    "uganda-community-safaris": "Uganda Community & Cultural Safaris",
    "private-uganda-safaris": "Private & Tailor-Made Uganda Safaris",
  }
  return searchMetadata({ title: titles[slug] || item.title + " in Uganda", description: item.description, path: "/experiences/" + slug })
}

export default async function ExperiencePage({ params }: Props) {
  const { slug } = await params
  const item = experiences.find(experience => experience.slug === slug)
  if (!item) notFound()
  const [tours, posts] = await Promise.all([getTours(), getPosts()])
  const matches = toursForExperience(tours.filter(tour => tour.country.trim().toLowerCase() === "uganda"), item)
  const guide = posts.find(post => post.slug === item.guide)
  return <main>
    <PageIntro eyebrow={item.location} title={item.title + " in Uganda"} description={item.description} />
    <section className="content-section"><div className="container">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span> / </span><Link href="/experiences">Experiences</Link><span> / </span><span>{item.title}</span></nav>
      <div className="section-heading"><div><span className="eyebrow">PLAN YOUR ROUTE</span><h2>Related Uganda safaris</h2><p>Use these itineraries as a starting point and ask us about dates, permits and accommodation.</p></div></div>
      <TourGrid tours={matches.slice(0, 6)} />
      {guide && <div className="detail-block"><span className="eyebrow">TRAVEL GUIDE</span><h2>{guide.title}</h2><p>{guide.excerpt}</p><Link className="text-link" href={"/blog/" + encodeURIComponent(guide.slug)}>Read the guide <ArrowRight size={16} /></Link></div>}
      <div className="center-action"><Link className="button button-orange" href={"/contact?destination=Uganda"}>Ask about this experience <ArrowRight size={16} /></Link></div>
    </div></section>
  </main>
}
