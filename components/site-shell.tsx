"use client"

import { ReviewLinks } from "@/components/review-links"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, ChevronDown, Menu, MessageCircle, X, Music2 } from "lucide-react"
import { experiences } from "@/lib/experiences"
import { planningGuides } from "@/lib/planning-guides"
import { WhatsAppLink } from "@/components/whatsapp-link"

const navigation = [
  { label: "Uganda Safaris", href: "/destinations/uganda" },
  { label: "Destinations", href: "/destinations", children: [
    ["Uganda", "/destinations/uganda"], ["Rwanda", "/destinations/rwanda"],
    ["Kenya", "/destinations/kenya"], ["Tanzania", "/destinations/tanzania"],
  ] },
  { label: "Experiences", href: "/experiences", children: experiences.map(item => [item.title, "/experiences/" + item.slug]) },
  { label: "Safari Packages", href: "/tour-packages", children: [
    ["Uganda safaris", "/tour-packages?country=Uganda"], ["Gorilla safaris", "/tour-packages?experience=gorilla"],
    ["Birding safaris", "/tour-packages?experience=birding"], ["Wildlife safaris", "/tour-packages?experience=wildlife"],
    ["Short safaris", "/tour-packages?duration=short"], ["Accommodation", "/accommodation"],
  ] },
  { label: "Blog", href: "/blog", children: [
    ["Safari planning guides", "/blog#planning-guides"], ...planningGuides.map(guide => [guide.title, "/guides/" + guide.slug]),
  ] },
  { label: "Gallery", href: "/gallery", children: [
    ["Uganda photos", "/gallery?country=Uganda"], ["Kenya photos", "/gallery?country=Kenya"],
  ] },
  { label: "About", href: "/about", children: [
    ["Our story", "/about#our-story"], ["How we plan", "/about#how-we-plan"],
    ["Our services", "/services"], ["FAQs", "/faq"], ["Contact us", "/contact"],
  ] },
  { label: "Contact", href: "/contact" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const pinnedMenu = useRef<string | null>(null)
  const header = useRef<HTMLElement>(null)
  function closeMenu() { setOpenMenu(null); pinnedMenu.current = null }
  function close() { setOpen(false); closeMenu() }
  useEffect(() => {
    function outside(event: PointerEvent) {
      if (header.current && !header.current.contains(event.target as Node)) {
        setOpen(false); setOpenMenu(null); pinnedMenu.current = null
      }
    }
    document.addEventListener("pointerdown", outside)
    return () => document.removeEventListener("pointerdown", outside)
  }, [])
  function canHover(pointerType: string) {
    return pointerType === "mouse" && window.matchMedia("(min-width: 1101px) and (hover: hover)").matches
  }
  return <header className="site-header" ref={header} onKeyDown={event => {
    if (event.key === "Escape") {
      if (openMenu) {
        header.current?.querySelector<HTMLButtonElement>(".nav-trigger[aria-expanded=true]")?.focus()
        closeMenu()
      } else if (open) { close(); header.current?.querySelector<HTMLButtonElement>(".menu-toggle")?.focus() }
    }
  }}>
    <div className="header-inner">
      <Link className="brand" href="/" aria-label="Phenom Tours & Travel home" onClick={close}>
        <img src="/media/phenom-logo-transparent.png" alt="Phenom Tours & Travel" width={500} height={140} />
      </Link>
      <nav id="main-navigation" className={"main-nav" + (open ? " is-open" : "")} aria-label="Main navigation">
        {navigation.map((item, index) => item.children
          ? <div className="nav-dropdown" key={item.label}
              onPointerEnter={event => { if (canHover(event.pointerType)) { pinnedMenu.current = null; setOpenMenu(item.label) } }}
              onPointerLeave={event => { if (canHover(event.pointerType)) {
                setOpenMenu(current => current === item.label ? null : current)
                if (pinnedMenu.current === item.label) pinnedMenu.current = null
              } }}>
              <button type="button" className="nav-trigger" aria-expanded={openMenu === item.label} aria-controls={"nav-panel-" + index}
                onClick={() => {
                  if (pinnedMenu.current === item.label) closeMenu()
                  else { pinnedMenu.current = item.label; setOpenMenu(item.label) }
                }}>{item.label}<ChevronDown size={14} aria-hidden="true" /></button>
              <div className="nav-popover" id={"nav-panel-" + index} hidden={openMenu !== item.label}>
                <Link href={item.href} onClick={close}>{item.label === "Blog" ? "All blog posts" : item.label === "About" ? "About Phenom" : item.label === "Gallery" ? "All photos" : "All " + item.label.toLowerCase()}</Link>
                {item.children.map(([label, href]) => <Link key={href} href={href} onClick={close}>{label}</Link>)}
              </div>
            </div>
          : <Link key={item.label} href={item.href} onClick={close}>{item.label}</Link>)}
      </nav>
      <div className="header-actions">
        <Link className="button button-orange header-cta" href="/contact" onClick={close}>Plan My Safari <ArrowUpRight size={16} aria-hidden="true" /></Link>
        <button className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-controls="main-navigation" aria-expanded={open} onClick={() => open ? close() : setOpen(true)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </div>
  </header>
}

export function SiteFooter() {
  return (
    <footer className="site-footer"><div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand"><img src="/media/phenom-logo-transparent.png" alt="Phenom Tours & Travel" width={500} height={140} /></Link>
          <p>Thoughtfully planned birding, primate, wildlife and community safaris across East Africa.</p>
          <p className="footer-slogan">Beyond the Ordinary</p>
        </div>
        <div><h2>Explore</h2><Link href="/destinations">Destinations</Link><Link href="/tour-packages">Tour packages</Link><Link href="/gallery">Gallery</Link><Link href="/search">Search tours</Link></div>
        <div><h2>Company</h2><Link href="/about">About us</Link><Link href="/blog">Blog</Link><Link href="/faq">FAQs</Link><Link href="/accommodation">Accommodation</Link><Link href="/contact">Contact</Link><Link href="/booking-terms-and-conditions">Booking terms</Link><Link href="/privacy-policy">Privacy policy</Link></div>
        <div><h2>Get in touch</h2><a href="tel:+256764388326">+256 764 388 326</a><a href="mailto:info@phenomtoursandtravel.com">info@phenomtoursandtravel.com</a><WhatsAppLink href="https://wa.me/256764388326" target="_blank" rel="noreferrer">WhatsApp us</WhatsAppLink><p>Matugga, Uganda</p>
          <ReviewLinks />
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
    </div></footer>
  )
}

export function WhatsAppButton() {
  return <WhatsAppLink className="whatsapp-float" href="https://wa.me/256764388326" target="_blank" rel="noreferrer" aria-label="Chat with Phenom Tours on WhatsApp"><MessageCircle size={22} aria-hidden="true" /></WhatsAppLink>
}
