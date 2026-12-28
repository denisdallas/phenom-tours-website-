import { Plus } from "lucide-react"
import { safariFaqs } from "@/lib/faqs"

export function SafariFaqs({ limit }: { limit?: number }) {
  return <div className="faq-list">{safariFaqs.slice(0, limit).map(item => <details key={item.question}>
    <summary>{item.question}<Plus size={19} aria-hidden="true" /></summary><p>{item.answer}</p>
  </details>)}</div>
}
