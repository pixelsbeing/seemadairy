import { Card, CardContent, CardHeader } from "@/components/ui/card"

const testimonials = [
  {
    name: "Aditi K.",
    quote: "Milk is always fresh and rich. Delivery is on time. Highly recommend!",
  },
  {
    name: "Rahul S.",
    quote: "Their ghee and paneer taste authentic—like homemade quality.",
  },
  {
    name: "Farm Co-op",
    quote: "Great partners for cattle feed. Our herd health has improved noticeably.",
  },
]

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className="mx-auto max-w-6xl px-4 py-12 animate-fade-up">
      <h2 id="testimonials-heading" className="mb-6 text-balance text-2xl font-semibold md:text-3xl">
        What Our Customers Say
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {testimonials.map((t) => (
          <Card key={t.name} className="h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <CardHeader className="flex items-center gap-3 font-medium">
              <img
                src="/placeholder-user.jpg"
                alt={`Photo of ${t.name}`}
                className="size-10 rounded-full object-cover"
              />
              <span>{t.name}</span>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">“{t.quote}”</CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
