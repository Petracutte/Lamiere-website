"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "./ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/50 via-background to-accent/30" />
      
      {/* Decorative circles */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Tagline */}
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            The Art of Fragrance
          </p>

          {/* Main heading */}
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-tight text-balance animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150">
            Elegance in
            <br />
            <span className="font-semibold italic">Every Drop</span>
          </h1>

          {/* Description */}
          <p className="mt-8 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
            Discover our exquisite collection of designer perfume oils and luxury bottles, 
            crafted for those who appreciate timeless sophistication.
          </p>

          {/* CTAs */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-500">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-sm tracking-wider uppercase">
              <Link href="/shop">
                Shop Collection
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-foreground/20 hover:bg-foreground/5 px-8 py-6 text-sm tracking-wider uppercase">
              <Link href="/about">
                Our Story
              </Link>
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-foreground/50 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}
