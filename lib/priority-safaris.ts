type PrioritySafari = {
  title: string
  opening: string
  destination: "uganda" | "rwanda"
  pickup: string
  accommodation: string
  permits: string
  article: string
}

export const prioritySafaris: Readonly<Partial<Record<string, PrioritySafari>>> = {
  "6-days-budget-uganda-safari-shoebill-chimpanzees-and-wildlife": {
    title: "6-Day Uganda Shoebill, Chimpanzee & Wildlife Safari",
    opening: "Start in Entebbe for a six-day budget safari. Look for shoebills by canoe in Mabamba, track chimpanzees in Kibale, visit Bigodi with local guides and take game drives and a Kazinga Channel cruise in Queen Elizabeth National Park.",
    destination: "uganda",
    pickup: "Entebbe International Airport",
    accommodation: "Five nights in budget accommodation, sharing a twin or double room",
    permits: "One Kibale chimpanzee tracking permit per person is included.",
    article: "shoebill-birdwatching-at-mabamba-what-to-expect",
  },
  "4-day-uganda-gorilla-and-birding-escape": {
    title: "4-Day Bwindi Gorilla Trekking & Birding Safari",
    opening: "Spend three nights near Bwindi on a private Uganda safari combining one mountain gorilla trek with a full guided birding day. Your driver-guide meets you at your agreed hotel in Entebbe or Kampala.",
    destination: "uganda",
    pickup: "Agreed hotel in Entebbe or Kampala",
    accommodation: "Three nights near Bwindi, starting at a midrange lodge near the confirmed trekking sector",
    permits: "One Uganda gorilla trekking permit per person is included.",
    article: "uganda-birding-and-gorilla-trekking-safari-how-to-plan-your-journey",
  },
  "15-day-uganda-birding-and-wildlife-safari": {
    title: "15-Day Uganda Birding & Wildlife Safari from Entebbe",
    opening: "Follow a private birding route from Mabamba and Murchison Falls through Kibale, Semuliki and Bwindi, with game drives and boat excursions in Queen Elizabeth and Lake Mburo. Gorilla trekking and chimpanzee tracking require a revised itinerary and quote.",
    destination: "uganda",
    pickup: "Entebbe International Airport",
    accommodation: "Fourteen nights in midrange accommodation, sharing a twin or double room",
    permits: "Gorilla trekking and chimpanzee tracking permits are excluded.",
    article: "best-time-to-visit-uganda-for-birding-primates-and-wildlife",
  },
  "5-day-rwanda-gorilla-trekking-and-akagera-wildlife-safari": {
    title: "5-Day Rwanda Gorilla Trekking & Akagera Safari",
    opening: "Begin in Kigali and spend five days combining a mountain gorilla trek in Volcanoes National Park with game drives in Akagera. The itinerary includes a private vehicle and four nights of accommodation.",
    destination: "rwanda",
    pickup: "Your Kigali hotel",
    accommodation: "Four nights, starting at a midrange lodge in Musanze or Kinigi",
    permits: "One Rwanda gorilla trekking permit per person is included.",
    article: "how-to-combine-volcanoes-nyungwe-and-akagera-in-one-rwanda-safari",
  },
}
