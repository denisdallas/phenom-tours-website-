import Link from "next/link"
import { PageIntro } from "@/components/content"
import { SafariFaqs } from "@/components/safari-faqs"
import { WhatsAppLink } from "@/components/whatsapp-link"
import { getSafariFaqs } from "@/lib/sanity"

export const metadata = { title: "Safari FAQs", description: "Answers to common questions about Uganda and East Africa safari planning, permits, accommodation and quotes.", alternates: { canonical: "/faq" } }
export const revalidate = 60

export default async function FaqPage() {
  const items = await getSafariFaqs()
  return <main><PageIntro eyebrow="SAFARI PLANNING" title="Frequently Asked Questions" description="Practical answers to help you plan your East African safari." />
    <section className="content-section"><div className="container"><SafariFaqs items={items} searchable />
      <div className="center-action faq-actions">
        <WhatsAppLink className="button button-orange" href="https://wa.me/256764388326" target="_blank" rel="noreferrer">Still Have Questions? Talk to a Safari Expert</WhatsAppLink>
        <Link className="button button-line" href="/contact">Request a Free Safari Quote</Link>
        <Link className="text-link" href="/contact">Plan My Safari</Link>
      </div>
    </div></section>
  </main>
}
