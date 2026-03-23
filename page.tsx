import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Our Story | Lumière Parfums",
  description: "Discover the passion and artistry behind Lumière Parfums. Learn about our commitment to creating exquisite fragrances and luxury bottles.",
}

export default function AboutPage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="relative py-24 bg-secondary overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/30 rounded-l-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4">
              Our Story
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-tight">
              The Art of
              <br />
              <span className="italic font-semibold">Timeless Elegance</span>
            </h1>
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-2xl">
              At Lumière Parfums, we believe that fragrance is more than just a scent—it is 
              an expression of identity, a memory captured in a bottle, and an invisible 
              accessory that completes every moment.
            </p>
          </div>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/images/about-founder.jpg"
                alt="Lumière Parfums Founder"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4">
                Our Beginning
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light mb-8">
                Born from a <span className="italic font-semibold">Passion</span>
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Lumière Parfums was founded in 2018 by perfume enthusiast and collector 
                  Amélie Laurent, whose lifelong fascination with fragrance began in her 
                  grandmother&apos;s perfume atelier in Grasse, France—the perfume capital of the world.
                </p>
                <p>
                  Growing up surrounded by rare essences and watching master perfumers at work, 
                  Amélie developed an intimate understanding of how scent can evoke emotion, 
                  transport us through time, and become an integral part of who we are.
                </p>
                <p>
                  Today, Lumière Parfums carries forward this legacy, bringing the artistry 
                  of fine fragrance to discerning collectors around the world. Each of our 
                  perfume oils is crafted using the same traditional methods Amélie learned 
                  as a child, combined with the finest ingredients sourced from the world&apos;s 
                  most prestigious suppliers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4">
              Our Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light">
              Crafted with <span className="italic font-semibold">Intention</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-secondary rounded-full flex items-center justify-center">
                <span className="font-serif text-2xl text-primary">01</span>
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">
                Uncompromising Quality
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We source only the finest raw materials, from Bulgarian rose to Indian 
                sandalwood, ensuring each fragrance meets our exacting standards of excellence.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-secondary rounded-full flex items-center justify-center">
                <span className="font-serif text-2xl text-primary">02</span>
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">
                Artisanal Craftsmanship
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Every perfume oil is hand-blended in small batches, allowing our perfumers 
                to maintain the highest level of quality and attention to detail in each bottle.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-secondary rounded-full flex items-center justify-center">
                <span className="font-serif text-2xl text-primary">03</span>
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">
                Sustainable Luxury
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We believe luxury and responsibility go hand in hand. Our bottles are 
                designed to be refilled and cherished for generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Collection */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-sm tracking-[0.3em] uppercase text-primary mb-4">
                The Collection
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light mb-8">
                Two Worlds, One <span className="italic font-semibold">Vision</span>
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Our collection is divided into two distinct but complementary lines: 
                  our signature Perfume Oils and our Designer Bottles collection.
                </p>
                <p>
                  Our perfume oils are concentrated masterpieces, designed to sit close 
                  to the skin and evolve throughout the day. Without the alcohol of 
                  traditional perfumes, they offer a more intimate, personal fragrance 
                  experience that lasts from morning to night.
                </p>
                <p>
                  Our designer bottles are works of art in their own right—hand-crafted 
                  vessels created in partnership with renowned glass artisans and jewelers. 
                  Each piece is designed not just to hold your precious fragrances, but to 
                  serve as a beautiful object that brings joy every time you reach for it.
                </p>
              </div>
              <Button asChild className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/shop">
                  Explore the Collection
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden order-1 lg:order-2">
              <Image
                src="/images/about-collection.jpg"
                alt="Lumière Parfums Collection"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-24 bg-foreground text-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl font-light italic leading-relaxed">
            {`"A fragrance is like a signature—invisible, yet unforgettable. 
            It is the final touch that transforms a moment into a memory."`}
          </blockquote>
          <p className="mt-8 text-primary font-medium">Amélie Laurent</p>
          <p className="text-sm text-background/60">Founder, Lumière Parfums</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-light mb-6">
            Begin Your <span className="italic font-semibold">Journey</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-10">
            Discover the perfect fragrance for your unique story. 
            Explore our collection and find your signature scent.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/shop">
                Shop Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">
                Contact Us
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
