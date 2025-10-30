import { Hero } from "@/components/hero"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Testimonials } from "@/components/testimonials"
import { MapEmbed } from "@/components/map-embed"
import { products } from "@/lib/products"
import Link from "next/link"

export default function HomePage() {
  const featuredProducts = products.slice(0, 3)

  return (
    <div className="space-y-8">
      <Hero />

      <section aria-labelledby="intro" className="mx-auto max-w-6xl px-4 animate-fade-up">
        <div className="grid items-center gap-6 md:grid-cols-2">
          <div>
            <h2 id="intro" className="text-2xl font-semibold">
              About Our Farm
            </h2>
            <p className="mt-2 text-muted-foreground">
              Seema Dairy Farm combines traditional care with modern practices to deliver fresh dairy and nutrient-rich
              cattle feed.
            </p>
            <p className="mt-2 text-muted-foreground">
              We prioritize animal welfare, hygiene, and transparent sourcing—so every product you take home is
              wholesome and trustworthy.
            </p>
            <ul className="mt-3 grid list-disc ps-5 text-sm text-muted-foreground sm:grid-cols-2">
              <li>HACCP-aligned hygiene</li>
              <li>Traceable sourcing</li>
              <li>Cold-chain handling</li>
              <li>Local partnerships</li>
            </ul>
          </div>
          <img
            src="/workers-at-dairy-farm-caring-for-cattle.jpg"
            alt="Team caring for cattle at the farm"
            className="h-56 w-full rounded-md object-cover md:h-64"
          />
        </div>
      </section>

      <section aria-labelledby="products" className="mx-auto max-w-6xl space-y-4 px-4 py-4 animate-fade-up">
        <div className="flex items-center justify-between">
          <h2 id="products" className="text-2xl font-semibold">
            Featured Products
          </h2>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/products">View All</Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.slug}
              slug={product.slug}
              title={product.title}
              description={product.description}
              imageAlt={product.imageAlt}
              imageQuery={product.imageQuery}
              benefits={product.benefits.slice(0, 2)}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl grid items-center gap-6 px-4 pb-4 md:grid-cols-3 animate-zoom-in">
        <img
          src="/modern-dairy-processing-equipment-stainless-steel.jpg"
          alt="Stainless steel dairy processing equipment"
          className="hidden h-40 w-full rounded-md object-cover md:block"
        />
        <p className="md:col-span-2 text-muted-foreground">
          From milking to packaging, our modern processes preserve nutrition and taste. Strict quality checks ensure
          every batch meets our high standards.
        </p>
      </section>

      <Testimonials />
      <MapEmbed />
    </div>
  )
}
