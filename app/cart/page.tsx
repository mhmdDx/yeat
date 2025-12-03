"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { Minus, Plus, Trash2, ArrowLeft } from "lucide-react"

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart()

  return (
    <div className="relative z-20 min-h-screen pt-32 pb-24">
      <div className="container max-w-4xl">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-mono text-sm">Back to Shop</span>
          </Link>
          <h1 className="font-sentient text-4xl md:text-5xl">Your Cart</h1>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-foreground/60 mb-6">Your cart is empty</p>
            <Link href="/#products">
              <Button>Continue Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-6 border border-border/40 rounded-lg hover:border-primary/30 transition-colors"
                >
                  {/* Product image */}
                  <div className="w-24 h-24 bg-secondary rounded-lg border border-border/40 flex-shrink-0">
                    <div
                      className="w-full h-full bg-gradient-to-br from-primary/10 to-transparent"
                      style={{
                        backgroundImage: `url("${item.image}")`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                  </div>

                  {/* Product details */}
                  <div className="flex-1">
                    <h3 className="font-sentient text-lg mb-1">{item.name}</h3>
                    <p className="text-primary font-semibold mb-4">${item.price.toLocaleString()}</p>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 rounded hover:bg-secondary transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-mono">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 rounded hover:bg-secondary transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto p-1 rounded hover:bg-secondary hover:text-primary transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Item total */}
                  <div className="text-right">
                    <p className="text-sm text-foreground/60 mb-2">Subtotal</p>
                    <p className="font-sentient text-lg">${(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 p-6 border border-border/40 rounded-lg space-y-6">
                <div>
                  <h2 className="font-sentient text-xl mb-4">Order Summary</h2>
                </div>

                <div className="space-y-3 border-t border-border/40 pt-4">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>${total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span className="text-primary">Free</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax</span>
                    <span>${(total * 0.1).toFixed(2)}</span>
                  </div>
                </div>

                <div className="border-t border-border/40 pt-4 flex justify-between font-sentient text-lg">
                  <span>Total</span>
                  <span className="text-primary">
                    ${(total * 1.1).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/80 transition-colors ">Proceed to Checkout</Button>

                <button
                  onClick={clearCart}
                  className="w-full py-2 text-sm font-mono text-foreground/60 hover:text-primary transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
