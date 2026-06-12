"use client"

import { Suspense, useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import { CheckCircle2, ChevronRight, ChevronLeft, Calendar, MapPin, Car, User } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { VEHICLES, DESTINATIONS } from "@/lib/site-data"

const STEPS = [
  { id: 1, name: "Trip Details", icon: MapPin },
  { id: 2, name: "Vehicle", icon: Car },
  { id: 3, name: "Passenger Info", icon: User },
  { id: 4, name: "Confirmation", icon: CheckCircle2 },
]

function BookingContent() {
  const searchParams = useSearchParams()
  const initialDestination = searchParams?.get("destination") || ""
  const initialVehicle = searchParams?.get("vehicle") || ""

  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    pickup: "",
    dropoff: initialDestination ? DESTINATIONS.find(d => d.name.toLowerCase().replace(/\s+/g, '-') === initialDestination)?.name || initialDestination : "",
    date: "",
    time: "",
    vehicle: initialVehicle,
    name: "",
    phone: "",
    lineId: "",
    requests: "",
  })

  // Prevent hydration mismatch for search params if necessary, but since we're using "use client" it's fine.

  const handleNext = () => setStep((prev) => Math.min(prev + 1, 4))
  const handlePrev = () => setStep((prev) => Math.max(prev - 1, 1))

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="animate-fade-up space-y-6">
            <h3 className="font-heading text-2xl font-bold text-foreground mb-6">Trip Details</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Pickup Location (Hotel / Airport)</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-3.5 size-5 text-muted-foreground" />
                  <input
                    type="text"
                    name="pickup"
                    value={formData.pickup}
                    onChange={handleChange}
                    placeholder="e.g. Suvarnabhumi Airport (BKK)"
                    className="w-full rounded-2xl border border-border bg-muted py-3 pl-12 pr-4 text-foreground focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Drop-off Destination</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-3.5 size-5 text-muted-foreground" />
                  <select
                    name="dropoff"
                    value={formData.dropoff}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-border bg-muted py-3 pl-12 pr-4 text-foreground focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary appearance-none"
                  >
                    <option value="">Select destination</option>
                    {DESTINATIONS.map(d => (
                      <option key={d.name} value={d.name}>{d.name}</option>
                    ))}
                    <option value="Other">Other (Specify in requests)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-3.5 size-5 text-muted-foreground" />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-border bg-muted py-3 pl-12 pr-4 text-foreground focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Time</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-border bg-muted py-3 px-4 text-foreground focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
              </div>
            </div>
          </div>
        )
      case 2:
        return (
          <div className="animate-fade-up space-y-6">
            <h3 className="font-heading text-2xl font-bold text-foreground mb-6">Select Vehicle</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {VEHICLES.map((v) => (
                <label
                  key={v.name}
                  className={`relative flex cursor-pointer flex-col rounded-2xl border-2 p-4 transition-all ${
                    formData.vehicle === v.category
                      ? "border-secondary bg-secondary/5"
                      : "border-border bg-card hover:border-secondary/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="vehicle"
                    value={v.category}
                    checked={formData.vehicle === v.category}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-heading font-bold text-foreground">{v.category}</span>
                    {formData.vehicle === v.category && (
                      <CheckCircle2 className="size-5 text-secondary" />
                    )}
                  </div>
                  <span className="text-sm text-muted-foreground">{v.name}</span>
                  <div className="relative mt-4 h-24 w-full">
                    <Image src={v.image} alt={v.name} fill className="object-contain" />
                  </div>
                  <div className="mt-4 flex gap-2 text-xs text-muted-foreground font-medium">
                    <span>{v.passengers} pax</span> • <span>{v.luggage} bags</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )
      case 3:
        return (
          <div className="animate-fade-up space-y-6">
            <h3 className="font-heading text-2xl font-bold text-foreground mb-6">Passenger Info</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full rounded-2xl border border-border bg-muted py-3 px-4 text-foreground focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 234 567 8900"
                    className="w-full rounded-2xl border border-border bg-muted py-3 px-4 text-foreground focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">LINE ID (Optional)</label>
                  <input
                    type="text"
                    name="lineId"
                    value={formData.lineId}
                    onChange={handleChange}
                    placeholder="@johndoe"
                    className="w-full rounded-2xl border border-border bg-muted py-3 px-4 text-foreground focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Flight Details / Special Requests</label>
                <textarea
                  name="requests"
                  value={formData.requests}
                  onChange={handleChange}
                  placeholder="e.g. Flight TG123 arriving at 14:00. Need a baby seat."
                  rows={4}
                  className="w-full rounded-2xl border border-border bg-muted py-3 px-4 text-foreground focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary resize-none"
                />
              </div>
            </div>
          </div>
        )
      case 4:
        return (
          <div className="animate-fade-up space-y-6">
            <div className="text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-secondary/10 mb-4">
                <CheckCircle2 className="size-8 text-secondary" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-foreground">Review your booking</h3>
              <p className="mt-2 text-muted-foreground">Please confirm the details below.</p>
            </div>
            
            <div className="rounded-3xl border border-border bg-muted p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 border-b border-border/50 pb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Pickup</p>
                  <p className="font-medium text-foreground">{formData.pickup || "—"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Drop-off</p>
                  <p className="font-medium text-foreground">{formData.dropoff || "—"}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 border-b border-border/50 pb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Date & Time</p>
                  <p className="font-medium text-foreground">{formData.date} at {formData.time}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Vehicle</p>
                  <p className="font-medium text-foreground">{formData.vehicle || "—"}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Passenger</p>
                <p className="font-medium text-foreground">{formData.name || "—"}</p>
                <p className="text-sm text-muted-foreground mt-1">{formData.phone} {formData.lineId && `• LINE: ${formData.lineId}`}</p>
              </div>
            </div>

            <div className="rounded-xl bg-secondary/10 p-4 text-sm text-secondary-foreground text-center">
              Our team will review your request and contact you shortly with the price and confirmation.
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <main className="min-h-[100svh] bg-muted pb-20">
      <Navbar onLineClick={() => {}} />

      <div className="pt-32 pb-12 sm:pt-40 mx-auto max-w-3xl px-4">
        {/* Progress Tracker */}
        <div className="mb-10">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -z-10 h-1 w-full -translate-y-1/2 bg-border rounded-full" />
            <div 
              className="absolute left-0 top-1/2 -z-10 h-1 -translate-y-1/2 bg-secondary rounded-full transition-all duration-500"
              style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
            />
            
            {STEPS.map((s) => (
              <div key={s.id} className="flex flex-col items-center gap-2">
                <div className={`flex size-10 items-center justify-center rounded-full border-4 border-muted transition-colors duration-500 ${
                  step >= s.id ? "bg-secondary text-secondary-foreground" : "bg-card text-muted-foreground"
                }`}>
                  <s.icon className="size-4" />
                </div>
                <span className={`text-xs font-semibold hidden sm:block ${
                  step >= s.id ? "text-foreground" : "text-muted-foreground"
                }`}>
                  {s.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Wizard Card */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-xl sm:p-10">
          {renderStepContent()}

          {/* Navigation */}
          <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
            <button
              onClick={handlePrev}
              disabled={step === 1}
              className={`flex items-center gap-2 px-4 py-2 font-semibold transition-colors ${
                step === 1 ? "opacity-0 pointer-events-none" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <ChevronLeft className="size-5" /> Back
            </button>

            {step < 4 ? (
              <button
                onClick={handleNext}
                className="flex items-center gap-2 rounded-2xl bg-primary px-8 py-3.5 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
              >
                Continue <ChevronRight className="size-5" />
              </button>
            ) : (
              <button
                onClick={() => alert("Booking confirmed! We will contact you soon.")}
                className="flex items-center gap-2 rounded-2xl bg-secondary px-8 py-3.5 font-semibold text-secondary-foreground shadow-lg transition-transform hover:scale-105"
              >
                Confirm Booking <CheckCircle2 className="size-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

export default function BookingPage() {
  return (
    <Suspense fallback={
      <main className="min-h-[100svh] bg-muted pb-20">
        <Navbar onLineClick={() => {}} />
        <div className="pt-32 pb-12 sm:pt-40 mx-auto max-w-3xl px-4 flex justify-center items-center">
          <p className="text-muted-foreground animate-pulse font-medium">Loading booking...</p>
        </div>
      </main>
    }>
      <BookingContent />
    </Suspense>
  )
}
