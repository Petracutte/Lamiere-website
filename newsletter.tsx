"use client"

import { useState } from "react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { ArrowRight, Check } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail("")
    }
  }

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-foreground text-background rounded-3xl p-12 md:p-16 text-center">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4">
            Stay Connected
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light mb-6">
            Join the <span className="italic font-semibold">Lumière</span> Family
          </h2>
          <p className="text-background/70 max-w-xl mx-auto mb-10">
            Subscribe to receive exclusive offers, fragrance tips, and be the first to know 
            about our newest arrivals.
          </p>

          {submitted ? (
            <div className="flex items-center justify-center gap-3 text-primary">
              <Check className="w-5 h-5" />
              <span className="text-lg">Thank you for subscribing!</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-background/10 border-background/30 text-background placeholder:text-background/50 focus:border-primary"
              />
              <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground shrink-0">
                Subscribe
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
