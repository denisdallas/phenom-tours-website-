"use client"

export function PrintItinerary() {
  return <button className="text-link print-itinerary" type="button" onClick={() => window.print()}>Print or save itinerary</button>
}
