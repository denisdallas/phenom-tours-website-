export const experiences = [
  {
    slug: "gorilla-trekking-uganda",
    title: "Gorilla trekking",
    location: "Bwindi & the Virunga region",
    description: "Explore mountain gorilla trekking in Uganda, with a route shaped around your confirmed trekking sector, permit and lodge.",
    keywords: ["gorilla"],
    guide: "bwindi-gorilla-trekking-sectors-buhoma-ruhija-rushaga-or-nkuringo",
  },
  {
    slug: "chimpanzee-trekking-uganda",
    title: "Chimpanzee tracking",
    location: "Kibale Forest",
    description: "Discover the forest around Kibale and learn what to expect when planning a guided chimpanzee tracking experience.",
    keywords: ["chimpanzee", "chimps"],
    guide: "kibale-chimpanzee-trekking-what-to-expect-and-how-to-plan",
  },
  {
    slug: "uganda-birding-safaris",
    title: "Birding adventures",
    location: "Mabamba & Uganda’s forests",
    description: "Look for shoebills at Mabamba and explore forest, wetland and savannah habitats with a local birding guide.",
    keywords: ["birding", "birdwatching", "shoebill"],
    guide: "shoebill-birdwatching-at-mabamba-what-to-expect",
  },
  {
    slug: "uganda-wildlife-safaris",
    title: "Wildlife safaris",
    location: "Uganda’s national parks",
    description: "Plan game drives and boat excursions in Uganda’s national parks, from Murchison Falls to the Kazinga Channel.",
    keywords: ["wildlife", "murchison", "lions", "rhino"],
    guide: "murchison-falls-vs-queen-elizabeth-national-park-which-should-you-visit",
  },
  {
    slug: "uganda-community-safaris",
    title: "Community experiences",
    location: "Locally hosted visits",
    description: "Add locally hosted community visits to your safari and learn about the places and people along your route.",
    keywords: ["community", "cultural"],
    guide: "community-experiences-to-include-in-your-uganda-safari",
  },
  {
    slug: "private-uganda-safaris",
    title: "Private Uganda safaris",
    location: "Tailor-made journeys",
    description: "Shape a private journey around your group, interests, accommodation preferences and travel dates.",
    keywords: ["uganda"],
    guide: "uganda-safari-cost-budget-mid-range-and-luxury-explained",
  },
] as const

export function toursForExperience<T extends { title: string; country: string; shortDescription?: string }>(
  tours: T[], experience: (typeof experiences)[number]
) {
  return tours.filter(tour => {
    const text = [tour.title, tour.shortDescription, tour.country].join(" ").toLowerCase()
    return experience.keywords.some(keyword => text.includes(keyword))
  })
}
