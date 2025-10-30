export function GalleryGrid() {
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
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 md:grid-cols-3">
      {images.map((q, idx) => (
        <img
          key={idx}
          src={`/.jpg?key=5wmhm&height=240&width=360&query=${encodeURIComponent(q)}`}
          alt={q}
          className="h-60 w-full rounded-md object-cover transition-transform duration-500 hover:scale-[1.02] animate-fade-up"
        />
      ))}
    </div>
  )
}
