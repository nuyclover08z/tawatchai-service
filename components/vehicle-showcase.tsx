"use client"

import { useRef } from "react"
import Image from "next/image"
import { Users, Briefcase, ChevronLeft, ChevronRight, Check } from "lucide-react"
import { VEHICLES } from "@/lib/site-data"

export function VehicleShowcase({ onLineClick }: { onLineClick: () => void }) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: dir === "left" ? -340 : 340, behavior: "smooth" })
  }

  return (
    <section id="vehicles" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-secondary">
              Our Fleet
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-balance text-foreground sm:text-4xl">
              Choose your perfect ride
            </h2>
            <p className="mt-3 text-muted-foreground">
              From executive sedans to spacious luxury vans — every vehicle is
              modern, clean and fully air-conditioned.
            </p>
          </div>
          <div className="flex w-full justify-center gap-4 mt-4 sm:w-auto sm:mt-0 sm:justify-start sm:gap-2">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {VEHICLES.map((v) => (
            <article
              key={v.name}
              className="group w-[300px] shrink-0 snap-start overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl sm:w-[340px]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={v.image}
                  alt={v.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  {v.category}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-heading text-lg font-bold text-foreground">
                  {v.name}
                </h3>

                <div className="mt-4 flex items-center gap-5 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Users className="size-4 text-secondary" /> {v.passengers} pax
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="size-4 text-secondary" /> {v.luggage} bags
                  </span>
                </div>

                <ul className="mt-4 space-y-2 border-t border-border pt-4">
                  {v.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="size-4 text-accent" /> {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={onLineClick}
                  className="mt-5 w-full rounded-2xl bg-muted py-3 text-sm font-semibold text-foreground transition-colors group-hover:bg-secondary group-hover:text-secondary-foreground"
                >
                  Book this vehicle
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
