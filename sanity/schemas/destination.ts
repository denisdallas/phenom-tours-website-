import {defineType, defineField, defineArrayMember} from "sanity";

export default defineType({
  name: "destination",
  title: "Destinations",
  type: "document",
  orderings: [
    {
      title: "Website order (lowest first)",
      name: "websiteOrder",
      by: [{field: "order", direction: "asc"}],
    },
  ],
  fields: [
    defineField({name: "name", title: "Destination name", type: "string", validation: r => r.required()}),
    defineField({name: "country", title: "Country", type: "string", options: {list: ["Uganda", "Kenya", "Rwanda", "Tanzania"]}}),
    defineField({
      name: "order",
      title: "Website order",
      type: "number",
      description: "Lower numbers appear first. Leave at 9999 to keep this item in the default order.",
      initialValue: 9999,
    }),
    defineField({name: "description", title: "Description", type: "text"}),
    defineField({name: "featuredImage", title: "Featured image", type: "image"}),
    defineField({name: "gallery", title: "Gallery", type: "array", of: [defineArrayMember({type: "image"})]}),
    defineField({name: "highlights", title: "Attractions / highlights", type: "array", of: [defineArrayMember({type: "string"})]}),
    defineField({
      name: "relatedTours",
      title: "Related tours",
      type: "array",
      description: "Select and arrange the tour packages shown on this destination page.",
      of: [defineArrayMember({type: "reference", to: [{type: "tour"}]})],
    }),
    defineField({name: "seoTitle", title: "SEO title", type: "string"}),
    defineField({name: "seoDescription", title: "SEO description", type: "text", rows: 3}),
    defineField({name: "seoImage", title: "SEO image", type: "image"}),
  ],
});
