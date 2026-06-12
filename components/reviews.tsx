"use client"

import { useState } from "react"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { REVIEWS } from "@/lib/site-data"

export function Reviews() {
  const [active, setActive] = useState(0)

  const go = (dir: number) => {
    setActive((prev) => (prev + dir + REVIEWS.length) % REVIEWS.length)
  }

  const review = REVIEWS[active]

  return (
    <section id="reviews" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 flex flex-col items-center gap-4 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Testimonials
          </span>
          <h2 className="font-heading text-3xl font-bold text-balance text-foreground sm:text-4xl">
            Loved by travelers worldwide
          </h2>
          <div className="flex items-center gap-3 rounded-full bg-muted px-5 py-2.5">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-accent text-accent" />
              ))}
            </div>
            <span className="font-heading text-lg font-bold text-foreground">
              4.9
            </span>
            <span className="text-sm text-muted-foreground">/ 800+ reviews</span>
          </div>
        </div>

        <div className="relative rounded-3xl border border-border bg-card p-8 shadow-xl sm:p-12">
          <Quote className="size-10 text-secondary/20" />
          <p className="mt-4 text-pretty text-lg leading-relaxed text-foreground sm:text-xl">
            “{review.comment}”
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <div className="flex items-center gap-4">
              <span className="flex size-12 items-center justify-center rounded-full bg-muted text-2xl">
                {review.flag}
              </span>
              <div>
                <p className="font-heading font-bold text-foreground">
                  {review.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {review.country} · {review.route}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star key={i} className="size-4 fill-accent text-accent" />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            onClick={() => go(-1)}
            aria-label="Previous review"
            className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex items-center gap-2">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Go to review ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === active ? "w-6 bg-secondary" : "w-2 bg-border"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            aria-label="Next review"
            className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
