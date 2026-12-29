import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { getTours } from "@/lib/sanity"
import { planningGuides } from "@/lib/planning-guides"
import { searchMetadata } from "@/lib/search-metadata"

export function generateStaticParams() { return planningGuides.map(guide => ({ slug: guide.slug })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const guide = planningGuides.find(item => item.slug === slug)
  return guide ? searchMetadata({ title: guide.title, description: guide.description, path: "/guides/" + slug, article: true }) : { title: "Safari guide" }
}

export default async function PlanningGuide({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = planningGuides.find(item => item.slug === slug)
  if (!guide) notFound()
  const tour = (await getTours()).find(item => item.slug === "7-days-budget-uganda-safari-gorillas-chimpanzees-and-wildlife")
  return <main><article className="article-layout">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/blog">Travel guide</Link><span>/</span><span>Planning</span></nav>
    <span className="eyebrow">SAFARI PLANNING</span>
    <h1>{guide.title}</h1><p className="article-lede">{guide.description}</p>
    <div className="portable-body">{guide.sections.map(section => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}</div>
    {slug === "uganda-gorilla-permits" && <p>Check current requirements and tariffs with the <a className="text-link" href="https://ugandawildlife.org/" target="_blank" rel="noreferrer">Uganda Wildlife Authority ↗</a>.</p>}
    {tour && slug !== "planning-an-east-africa-safari-from-abroad" && <section className="detail-block"><span className="eyebrow">RELATED ITINERARY</span><h2>{tour.title.trim()}</h2><p>{tour.shortDescription}</p>
      <Link className="text-link" href={"/tour-packages/" + tour.slug}>View the seven-day itinerary <ArrowRight size={16} /></Link></section>}
    <div className="center-action"><Link className="button button-orange" href={slug === "planning-an-east-africa-safari-from-abroad" ? "/contact" : "/contact?destination=Uganda"}>Ask our safari team <ArrowRight size={16} /></Link></div>
  </article></main>
}
