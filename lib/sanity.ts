import { createClient } from "@sanity/client"

const sanity = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "r5l7hs53",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  perspective: "published",
})

export type ImageAsset = { url?: string; alt?: string }
export type Tour = {
  _id: string
  title: string
  slug: string
  country: string
  destination?: string
  duration?: string
  price?: number
  priceDescription?: string
  shortDescription?: string
  fullDescription?: unknown[]
  highlights?: string[]
  inclusions?: string[]
  exclusions?: string[]
  itinerary?: Array<{ dayNumber?: number; title?: string; description?: string; activities?: string[]; accommodation?: string; meals?: string }>
  featuredImage?: ImageAsset
  featured?: boolean
  order?: number
  seoTitle?: string
  seoDescription?: string
}
export type Post = {
  _id: string
  title: string
  slug: string
  excerpt?: string
  category?: string
  publishedAt?: string
  body?: unknown[]
  featuredImage?: ImageAsset
  author?: { name?: string }
  seoTitle?: string
  seoDescription?: string
}
export type Destination = {
  _id: string
  name: string
  country: string
  order?: number
  description?: string
  featuredImage?: ImageAsset
  slug?: string
  relatedTours?: Array<Tour | null>
}
export type GalleryItem = { _id: string; title: string; country?: string; image?: ImageAsset }
export type Service = { _id: string; title: string; description?: string; icon?: string }
export type Testimonial = { _id: string; customerName?: string; text?: string; rating?: number; location?: string }
export type SiteSettings = {
  siteTitle?: string
  siteDescription?: string
  seoTitle?: string
  seoDescription?: string
  heroBackgroundMode?: string
  heroBackgroundVideo?: { asset?: { url?: string } }
  heroVideoPoster?: ImageAsset
  heroBackgroundImage?: ImageAsset
  phone?: string
  contactEmail?: string
  location?: string
  about?: string
}

async function query<T>(groq: string): Promise<T> {
  return sanity.fetch<T>(groq, {}, { next: { revalidate: 60, tags: ["sanity-content"] } })
}

// Sitemap and detail routes must distinguish an unavailable CMS from missing content.
type ContentOptions = { requireAvailable?: boolean }

export async function getTours({ requireAvailable = false }: ContentOptions = {}): Promise<Tour[]> {
  try {
    return await query<Tour[]>(`*[_type == "tour" && defined(slug.current)] | order(coalesce(order, 9999) asc, featured desc, _createdAt desc) {
      _id, title, "slug": slug.current, country, destination, duration, price, priceDescription,
      shortDescription, fullDescription, highlights, inclusions, exclusions, itinerary,
      featured, order, seoTitle, seoDescription, "featuredImage": {"url": featuredImage.asset->url, "alt": title}
    }`)
  } catch (error) {
    if (requireAvailable) throw error
    return []
  }
}

export async function getPosts({ requireAvailable = false }: ContentOptions = {}): Promise<Post[]> {
  try {
    return await query<Post[]>(`*[_type == "post" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc, _createdAt desc) {
      _id, title, "slug": slug.current, excerpt, category, "publishedAt": coalesce(publishedAt, _createdAt), body,
      seoTitle, seoDescription, "featuredImage": {"url": featuredImage.asset->url, "alt": title}, "author": author->{name}
    }`)
  } catch (error) {
    if (requireAvailable) throw error
    return []
  }
}

export async function getDestinations({ requireAvailable = false }: ContentOptions = {}): Promise<Destination[]> {
  try {
    return await query<Destination[]>(`*[_type == "destination"] | order(coalesce(order, 9999) asc, country asc) {
      _id, name, country, order, description, "slug": slug.current,
      "featuredImage": {"url": featuredImage.asset->url, "alt": name},
      "relatedTours": relatedTours[]->{
        _id, title, "slug": slug.current, country, destination, duration, price, priceDescription,
        shortDescription, featured, "featuredImage": {"url": featuredImage.asset->url, "alt": title}
      }
    }`)
  } catch (error) {
    if (requireAvailable) throw error
    return []
  }
}

export async function getGallery(): Promise<GalleryItem[]> {
  try {
    return await query<GalleryItem[]>(`*[_type == "galleryItem"] | order(_createdAt desc) {
      _id, title, country, "image": {"url": image.asset->url, "alt": title}
    }`)
  } catch {
    return []
  }
}

export async function getServices(): Promise<Service[]> {
  try {
    return await query<Service[]>(`*[_type == "service"] | order(_createdAt asc) {_id, title, description, icon}`)
  } catch {
    return []
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    return await query<Testimonial[]>(`*[_type == "testimonial"] | order(_createdAt desc) {_id, customerName, text, rating, location}`)
  } catch {
    return []
  }
}

export type ReviewSource = "Google" | "Tripadvisor"
export type VerifiedReview = { _id: string; customerName: string; text: string; rating: number; source: ReviewSource; sourceUrl: string; reviewDate?: string; imageUrl?: string }
export type ReviewProfile = { source: ReviewSource; rating: number; count: number; checkedAt: string }

export async function getReviewContent(): Promise<{ reviews: VerifiedReview[]; profiles: ReviewProfile[] }> {
  try {
    const [reviews, profiles] = await Promise.all([
      query<VerifiedReview[]>(`*[_type == "testimonial" && reviewVerified == true && source in ["Google", "Tripadvisor"] && defined(sourceUrl) && defined(customerName) && defined(text) && rating >= 1 && rating <= 5] | order(reviewDate desc) [0...12] {_id, customerName, text, rating, source, sourceUrl, reviewDate, "imageUrl": image.asset->url}`),
      query<ReviewProfile[] | null>(`*[_type == "siteSettings"][0].reviewProfiles[verified == true && source in ["Google", "Tripadvisor"] && rating >= 1 && rating <= 5 && count >= 0 && defined(checkedAt)]{source, rating, count, checkedAt}`),
    ])
    return { reviews, profiles: profiles || [] }
  } catch {
    return { reviews: [], profiles: [] }
  }
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    return await query<SiteSettings | null>(`*[_type == "siteSettings"][0]{
      siteTitle, siteDescription, seoTitle, seoDescription, heroBackgroundMode,
      "heroBackgroundVideo": {"asset": {"url": heroBackgroundVideo.asset->url}},
      "heroVideoPoster": {"url": heroVideoPoster.asset->url, "alt": "Uganda safari"},
      "heroBackgroundImage": {"url": heroBackgroundImage.asset->url, "alt": "Uganda safari"},
      phone, contactEmail, location, about
    }`)
  } catch {
    return null
  }
}

export function getDestinationSlug(destination: Destination) {
  return destination.slug?.trim() || destination.country.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

export function getSanityImageUrl(image?: ImageAsset, width = 1200) {
  if (!image?.url) return undefined
  return `${image.url}?w=${width}&auto=format`
}


export async function getSafariFaqs(): Promise<import("./faqs").SafariFaq[]> {
  const { safariFaqs } = await import("./faqs")
  try {
    const items = await query<import("./faqs").SafariFaq[] | null>(`*[_type == "faqCollection" && _id == "safari-faqs"][0].items[]{_key, category, question, answer, link}`)
    return items?.filter(item => item.question && item.answer) || safariFaqs
  } catch {
    return safariFaqs
  }
}
