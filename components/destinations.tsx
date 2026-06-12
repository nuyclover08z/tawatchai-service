import Image from "next/image"
import { Clock, ArrowUpRight } from "lucide-react"
import { DESTINATIONS } from "@/lib/site-data"

export function Destinations() {
  return (
    <section id="destinations" className="bg-muted px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Where We Go
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance text-foreground sm:text-4xl">
            Recommended destinations
          </h2>
          <p className="mt-3 text-muted-foreground">
            Handpicked routes our guests love most. Custom itineraries are always
            welcome.
          </p>
        </div>

        <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((d) => (
            <article
              key={d.name}
              className={`group relative overflow-hidden rounded-3xl shadow-sm ${d.span}`}
            >
              <Image
                src={d.image}
                alt={d.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  <Clock className="size-3.5" /> {d.duration}
                </div>
                <h3 className="font-heading text-xl font-bold text-white">
                  {d.name}
                </h3>
                <p className="mt-1 text-sm text-white/85">{d.description}</p>
                <button className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent opacity-0 transition-opacity group-hover:opacity-100">
                  View details <ArrowUpRight className="size-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
