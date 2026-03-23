export interface Product {
  id: string
  name: string
  description: string
  longDescription: string
  price: number
  image: string
  images: string[]
  category: "oils" | "bottles"
  featured: boolean
  notes: string[]
  size: string
}

export const products: Product[] = [
  // Perfume Oils
  {
    id: "midnight-rose",
    name: "Midnight Rose",
    description: "A captivating blend of Bulgarian rose and dark amber",
    longDescription: "Midnight Rose captures the essence of a moonlit garden in full bloom. This enchanting fragrance opens with the intoxicating sweetness of Bulgarian rose, deepened by notes of dark amber and a whisper of oud. The result is a sophisticated, sensual scent that lingers beautifully on the skin.",
    price: 89,
    image: "/images/oil-1.jpg",
    images: ["/images/oil-1.jpg", "/images/oil-1-alt.jpg"],
    category: "oils",
    featured: true,
    notes: ["Bulgarian Rose", "Dark Amber", "Oud", "Musk"],
    size: "30ml"
  },
  {
    id: "golden-saffron",
    name: "Golden Saffron",
    description: "Luxurious saffron meets warm sandalwood",
    longDescription: "Golden Saffron is a tribute to the ancient spice trade routes. This opulent fragrance features the precious golden threads of saffron, warmed by creamy sandalwood and accented with leather and honey. A truly regal scent for those who appreciate the finer things in life.",
    price: 125,
    image: "/images/oil-2.jpg",
    images: ["/images/oil-2.jpg", "/images/oil-2-alt.jpg"],
    category: "oils",
    featured: true,
    notes: ["Saffron", "Sandalwood", "Leather", "Honey"],
    size: "30ml"
  },
  {
    id: "velvet-orchid",
    name: "Velvet Orchid",
    description: "Exotic orchid with creamy vanilla undertones",
    longDescription: "Velvet Orchid is an ode to feminine elegance. This luxurious blend showcases the exotic beauty of rare orchids, wrapped in a velvety embrace of Madagascar vanilla and white musk. Subtle hints of bergamot add a refreshing brightness to this alluring composition.",
    price: 95,
    image: "/images/oil-3.jpg",
    images: ["/images/oil-3.jpg", "/images/oil-3-alt.jpg"],
    category: "oils",
    featured: true,
    notes: ["Orchid", "Madagascar Vanilla", "White Musk", "Bergamot"],
    size: "30ml"
  },
  {
    id: "arabian-nights",
    name: "Arabian Nights",
    description: "Rich oud and exotic spices from the East",
    longDescription: "Arabian Nights transports you to the mystical souks of the Middle East. This intense fragrance features authentic oud wood, enriched with exotic spices like cardamom and cinnamon. Rose absolute and amber create a warm, enveloping finish that lasts for hours.",
    price: 145,
    image: "/images/oil-4.jpg",
    images: ["/images/oil-4.jpg", "/images/oil-4-alt.jpg"],
    category: "oils",
    featured: false,
    notes: ["Oud", "Cardamom", "Cinnamon", "Rose Absolute"],
    size: "30ml"
  },
  {
    id: "white-tea-essence",
    name: "White Tea Essence",
    description: "Delicate white tea with subtle floral hints",
    longDescription: "White Tea Essence is the perfect embodiment of understated luxury. This refined fragrance captures the pure, clean scent of white tea leaves, enhanced by delicate notes of jasmine and lily of the valley. A soft musk base provides lasting comfort throughout the day.",
    price: 75,
    image: "/images/oil-5.jpg",
    images: ["/images/oil-5.jpg", "/images/oil-5-alt.jpg"],
    category: "oils",
    featured: false,
    notes: ["White Tea", "Jasmine", "Lily of the Valley", "Soft Musk"],
    size: "30ml"
  },
  {
    id: "noir-absolue",
    name: "Noir Absolue",
    description: "Intense black vanilla with smoky incense",
    longDescription: "Noir Absolue is for those who embrace the darkness. This bold fragrance combines the sweetness of black vanilla with the mysterious depth of smoky incense. Patchouli and labdanum add an earthy richness, creating a scent that is both seductive and unforgettable.",
    price: 110,
    image: "/images/oil-6.jpg",
    images: ["/images/oil-6.jpg", "/images/oil-6-alt.jpg"],
    category: "oils",
    featured: false,
    notes: ["Black Vanilla", "Smoky Incense", "Patchouli", "Labdanum"],
    size: "30ml"
  },

  // Designer Bottles
  {
    id: "crystal-elegance",
    name: "Crystal Elegance",
    description: "Hand-cut crystal bottle with gold accents",
    longDescription: "The Crystal Elegance bottle is a masterpiece of craftsmanship. Each bottle is hand-cut from the finest crystal and adorned with 24-karat gold accents. The faceted design catches light beautifully, making it a stunning addition to any vanity.",
    price: 250,
    image: "/images/bottle-1.jpg",
    images: ["/images/bottle-1.jpg", "/images/bottle-1-alt.jpg"],
    category: "bottles",
    featured: true,
    notes: [],
    size: "50ml capacity"
  },
  {
    id: "vintage-rose",
    name: "Vintage Rose",
    description: "Art deco inspired design with rose gold details",
    longDescription: "Inspired by the glamour of the Art Deco era, the Vintage Rose bottle features geometric patterns etched into premium glass, finished with rose gold hardware. The vintage atomizer adds a touch of old-world elegance to your fragrance ritual.",
    price: 185,
    image: "/images/bottle-2.jpg",
    images: ["/images/bottle-2.jpg", "/images/bottle-2-alt.jpg"],
    category: "bottles",
    featured: true,
    notes: [],
    size: "50ml capacity"
  },
  {
    id: "noir-collection",
    name: "Noir Collection",
    description: "Matte black glass with silver embellishments",
    longDescription: "The Noir Collection bottle embodies modern sophistication. Crafted from matte black glass with sterling silver embellishments, this sleek design makes a bold statement. The magnetic cap ensures a secure closure while adding to the contemporary aesthetic.",
    price: 165,
    image: "/images/bottle-3.jpg",
    images: ["/images/bottle-3.jpg", "/images/bottle-3-alt.jpg"],
    category: "bottles",
    featured: true,
    notes: [],
    size: "30ml capacity"
  },
  {
    id: "pearl-essence",
    name: "Pearl Essence",
    description: "Iridescent pearl finish with platinum trim",
    longDescription: "The Pearl Essence bottle captures the ethereal beauty of natural pearls. The iridescent finish shimmers with subtle pink and gold undertones, while platinum trim adds a touch of refined luxury. Perfect for housing your most precious fragrances.",
    price: 195,
    image: "/images/bottle-4.jpg",
    images: ["/images/bottle-4.jpg", "/images/bottle-4-alt.jpg"],
    category: "bottles",
    featured: false,
    notes: [],
    size: "50ml capacity"
  },
  {
    id: "oriental-treasure",
    name: "Oriental Treasure",
    description: "Ornate design with intricate gold filigree",
    longDescription: "The Oriental Treasure bottle is a work of art inspired by ancient Eastern craftsmanship. Intricate gold filigree adorns the rich burgundy glass, creating a piece that is as beautiful as it is functional. A true collector's item for fragrance connoisseurs.",
    price: 275,
    image: "/images/bottle-5.jpg",
    images: ["/images/bottle-5.jpg", "/images/bottle-5-alt.jpg"],
    category: "bottles",
    featured: false,
    notes: [],
    size: "30ml capacity"
  },
  {
    id: "minimalist-luxe",
    name: "Minimalist Luxe",
    description: "Clean lines with brushed gold cap",
    longDescription: "The Minimalist Luxe bottle proves that simplicity is the ultimate sophistication. Clean lines and flawless glass are complemented by a heavy brushed gold cap. This understated design lets your fragrance take center stage while adding quiet luxury to your collection.",
    price: 145,
    image: "/images/bottle-6.jpg",
    images: ["/images/bottle-6.jpg", "/images/bottle-6-alt.jpg"],
    category: "bottles",
    featured: false,
    notes: [],
    size: "30ml capacity"
  }
]

export function getProduct(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured)
}

export function getProductsByCategory(category: "oils" | "bottles"): Product[] {
  return products.filter(p => p.category === category)
}
