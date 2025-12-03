"use client"

import { useCallback } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { motion } from "framer-motion"
import { ProductCard } from "./product-card"
import { PRODUCTS } from "@/lib/products"
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animation-variants"

export function ProductGrid() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      slidesToScroll: 1,
    },
    [Autoplay({ delay: 3000, stopOnInteraction: false })]
  )

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <section id="products" className="relative z-20 py-24 md:py-32">
      <div className="container">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
        >
          <div className="mb-6 inline-block px-4 py-2 border border-primary/30 rounded-full">
            <span className="font-mono text-xs text-primary tracking-widest">LATEST DROPS</span>
          </div>
          <h2 className="font-sentient text-4xl md:text-5xl mb-4">
            The <span className="text-primary">YEAT</span> Collection
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Curated pieces that define modern streetwear culture. Quality meets design in every garment.
          </p>
        </motion.div>

        {/* Carousel for sm and md screens */}
        <div className="lg:hidden relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="flex-[0_0_100%] min-w-0 px-3 sm:flex-[0_0_50%]"
                >
                  <ProductCard {...product} />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-10 bg-background/80 backdrop-blur-sm border border-primary/30 rounded-full p-2 hover:bg-primary/10 transition-colors"
            aria-label="Previous product"
          >
            <ChevronLeft className="w-6 h-6 text-primary" />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-10 bg-background/80 backdrop-blur-sm border border-primary/30 rounded-full p-2 hover:bg-primary/10 transition-colors"
            aria-label="Next product"
          >
            <ChevronRight className="w-6 h-6 text-primary" />
          </button>
        </div>

        {/* Grid for lg screens and above */}
        <motion.div
          className="hidden lg:grid grid-cols-4 gap-6 md:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          {PRODUCTS.map((product) => (
            <motion.div key={product.id} variants={staggerItem}>
              <ProductCard {...product} />
            </motion.div>
          ))}
        </motion.div>

        {/* Footer CTA */}
        <motion.div
          className="text-center mt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.8 }}
          variants={fadeInUp}
        >
          <p className="text-foreground/60 mb-6">Want exclusive drops and early access?</p>
          <p className="font-sentient text-xl text-primary">Join the YEAT community for insider updates</p>
        </motion.div>
      </div>
    </section>
  )
}
