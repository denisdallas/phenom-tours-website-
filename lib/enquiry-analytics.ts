export const analyticsId = "G-313EXGKDTC"

export function trackEnquiry(event: "contact_intent" | "generate_lead", method: "whatsapp" | "enquiry_form") {
  const analytics = window as Window & { gtag?: (...args: unknown[]) => void }
  const pageLocation = window.location.origin + window.location.pathname
  const referrer = document.referrer ? URL.parse(document.referrer) : null
  analytics.gtag?.("event", event, {
    send_to: analyticsId,
    method,
    page_location: pageLocation,
    page_referrer: referrer?.origin || "",
  })
}
