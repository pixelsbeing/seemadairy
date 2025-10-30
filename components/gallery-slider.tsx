"use client"

import { useRef } from "react"

export function GallerySlider() {
  const images = [
    "happy cows grazing in green pasture",
    "milking process hygiene stainless equipment",
    "fresh milk bottles on wooden table",
    "workers caring for cattle barn",
    "golden ghee jar rustic kitchen",
    "paneer blocks dairy processing",
    "organic cattle feed grains",
    "delivery truck farm branding",
    "sunrise over dairy farm landscape",
    "cooling tanks stainless chilling",
    "quality testing milk lab scene",
    "friendly staff serving customers",
  ]

  const trackRef = useRef<HTMLDivElement>(null)
  const scrollByAmount = 360

  const scrollLeft = () => {
    trackRef.current?.scrollBy({ left: -scrollByAmount, behavior: "smooth" })
  }
  const scrollRight = () => {
    trackRef.current?.scrollBy({ left: scrollByAmount, behavior: "smooth" })
  }

  return (
    <section className="relative mx-auto max-w-6xl px-4">
      <div
        ref={trackRef}
        id="gallery-slider-track"
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-2"
        role="region"
        aria-label="Featured gallery images slider"
      >
        {images.map((q, idx) => (
          <img
            key={idx}
            src={`/.jpg?key=5wmhm&height=320&width=480&query=${encodeURIComponent(q)}`}
            alt={q}
            className="h-72 w-[85%] shrink-0 snap-center rounded-md object-cover md:w-[60%] lg:w-[45%] xl:w-[33%] transition-transform duration-500 hover:scale-[1.02] animate-fade-up"
            loading={idx > 2 ? "lazy" : "eager"}
          />
        ))}
      </div>

      {/* Prev/Next controls */}
      <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2">
        <button
          type="button"
          onClick={scrollLeft}
          aria-controls="gallery-slider-track"
          aria-label="Scroll left"
          className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-foreground/80 text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
        >
          {"‹"}
          <span className="sr-only">Previous</span>
        </button>
        <button
          type="button"
          onClick={scrollRight}
          aria-controls="gallery-slider-track"
          aria-label="Scroll right"
          className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-foreground/80 text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
        >
          {"›"}
          <span className="sr-only">Next</span>
        </button>
      </div>
    </section>
  )
}
