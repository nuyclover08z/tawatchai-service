"use client"

import { Phone, MessageCircle } from "lucide-react"
import { CONTACT } from "@/lib/site-data"

export function FloatingContact({ onLineClick }: { onLineClick: () => void }) {
  return (
    <>
      {/* Desktop floating buttons */}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 lg:flex">
        <button
          onClick={onLineClick}
          aria-label="Contact via LINE"
          className="flex size-14 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-xl transition-transform hover:scale-110"
        >
          <MessageCircle className="size-6" />
        </button>
        <a
          href={CONTACT.phoneHref}
          aria-label="Call now"
          className="flex size-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-xl transition-transform hover:scale-110"
        >
          <Phone className="size-6" />
        </a>
      </div>

      {/* Mobile sticky action bar */}
      <div className="glass fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-border p-3 lg:hidden">
        <button
          onClick={onLineClick}
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-secondary py-3 text-sm font-semibold text-secondary-foreground"
        >
          <MessageCircle className="size-5" /> LINE
        </button>
        <a
          href={CONTACT.phoneHref}
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary py-3 text-sm font-semibold text-primary-foreground"
        >
          <Phone className="size-5" /> Call
        </a>
        <button
          onClick={onLineClick}
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-accent py-3 text-sm font-semibold text-accent-foreground"
        >
          Get Quote
        </button>
      </div>
    </>
  )
}
