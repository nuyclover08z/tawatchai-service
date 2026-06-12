"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Clock, ArrowUpRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { LineModal } from "@/components/line-modal"
import { PageHeader } from "@/components/ui/page-header"
import { DESTINATIONS } from "@/lib/site-data"

export default function DestinationsPage() {
  const [lineOpen, setLineOpen] = useState(false)
  const openLine = () => setLineOpen(true)

  return (
    <main className="bg-background">
      <Navbar onLineClick={openLine} />
      
      <PageHeader
        title="Recommended Destinations"
        description="Explore our handpicked routes across Thailand. Choose your adventure or let us craft a custom itinerary for you."
        imageSrc="/images/hero.png"
      />

      <section className="px-4 py-20 sm:py-28 bg-muted">
        <div className="mx-auto max-w-7xl">
          <div className="grid auto-rows-[280px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DESTINATIONS.map((d) => (
              <Link
                href={`/destinations/${d.name.toLowerCase().replace(/\s+/g, '-')}`}
                key={d.name}
                className={`group relative overflow-hidden rounded-3xl shadow-sm ${d.span}`}
              >
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                    <Clock className="size-4" /> {d.duration}
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-white">
                    {d.name}
                  </h3>
                  <p className="mt-2 text-sm text-white/85 leading-relaxed">{d.description}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent opacity-0 transition-opacity group-hover:opacity-100">
                    Explore this route <ArrowUpRight className="size-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-16 text-center">
            <h3 className="font-heading text-2xl font-bold text-foreground">
              Don&apos;t see your dream destination?
            </h3>
            <p className="mt-2 text-muted-foreground mb-6">
              We provide custom routes all across Thailand. Contact us to build your perfect trip.
            </p>
            <button
              onClick={openLine}
              className="inline-flex items-center rounded-full bg-secondary px-6 py-3 font-semibold text-secondary-foreground shadow-lg transition-transform hover:scale-105"
            >
              Get Custom Quote
            </button>
          </div>
        </div>
      </section>

      <Footer onLineClick={openLine} />
      <FloatingContact onLineClick={openLine} />
      <LineModal open={lineOpen} onClose={() => setLineOpen(false)} />
    </main>
  )
}
