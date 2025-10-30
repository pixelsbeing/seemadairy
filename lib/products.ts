export interface Product {
  slug: string
  title: string
  category: "dairy" | "feed"
  description: string
  detailedDescription: string
  imageQuery: string
  imageAlt: string
  ratePerKg: number
  unit: string
  rating: number
  benefits: string[]
  nutritionalInfo?: Array<{ label: string; value: string }>
  features?: string[]
}

export const products: Product[] = [
  {
    slug: "fresh-milk",
    title: "Fresh Milk",
    category: "dairy",
    description: "Daily collected, hygienically processed, and delivered fresh.",
    detailedDescription:
      "Our fresh milk is sourced from healthy, well-cared-for cattle and undergoes rigorous quality checks. Collected daily in the early morning, it's immediately chilled and processed to retain maximum nutrition and natural taste. Perfect for drinking, cooking, and making homemade sweets.",
    imageQuery: "fresh milk bottle dairy",
    imageAlt: "Fresh milk bottle",
    ratePerKg: 65,
    unit: "liter",
    rating: 5,
    benefits: ["Rich in calcium", "No adulteration", "Great taste", "Daily fresh delivery"],
    nutritionalInfo: [
      { label: "Protein", value: "3.2g per 100ml" },
      { label: "Fat", value: "3.5g per 100ml" },
      { label: "Calcium", value: "120mg per 100ml" },
    ],
    features: ["Cold-chain maintained", "HACCP certified", "Locally sourced", "No preservatives"],
  },
  {
    slug: "pure-ghee",
    title: "Pure Ghee",
    category: "dairy",
    description: "Golden, aromatic ghee made from fresh cream.",
    detailedDescription:
      "Traditional bilona method ghee crafted from fresh cream. Our ghee has a rich, granular texture and authentic aroma that enhances any dish. Made in small batches to ensure quality and taste, it's perfect for cooking, baking, and traditional preparations.",
    imageQuery: "golden ghee jar rustic",
    imageAlt: "Golden ghee jar",
    ratePerKg: 550,
    unit: "kg",
    rating: 5,
    benefits: ["Rich flavor", "Traditional method", "High purity", "Granular texture"],
    nutritionalInfo: [
      { label: "Fat", value: "99.8g per 100g" },
      { label: "Vitamin A", value: "High" },
      { label: "Vitamin E", value: "Present" },
    ],
    features: ["Bilona method", "Small batch production", "No additives", "Traditional taste"],
  },
  {
    slug: "farm-fresh-butter",
    title: "Farm Fresh Butter",
    category: "dairy",
    description: "Smooth, creamy butter perfect for cooking.",
    detailedDescription:
      "Churned from fresh cream, our butter has a smooth, creamy texture and rich taste. Ideal for spreading on toast, baking pastries, or cooking your favorite dishes. Made without any artificial colors or preservatives.",
    imageQuery: "butter blocks and knife",
    imageAlt: "Butter blocks",
    ratePerKg: 480,
    unit: "kg",
    rating: 4.5,
    benefits: ["Creamy texture", "Rich taste", "Versatile use", "No artificial colors"],
    nutritionalInfo: [
      { label: "Fat", value: "81g per 100g" },
      { label: "Vitamin A", value: "High" },
      { label: "Saturated Fat", value: "51g per 100g" },
    ],
    features: ["Cream churned", "No preservatives", "Fresh daily", "Rich in vitamins"],
  },
  {
    slug: "soft-paneer",
    title: "Soft Paneer",
    category: "dairy",
    description: "Soft, fresh paneer for your recipes.",
    detailedDescription:
      "Made from fresh milk and natural acid, our paneer is soft yet firm, perfect for curries, grilling, or snacking. High in protein and low in carbs, it's a favorite for health-conscious families and food lovers alike.",
    imageQuery: "paneer cubes fresh cheese",
    imageAlt: "Paneer cubes",
    ratePerKg: 320,
    unit: "kg",
    rating: 4.8,
    benefits: ["High protein", "Firm yet soft", "Low carb", "Versatile cooking"],
    nutritionalInfo: [
      { label: "Protein", value: "18g per 100g" },
      { label: "Calcium", value: "200mg per 100g" },
      { label: "Carbs", value: "1.2g per 100g" },
    ],
    features: ["Fresh daily", "Natural ingredients", "No preservatives", "Locally made"],
  },
  {
    slug: "probiotic-curd",
    title: "Probiotic Curd",
    category: "dairy",
    description: "Naturally set curd with live cultures.",
    detailedDescription:
      "Our curd is naturally set with live probiotic cultures that support digestive health. Smooth and creamy, it's perfect for eating plain, making raita, or using in marinades. A staple for every Indian household.",
    imageQuery: "curd yogurt bowl",
    imageAlt: "Curd bowl",
    ratePerKg: 70,
    unit: "kg",
    rating: 4.9,
    benefits: ["Gut friendly", "Smooth texture", "Live cultures", "Digestive support"],
    nutritionalInfo: [
      { label: "Protein", value: "3.5g per 100g" },
      { label: "Probiotics", value: "Live cultures" },
      { label: "Fat", value: "4g per 100g" },
    ],
    features: ["Naturally set", "No artificial cultures", "Fresh daily", "Traditional method"],
  },
  {
    slug: "balanced-cattle-feed",
    title: "Balanced Cattle Feed",
    category: "feed",
    description: "Daily feed with balanced macro & micro nutrients.",
    detailedDescription:
      "Our balanced cattle feed is scientifically formulated to provide all essential nutrients for optimal milk production and animal health. It includes high-quality grains, minerals, and vitamins to support immunity and digestion.",
    imageQuery: "balanced cattle feed mix grains",
    imageAlt: "Cattle feed mix",
    ratePerKg: 28,
    unit: "kg",
    rating: 4.7,
    benefits: ["Improves milk yield", "Supports immunity", "Balanced nutrition", "Digestive health"],
    nutritionalInfo: [
      { label: "Protein", value: "18-20%" },
      { label: "Fiber", value: "12-14%" },
      { label: "Minerals", value: "Balanced blend" },
    ],
    features: ["Scientifically formulated", "Quality grains", "Vitamin enriched", "Vet approved"],
  },
  {
    slug: "organic-cattle-supplement",
    title: "Organic Cattle Supplement",
    category: "feed",
    description: "Natural additives for digestion and health.",
    detailedDescription:
      "An organic blend of herbs and minerals designed to improve cattle digestion and overall health. These supplements naturally boost immunity, enhance feed efficiency, and support the well-being of your herd.",
    imageQuery: "organic supplement for cattle",
    imageAlt: "Organic supplement",
    ratePerKg: 45,
    unit: "kg",
    rating: 4.6,
    benefits: ["Enhanced digestion", "Natural ingredients", "Immunity boost", "Herbal blend"],
    nutritionalInfo: [
      { label: "Herbal extracts", value: "20%" },
      { label: "Minerals", value: "15%" },
      { label: "Vitamins", value: "Essential blend" },
    ],
    features: ["100% organic", "No chemicals", "Herbal formula", "Vet recommended"],
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByCategory(category: "dairy" | "feed"): Product[] {
  return products.filter((p) => p.category === category)
}
