import { GalleryGrid } from "@/components/gallery-grid"
import { GallerySlider } from "@/components/gallery-slider"

export default function GalleryPage() {
  return (
    <div className="space-y-6 py-8">
      <header className="mx-auto max-w-6xl px-4 animate-fade-up">
        <h1 className="text-balance text-3xl font-semibold md:text-4xl">Gallery</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">A glimpse of our farm, cattle, and production process.</p>
        <img
          src="/cows-grazing.png"
          alt="Cows grazing on the farm"
          className="mt-3 h-40 w-full rounded-md object-cover md:h-52"
        />
      </header>
      <section aria-labelledby="featured-gallery" className="animate-fade-up">
        <h2 id="featured-gallery" className="mx-auto max-w-6xl px-4 text-lg font-medium text-muted-foreground">
          Featured
        </h2>
        <GallerySlider />
      </section>
      <GalleryGrid />
    </div>
  )
}
