import Image from "next/image"
import {
  BadgeCheck,
  Star,
  Globe,
  Clock,
  MapPin,
  Languages,
} from "lucide-react"

const STATS = [
  { icon: Clock, label: "Experience", value: "12+ years" },
  { icon: Languages, label: "Languages", value: "EN · TH · CN" },
  { icon: MapPin, label: "Coverage", value: "Nationwide" },
  { icon: Star, label: "Rating", value: "4.9 / 5.0" },
]

export function DriverProfile() {
  return (
    <section id="profile" className="bg-muted px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Your Driver
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance text-foreground sm:text-4xl">
            Meet your professional chauffeur
          </h2>
        </div>

        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xl md:grid md:grid-cols-[1fr_1.4fr]">
          <div className="relative aspect-[4/5] md:aspect-auto">
            <Image
              src="/images/driver.png"
              alt="Professional chauffeur portrait"
              fill
              className="object-cover"
            />
            <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground shadow-lg">
              <BadgeCheck className="size-4" /> Verified Driver
            </div>
          </div>

          <div className="flex flex-col justify-center p-8 sm:p-10">
            <div className="flex items-center gap-2">
              <h3 className="font-heading text-2xl font-bold text-foreground">
                Tawatchai Bella
              </h3>
              <BadgeCheck className="size-5 text-secondary" />
            </div>
            <p className="mt-1 text-muted-foreground">
              Licensed private chauffeur &amp; local tour guide
            </p>

            <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
              Born and raised in Bangkok, Tawatchai has guided thousands of
              international travelers across Thailand. Known for his warm
              hospitality, safe driving and insider knowledge of hidden gems.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-muted p-4 text-center"
                >
                  <stat.icon className="mx-auto size-5 text-secondary" />
                  <p className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="font-heading text-sm font-bold text-foreground">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border pt-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Globe className="size-4 text-accent" /> Tourist Police Verified
              </span>
              <span className="flex items-center gap-1.5">
                <BadgeCheck className="size-4 text-accent" /> Fully Insured
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
