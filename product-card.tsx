"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import type { Product } from "@/lib/products"
import { useCart } from "./cart-context"
import { Button } from "./ui/button"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    })
  }

  return (
    <Link 
      href={`/shop/${product.id}`}
      className="group block"
    >
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 bg-background/90 backdrop-blur-sm text-xs tracking-wider uppercase rounded-full">
            {product.category === "oils" ? "Oil" : "Bottle"}
          </span>
        </div>
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors" />
        <Button
          onClick={handleAddToCart}
          size="sm"
          className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <ShoppingBag className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </div>
      <div>
        <h3 className="font-serif text-lg font-semibold group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
          {product.description}
        </p>
        <p className="text-primary font-semibold mt-2">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  )
}
