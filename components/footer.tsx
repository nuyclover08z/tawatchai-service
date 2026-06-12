"use client"

import Image from "next/image"
import { Car, Phone, Mail, MapPin, Camera, MessageCircle } from "lucide-react"
import { CONTACT } from "@/lib/site-data"

export function Footer({ onLineClick }: { onLineClick: () => void }) {
  return (
    <footer className="bg-primary px-4 pb-28 pt-16 text-primary-foreground lg:pb-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                <Car className="size-5" />
              </span>
              <span className="font-heading text-lg font-extrabold">
                {CONTACT.brand}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
              Premium private car rental and chauffeur services across Thailand.
              Safe, comfortable and personalized travel since 2012.
            </p>
            <div className="mt-5 flex gap-3">
              {[Camera, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex size-9 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-secondary"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold">Explore</h4>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/70">
              {["Vehicles", "Destinations", "Reviews", "Gallery"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="transition-colors hover:text-accent"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/70">
              <li className="flex items-center gap-2">
                <Phone className="size-4 text-accent" /> {CONTACT.phone}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-accent" /> {CONTACT.email}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 text-accent" /> Bangkok, Thailand
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold">Add us on LINE</h4>
            <button
              onClick={onLineClick}
              className="mt-4 inline-block overflow-hidden rounded-2xl border border-white/15 bg-white p-2"
            >
              <Image
                src="/images/line-qr.png"
                alt="LINE QR code"
                width={104}
                height={104}
                className="h-26 w-26 rounded-lg"
              />
            </button>
            <p className="mt-2 text-sm text-primary-foreground/70">
              {CONTACT.lineId}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-primary-foreground/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {CONTACT.brand}. All rights reserved.
          </p>
          <div className="flex gap-5">
            <a href="#" className="transition-colors hover:text-accent">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-accent">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
