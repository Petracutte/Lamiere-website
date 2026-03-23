"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import { getFeaturedProducts } from "@/lib/products"
import { Button } from "./ui/button"

export function FeaturedProducts() {
  const products = getFeaturedProducts()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % products.length)
  }, [products.length])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length)
  }, [products.length])

  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4">
            Curated Selection
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light">
            Featured <span className="italic font-semibold">Treasures</span>
          </h2>
        </div>

        {/* Slider */}
        <div 
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {products.map((product) => (
                <div key={product.id} className="w-full flex-shrink-0 px-4">
                  <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Image */}
                    <div className="relative aspect-square bg-muted rounded-2xl overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-background/90 backdrop-blur-sm text-xs tracking-wider uppercase rounded-full">
                          {product.category === "oils" ? "Perfume Oil" : "Designer Bottle"}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="text-center md:text-left">
                      <h3 className="font-serif text-3xl sm:text-4xl font-semibold mb-4">
                        {product.name}
                      </h3>
                      <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                        {product.description}
                      </p>
                      {product.notes.length > 0 && (
                        <div className="mb-6">
                          <p className="text-sm text-muted-foreground mb-2">Fragrance Notes:</p>
                          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                            {product.notes.map((note) => (
                              <span key={note} className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full">
                                {note}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      <p className="font-serif text-3xl text-primary mb-8">
                        ${product.price.toFixed(2)}
                      </p>
                      <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                        <Link href={`/shop/${product.id}`}>
                          View Details
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 p-3 bg-background border border-border rounded-full shadow-lg hover:bg-muted transition-colors"
            aria-label="Previous product"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 p-3 bg-background border border-border rounded-full shadow-lg hover:bg-muted transition-colors"
            aria-label="Next product"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {products.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex 
                    ? "bg-primary w-8" 
                    : "bg-border hover:bg-muted-foreground"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
