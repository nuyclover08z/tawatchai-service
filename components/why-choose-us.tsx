import { UserCheck, ShieldCheck, BadgeDollarSign, CalendarHeart } from "lucide-react"

const ITEMS = [
  {
    icon: UserCheck,
    title: "Professional Driver",
    desc: "Licensed, English-speaking chauffeurs with deep local knowledge.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Comfortable",
    desc: "Well-maintained, fully insured vehicles cleaned before every trip.",
  },
  {
    icon: BadgeDollarSign,
    title: "Transparent Pricing",
    desc: "Clear fixed rates with no hidden fees or surprise charges.",
  },
  {
    icon: CalendarHeart,
    title: "Flexible Travel Plans",
    desc: "Custom itineraries built entirely around your schedule.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-primary px-4 py-20 text-primary-foreground sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Why Choose Us
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance sm:text-4xl">
            Premium service, every single mile
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className="group rounded-3xl border border-white/10 bg-white/5 p-7 transition-colors hover:bg-white/10"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground transition-transform group-hover:scale-110">
                <item.icon className="size-7" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
