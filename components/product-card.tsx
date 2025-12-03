"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "./ui/button"
import { useCart } from "@/lib/cart-context"
import { Plus } from "lucide-react"

interface ProductCardProps {
  id: string
  name: string
  price: number
  image: string
  category: string
  description: string
}

export function ProductCard({ id, name, price, image, category, description }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const { addItem } = useCart()
  const [justAdded, setJustAdded] = useState(false)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      id,
      name,
      price,
      image,
    })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 2000)
  }

  return (
    <Link href={`/product/${id}`}>
      <motion.div
        className="group cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
      >
        <div className="relative bg-transparent overflow-hidden glass-lg mb-4 aspect-square bg-gradient-to-br from-white/10 to-white/5 hover:from-white/15 hover:to-white/10 transition-all duration-300 border-white/20">
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              backgroundImage: `url("${image}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
          </div>
        </div>

        <div className="glass-sm p-4 space-y-2 glass-hover">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs text-foreground/60 font-mono mb-1">{category}</p>
              <h3 className="font-sentient text-lg leading-tight group-hover:text-white transition-colors">{name}</h3>
            </div>
          </div>
          <p className="text-sm text-foreground/50 line-clamp-2">{description}</p>
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <span className="font-sentient text-white text-lg">${price.toLocaleString()}</span>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button
                variant="ghost"
                size="sm"
                className={`text-xs transition-colors glass-sm px-2 py-1 ${justAdded ? "text-white" : "hover:text-white"}`}
                onClick={handleAddToCart}
              >
                {justAdded ? "✓ Added" : <Plus className="w-4 h-4" />}
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
