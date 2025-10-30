import { ProductCard } from "@/components/product-card"
import { getProductsByCategory } from "@/lib/products"

export default function ProductsPage() {
  const dairyProducts = getProductsByCategory("dairy")
  const feedProducts = getProductsByCategory("feed")

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <header className="space-y-2 animate-fade-up">
        <h1 className="text-balance text-3xl font-semibold md:text-4xl">Our Products</h1>
        <p className="max-w-2xl text-muted-foreground">Explore our dairy specialties and cattle feed range.</p>
        <img
          src="/farm-landscape-with-cows-green-fields-sunrise.jpg"
          alt="Pasture providing the freshest dairy"
          className="mt-3 h-40 w-full rounded-md object-cover md:h-56"
        />
      </header>

      <section className="grid items-center gap-6 py-2 md:grid-cols-3 animate-zoom-in">
        <img
          src="/modern-dairy-processing-equipment-stainless-steel.jpg"
          alt="Quality-controlled processing line"
          className="order-last h-40 w-full rounded-md object-cover md:order-first"
        />
        <div className="md:col-span-2">
          <h3 className="text-xl font-semibold">Quality You Can Taste</h3>
          <p className="mt-2 text-muted-foreground">
            We maintain cold-chain integrity and batch-level checks to preserve freshness, flavor, and nutrition across
            our entire dairy range.
          </p>
        </div>
      </section>

      <section aria-labelledby="dairy-products" className="space-y-4">
        <h2 id="dairy-products" className="text-2xl font-semibold">
          Dairy Products
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {dairyProducts.map((product) => (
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

      <section aria-labelledby="cattle-feed" className="space-y-4">
        <h2 id="cattle-feed" className="text-2xl font-semibold">
          Cattle Feed
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {feedProducts.map((product) => (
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
    </div>
  )
}
