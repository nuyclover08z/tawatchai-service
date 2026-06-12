import React from "react"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export function PageHeader({
  title,
  description,
  imageSrc = "/images/hero.png",
  backLink = "/",
  backLabel = "Back to Home",
}: {
  title: string
  description?: string
  imageSrc?: string
  backLink?: string
  backLabel?: string
}) {
  return (
    <section className="relative w-full overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${imageSrc})` }}
      />
      <div className="absolute inset-0 bg-primary/80 backdrop-blur-sm" />

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 text-center">
        <Link
          href={backLink}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20"
        >
          <ArrowLeft className="size-4" /> {backLabel}
        </Link>
        <h1 className="animate-fade-up font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p
            className="animate-fade-up mt-5 mx-auto max-w-2xl text-lg text-white/80"
            style={{ animationDelay: "0.1s" }}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
