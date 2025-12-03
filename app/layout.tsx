import type React from "react"
import type { Metadata } from "next"
import { Geist_Mono } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { GL } from "@/components/gl"
import { CartProvider } from "@/lib/cart-context"

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "YEAT - Premium streetwear",
  description: "Discover our curated collection of streetwear",
  generator: "MHmdDx",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geistMono.variable} antialiased`} suppressHydrationWarning>
        {/* Global 3D background */}
        <div className="fixed top-0 left-0 w-full h-full -z-10">
          <GL hovering={false} />
        </div>
        <CartProvider>
          <Header />
          {children}
        </CartProvider>
      </body>
    </html>
  )
}
