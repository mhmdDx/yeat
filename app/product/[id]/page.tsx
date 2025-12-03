"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { useState } from "react"
import { ArrowLeft, Check, Heart } from "lucide-react"

import { PRODUCTS } from "@/lib/products"


import * as React from "react"

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params)
  const product = PRODUCTS.find((p) => p.id === id)
  const { addItem } = useCart()
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || "")
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "")
  const [isFavorited, setIsFavorited] = useState(false)
  const [justAdded, setJustAdded] = useState(false)

  if (!product) {
    return (
      <div className="relative z-20 min-h-screen pt-32 pb-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-sentient mb-4">Product not found</h1>
          <Link href="/#products">
            <Button>Back to Shop</Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    addItem({
      id: id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 2000)
  }

  return (
    <div className="relative z-20 min-h-screen pt-32 pb-24">
      <div className="container">
        {/* Breadcrumb */}
        <Link
          href="/#products"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="font-mono text-sm">Back to Collection</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          {/* Product image */}
          <div className="flex items-center justify-center">
            <div
              className="w-full aspect-square bg-secondary rounded-lg border border-border/40 bg-gradient-to-br from-primary/10 to-transparent flex items-center justify-center"
              style={{
                backgroundImage: `url("${product.image}")`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10 rounded-lg" />
            </div>
          </div>

          {/* Product details */}
          <div className="flex flex-col justify-between">
            {/* Header */}
            <div>
              <p className="text-primary/70 font-mono text-xs mb-2 tracking-widest">{product.category}</p>
              <h1 className="font-sentient text-4xl md:text-5xl mb-4">{product.name}</h1>
              <p className="text-foreground/60 text-lg mb-6">{product.fullDescription}</p>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-primary font-sentient text-3xl">${product.price}</span>
                <span className="text-foreground/40 text-sm">+ Tax</span>
              </div>

              {/* Color selection */}
              <div className="mb-6">
                <label className="block text-sm font-mono text-foreground/60 mb-3">Color</label>
                <div className="flex gap-3">
                  {product.colors?.map((color: string) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded border transition-all ${selectedColor === color
                        ? "border-primary bg-primary/10"
                        : "border-border/40 hover:border-primary/50"
                        }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size selection */}
              <div className="mb-8">
                <label className="block text-sm font-mono text-foreground/60 mb-3">Size</label>
                <div className="flex gap-3">
                  {product.sizes?.map((size: string) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded border transition-all ${selectedSize === size
                        ? "border-primary bg-primary/10"
                        : "border-border/40 hover:border-primary/50"
                        }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Add to cart section */}
            <div className="space-y-3">
              <Button className="w-full" onClick={handleAddToCart}>
                {justAdded ? (
                  <span className="flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    Added to Cart
                  </span>
                ) : (
                  "Add to Cart"
                )}
              </Button>
              <button
                onClick={() => setIsFavorited(!isFavorited)}
                className={`w-full py-2 rounded border transition-all ${isFavorited
                  ? "border-primary/50 text-primary bg-primary/10"
                  : "border-border/40 hover:border-primary/50"
                  }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <Heart className={`w-4 h-4 ${isFavorited ? "fill-current" : ""}`} />
                  {isFavorited ? "Saved" : "Save for Later"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Features and specs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          {/* Features */}
          <div>
            <h2 className="font-sentient text-2xl mb-6">Features</h2>
            <ul className="space-y-3">
              {product.features?.map((feature: string, idx: number) => (
                <li key={idx} className="flex gap-3 items-start">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/70">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Specifications */}
          <div>
            <h2 className="font-sentient text-2xl mb-6">Specifications</h2>
            <div className="space-y-3 border-t border-border/40 pt-4">
              {product.specs && Object.entries(product.specs).map(([key, value]: [string, any]) => (
                <div key={key} className="flex justify-between py-3 border-b border-border/40">
                  <span className="text-foreground/60 font-mono text-sm">{key}</span>
                  <span className="font-sentient">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related products CTA */}
        <div className="text-center py-12 border-t border-border/40">
          <h2 className="font-sentient text-2xl mb-6">Explore More</h2>
          <p className="text-foreground/60 mb-6">Discover other styles from our curated collection</p>
          <Link href="/#products">
            <Button variant="outline">View Collection</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
