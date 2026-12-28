import type { Metadata, Viewport } from "next"
import { homeCopy } from "@/lib/home-copy"

export const siteMetadata = {
  metadataBase: new URL("https://phenomtoursandtravel.net"),
  title: { default: homeCopy.title, template: "%s | Phenom Tours & Travel" },
  description: homeCopy.description,
  applicationName: "Phenom Tours & Travel",
  keywords: ["Uganda safari", "Uganda birding", "gorilla trekking Uganda", "East Africa tours", "Phenom Tours and Travel"],
  authors: [{ name: "Phenom Tours & Travel" }],
  creator: "Phenom Tours & Travel",
  publisher: "Phenom Tours & Travel",
  icons: { icon: [{ url: "/favicon.ico" }, { url: "/logo.png", type: "image/png" }], shortcut: "/favicon.ico", apple: "/logo.png" },
  openGraph: { type: "website", locale: "en_UG", siteName: "Phenom Tours & Travel", title: homeCopy.title, description: homeCopy.description, images: [homeCopy.socialImage] },
  twitter: { card: "summary_large_image", title: homeCopy.title, description: homeCopy.description, images: [homeCopy.socialImage] },
  other: { "msvalidate.01": "32B47117C014DEBB5B11A82D4BB69A0B" },
} satisfies Metadata

export const siteViewport = { width: "device-width", initialScale: 1, maximumScale: 5, themeColor: "#FC6105", colorScheme: "light" } satisfies Viewport
