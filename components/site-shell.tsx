"use client"

import { WhatsAppLink } from "@/components/whatsapp-link"
import Link from "next/link"
import { useState } from "react"
import { Menu, MessageCircle, X, Music2 } from "lucide-react"

type NavigationItem = { label: string; href: string; children?: { label: string; href: string; description?: string }[] }

const links: NavigationItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Destinations",
    href: "/destinations",
    children: [
      { label: "All destinations", href: "/destinations", description: "Explore East Africa" },
      { label: "Uganda", href: "/destinations/uganda", description: "Gorillas, wildlife and birding" },
      { label: "Kenya", href: "/destinations/kenya", description: "Wildlife and open savannahs" },
      { label: "Rwanda", href: "/destinations/rwanda", description: "Primate encounters and culture" },
      { label: "Tanzania", href: "/destinations/tanzania", description: "Iconic wildlife landscapes" },
    ],
  },
  {
    label: "Packages",
    href: "/tour-packages",
    children: [
      { label: "All safari packages", href: "/tour-packages", description: "Browse our journeys" },
      { label: "Search tours", href: "/search", description: "Find a trip that fits" },
      { label: "Request a tailor-made safari", href: "/contact", description: "Plan around your interests" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All services", href: "/services#services-overview", description: "How we plan your journey" },
      { label: "Safari packages", href: "/tour-packages", description: "Explore our planned journeys" },
      { label: "Tailor-made safari", href: "/contact", description: "Shape a trip around your interests" },
      { label: "Destinations", href: "/destinations", description: "Discover East Africa" },
    ],
  },
  {
    label: "Gallery",
    href: "/gallery",
    children: [
      { label: "Photo gallery", href: "/gallery#safari-gallery", description: "Moments from across East Africa" },
      { label: "Destinations", href: "/destinations", description: "Explore the places behind the photos" },
      { label: "Safari packages", href: "/tour-packages", description: "Turn inspiration into a journey" },
    ],
  },
  {
    label: "Blog",
    href: "/blog",
    children: [
      { label: "Travel journal", href: "/blog#latest-stories", description: "Stories, ideas and travel advice" },
      { label: "Safari packages", href: "/tour-packages", description: "Find a journey to inspire you" },
      { label: "Destinations", href: "/destinations", description: "Explore the region" },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our story", href: "/about#our-story", description: "Get to know Phenom Tours" },
      { label: "How we plan", href: "/about#how-we-plan", description: "See how your safari comes together" },
      { label: "Our promise", href: "/about#our-promise", description: "The care behind every journey" },
    ],
  },
  { label: "Contact", href: "/contact" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)

  const closeMenus = () => {
    setOpen(false)
    setActiveMenu(null)
  }

  return (
    <header className="site-header" onKeyDown={event => {
      if (event.key === "Escape") {
        const header = event.currentTarget
        const focusedMenuToggle = (event.target as HTMLElement).closest(".nav-item")?.querySelector<HTMLButtonElement>(".nav-dropdown-toggle")
        const mobileToggle = header.querySelector<HTMLButtonElement>(".menu-toggle")
        const firstNavLink = header.querySelector<HTMLAnchorElement>(".main-nav > .nav-item > .nav-item-heading > a")
        closeMenus()
        if (focusedMenuToggle && window.matchMedia("(min-width: 1101px)").matches) {
          focusedMenuToggle.focus()
        } else if (mobileToggle && window.matchMedia("(max-width: 1100px)").matches) {
          mobileToggle.focus()
        } else {
          firstNavLink?.focus()
        }
      }
    }}>
      <Link href="/" className="brand" aria-label="Phenom Tours & Travel home" onClick={closeMenus}>
        <img src="/logo.png" alt="Phenom Tours & Travel" width={242} height={65} />
      </Link>
      <button className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
      <nav id="main-navigation" className={`main-nav${open ? " is-open" : ""}`} aria-label="Main navigation" onMouseLeave={() => setActiveMenu(null)} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setActiveMenu(null)
      }}>
        {links.map(item => (
          <div className={`nav-item${activeMenu === item.label ? " is-active" : ""}`} key={item.label}
            onMouseEnter={() => { if (item.children && window.matchMedia("(min-width: 1101px)").matches) setActiveMenu(item.label) }}>
            <div className="nav-item-heading">
              <Link href={item.href} onClick={closeMenus}>{item.label}</Link>
              {item.children && <button className="nav-dropdown-toggle" type="button" aria-haspopup="true" aria-label={`Toggle ${item.label} menu`} aria-expanded={activeMenu === item.label} onClick={() => setActiveMenu(activeMenu === item.label ? null : item.label)}><span aria-hidden="true">⌄</span></button>}
            </div>
            {item.children && <div className={`nav-dropdown${activeMenu === item.label ? " is-visible" : ""}`} aria-label={`${item.label} submenu`}>
              {item.children.map(child => <Link key={child.href + child.label} href={child.href} onClick={closeMenus}>
                <span>{child.label}</span>
                {child.description && <small>{child.description}</small>}
              </Link>)}
            </div>}
          </div>
        ))}
      </nav>
    </header>
  )
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <img src="/logo.png" alt="Phenom Tours & Travel" width={220} height={60} />
          <p>Thoughtfully planned birding, primate, wildlife and community safaris across East Africa.</p>
        </div>
        <div><h2>Explore</h2><Link href="/destinations">Destinations</Link><Link href="/tour-packages">Tour packages</Link><Link href="/gallery">Gallery</Link><Link href="/search">Search tours</Link></div>
        <div><h2>Company</h2><Link href="/about">About us</Link><Link href="/blog">Travel journal</Link><Link href="/contact">Contact</Link><Link href="/booking-terms-and-conditions">Booking terms</Link><Link href="/privacy-policy">Privacy policy</Link></div>
        <div><h2>Get in touch</h2><a href="tel:+256764388326">+256 764 388 326</a><a href="mailto:info@phenomtoursandtravel.com">info@phenomtoursandtravel.com</a><WhatsAppLink href="https://wa.me/256764388326" target="_blank" rel="noreferrer">WhatsApp us</WhatsAppLink><p>Matugga, Uganda</p>
          <div className="footer-social" aria-label="Social media">
            <a href="https://www.instagram.com/phenomtours?igsh=b3o2cGEzdzdkeXo5" target="_blank" rel="noreferrer" aria-label="Follow Phenom Tours on Instagram"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></svg><span>Instagram</span></a>
            <a href="https://www.facebook.com/share/18mCZoTWKx/?mibextid=wwXIfr" target="_blank" rel="noreferrer" aria-label="Follow Phenom Tours on Facebook"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.2 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.1v3h2.7v8h3.4Z" /></svg><span>Facebook</span></a>
            <a href="https://www.tiktok.com/@phenomtours" target="_blank" rel="noreferrer" aria-label="Follow Phenom Tours on TikTok"><Music2 size={20} aria-hidden="true" /><span>TikTok</span></a>
          </div></div>
      </div>
      <div className="trust-badges" aria-label="Tourism recognition and accepted payments">
        <section className="trust-row" aria-labelledby="recognized-by-title">
          <h2 id="recognized-by-title" className="trust-title">Licensed &amp; Recognized By</h2>
          <div className="trust-logo-list trust-logo-list-recognition">
            <span className="trust-logo-card"><img src="/badges/uwa.png" alt="Uganda Wildlife Authority" width={250} height={394} loading="lazy" decoding="async" /></span>
            <span className="trust-logo-card"><img src="/badges/utb.png" alt="Uganda Tourism Board" width={400} height={400} loading="lazy" decoding="async" /></span>
            <span className="trust-logo-card"><img src="/badges/tripadvisor.png" alt="Tripadvisor" width={550} height={350} loading="lazy" decoding="async" /></span>
          </div>
        </section>
        <div className="trust-divider" aria-hidden="true" />
        <section className="trust-row" aria-labelledby="payments-title">
          <h2 id="payments-title" className="trust-title">Secure Payments Accepted</h2>
          <div className="trust-logo-list trust-logo-list-payments">
            <img className="trust-payment-logo" src="/badges/visa.png" alt="Visa" width={600} height={400} loading="lazy" decoding="async" />
            <img className="trust-payment-logo" src="/badges/mastercard.png" alt="Mastercard" width={735} height={415} loading="lazy" decoding="async" />
            <img className="trust-payment-logo" src="/badges/amex.png" alt="American Express" width={736} height={736} loading="lazy" decoding="async" />
            <img className="trust-payment-logo" src="/badges/paypal.png" alt="PayPal" width={736} height={736} loading="lazy" decoding="async" />
            <img className="trust-payment-logo" src="/badges/discover.png" alt="Discover" width={736} height={736} loading="lazy" decoding="async" />
          </div>
        </section>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Phenom Tours and Travel Co Ltd</span><span>Uganda · Kenya · Rwanda · Tanzania</span></div>
    </footer>
  )
}

export function WhatsAppButton() {
  return <WhatsAppLink className="whatsapp-float" href="https://wa.me/256764388326" target="_blank" rel="noreferrer" aria-label="Chat with Phenom Tours on WhatsApp"><MessageCircle size={23} aria-hidden="true" /></WhatsAppLink>
}
