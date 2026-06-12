"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { DriverProfile } from "@/components/driver-profile"
import { VehicleShowcase } from "@/components/vehicle-showcase"
import { Destinations } from "@/components/destinations"
import { Reviews } from "@/components/reviews"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Gallery } from "@/components/gallery"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { FloatingContact } from "@/components/floating-contact"
import { LineModal } from "@/components/line-modal"

export default function Page() {
  const [lineOpen, setLineOpen] = useState(false)
  const openLine = () => setLineOpen(true)

  return (
    <main className="bg-background">
      <Navbar onLineClick={openLine} />
      <Hero onLineClick={openLine} />
      <DriverProfile />
      <VehicleShowcase onLineClick={openLine} />
      <Destinations />
      <Reviews />
      <WhyChooseUs />
      <Gallery />
      <ContactSection onLineClick={openLine} />
      <Footer onLineClick={openLine} />
      <FloatingContact onLineClick={openLine} />
      <LineModal open={lineOpen} onClose={() => setLineOpen(false)} />
    </main>
  )
}
