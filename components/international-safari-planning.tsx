import Link from "next/link"
import { ArrowRight, Compass, CalendarDays, FileText } from "lucide-react"

const steps = [
  { title: "Choose your safari", text: "Explore Uganda and East Africa safari packages for gorilla trekking, birding, wildlife and community visits.", icon: Compass },
  { title: "Share your plans", text: "Tell our local team your dates, group size, travel style and preferred quote currency.", icon: CalendarDays },
  { title: "Review your quote", text: "Ask us to confirm availability, the itinerary, inclusions and booking terms in writing.", icon: FileText },
]

export function InternationalSafariPlanning() {
  return <section className="section international-planning">
    <div className="container">
      <div className="section-heading">
        <div><span className="eyebrow">PLAN FROM ANYWHERE</span><h2>Your East Africa safari, made personal</h2>
          <p>Planning from abroad? Our Uganda-based team helps you arrange a private safari around your interests and budget.</p></div>
      </div>
      <div className="international-steps">{steps.map(({ title, text, icon: Icon }, index) =>
        <div className="international-step" key={title}><Icon size={24} aria-hidden="true" /><h3>{index + 1}. {title}</h3><p>{text}</p></div>
      )}</div>
      <div className="international-actions">
        <Link className="button button-orange" href="/contact">Request a personal quote <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link className="text-link" href="/guides/planning-an-east-africa-safari-from-abroad">Read the international planning guide <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
  </section>
}
