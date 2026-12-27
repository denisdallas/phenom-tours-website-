"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, ChevronDown, Menu, MessageCircle, X } from "lucide-react"
import { experiences } from "@/lib/experiences"
import { WhatsAppLink } from "@/components/whatsapp-link"

const navigation = [
  { label: "Uganda Safaris", href: "/destinations/uganda" },
  { label: "Destinations", href: "/destinations", children: [
    ["Uganda", "/destinations/uganda"], ["Rwanda", "/destinations/rwanda"],
    ["Kenya", "/destinations/kenya"], ["Tanzania", "/destinations/tanzania"],
  ] },
  { label: "Experiences", href: "/experiences", children: experiences.map(item => [item.title, "/experiences/" + item.slug]) },
  { label: "Safari Packages", href: "/tour-packages" },
  { label: "Travel Guide", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  function close() {
    setOpen(false)
    header.current?.querySelectorAll("details[open]").forEach(item => { (item as HTMLDetailsElement).open = false })
  }
  useEffect(() => {
    function outside(event: PointerEvent) {
      if (header.current && !header.current.contains(event.target as Node)) {
        setOpen(false)
        header.current.querySelectorAll("details[open]").forEach(item => { (item as HTMLDetailsElement).open = false })
      }
    }
    document.addEventListener("pointerdown", outside)
    return () => document.removeEventListener("pointerdown", outside)
  }, [])
  return <header className="site-header" ref={header} onKeyDown={event => {
    if (event.key === "Escape") { close(); header.current?.querySelector<HTMLButtonElement>(".menu-toggle")?.focus() }
  }}>
    <div className="header-inner">
      <Link className="brand" href="/" aria-label="Phenom Tours & Travel home" onClick={close}>
        <img src="/media/phenom-logo.webp" alt="Phenom Tours & Travel" width={500} height={140} />
      </Link>
      <nav id="main-navigation" className={"main-nav" + (open ? " is-open" : "")} aria-label="Main navigation">
        {navigation.map(item => item.children
          ? <details className="nav-dropdown" key={item.label}>
              <summary>{item.label}<ChevronDown size={14} aria-hidden="true" /></summary>
              <div className="nav-popover">
                <Link href={item.href} onClick={close}>All {item.label.toLowerCase()}</Link>
                {item.children.map(([label, href]) => <Link key={href} href={href} onClick={close}>{label}</Link>)}
              </div>
            </details>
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
  return <footer className="site-footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand"><Link href="/" className="brand"><img src="/media/phenom-logo.webp" alt="Phenom Tours & Travel" width={500} height={140} /></Link>
          <p>Locally guided safaris across Uganda and East Africa.</p></div>
        <div><h2>Explore</h2><Link href="/destinations">Destinations</Link><Link href="/experiences">Experiences</Link><Link href="/tour-packages">Safari packages</Link><Link href="/gallery">Gallery</Link></div>
        <div><h2>Phenom</h2><Link href="/about">About us</Link><Link href="/blog">Travel guide</Link><Link href="/contact">Contact</Link><Link href="/booking-terms-and-conditions">Booking terms</Link><Link href="/privacy-policy">Privacy policy</Link></div>
        <div><h2>Get in touch</h2><a href="tel:+256764388326">+256 764 388 326</a><a href="mailto:info@phenomtoursandtravel.com">info@phenomtoursandtravel.com</a><WhatsAppLink href="https://wa.me/256764388326" target="_blank" rel="noreferrer">WhatsApp us</WhatsAppLink><span>Matugga, Uganda</span></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Phenom Tours and Travel Co Ltd</span><span>Uganda · Rwanda · Kenya · Tanzania</span></div>
    </div>
  </footer>
}

export function WhatsAppButton() {
  return <WhatsAppLink className="whatsapp-float" href="https://wa.me/256764388326" target="_blank" rel="noreferrer" aria-label="Chat with Phenom Tours on WhatsApp"><MessageCircle size={22} aria-hidden="true" /></WhatsAppLink>
}
