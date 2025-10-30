import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ServicesPage() {
  const services = [
    {
      title: "Milk Delivery",
      desc: "Fresh, hygienic milk delivered to homes and businesses.",
      q: "milk delivery service dairy bottles",
    },
    {
      title: "Bulk Orders",
      desc: "Reliable supply for restaurants, caterers, and retailers.",
      q: "bulk dairy order restaurant supply",
    },
    {
      title: "Cattle Feed Supply",
      desc: "Balanced feed blends for healthy, productive herds.",
      q: "cattle feed supply warehouse",
    },
    {
      title: "Farmer Partnerships",
      desc: "Collaborations to uplift standards and share best practices.",
      q: "farmers partnership handshake field",
    },
  ]
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      <header className="space-y-2 animate-fade-up">
        <h1 className="text-balance text-3xl font-semibold md:text-4xl">Our Services</h1>
        <p className="max-w-3xl text-muted-foreground">
          Whether you are a home, cafe, or large distributor, we tailor logistics and schedules so you always receive
          safe, fresh products on time.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {services.map((s) => (
          <Card key={s.title} className="overflow-hidden animate-fade-up">
            <img
              className="h-44 w-full object-cover"
              src={`/.jpg?key=v7zcd&height=176&width=560&query=${encodeURIComponent(s.q)}`}
              alt={s.title}
            />
            <CardHeader>
              <CardTitle>{s.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{s.desc}</CardContent>
          </Card>
        ))}
      </div>

      <img
        src="/workers-at-dairy-farm-caring-for-cattle.jpg"
        alt="Team coordinating delivery and farm operations"
        className="h-40 w-full rounded-md object-cover animate-zoom-in"
      />
    </div>
  )
}
