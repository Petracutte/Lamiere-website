import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function Categories() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4">
            Explore Our Collections
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light">
            Shop by <span className="italic font-semibold">Category</span>
          </h2>
        </div>

        {/* Categories grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Perfume Oils */}
          <Link href="/shop?category=oils" className="group relative aspect-[4/5] rounded-2xl overflow-hidden">
            <Image
              src="/images/category-oils.jpg"
              alt="Perfume Oils Collection"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="text-background/80 text-sm tracking-wider uppercase mb-2">
                6 Products
              </p>
              <h3 className="text-background font-serif text-3xl sm:text-4xl font-semibold mb-4">
                Perfume Oils
              </h3>
              <p className="text-background/80 text-sm leading-relaxed mb-6 max-w-sm">
                Discover our collection of concentrated perfume oils, crafted with the finest ingredients 
                for long-lasting, intimate fragrance experiences.
              </p>
              <div className="flex items-center text-background text-sm font-medium tracking-wider uppercase group-hover:gap-4 gap-2 transition-all">
                Shop Collection
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>

          {/* Designer Bottles */}
          <Link href="/shop?category=bottles" className="group relative aspect-[4/5] rounded-2xl overflow-hidden">
            <Image
              src="/images/category-bottles.jpg"
              alt="Designer Bottles Collection"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="text-background/80 text-sm tracking-wider uppercase mb-2">
                6 Products
              </p>
              <h3 className="text-background font-serif text-3xl sm:text-4xl font-semibold mb-4">
                Designer Bottles
              </h3>
              <p className="text-background/80 text-sm leading-relaxed mb-6 max-w-sm">
                Elevate your fragrance collection with our stunning designer bottles, 
                each a work of art in crystal, glass, and precious metals.
              </p>
              <div className="flex items-center text-background text-sm font-medium tracking-wider uppercase group-hover:gap-4 gap-2 transition-all">
                Shop Collection
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
