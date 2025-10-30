export function Timeline({
  items,
}: {
  items: { year: string; title: string; description: string }[]
}) {
  return (
    <ol className="relative mx-auto max-w-3xl px-4 py-8">
      {items.map((item, idx) => (
        <li key={idx} className="mb-8 ms-6 rounded-md p-2 transition-colors hover:bg-secondary/50 animate-fade-up">
          <span className="absolute -start-3 mt-1 size-5 rounded-full border-2 border-primary bg-background" />
          <h3 className="text-sm font-semibold text-primary">
            {item.year} · {item.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
        </li>
      ))}
    </ol>
  )
}
