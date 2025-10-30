import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:py-20 md:py-24 animate-fade-up">
        <div className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent-foreground">
          Trusted for 25+ Years
        </div>
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
          Fresh Milk & Quality Cattle Feed
        </h1>
        <p className="max-w-2xl text-pretty text-muted-foreground">
          Providing fresh milk and quality cattle feed with integrity for over 25 years.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/products">Shop Now</Link>
          </Button>
          <Button asChild variant="outline" className="border-foreground/20 hover:bg-secondary bg-transparent">
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>

      <div className="relative h-[220px] w-full sm:h-[280px] md:h-[360px]">
        <img
          src="/farm-landscape-with-cows-green-fields-sunrise.jpg"
          alt="A serene dairy farm landscape with green fields and cows"
          className="h-full w-full object-cover will-change-transform animate-kenburns"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
      </div>
    </section>
  )
}
