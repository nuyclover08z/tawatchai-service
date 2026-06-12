"use client"

import { useState } from "react"
import Image from "next/image"
import { X, Copy, Check, MessageCircle } from "lucide-react"
import { CONTACT } from "@/lib/site-data"

export function LineModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [copied, setCopied] = useState(false)

  if (!open) return null

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.lineId)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Add us on LINE"
    >
      <button
        aria-label="Close dialog"
        onClick={onClose}
        className="glass-dark absolute inset-0 cursor-default"
      />
      <div className="animate-fade-up relative w-full max-w-sm rounded-3xl border border-border bg-card p-8 text-center shadow-2xl">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          <X className="size-4" />
        </button>

        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
          <MessageCircle className="size-7" />
        </div>

        <h3 className="font-heading text-xl font-bold text-foreground">
          Add us on LINE
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Scan the QR code or copy our LINE ID to start chatting instantly.
        </p>

        <div className="mx-auto mt-6 w-44 rounded-2xl border border-border bg-background p-3">
          <Image
            src="/images/line-qr.png"
            alt="LINE QR code"
            width={176}
            height={176}
            className="h-auto w-full rounded-lg"
          />
        </div>

        <div className="mt-6 flex items-center justify-between gap-2 rounded-2xl bg-muted px-4 py-3">
          <span className="font-mono text-sm font-semibold text-foreground">
            {CONTACT.lineId}
          </span>
          <button
            onClick={copyId}
            className="flex items-center gap-1.5 rounded-xl bg-foreground px-3 py-1.5 text-xs font-semibold text-background transition-opacity hover:opacity-90"
          >
            {copied ? (
              <>
                <Check className="size-3.5" /> Copied
              </>
            ) : (
              <>
                <Copy className="size-3.5" /> Copy
              </>
            )}
          </button>
        </div>

        <a
          href={CONTACT.lineUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-secondary py-3 text-sm font-semibold text-secondary-foreground transition-transform hover:scale-[1.02]"
        >
          <MessageCircle className="size-4" /> Open LINE App
        </a>
      </div>
    </div>
  )
}
