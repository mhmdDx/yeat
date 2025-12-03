
"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import { MobileMenu } from "./mobile-menu"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { slideDown } from "@/lib/animation-variants"

export const Header = () => {
  const { items } = useCart()
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="fixed z-50 pt-4 md:pt-6 top-0 left-0 w-full ">
      <motion.header
        className="flex items-center justify-between container glass-lg mx-auto px-6 py-4 bg-black"
        initial="hidden"
        animate="visible"
        variants={slideDown}
      >
        {/* Navigation Links - Left Side */}
        <nav className="flex max-lg:hidden items-center gap-x-10">
          {["Shop", "Collections", "About", "Contact"].map((item) => (
            <Link
              className="uppercase inline-block font-mono text-xs text-foreground/60 hover:text-foreground duration-150 transition-colors ease-out"
              href={`#${item.toLowerCase()}`}
              key={item}
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* Logo - Center */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <video
            src="/roon.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="h-12 w-auto object-contain pointer-events-none"
          />
        </Link>

        {/* Cart Icon - Mobile/Tablet (sm/md screens) - Left Side */}
        <Link href="/cart" className="relative glass-sm px-3 py-2 glass-hover lg:hidden">
          <ShoppingCart className="w-5 h-5 text-foreground/60 hover:text-foreground transition-colors" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-white text-black w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold">
              {cartCount}
            </span>
          )}
        </Link>

        {/* Account & Cart - Right Side (Desktop) */}
        <div className="flex items-center gap-6 max-lg:hidden">
          <Link
            className="uppercase transition-colors ease-out duration-150 font-mono text-xs text-foreground/60 hover:text-foreground"
            href="/#account"
          >
            Account
          </Link>
          <Link href="/cart" className="relative glass-sm px-3 py-2 glass-hover">
            <ShoppingCart className="w-5 h-5 text-foreground/60 hover:text-foreground transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-black w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Menu - Right Side */}
        <MobileMenu />
      </motion.header>
    </div>
  )
}
