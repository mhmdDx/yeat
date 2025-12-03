"use client"

import Link from "next/link"
import { Button } from "./ui/button"
import { useState } from "react"
import { motion } from "framer-motion"
import { fadeInUp } from "@/lib/animation-variants"

export function Hero() {
  const [hovering, setHovering] = useState(false)

  return (
    <div className="flex flex-col h-svh justify-between relative z-10">
      {/* Hero content */}
      <div className="pb-16 mt-auto text-center">

        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl font-sentient leading-tight"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          Define Your <br />
          <span className="text-white">Style</span> <i className="font-light">Movement</i>
        </motion.h1>
        <motion.p
          className="font-mono text-sm sm:text-base text-foreground/60 text-balance mt-8 max-w-[500px] mx-auto"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ delay: 0.2 }}
        >
          Premium streetwear designed for those who own their narrative
        </motion.p>

        <Link className="contents max-sm:hidden" href="#products">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              className="mt-14 glow-primary text-white bg-transparent hover:bg-primary/80 transition-colors"
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
            >
              [Explore Collection]
            </Button>
          </motion.div>
        </Link>
        <Link className="contents sm:hidden" href="#products">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ delay: 0.4 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="sm"
              className="mt-14 glow-primary  text-white bg-transparent"
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
            >
              [Explore Collection]
            </Button>
          </motion.div>
        </Link>
      </div>
    </div>
  )
}
