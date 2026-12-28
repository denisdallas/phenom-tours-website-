import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageIntro } from "@/components/content"
import { experiences } from "@/lib/experiences"

export const metadata = {
  title: "Uganda Safari Experiences",
  description: "Explore gorilla trekking, chimpanzee tracking, birding, wildlife and community experiences on a private Uganda safari.",
  alternates: { canonical: "/experiences" },
}

export default function ExperiencesPage() {
  return <main>
    <PageIntro eyebrow="EXPLORE UGANDA" title="Safari experiences" description="Choose the encounters that inspire you, then explore routes and practical planning advice from our Uganda-based team." />
    <section className="content-section"><div className="container experience-directory">
      {experiences.map(item => <Link className="directory-card" href={"/experiences/" + item.slug} key={item.slug}>
        <span className="eyebrow">{item.location}</span><h2>{item.title}</h2><p>{item.description}</p>
        <span className="text-link">Explore experience <ArrowRight size={16} aria-hidden="true" /></span>
      </Link>)}
    </div></section>
  </main>
}
