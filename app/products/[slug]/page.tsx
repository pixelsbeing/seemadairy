import { notFound } from "next/navigation"
import { getProductBySlug, products } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug)

  if (!product) {
    notFound()
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-muted-foreground animate-fade-up">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        {" / "}
        <Link href="/products" className="hover:text-foreground">
          Products
        </Link>
        {" / "}
        <span className="text-foreground">{product.title}</span>
      </nav>

      {/* Product Header */}
      <div className="grid gap-8 md:grid-cols-2">
        {/* Image */}
        <div className="animate-zoom-in">
          <img
            src={`/.jpg?height=500&width=600&query=${encodeURIComponent(product.imageQuery)}`}
            alt={product.imageAlt}
            className="h-[400px] w-full rounded-lg object-cover shadow-md md:h-[500px]"
          />
        </div>

        {/* Product Info */}
        <div className="space-y-6 animate-fade-up">
          <div>
            <Badge className="mb-2 bg-accent text-accent-foreground">
              {product.category === "dairy" ? "Dairy Product" : "Cattle Feed"}
            </Badge>
            <h1 className="text-balance text-3xl font-semibold md:text-4xl">{product.title}</h1>
            <p className="mt-2 text-muted-foreground">{product.description}</p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`size-5 ${
                    i < Math.floor(product.rating)
                      ? "fill-primary text-primary"
                      : i < product.rating
                        ? "fill-primary/50 text-primary"
                        : "text-muted"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-medium">{product.rating} / 5</span>
          </div>

          {/* Price */}
          <div className="rounded-md border bg-accent/20 p-4">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-semibold text-primary">₹{product.ratePerKg}</span>
              <span className="text-muted-foreground">per {product.unit}</span>
            </div>
          </div>

          {/* Benefits */}
          <div>
            <h3 className="mb-2 font-semibold">Key Benefits</h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {product.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2 text-sm">
                  <span className="mt-0.5 text-primary">✓</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="flex gap-3">
            <Button asChild size="lg" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/contact">Buy Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="flex-1 bg-transparent">
              <Link href="/contact">Enquire</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Detailed Description */}
      <Card className="animate-fade-up">
        <CardContent className="p-6">
          <h2 className="mb-3 text-xl font-semibold">About This Product</h2>
          <p className="text-muted-foreground leading-relaxed">{product.detailedDescription}</p>
        </CardContent>
      </Card>

      {/* Two Column Details */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Nutritional Info */}
        {product.nutritionalInfo && (
          <Card className="animate-fade-up">
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-semibold">Nutritional Information</h3>
              <div className="space-y-3">
                {product.nutritionalInfo.map((info) => (
                  <div key={info.label} className="flex justify-between border-b pb-2 text-sm">
                    <span className="font-medium">{info.label}</span>
                    <span className="text-muted-foreground">{info.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Features */}
        {product.features && (
          <Card className="animate-fade-up">
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-semibold">Product Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <span className="mt-0.5 text-primary">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="rounded-lg border bg-accent/10 p-6 text-center animate-zoom-in">
        <h3 className="mb-2 text-xl font-semibold">Ready to Order?</h3>
        <p className="mb-4 text-muted-foreground">
          Contact us today to place your order or learn more about bulk pricing.
        </p>
        <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href="/contact">Contact Us Now</Link>
        </Button>
      </div>
    </div>
  )
}
