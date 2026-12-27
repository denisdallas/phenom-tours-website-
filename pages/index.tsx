import Head from "next/head"
import type { InferGetStaticPropsType } from "next"
import { siteMetadata, siteViewport } from "@/lib/site-metadata"
import Link from "next/link"
import { ArrowRight, PawPrint, Binoculars, Mountain, Trees, MapPin, Clock3 } from "lucide-react"
import { getDestinations, getGallery, getPosts, getServices, getSiteSettings, getTours, getSanityImageUrl } from "@/lib/sanity"
import { GOOGLE_PROFILE_URL, TRIPADVISOR_LISTING_URL } from "@/lib/review-links"
import { ServiceCards, specialties } from "@/components/service-cards"
import { HeroMedia } from "@/components/hero-media"
import { DestinationCard, PostCard, TourGrid } from "@/components/content"

const metadata = {
  title: "Uganda Birding & Primate Safaris",
  description: "Plan Uganda birding, gorilla and chimpanzee trekking, wildlife and community safaris with Phenom Tours. Choose a journey tailored to your dates and budget.",
  verification: { google: "u_g98yNCHI1k-60Ud9yTuMnbeVp9HM2JgZ3YuDbGLL8" },
}

export async function getStaticProps() {
  const [tours, destinations, services, posts, gallery, settings] = await Promise.all([getTours(), getDestinations(), getServices(), getPosts(), getGallery(), getSiteSettings()])
  const video = settings?.heroBackgroundVideo?.asset?.url
  const poster = settings?.heroVideoPoster?.url
  const customVideo = video && !video.endsWith("/775ad414da4903fb27d3bc4bedac81aa69c86229.mp4") ? video : undefined
  const customPoster = poster && !poster.endsWith("/ac13834cb28ff40ed6c34db8d5015ae073e474e9-1080x1080.jpg")
    ? getSanityImageUrl(settings.heroVideoPoster, 1080)
    : undefined
  const featuredTours = tours.filter(tour => tour.featured).slice(0, 6)
  const selectedTours = featuredTours.length ? featuredTours : tours.slice(0, 6)
  return {
    props: {
      selectedTours: selectedTours.map(({ _id, title, slug, country, duration, shortDescription, price, priceDescription, featuredImage }) => ({
        _id, title, slug, country, duration, shortDescription, price, priceDescription, featuredImage,
      })),
      destinations,
      services,
      posts: posts.slice(0, 3).map(({ _id, title, slug, excerpt, publishedAt, featuredImage }) => ({
        _id, title, slug, excerpt, publishedAt, featuredImage,
      })),
      gallery: gallery.filter(item => item.image?.url).slice(0, 3),
      customVideo: customVideo ?? null,
      customPoster: customPoster ?? null,
    },
    revalidate: 60,
  }
}

export default function HomePage({ selectedTours, destinations, services, posts, gallery, customVideo, customPoster }: InferGetStaticPropsType<typeof getStaticProps>) {
  return <>
    <Head>
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <meta name="application-name" content={siteMetadata.applicationName} />
      <meta name="author" content={siteMetadata.authors[0].name} />
      <meta name="keywords" content={siteMetadata.keywords.join(", ")} />
      <meta name="creator" content={siteMetadata.creator} />
      <meta name="publisher" content={siteMetadata.publisher} />
      <meta name="msvalidate.01" content={siteMetadata.other["msvalidate.01"]} />
      <meta name="google-site-verification" content={metadata.verification.google} />
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      <meta name="theme-color" content={siteViewport.themeColor} />
      <meta name="color-scheme" content={siteViewport.colorScheme} />
      <link rel="canonical" href={siteMetadata.metadataBase.origin} />
      <link rel="shortcut icon" href={siteMetadata.icons.shortcut} />
      <link rel="icon" href="/favicon.ico" />
      <link rel="icon" href="/logo.png" type="image/png" />
      <link rel="apple-touch-icon" href={siteMetadata.icons.apple} />
      <meta property="og:title" content={siteMetadata.openGraph.title} />
      <meta property="og:description" content={siteMetadata.openGraph.description} />
      <meta property="og:site_name" content={siteMetadata.openGraph.siteName} />
      <meta property="og:locale" content={siteMetadata.openGraph.locale} />
      <meta property="og:type" content={siteMetadata.openGraph.type} />
      <meta name="twitter:card" content={siteMetadata.twitter.card} />
      <meta name="twitter:title" content={siteMetadata.twitter.title} />
      <meta name="twitter:description" content={siteMetadata.twitter.description} />
    </Head>
    <main className="home-redesign">
      <section className="hero" aria-label="Private Uganda and East African safaris">
        <HeroMedia customVideo={undefined} customPoster={customPoster ?? undefined} />
        <div className="hero-shade" />
        <div className="hero-content">
          <h1>Discover Uganda &amp; East Africa<br /><em>on a Private African Safari</em></h1>
          <p>Track mountain gorillas, encounter incredible wildlife<br className="desktop-break" /> and experience the beauty of East Africa.</p>
          <div className="hero-actions">
            <Link className="button button-green" href="/tour-packages">Explore Safari Packages <ArrowRight size={16} /></Link>
            <Link className="button button-outline-dark" href="/contact">Get a Free Safari Quote</Link>
          </div>
        </div>
        <a className="hero-scroll" href="#home-experiences"><span className="scroll-mouse" />Scroll to explore</a>
      </section>

      <section id="home-experiences" className="experience-strip" aria-label="Safari experiences">
        <div><PawPrint /><span>Gorilla Trekking</span></div>
        <div><Trees /><span>Wildlife Safaris</span></div>
        <div><Binoculars /><span>Birding Adventures</span></div>
        <div><Mountain /><span>East Africa Destinations</span></div>
      </section>

      <section className="home-destinations section">
        <div className="home-destination-intro">
          <span className="eyebrow">EXPLORE DESTINATIONS</span>
          <h2>Discover the<br />Pearl of Africa</h2>
          <p>From lush forests to vast savannahs, explore Uganda and beyond.</p>
          <Link className="button button-outline-light" href="/destinations">Explore Destinations <ArrowRight size={15} /></Link>
        </div>
        <div className="home-destination-grid">
          {destinations.slice(0,4).map(destination => <DestinationCard key={destination._id} destination={destination} />)}
        </div>
      </section>

      <section className="home-packages section">
        <div className="home-centered-heading">
          <span className="eyebrow">FEATURED PACKAGES</span>
          <h2>Find Your Next Adventure</h2>
        </div>
        <TourGrid tours={selectedTours.slice(0,3)} />
        <div className="home-center-action"><Link className="button button-outline-light" href="/tour-packages">View All Packages <ArrowRight size={15} /></Link></div>
      </section>

      <section className="home-why">
        {gallery[0]?.image?.url && <div className="home-why-image"><img src={getSanityImageUrl(gallery[0].image,1000)} alt={gallery[0].image.alt || "A moment from a Phenom safari"} loading="lazy" /></div>}
        <div className="home-why-copy">
          <span className="eyebrow">WHY PHENOM</span>
          <h2>The People Behind the Journey</h2>
          <p>Local knowledge, professional guides and personal service for an unforgettable safari.</p>
          <Link className="home-text-link" href="/about">Learn More <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="home-guest-trust">
        <span className="eyebrow">TRAVELLER CONFIDENCE</span>
        <p>Thoughtfully planned journeys, guided by local knowledge.</p>
        <div><a href={GOOGLE_PROFILE_URL} target="_blank" rel="noreferrer">Read Google Reviews <ArrowRight size={14} /></a><a href={TRIPADVISOR_LISTING_URL} target="_blank" rel="noreferrer">Read Tripadvisor Reviews <ArrowRight size={14} /></a></div>
      </section>

      <section className="home-final-cta">
        <div><h2>Ready to Plan Your Safari?</h2><p>Let us help you create the perfect East African adventure.</p><Link className="button button-orange" href="/contact">Send Enquiry <ArrowRight size={16} /></Link></div>
      </section>
    </main>
  </>
}
