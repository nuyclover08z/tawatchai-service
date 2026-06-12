"use client"

import Image from "next/image"
import { Phone, MessageCircle, Star, ShieldCheck, ArrowRight } from "lucide-react"
import { CONTACT } from "@/lib/site-data"

export function Hero({ onLineClick }: { onLineClick: () => void }) {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      <Image
        src="/images/hero.png"
        alt="Luxury chauffeur vehicle on a scenic Thailand coastal road"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/40 to-primary/85" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-16 pt-32 sm:pb-20 lg:justify-center">
        <div className="max-w-2xl">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
            <ShieldCheck className="size-4 text-accent" />
            <span className="text-sm font-medium text-white">
              12+ years of trusted private tours
            </span>
          </div>

          <h1
            className="animate-fade-up mt-6 font-heading text-4xl font-extrabold leading-tight text-balance text-white sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "0.1s" }}
          >
            Private chauffeur &amp; luxury car rental across Thailand
          </h1>

          <p
            className="animate-fade-up mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/85 sm:text-lg"
            style={{ animationDelay: "0.2s" }}
          >
            Travel in comfort with {CONTACT.brand}. Professional English-speaking
            drivers, immaculate vehicles, and personalized itineraries to
            Thailand&apos;s most beautiful destinations.
          </p>

          <div
            className="animate-fade-up mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "0.3s" }}
          >
            <button
              onClick={onLineClick}
              className="flex items-center gap-2 rounded-2xl bg-secondary px-6 py-3.5 text-sm font-semibold text-secondary-foreground shadow-lg transition-transform hover:scale-105"
            >
              <MessageCircle className="size-5" /> Contact via LINE
            </button>
            <a
              href={CONTACT.phoneHref}
              className="flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-primary shadow-lg transition-transform hover:scale-105"
            >
              <Phone className="size-5" /> Call Now
            </a>
            <a
              href="#vehicles"
              className="flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              Get Quote <ArrowRight className="size-4" />
            </a>
          </div>

          <div
            className="animate-fade-up mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
            style={{ animationDelay: "0.4s" }}
          >
            <div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="mt-1 text-sm text-white/80">4.9 from 800+ travelers</p>
            </div>
            <div className="h-10 w-px bg-white/20" />
            <div>
              <p className="font-heading text-2xl font-bold text-white">25k+</p>
              <p className="text-sm text-white/80">Safe trips completed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
