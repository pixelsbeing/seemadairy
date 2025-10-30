import { Timeline } from "@/components/timeline"

export default function AboutPage() {
  const milestones = [
    { year: "1999", title: "Humble Beginnings", description: "Started with a small herd and a mission for quality." },
    { year: "2008", title: "Modernization", description: "Upgraded processing for better hygiene and consistency." },
    { year: "2016", title: "Feed Division", description: "Introduced nutrient-rich cattle feed line." },
    {
      year: "2024",
      title: "Community Partnerships",
      description: "Collaborated with local farmers to uplift standards.",
    },
  ]

  return (
    <div className="space-y-8">
      <div className="mx-auto max-w-6xl px-4 animate-zoom-in">
        <img
          src="/cows-grazing.png"
          alt="Healthy cows grazing on green pasture"
          className="h-56 w-full rounded-md object-cover md:h-72"
        />
      </div>

      <section className="mx-auto max-w-6xl px-4 py-8 animate-fade-up">
        <h1 className="text-balance text-3xl font-semibold md:text-4xl">About Seema Dairy Farm</h1>
        <p className="mt-3 max-w-3xl text-pretty text-muted-foreground">
          For over 25 years, Seema Dairy Farm has delivered fresh dairy products and reliable cattle feed. Our mission
          is to uphold integrity, quality, and sustainability—from our fields to your table.
        </p>
        <p className="mt-3 max-w-3xl text-pretty text-muted-foreground">
          Our team blends decades of hands-on experience with data-driven nutrition and veterinary support. By investing
          in better fodder and clean housing, we keep our herds healthy and productive year-round.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <img
            className="h-52 w-full rounded-md object-cover"
            src="/cows-grazing.png"
            alt="Cows grazing on the pasture"
          />
          <img
            className="h-52 w-full rounded-md object-cover"
            src="/modern-dairy-processing-equipment-stainless-steel.jpg"
            alt="Modern dairy processing equipment"
          />
          <img
            className="h-52 w-full rounded-md object-cover"
            src="/workers-at-dairy-farm-caring-for-cattle.jpg"
            alt="Workers caring for cattle"
          />
        </div>
      </section>

      <section aria-labelledby="mission" className="mx-auto max-w-6xl px-4 animate-fade-up">
        <h2 id="mission" className="text-2xl font-semibold">
          Mission & Values
        </h2>
        <ul className="mt-2 grid list-outside list-disc gap-2 ps-4 text-muted-foreground sm:grid-cols-2">
          <li>Integrity in every step</li>
          <li>Quality you can trust</li>
          <li>Sustainable farm practices</li>
          <li>Community and farmer partnerships</li>
        </ul>
        <div className="mt-4 rounded-md border bg-card p-4">
          <h3 className="font-semibold">Certifications & Standards</h3>
          <ul className="mt-2 grid list-disc ps-5 text-sm text-muted-foreground sm:grid-cols-2">
            <li>FSSAI-compliant processing</li>
            <li>Cold-chain best practices</li>
            <li>Responsible waste management</li>
            <li>Animal welfare focus</li>
          </ul>
        </div>
      </section>

      <section className="py-2">
        <Timeline items={milestones} />
      </section>
    </div>
  )
}
