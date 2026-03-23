import Link from "next/link"
import { Instagram, Facebook, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h2 className="font-serif text-2xl font-semibold mb-4">Lumière</h2>
            <p className="text-background/70 text-sm leading-relaxed">
              Crafting exquisite fragrances for those who appreciate the art of scent. 
              Each perfume tells a story of elegance and sophistication.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-3">
              <Link href="/shop" className="text-sm text-background/70 hover:text-background transition-colors">
                Shop All
              </Link>
              <Link href="/shop?category=oils" className="text-sm text-background/70 hover:text-background transition-colors">
                Perfume Oils
              </Link>
              <Link href="/shop?category=bottles" className="text-sm text-background/70 hover:text-background transition-colors">
                Designer Bottles
              </Link>
              <Link href="/about" className="text-sm text-background/70 hover:text-background transition-colors">
                Our Story
              </Link>
            </nav>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4">
              Customer Care
            </h3>
            <nav className="flex flex-col gap-3">
              <Link href="/contact" className="text-sm text-background/70 hover:text-background transition-colors">
                Contact Us
              </Link>
              <Link href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                Shipping Info
              </Link>
              <Link href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                Returns & Exchanges
              </Link>
              <Link href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                FAQs
              </Link>
            </nav>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4">
              Connect With Us
            </h3>
            <div className="flex gap-4 mb-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-background/30 rounded-full hover:bg-background/10 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-background/30 rounded-full hover:bg-background/10 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-background/30 rounded-full hover:bg-background/10 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-background/70">
              Subscribe to our newsletter for exclusive offers and fragrance tips.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/20">
          <p className="text-center text-sm text-background/60">
            &copy; {new Date().getFullYear()} Lumière Parfums. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
