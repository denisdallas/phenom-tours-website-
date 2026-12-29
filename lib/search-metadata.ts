import type { Metadata } from "next"
import { homeCopy } from "@/lib/home-copy"

export function searchMetadata({ title, description, path, image, article = false }: {
  title: string
  description: string
  path: string
  image?: string | null
  article?: boolean
}): Metadata {
  const socialTitle = title.includes("Phenom Tours & Travel") ? title : title + " | Phenom Tours & Travel"
  const images = [image || homeCopy.socialImage]
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle, description, url: path, siteName: "Phenom Tours & Travel",
      type: article ? "article" : "website", images,
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images },
  }
}

export const destinationSearch: Record<string, { title: string; description: string; planning: string }> = {
  uganda: {
    title: "Uganda Safaris, Gorilla Trekking & Birding",
    description: "Plan Uganda safaris with local guides, from Bwindi gorilla trekking and Kibale chimpanzees to birding at Mabamba and wildlife in Murchison Falls.",
    planning: "For a private Uganda safari, combine forest encounters with wildlife drives or birding. Trekking permits and lodge locations help determine the best order for your route.",
  },
  rwanda: {
    title: "Rwanda Safaris & Volcanoes National Park",
    description: "Explore Rwanda safari options, including mountain gorilla trekking in Volcanoes National Park and wildlife encounters in Akagera.",
    planning: "When planning Rwanda gorilla trekking, confirm the permit date and allow time to reach your lodge. Ask about adding Akagera for a different wildlife experience.",
  },
  kenya: {
    title: "Kenya Wildlife Safaris & Private Tours",
    description: "Explore Kenya wildlife safaris with Phenom Tours & Travel. Discuss private routes, game drives, lodge choices and travel dates with our local team.",
    planning: "For a Kenya wildlife safari, tell us which landscapes and wildlife interest you most. Your route, lodge choices and travel season all affect the pace and quote.",
  },
  tanzania: {
    title: "Tanzania Safaris & Wildlife Tours",
    description: "Plan a personalised Tanzania wildlife safari with Phenom Tours & Travel. Compare routes, accommodation preferences and guided game drives.",
    planning: "A Tanzania safari can be planned around wildlife viewing and time in the highlands. Discuss your dates and preferred pace so we can suggest a practical route.",
  },
}
