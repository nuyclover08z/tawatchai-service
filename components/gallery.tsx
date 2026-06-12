"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"
import { GALLERY } from "@/lib/site-data"

const CATEGORIES = ["All", "Vehicles", "Attractions", "Experiences"]

export function Gallery() {
  const [filter, setFilter] = useState("All")
  const [lightbox, setLightbox] = useState<string | null>(null)

  const items =
    filter === "All" ? GALLERY : GALLERY.filter((g) => g.category === filter)

  return (
    <section id="gallery" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Gallery
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance text-foreground sm:text-4xl">
            Moments from the road
          </h2>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                filter === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {items.map((item, i) => {
            let spanClass = "col-span-1 row-span-1"
            if (i % 7 === 0) {
              spanClass = "sm:col-span-2 sm:row-span-2"
            } else if (i % 5 === 0) {
              spanClass = "sm:col-span-2 row-span-1"
            } else if (i % 3 === 0) {
              spanClass = "row-span-2"
            }

            return (
              <button
                key={item.src + i}
                onClick={() => setLightbox(item.src)}
                className={`group relative overflow-hidden rounded-3xl border border-border bg-muted shadow-sm transition-shadow hover:shadow-md ${spanClass}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/10 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 text-left opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="mb-2 inline-block rounded-full bg-secondary/90 px-3 py-1 text-xs font-semibold text-secondary-foreground backdrop-blur-sm">
                    {item.category}
                  </span>
                  <p className="font-heading text-lg font-bold text-white shadow-sm">
                    {item.alt}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {lightbox && (
        <div
          className="glass-dark fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <button
            aria-label="Close"
            className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30"
            onClick={() => setLightbox(null)}
          >
            <X className="size-5" />
          </button>
          <div className="animate-fade-up relative max-h-[85vh] w-full max-w-4xl">
            <Image
              src={lightbox}
              alt="Gallery preview"
              width={1200}
              height={800}
              className="mx-auto h-auto max-h-[85vh] w-auto rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  )
}
