"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

export function ModelShowcase() {
    const [scrollY, setScrollY] = useState(0)
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const handleScroll = () => {
            if (sectionRef.current) {
                const rect = sectionRef.current.getBoundingClientRect()
                const scrollProgress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / window.innerHeight))
                setScrollY(scrollProgress)
            }
        }

        window.addEventListener("scroll", handleScroll)
        handleScroll()
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <section ref={sectionRef} className="relative z-20 py-24 md:py-32 overflow-hidden">
            <div className="container">
                {/* Section header */}
                <div className="text-center mb-16">
                    <div className="mb-6 inline-block">
                        <span className="font-mono text-xs text-primary tracking-widest">
                            [ STREET CULTURE ]
                        </span>
                    </div>
                    <h2 className="font-sentient text-4xl md:text-6xl mb-4">
                        Worn by the <span className="text-primary italic">Bold</span>
                    </h2>
                </div>

                {/* Bento-style grid layout */}
                <div className="relative max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left side - Large image with overlay text */}
                        <div
                            className="group relative overflow-hidden glass-lg rounded-2xl h-[600px] transition-all duration-700"
                            style={{
                                transform: `translateY(${(1 - scrollY) * 30}px)`,
                                opacity: scrollY
                            }}
                        >
                            <Image
                                src="/images/s1.png"
                                alt="Model wearing YEAT collection"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />

                            {/* Dark gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                            {/* Animated corner brackets */}
                            <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-primary/50 transition-all duration-500 group-hover:w-20 group-hover:h-20 group-hover:border-primary" />
                            <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-primary/50 transition-all duration-500 group-hover:w-20 group-hover:h-20 group-hover:border-primary" />

                            {/* Text content at bottom */}
                            <div className="absolute bottom-0 left-0 right-0 p-8 transform transition-all duration-500 group-hover:translate-y-0 translate-y-2">
                                <div className="flex items-end justify-between">
                                    <div>
                                        <p className="font-mono text-xs text-primary/80 tracking-widest mb-2">COLLECTION 01</p>
                                        <h3 className="font-sentient text-4xl text-white mb-2">Urban</h3>
                                        <h3 className="font-sentient text-4xl text-primary mb-4">Essentials</h3>
                                        <p className="text-white/60 text-sm max-w-xs">
                                            Timeless pieces that define modern streetwear aesthetics
                                        </p>
                                    </div>
                                    <div className="w-12 h-12 rounded-full border-2 border-primary/50 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all duration-300">
                                        <span className="text-primary text-xl">→</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right side - Stacked layout */}
                        <div className="flex flex-col gap-6">
                            {/* Top card - Image */}
                            <div
                                className="group relative overflow-hidden glass-lg rounded-2xl h-[350px] transition-all duration-700 delay-100"
                                style={{
                                    transform: `translateY(${(1 - scrollY) * 40}px)`,
                                    opacity: scrollY
                                }}
                            >
                                <Image
                                    src="/images/s2.png"
                                    alt="Model showcasing YEAT streetwear"
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />

                                {/* Dark gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                {/* Animated corner brackets */}
                                <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-primary/50 transition-all duration-500 group-hover:w-16 group-hover:h-16 group-hover:border-primary" />
                                <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-primary/50 transition-all duration-500 group-hover:w-16 group-hover:h-16 group-hover:border-primary" />

                                {/* Text overlay */}
                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <p className="font-mono text-xs text-primary/80 tracking-widest mb-2">COLLECTION 02</p>
                                    <h3 className="font-sentient text-3xl text-white mb-1">Statement</h3>
                                    <h3 className="font-sentient text-3xl text-primary">Pieces</h3>
                                </div>
                            </div>

                            {/* Bottom card - Info panel */}
                            <div
                                className="glass-lg rounded-2xl h-[234px] p-8 flex flex-col justify-between transition-all duration-700 delay-200 group hover:bg-white/5"
                                style={{
                                    transform: `translateY(${(1 - scrollY) * 50}px)`,
                                    opacity: scrollY
                                }}
                            >
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-1 h-12 bg-primary" />
                                        <div>
                                            <p className="font-mono text-xs text-primary/80 tracking-widest">FEATURED</p>
                                            <h4 className="font-sentient text-2xl text-white">The Movement</h4>
                                        </div>
                                    </div>
                                    <p className="text-foreground/60 text-sm leading-relaxed">
                                        Experience the fusion of comfort and style. Each piece tells a story of urban culture and modern design.
                                    </p>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                    <span className="font-mono text-xs text-foreground/40 tracking-widest">EXPLORE MORE</span>
                                    <div className="flex gap-2">
                                        <div className="w-2 h-2 rounded-full bg-primary" />
                                        <div className="w-2 h-2 rounded-full bg-primary/50" />
                                        <div className="w-2 h-2 rounded-full bg-primary/20" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating decorative elements */}
                    <div
                        className="absolute -top-10 right-10 w-32 h-32 border border-primary/10 rounded-full pointer-events-none hidden lg:block"
                        style={{ transform: `rotate(${scrollY * 180}deg)` }}
                    />
                    <div
                        className="absolute -bottom-10 left-10 w-24 h-24 border border-primary/10 pointer-events-none hidden lg:block"
                        style={{ transform: `rotate(${-scrollY * 180}deg)` }}
                    />
                </div>

                {/* Bottom tagline */}
                <div
                    className="text-center mt-20 transition-all duration-1000"
                    style={{
                        opacity: scrollY,
                        transform: `translateY(${(1 - scrollY) * 20}px)`
                    }}
                >
                    <div className="inline-flex items-center gap-3">
                        <div className="w-8 h-px bg-gradient-to-r from-transparent to-primary/50" />
                        <p className="font-mono text-xs text-foreground/60 tracking-widest">
                            DEFINING STREETWEAR CULTURE
                        </p>
                        <div className="w-8 h-px bg-gradient-to-l from-transparent to-primary/50" />
                    </div>
                </div>
            </div>
        </section>
    )
}
