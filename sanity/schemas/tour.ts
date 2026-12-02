import {defineType, defineField, defineArrayMember} from "sanity";

export default defineType({
  name: "tour",
  title: "Tour Packages",
  type: "document",
  orderings: [
    {
      title: "Website order (lowest first)",
      name: "websiteOrder",
      by: [{field: "order", direction: "asc"}],
    },
  ],
  fields: [
    defineField({name: "title", title: "Title", type: "string", validation: r => r.required()}),
    defineField({name: "slug", title: "Slug", type: "slug", options: {source: "title"}, validation: r => r.required()}),
    defineField({name: "country", title: "Country", type: "string", options: {list: ["Uganda", "Kenya", "Rwanda", "Tanzania"]}}),
    defineField({name: "destination", title: "Destination", type: "string"}),
    defineField({
      name: "order",
      title: "Website order",
      type: "number",
      description: "Lower numbers appear first. Leave at 9999 to keep this item in the default order.",
      initialValue: 9999,
    }),
    defineField({name: "shortDescription", title: "Short description", type: "text"}),
    defineField({name: "fullDescription", title: "Full description", type: "array", of: [defineArrayMember({type: "block"})]}),
    defineField({name: "featuredImage", title: "Featured image", type: "image", options: {hotspot: true}}),
    defineField({name: "gallery", title: "Gallery", type: "array", of: [defineArrayMember({type: "image", options: {hotspot: true}})]}),
    defineField({name: "price", title: "Price", type: "number"}),
    defineField({name: "priceDescription", title: "Price description", type: "string"}),
    defineField({name: "duration", title: "Duration", type: "string"}),
    defineField({name: "category", title: "Tour category/type", type: "string"}),
    defineField({name: "highlights", title: "Highlights", type: "array", of: [defineArrayMember({type: "string"})]}),
    defineField({name: "inclusions", title: "Inclusions", type: "array", of: [defineArrayMember({type: "string"})]}),
    defineField({name: "exclusions", title: "Exclusions", type: "array", of: [defineArrayMember({type: "string"})]}),
    defineField({name: "itinerary", title: "Structured itinerary", type: "array", of: [defineArrayMember({type: "itineraryDay"})]}),
    defineField({name: "relatedTours", title: "Related tours", type: "array", of: [defineArrayMember({type: "reference", to: [{type: "tour"}]})]}),
    defineField({name: "featured", title: "Featured on homepage", type: "boolean", initialValue: false}),
    defineField({name: "seoTitle", title: "SEO title", type: "string"}),
    defineField({name: "seoDescription", title: "SEO description", type: "text", rows: 3}),
    defineField({name: "seoImage", title: "SEO image", type: "image"}),
  ],
});
