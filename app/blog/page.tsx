import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getPosts } from "@/lib/sanity"
import { planningGuides } from "@/lib/planning-guides"
import { PageIntro, PostCard } from "@/components/content"

export const metadata = {
  title: "Uganda Safari Blog",
  description: "Read practical Uganda safari advice on costs, gorilla permits, birding and itinerary planning.",
  alternates: { canonical: "/blog" },
}

export default async function BlogPage() {
  const posts = await getPosts()
  const priorities = [
    "uganda-safari-cost-budget-mid-range-and-luxury-explained",
    "shoebill-birdwatching-at-mabamba-what-to-expect",
    "how-many-days-do-you-need-for-a-uganda-safari.",
  ]
  const ordered = [...priorities.map(slug => posts.find(post => post.slug === slug)).filter(post => !!post), ...posts.filter(post => !priorities.includes(post.slug))]
  return <main>
    <PageIntro eyebrow="THE BLOG" title="Notes from East Africa" description="Practical advice and local insight for planning a safari, from permits and costs to choosing your route." />
    <section className="content-section"><div className="container">
      <div id="planning-guides" className="section-heading"><div><span className="eyebrow">START PLANNING</span><h2>Safari planning guides</h2></div></div>
      <div className="experience-directory">{planningGuides.map(guide => <Link className="directory-card" href={"/guides/" + guide.slug} key={guide.slug}>
        <span className="eyebrow">UGANDA PLANNING</span><h2>{guide.title}</h2><p>{guide.description}</p><span className="text-link">Read guide <ArrowRight size={16} /></span>
      </Link>)}</div>
      <div className="section-heading journal-heading"><div><span className="eyebrow">THE BLOG</span><h2>Explore travel stories</h2></div></div>
      <div className="post-grid">{ordered.map(post => <PostCard key={post._id} post={post} />)}</div>
      {!posts.length && <div className="empty-state">Explore our <Link className="text-link" href="/tour-packages">safari packages</Link> while new stories are being prepared.</div>}
    </div></section>
  </main>
}
