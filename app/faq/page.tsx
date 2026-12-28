import Link from "next/link"
import { PageIntro } from "@/components/content"
import { SafariFaqs } from "@/components/safari-faqs"

export const metadata = { title: "Safari FAQs", description: "Answers to common questions about Uganda and East Africa safari planning, permits, accommodation and quotes.", alternates: { canonical: "/faq" } }

export default function FaqPage() {
  return <main><PageIntro eyebrow="SAFARI PLANNING" title="Frequently Asked Questions" description="Practical answers to help you plan your East African safari." />
    <section className="content-section"><div className="container"><SafariFaqs />
      <div className="center-action"><Link className="button button-orange" href="/contact">Ask our team</Link></div>
    </div></section>
  </main>
}
