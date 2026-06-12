"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Clock, MapPin, CheckCircle2, Info, ArrowRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { LineModal } from "@/components/line-modal"
import { PageHeader } from "@/components/ui/page-header"
import { DESTINATIONS } from "@/lib/site-data"

export default function DestinationDetailPage() {
  const params = useParams()
  const id = params.id as string
  
  const [lineOpen, setLineOpen] = useState(false)
  const openLine = () => setLineOpen(true)

  // Find destination or fallback to a default one if not found
  const destination = DESTINATIONS.find(
    (d) => d.name.toLowerCase().replace(/\s+/g, '-') === id
  ) || DESTINATIONS[0]

  return (
    <main className="bg-background">
      <Navbar onLineClick={openLine} />
      
      <PageHeader
        title={destination.name}
        description={destination.description}
        imageSrc={destination.image}
        backLink="/destinations"
        backLabel="All Destinations"
      />

      <section className="px-4 py-16 sm:py-24 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12">
        {/* Main Content */}
        <div className="space-y-10">
          <div>
            <h2 className="font-heading text-3xl font-bold text-foreground">Overview</h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Experience the best of {destination.name} in comfort and style. Our professional chauffeurs know the local area intimately, ensuring you see both the famous highlights and the hidden gems without the stress of navigating traffic or finding parking.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-muted p-6 border border-border">
              <Clock className="size-6 text-secondary mb-3" />
              <h3 className="font-semibold text-foreground">Duration</h3>
              <p className="text-sm text-muted-foreground mt-1">{destination.duration}</p>
            </div>
            <div className="rounded-2xl bg-muted p-6 border border-border">
              <MapPin className="size-6 text-secondary mb-3" />
              <h3 className="font-semibold text-foreground">Pickup</h3>
              <p className="text-sm text-muted-foreground mt-1">Anywhere in Bangkok</p>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold text-foreground mb-6">What&apos;s Included</h2>
            <ul className="space-y-4">
              {[
                "Professional English-speaking chauffeur",
                "Luxury air-conditioned vehicle",
                "Fuel, tolls, and parking fees",
                "Complimentary drinking water",
                "Flexible itinerary adjustments",
                "Accident insurance coverage"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-secondary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sidebar / Booking Card */}
        <div>
          <div className="sticky top-28 rounded-3xl border border-border bg-card p-8 shadow-xl">
            <h3 className="font-heading text-2xl font-bold text-foreground">Ready to explore?</h3>
            <p className="mt-2 text-sm text-muted-foreground mb-6">
              Book your private trip to {destination.name} today. Prices vary based on vehicle selection.
            </p>
            
            <Link
              href={`/booking?destination=${id}`}
              className="w-full mb-3 flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
            >
              Book this route <ArrowRight className="size-4" />
            </Link>
            
            <button
              onClick={openLine}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-secondary px-6 py-4 font-semibold text-secondary-foreground shadow-lg transition-transform hover:scale-105"
            >
              Consult via LINE
            </button>

            <div className="mt-6 flex items-start gap-3 rounded-xl bg-muted p-4 text-sm text-muted-foreground">
              <Info className="size-5 text-accent shrink-0" />
              <p>Free cancellation up to 48 hours before the scheduled pickup time.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer onLineClick={openLine} />
      <FloatingContact onLineClick={openLine} />
      <LineModal open={lineOpen} onClose={() => setLineOpen(false)} />
    </main>
  )
}
