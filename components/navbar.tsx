"use client"

import { useEffect, useState } from "react"
import { Phone, Menu, X, Car } from "lucide-react"
import { CONTACT } from "@/lib/site-data"

const NAV_LINKS = [
  { label: "Profile", href: "#profile" },
  { label: "Vehicles", href: "#vehicles" },
  { label: "Destinations", href: "#destinations" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
]

export function Navbar({ onLineClick }: { onLineClick: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 ${
            scrolled
              ? "glass border border-border shadow-lg"
              : "border border-transparent"
          }`}
        >
          <a href="#top" className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Car className="size-5" />
            </span>
            <span
              className={`font-heading text-lg font-extrabold tracking-tight ${
                scrolled ? "text-foreground" : "text-white"
              }`}
            >
              {CONTACT.brand}
            </span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-muted-foreground hover:text-foreground"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={CONTACT.phoneHref}
              className={`hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors sm:flex ${
                scrolled
                  ? "text-foreground hover:text-secondary"
                  : "text-white hover:text-accent"
              }`}
            >
              <Phone className="size-4" /> {CONTACT.phone}
            </a>
            <button
              onClick={onLineClick}
              className="rounded-full bg-secondary px-5 py-2 text-sm font-semibold text-secondary-foreground transition-transform hover:scale-105"
            >
              Get Quote
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className={`flex size-9 items-center justify-center rounded-xl lg:hidden ${
                scrolled ? "bg-muted text-foreground" : "bg-white/15 text-white"
              }`}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="glass animate-fade-up mt-2 flex flex-col gap-1 rounded-2xl border border-border p-3 shadow-lg lg:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                {link.label}
              </a>
            ))}
            <a
              href={CONTACT.phoneHref}
              className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-secondary"
            >
              <Phone className="size-4" /> {CONTACT.phone}
            </a>
          </div>
        )}
      </div>
    </header>
  )
}
