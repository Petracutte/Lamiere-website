"use client"

import { useState, useEffect } from "react"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "The quality of these perfume oils is unmatched. Midnight Rose has become my signature scent.",
    author: "Isabella M.",
    location: "New York, NY"
  },
  {
    quote: "Every bottle is a masterpiece. The Crystal Elegance design takes my breath away every time.",
    author: "Charlotte D.",
    location: "Los Angeles, CA"
  },
  {
    quote: "Finally, a luxury fragrance brand that truly understands sophistication. Exceptional service too!",
    author: "Victoria L.",
    location: "Miami, FL"
  }
]

export function Testimonials() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-24 bg-secondary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Quote className="w-12 h-12 text-primary mx-auto mb-8" />
        
        <div className="relative h-48 sm:h-40">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-500 ${
                index === current 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-4"
              }`}
            >
              <blockquote className="font-serif text-2xl sm:text-3xl font-light italic text-foreground leading-relaxed text-pretty">
                {`"${testimonial.quote}"`}
              </blockquote>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <p className="font-medium text-foreground">
            {testimonials[current].author}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            {testimonials[current].location}
          </p>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === current 
                  ? "bg-primary w-8" 
                  : "bg-border hover:bg-muted-foreground"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
