import { defineType, defineField, defineArrayMember } from "sanity"
import { safariFaqs, faqCategories } from "../../lib/faqs"

export default defineType({
  name: "faqCollection",
  title: "Safari FAQs",
  type: "document",
  initialValue: { title: "Safari FAQs", items: safariFaqs.map(item => ({ ...item, _type: "faqItem" })) },
  fields: [
    defineField({ name: "title", type: "string", title: "Title" }),
    defineField({
      name: "items", title: "Questions and answers", type: "array",
      of: [defineArrayMember({
        name: "faqItem", type: "object",
        fields: [
          defineField({ name: "question", type: "string", title: "Question", validation: r => r.required() }),
          defineField({ name: "answer", type: "text", title: "Answer", rows: 4, validation: r => r.required() }),
          defineField({ name: "category", type: "string", title: "Category", options: { list: faqCategories }, validation: r => r.required() }),
          defineField({ name: "link", type: "string", title: "Related page path", description: "Optional internal page, for example /tour-packages" }),
        ],
        preview: { select: { title: "question", subtitle: "category" } },
      })],
    }),
  ],
})
