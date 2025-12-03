"use client"

import { Hero } from "@/components/hero"
import { ProductGrid } from "@/components/product-grid"
import { ModelShowcase } from "@/components/model-showcase"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { Leva } from "leva"

export default function Home() {
  return (
    <>
      <Hero />
      <ModelShowcase />
      <ProductGrid />
      {/* <About /> */}
      <Contact />
      <Footer />
      <Leva hidden />
    </>
  )
}
