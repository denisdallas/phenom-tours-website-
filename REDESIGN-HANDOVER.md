# Phenom website redesign

## What changed

- A responsive, still-image homepage introduces private Uganda safaris, links to destinations and featured trips, and brings guest-review profiles forward.
- Shared navigation, typography, cards, page layouts and footer use the forest-green, orange and sand palette.
- Safari search supports country, duration, experience, listed price and accommodation terms present in the tour content. Clear filters and custom-trip enquiries remain available.
- Experience pages connect Uganda activities to published tours and relevant journal articles. Two planning guides cover permits and a seven-day route.
- Tour pages show included permits when listed in the itinerary, preserve the chosen tour in the enquiry link, and offer a print or save-to-PDF action.
- The enquiry form accepts flexible dates and optional phone details. It confirms only after the existing submission service accepts the request.

## Content and search

Tour, destination, gallery and journal content continues to come from the published Sanity dataset. Edit these in the existing Studio at /studio. Experience descriptions and the two planning guides are maintained in lib/experiences.ts and lib/planning-guides.ts.

Existing route addresses remain in use. The sitemap includes the new guides and experience pages. The homepage has a descriptive title, search description, canonical URL and business details. The two legacy paths identified in the brief redirect to their current equivalents.

The hero is an AI-generated illustrative landscape. Existing published CMS photos are used for destination, experience and tour cards. Confirm usage rights and replace illustrative imagery with approved client photography when available.

## Launch and follow-up

- Confirm listed prices, room-sharing assumptions, permit inclusions and availability with the operations team.
- Verify a real enquiry reaches the team inbox on desktop and mobile, and that the success event appears once after acceptance. Test a failed submission and retry.
- Compare mobile and desktop performance and real-user metrics after launch. Review Search Console clicks and impressions, enquiry quality and bookings by market over time.
- Submit the sitemap in Search Console and review existing inbound links and redirects. Continue the editorial plan using the existing journal, beginning with costs, permits, Mabamba and the seven-day itinerary.

## Local checks

Run `pnpm typecheck` and `pnpm build` with access to the published Sanity dataset. The build uses the existing Next.js, React and Sanity setup.
