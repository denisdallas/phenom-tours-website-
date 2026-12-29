"use client"

import { useState, type FormEvent } from "react"
import { trackEnquiry } from "@/lib/enquiry-analytics"

const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || ""
type Status = "idle" | "sending" | "success" | "error"

export function QuoteForm({ initialTour = "", initialDestination = "" }: { initialTour?: string; initialDestination?: string }) {
  const [status, setStatus] = useState<Status>("idle")
  const [message, setMessage] = useState("")
  const [datePreference, setDatePreference] = useState("Flexible")
  const [contactMethod, setContactMethod] = useState("Email")
  const [fallbackText, setFallbackText] = useState("")

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "sending") return
    const form = event.currentTarget
    const data = new FormData(form)
    const start = String(data.get("start_date") || "")
    const end = String(data.get("end_date") || "")
    if (start && end && end < start) {
      setStatus("error")
      setMessage("Please choose an end date on or after your start date.")
      setFallbackText("")
      form.querySelector<HTMLInputElement>("[name='end_date']")?.focus()
      return
    }
    const fields: Array<[string, string]> = [
      ["name", "Name"], ["email", "Email"], ["number_of_guests", "Group size"],
      ["destination", "Destination"], ["preferred_tour", "Safari"], ["date_preference", "Date preference"],
      ["travel_month", "Travel month"], ["start_date", "Start date"], ["end_date", "End date"],
      ["preferred_duration", "Duration"], ["approximate_budget", "Budget per person"],
      ["accommodation", "Accommodation"], ["country_of_residence", "Country or region"], ["quote_currency", "Preferred quote currency"], ["phone", "Phone"], ["contact_method", "Preferred contact"], ["message", "Message"],
    ]
    setFallbackText("Safari enquiry\n" + fields.map(([name, label]) => {
      const value = String(data.get(name) || "").trim()
      return value ? label + ": " + value : ""
    }).filter(Boolean).join("\n"))
    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("error")
      setMessage("Online submission is currently unavailable. Please email us or use WhatsApp using the links below.")
      return
    }
    data.append("access_key", WEB3FORMS_ACCESS_KEY)
    data.append("subject", "New safari enquiry from the Phenom Tours website")
    setStatus("sending")
    setMessage("Sending your enquiry…")
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      })
      const result: { success?: boolean; message?: string; body?: { message?: string } } = await response.json()
      if (!response.ok || result.success !== true) {
        const reason = (result.message || result.body?.message || "").toLowerCase()
        setStatus("error")
        if (response.status === 429 || /too many|rate limit/.test(reason)) {
          setMessage("The email service is temporarily busy. Please try again later or use the links below.")
        } else if (/access key|invalid key|key not found/.test(reason)) {
          setMessage("The email service couldn’t accept this form configuration. Please use the links below while our team checks it.")
        } else {
          setMessage("The email service didn’t accept this enquiry. Please use the links below or try again. Reference W3F-" + response.status + ".")
        }
        return
      }
      form.reset()
      setDatePreference("Flexible")
      setContactMethod("Email")
      setFallbackText("")
      setStatus("success")
      setMessage("Thank you. Your enquiry has been submitted. Our team will respond using your preferred contact method.")
    } catch {
      setStatus("error")
      setMessage("We couldn’t confirm your submission. Please try again or send your enquiry directly using the links below.")
      return
    }
    try { trackEnquiry("generate_lead", "enquiry_form") } catch { /* Tracking must not affect the enquiry. */ }
  }

  return <form className="quote-form" onSubmit={submit}>
    <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
    <div className="form-grid">
      <label>Full name *<input name="name" autoComplete="name" maxLength={120} required /></label>
      <label>Email address *<input name="email" type="email" autoComplete="email" required /></label>
      <label>Group size *<select name="number_of_guests" defaultValue="" required>
        <option value="" disabled>Select group size</option><option>Unsure</option>
        {Array.from({ length: 12 }, (_, index) => index + 1).map(count => <option key={count} value={count}>{count}</option>)}
        <option>More than 12</option>
      </select></label>
      <label>Destination<select name="destination" defaultValue={["Uganda", "Rwanda", "Kenya", "Tanzania"].includes(initialDestination) ? initialDestination : "Help me choose"}>
        <option>Help me choose</option><option>Uganda</option><option>Rwanda</option><option>Kenya</option><option>Tanzania</option><option>Multiple countries</option>
      </select></label>
      <label className="form-span">Safari or package<input name="preferred_tour" defaultValue={initialTour} placeholder="Enter a safari name or leave blank for help choosing" maxLength={200} /></label>
      <label className="form-span">Travel dates<select name="date_preference" value={datePreference} onChange={event => setDatePreference(event.target.value)}>
        <option>Flexible</option><option>Month and year</option><option>Exact dates</option>
      </select></label>
      {datePreference === "Month and year" && <label className="form-span">Preferred month<input name="travel_month" type="month" required /></label>}
      {datePreference === "Exact dates" && <>
        <label>Start date<input name="start_date" type="date" required /></label>
        <label>End date<input name="end_date" type="date" required /></label>
      </>}
      <label>Preferred duration<input name="preferred_duration" placeholder="Optional, e.g. 7 days" maxLength={60} /></label>
      <label>Budget per person (USD)<input name="approximate_budget" placeholder="Optional" maxLength={80} /></label>
      <label>Accommodation<select name="accommodation" defaultValue="No preference"><option>No preference</option><option>Budget</option><option>Mid-range</option><option>Luxury</option></select></label>
      <label>Country or region of residence (optional)<input name="country_of_residence" autoComplete="country-name" maxLength={100} placeholder="e.g. United Kingdom" /></label>
      <label>Preferred quote currency<select name="quote_currency" defaultValue="USD"><option value="USD">USD — US dollar</option><option value="EUR">EUR — Euro</option><option value="GBP">GBP — British pound</option><option value="AUD">AUD — Australian dollar</option><option value="CAD">CAD — Canadian dollar</option><option value="Other">Other / please advise</option></select></label>
      <label>Preferred contact<select name="contact_method" value={contactMethod} onChange={event => setContactMethod(event.target.value)}><option>Email</option><option>WhatsApp</option><option>Phone</option></select></label>
      <label>WhatsApp or phone{contactMethod !== "Email" ? " *" : " (optional)"}<input name="phone" type="tel" autoComplete="tel" maxLength={40} required={contactMethod !== "Email"} /></label>
      <label className="form-span">Interests and message<textarea name="message" rows={4} maxLength={2000} placeholder="Tell us about the experiences you’re interested in" /></label>
      <label className="consent form-span"><input name="marketing_consent" type="checkbox" value="yes" /> I would like to receive occasional travel news and offers.</label>
    </div>
    {message && <p className={"form-message" + (status === "error" ? " form-error" : "")} role={status === "error" ? "alert" : "status"}>{message}</p>}
    <button className="button button-orange form-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending enquiry…" : "Get My Free Safari Quote"}</button>
    <div className="form-alternatives">
      <a className="text-link" href={"mailto:info@phenomtoursandtravel.com?subject=" + encodeURIComponent("Safari enquiry") + "&body=" + encodeURIComponent(fallbackText)}>Email our team</a>
      <a className="text-link" href={"https://wa.me/256764388326?text=" + encodeURIComponent(fallbackText || "Hello, I would like to enquire about a safari.")} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
    </div>
    <p className="form-note">Your enquiry is submitted through Web3Forms. Read our <a href="/privacy-policy">privacy policy</a>.</p>
  </form>
}
