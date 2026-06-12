"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Users, Briefcase, CheckCircle2, ArrowRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { LineModal } from "@/components/line-modal"
import { PageHeader } from "@/components/ui/page-header"
import { VEHICLES } from "@/lib/site-data"

export default function VehiclesPage() {
  const [lineOpen, setLineOpen] = useState(false)
  const openLine = () => setLineOpen(true)

  return (
    <main className="bg-background">
      <Navbar onLineClick={openLine} />
      
      <PageHeader
        title="Our Premium Fleet"
        description="Choose from our immaculate selection of luxury sedans, SUVs, and VIP vans. All vehicles are regularly maintained and fully insured."
        imageSrc="/images/hero.png"
      />

      <section className="px-4 py-20 sm:py-28 bg-muted">
        <div className="mx-auto max-w-5xl space-y-12">
          {VEHICLES.map((v, i) => (
            <div
              key={v.name}
              className={`flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xl lg:flex-row ${
                i % 2 !== 0 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="relative aspect-[4/3] w-full lg:w-1/2">
                <div className="absolute inset-0 bg-muted/50" />
                <Image
                  src={v.image}
                  alt={v.name}
                  fill
                  className="object-contain p-8 mix-blend-multiply"
                />
                <div className="absolute left-6 top-6 inline-flex items-center rounded-full bg-secondary px-4 py-1.5 text-sm font-bold text-secondary-foreground shadow-sm">
                  {v.category}
                </div>
              </div>

              <div className="flex w-full flex-col justify-center p-8 lg:w-1/2 lg:p-12">
                <h3 className="font-heading text-3xl font-bold text-foreground">
                  {v.name}
                </h3>
                
                <div className="mt-6 flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 rounded-xl bg-muted px-4 py-2 text-sm font-semibold text-foreground border border-border">
                    <Users className="size-4 text-accent" />
                    Up to {v.passengers}
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-muted px-4 py-2 text-sm font-semibold text-foreground border border-border">
                    <Briefcase className="size-4 text-accent" />
                    {v.luggage} bags
                  </div>
                </div>

                <ul className="mt-8 space-y-3">
                  {v.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle2 className="size-5 text-secondary" />
                      {feature}
                    </li>
                  ))}
                  <li className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle2 className="size-5 text-secondary" />
                    Free Wi-Fi & bottled water
                  </li>
                </ul>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/booking?vehicle=${v.category}`}
                    className="flex items-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
                  >
                    Book {v.category} <ArrowRight className="size-4" />
                  </Link>
                  <button
                    onClick={openLine}
                    className="flex items-center gap-2 rounded-2xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                  >
                    Ask a question
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer onLineClick={openLine} />
      <FloatingContact onLineClick={openLine} />
      <LineModal open={lineOpen} onClose={() => setLineOpen(false)} />
    </main>
  )
}
