"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import type { ReviewProfile, ReviewSource, VerifiedReview } from "@/lib/sanity"
import { GOOGLE_PROFILE_URL, TRIPADVISOR_LISTING_URL } from "@/lib/review-links"

const platforms: { source: ReviewSource; url: string }[] = [
  { source: "Google", url: GOOGLE_PROFILE_URL },
  { source: "Tripadvisor", url: TRIPADVISOR_LISTING_URL },
]

function PlatformName({ source }: { source: ReviewSource }) {
  return source === "Google"
    ? <span className="google-wordmark" aria-label="Google"><span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span></span>
    : <span className="tripadvisor-wordmark">Tripadvisor</span>
}

export function ReviewStrip({ profiles }: { profiles: ReviewProfile[] }) {
  return <section className="review-strip" aria-label="Guest review platforms"><div className="container review-strip-inner">
    <span className="review-strip-label">Guest reviews</span>
    {platforms.map(({ source, url }) => {
      const profile = profiles.find(item => item.source === source)
      return <a key={source} href={url} target="_blank" rel="noreferrer" className="review-platform">
        <PlatformName source={source} />
        {profile ? <span className="review-rating"><Star size={15} fill="currentColor" aria-hidden="true" /> {profile.rating.toFixed(1)} · {profile.count.toLocaleString("en-GB")} ratings</span> : <span>Read reviews</span>}
      </a>
    })}
  </div></section>
}

export function TravellerReviews({ reviews }: { reviews: VerifiedReview[] }) {
  const [index, setIndex] = useState(0)
  const review = reviews[index]
  function move(direction: number) { setIndex(current => (current + direction + reviews.length) % reviews.length) }
  return <section className="section traveller-reviews" aria-labelledby="traveller-reviews-title"><div className="container">
    <div className="section-heading"><div><span className="eyebrow">GUEST FEEDBACK</span><h2 id="traveller-reviews-title">What Our Travellers Say</h2></div></div>
    {review ? <div className="review-card" aria-live="polite" aria-atomic="true">
      <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: Math.round(review.rating) }, (_, i) => <Star key={i} size={18} fill="currentColor" aria-hidden="true" />)}</div>
      <blockquote>{review.text}</blockquote>
      <div className="review-author">{review.imageUrl && <img src={review.imageUrl + "?w=100&h=100&fit=crop&auto=format"} alt="" loading="lazy" />}
        <div><strong>{review.customerName}</strong><span>{review.source}{review.reviewDate ? ` · ${review.reviewDate}` : ""}</span></div>
      </div>
      <a className="text-link" href={review.sourceUrl} target="_blank" rel="noreferrer">Read original review</a>
      {reviews.length > 1 && <div className="review-controls"><button type="button" onClick={() => move(-1)} aria-label="Previous review"><ChevronLeft size={20} /></button><span>{index + 1} / {reviews.length}</span><button type="button" onClick={() => move(1)} aria-label="Next review"><ChevronRight size={20} /></button></div>}
    </div> : <p className="review-empty">Explore traveller feedback on our Google and Tripadvisor profiles.</p>}
    <div className="review-profile-actions">{platforms.map(({ source, url }) => <a className="button button-line" key={source} href={url} target="_blank" rel="noreferrer">Read more on {source}</a>)}</div>
  </div></section>
}
