import { HeroMedia } from "@/components/hero-media"
import Head from "next/head"
import type { InferGetStaticPropsType } from "next"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, Binoculars, Compass, Leaf, PawPrint, UsersRound } from "lucide-react"
import { getDestinations, getDestinationSlug, getGallery, getPosts, getTours, getSanityImageUrl, getReviewContent, getSiteSettings, getSafariFaqs } from "@/lib/sanity"
import { TourCard, PostCard } from "@/components/content"
import { WhatsAppLink } from "@/components/whatsapp-link"
import { ReviewStrip, TravellerReviews } from "@/components/traveller-reviews"
import { SafariFaqs } from "@/components/safari-faqs"
import { homeCopy } from "@/lib/home-copy"
import { InternationalSafariPlanning } from "@/components/international-safari-planning"

const countryOrder = ["Uganda", "Rwanda", "Kenya", "Tanzania"]
const featuredSlugs = [
  "7-days-budget-uganda-safari-gorillas-chimpanzees-and-wildlife",
  "10-days-budget-uganda-safari-gorillas-chimpanzees-birding-and-wildlife",
  "6-days-budget-uganda-safari-shoebill-chimpanzees-and-wildlife",
  "4-day-uganda-gorilla-and-birding-escape",
]
const quickLinks = [
  { label: "Primates", href: "/experiences/gorilla-trekking-uganda", icon: PawPrint },
  { label: "Wildlife", href: "/experiences/uganda-wildlife-safaris", icon: Compass },
  { label: "Birding", href: "/experiences/uganda-birding-safaris", icon: Binoculars },
  { label: "Community", href: "/experiences/uganda-community-safaris", icon: UsersRound },
]
const countryDescriptions: Record<string, string> = {
  Uganda: "Gorilla forests, shoebills and Nile-side wildlife.",
  Rwanda: "Volcanoes, forest walks and Akagera’s savannah.",
  Kenya: "The Maasai Mara and the Rift Valley lakes.",
  Tanzania: "Serengeti plains and the Ngorongoro landscape.",
}

export async function getStaticProps() {
  const [tours, destinations, posts, gallery, reviewContent, settings, faqs] = await Promise.all([getTours(), getDestinations(), getPosts(), getGallery(), getReviewContent(), getSiteSettings(), getSafariFaqs()])
  const orderedTours = [...featuredSlugs.map(slug => tours.find(tour => tour.slug === slug)).filter(tour => !!tour), ...tours.filter(tour => !featuredSlugs.includes(tour.slug))].slice(0, 4)
  const selectedPosts = [
    "uganda-safari-cost-budget-mid-range-and-luxury-explained",
    "shoebill-birdwatching-at-mabamba-what-to-expect",
    "how-many-days-do-you-need-for-a-uganda-safari.",
  ].map(slug => posts.find(post => post.slug === slug)).filter(post => !!post)
  return { props: {
    reviewContent,
    faqs,
    hero: {
      imageUrl: (settings?.heroBackgroundMode === "video" ? settings.heroVideoPoster?.url : undefined) || settings?.heroBackgroundImage?.url || null,
      videoUrl: settings?.heroBackgroundMode === "video" ? settings.heroBackgroundVideo?.asset?.url || null : null,
    },
    tours: orderedTours.map(({ _id, title, slug, country, duration, price, priceDescription, shortDescription, featuredImage }) => ({ _id, title, slug, country, duration, price: price ?? null, priceDescription: priceDescription ?? null, shortDescription: shortDescription ?? null, featuredImage: featuredImage ?? null })),
    destinations: destinations.sort((a, b) => countryOrder.indexOf(a.country.trim()) - countryOrder.indexOf(b.country.trim())).map(item => ({ _id: item._id, country: item.country, slug: getDestinationSlug(item), image: item.featuredImage ?? null })),
    posts: selectedPosts.map(({ _id, title, slug, excerpt, publishedAt, featuredImage }) => ({ _id, title, slug, excerpt: excerpt ?? null, publishedAt: publishedAt ?? null, featuredImage: featuredImage ?? null })),
    gallery: gallery.filter(item => item.image?.url).map(({ _id, title, image }) => ({ _id, title, image })),
  }, revalidate: 60 }
}

export default function HomePage({ tours, destinations, posts, gallery, reviewContent, hero, faqs }: InferGetStaticPropsType<typeof getStaticProps>) {
  const photo = (pattern: RegExp) => gallery.find(item => pattern.test(item.title))?.image
  const experienceCards = [
    { title: "Gorilla trekking", text: "Explore the forests of Bwindi.", image: photo(/silverback gorilla|gorilla trekking/i), href: "/experiences/gorilla-trekking-uganda" },
    { title: "Birding at Mabamba", text: "Look for the remarkable shoebill.", image: photo(/shoebill in mabamba/i), href: "/experiences/uganda-birding-safaris" },
    { title: "Wildlife safaris", text: "Explore Uganda’s national parks.", image: photo(/murchison falls|wildlife|elephants/i), href: "/experiences/uganda-wildlife-safaris" },
    { title: "Community experiences", text: "Meet local hosts and discover traditions.", image: photo(/community|cultural|bigodi/i), href: "/experiences/uganda-community-safaris" },
  ]
  const teamImage = photo(/group safari/i) || photo(/murchison falls and the river nile/i)
  const schema = { "@context": "https://schema.org", "@type": "TravelAgency", "@id": "https://phenomtoursandtravel.net/#travel-agency", name: "Phenom Tours & Travel", description: "Uganda-based operator planning personalised budget, mid-range and luxury East Africa safaris, including gorilla trekking, birding, wildlife and community experiences.", areaServed: ["Uganda", "Rwanda", "Kenya", "Tanzania"], url: "https://phenomtoursandtravel.net", telephone: "+256764388326", email: "info@phenomtoursandtravel.com", address: { "@type": "PostalAddress", addressLocality: "Matugga", addressCountry: "UG" } }
  return <>
    <Head>
      <title>{homeCopy.title}</title>
      <meta name="description" content={homeCopy.description} />
      <link rel="canonical" href="https://phenomtoursandtravel.net/" />
      <meta property="og:title" content={homeCopy.title} />
      <meta property="og:description" content={homeCopy.description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Phenom Tours & Travel" />
      <meta property="og:url" content="https://phenomtoursandtravel.net/" />
      <meta property="og:image" content={homeCopy.socialImage} />
      <meta property="og:image:alt" content="Illustrated East African safari landscape" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={homeCopy.title} />
      <meta name="twitter:description" content={homeCopy.description} />
      <meta name="twitter:image" content={homeCopy.socialImage} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </Head>
    <main className="home-page">
      <section className="home-hero" aria-label="Discover the Wonders of Uganda and East Africa">
        <HeroMedia imageUrl={hero.imageUrl || undefined} videoUrl={hero.videoUrl || undefined} />
        <div className="home-hero-wash" />
        <div className="home-hero-content">
          <span className="hero-label">{homeCopy.eyebrow}</span>
          <h1>{homeCopy.headingLead} <span className="hero-highlight">{homeCopy.headingHighlight}</span></h1>
          <p>{homeCopy.heroDescription}</p>
          <div className="hero-actions">
            <Link className="button button-orange hero-primary" href="/tour-packages">Explore Safari Packages <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link className="button button-hero-outline" href="/contact">Get a Free Safari Quote <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <WhatsAppLink className="hero-chat" href="https://wa.me/256764388326" target="_blank" rel="noreferrer">Chat with a Safari Expert <ArrowUpRight size={15} aria-hidden="true" /></WhatsAppLink>
        </div>
        <a className="home-scroll" href="#explore"><ArrowDown size={18} aria-hidden="true" /> Scroll to explore</a>
      </section>
      <ReviewStrip profiles={reviewContent.profiles} />
      <div className="quick-links" aria-label="Explore safari experiences">
        <div className="container quick-links-inner">{quickLinks.map(({ label, href, icon: Icon }) =>
          <Link href={href} key={label}><Icon size={25} strokeWidth={1.8} aria-hidden="true" /><span>{label}</span></Link>)}</div>
      </div>
      <section className="home-destinations section" id="explore">
        <div className="container destination-showcase">
          <div className="showcase-intro"><span className="eyebrow">EXPLORE DESTINATIONS</span><h2>Discover the Pearl of Africa</h2>
            <p>From lush forests to vast savannahs, explore Uganda and beyond.</p>
            <Link className="button button-line" href="/destinations">Explore Destinations <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="home-country-grid">{destinations.map(item => <Link className="home-country-card" key={item._id} href={"/destinations/" + encodeURIComponent(item.slug)}>
            {item.image?.url && <img src={getSanityImageUrl(item.image, 650)} alt="" loading="lazy" />}
            <span className="home-country-label"><strong>{item.country}</strong><small>{countryDescriptions[item.country]}</small></span>
          </Link>)}</div>
        </div>
      </section>
      <section className="section home-featured">
        <div className="container">
          <div className="center-heading"><span className="eyebrow">FEATURED PACKAGES</span><h2>Find Your Next Adventure</h2><p>Explore a starting itinerary and tailor the details with our local team.</p></div>
          <div className="tour-grid">{tours.map(tour => <TourCard compact key={tour._id} tour={{ ...tour, price: tour.price ?? undefined, priceDescription: tour.priceDescription ?? undefined, shortDescription: tour.shortDescription ?? undefined, featuredImage: tour.featuredImage ?? undefined }} />)}</div>
          {!tours.length && <p className="empty-state">Our team can help you plan a <Link href="/contact">custom safari</Link>.</p>}
          <div className="center-action"><Link className="button button-line" href="/tour-packages">View All Packages <ArrowRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </section>
      <section className="section home-experiences">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow">SIGNATURE EXPERIENCES</span><h2>Explore our safari experiences</h2><p>Discover birding, primates, wildlife and locally hosted community experiences.</p></div><Link className="text-link" href="/experiences">All experiences <ArrowRight size={16} /></Link></div>
          <div className="experience-grid">{experienceCards.map(item => <Link className="experience-card" href={item.href} key={item.title}>
            {item.image?.url && <img src={getSanityImageUrl(item.image, 1000)} alt="" loading="lazy" />}
            <span><strong>{item.title}</strong><small>{item.text}</small></span><ArrowRight size={20} aria-hidden="true" />
          </Link>)}</div>
        </div>
      </section>
      <section className="team-section">
        <div className="team-image">{teamImage?.url && <img src={getSanityImageUrl(teamImage, 1000)} alt={teamImage.alt || "A safari from the Phenom gallery"} loading="lazy" />}</div>
        <div className="team-copy"><span className="eyebrow">WHY PHENOM</span><h2>The People Behind the Journey</h2>
          <p>Our Uganda-based team brings local knowledge and personal service to every journey, from choosing a route to coordinating lodges, permits and transport.</p>
          <Link className="text-link" href="/about">Meet Phenom <ArrowRight size={16} /></Link>
        </div>
      </section>
      <InternationalSafariPlanning />
      <TravellerReviews reviews={reviewContent.reviews} />
      <section className="section home-faq"><div className="container">
        <div className="section-heading"><div><span className="eyebrow">SAFARI PLANNING</span><h2>Frequently Asked Questions</h2></div><Link className="text-link" href="/faq">All FAQs <ArrowRight size={16} /></Link></div>
        <SafariFaqs items={faqs} limit={8} />
        <Link className="text-link accommodation-link" href="/accommodation">Explore safari accommodation <ArrowRight size={16} /></Link>
      </div></section>
      {posts.length > 0 && <section className="section home-journal"><div className="container">
        <div className="section-heading"><div><span className="eyebrow">THE BLOG</span><h2>Plan with local insight</h2></div><Link className="text-link" href="/blog">Read the blog <ArrowRight size={16} /></Link></div>
        <div className="post-grid">{posts.map(post => <PostCard key={post._id} post={{ ...post, excerpt: post.excerpt ?? undefined, publishedAt: post.publishedAt ?? undefined, featuredImage: post.featuredImage ?? undefined }} />)}</div>
      </div></section>}
      <section className="closing-cta"><div className="container closing-inner"><div><span className="eyebrow">LET’S PLAN YOUR SAFARI</span><h2>Ready to Plan Your Safari?</h2><p>Tell us what inspires you. We’ll help shape your East African journey.</p></div>
        <Link className="button button-orange" href="/contact">Send an Enquiry <ArrowRight size={17} /></Link></div></section>
    </main>
  </>
}
