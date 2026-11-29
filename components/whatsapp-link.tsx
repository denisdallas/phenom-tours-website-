"use client"

import type { ComponentPropsWithoutRef } from "react"
import { trackEnquiry } from "@/lib/enquiry-analytics"

export function WhatsAppLink(props: Omit<ComponentPropsWithoutRef<"a">, "onClick">) {
  return <a {...props} onClick={() => trackEnquiry("contact_intent", "whatsapp")} />
}
