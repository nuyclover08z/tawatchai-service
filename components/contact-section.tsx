"use client"

import { Phone, MessageCircle, Mail } from "lucide-react"
import { CONTACT } from "@/lib/site-data"

export function ContactSection({ onLineClick }: { onLineClick: () => void }) {
  return (
    <section
      id="contact"
      className="bg-secondary px-4 py-20 text-secondary-foreground sm:py-28"
    >
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-heading text-3xl font-bold text-balance sm:text-5xl">
          Ready to explore Thailand in comfort?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty text-secondary-foreground/85">
          Get a free, no-obligation quote in minutes. Message us on LINE, call
          directly, or reach out on WhatsApp — we reply fast.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <button
            onClick={onLineClick}
            className="flex flex-col items-center gap-2 rounded-3xl bg-white/15 p-6 backdrop-blur-sm transition-transform hover:scale-105"
          >
            <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-secondary">
              <MessageCircle className="size-6" />
            </span>
            <span className="font-heading font-bold">LINE</span>
            <span className="text-sm text-secondary-foreground/80">
              {CONTACT.lineId}
            </span>
          </button>

          <a
            href={CONTACT.phoneHref}
            className="flex flex-col items-center gap-2 rounded-3xl bg-white/15 p-6 backdrop-blur-sm transition-transform hover:scale-105"
          >
            <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-secondary">
              <Phone className="size-6" />
            </span>
            <span className="font-heading font-bold">Call</span>
            <span className="text-sm text-secondary-foreground/80">
              {CONTACT.phone}
            </span>
          </a>

          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center gap-2 rounded-3xl bg-white/15 p-6 backdrop-blur-sm transition-transform hover:scale-105"
          >
            <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-secondary">
              <Mail className="size-6" />
            </span>
            <span className="font-heading font-bold">WhatsApp</span>
            <span className="text-sm text-secondary-foreground/80">
              Chat with us
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
