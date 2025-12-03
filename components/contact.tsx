"use client"

import { Instagram, Mail, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animation-variants"

// TikTok Icon Component
const TikTokIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
)

export function Contact() {
    return (
        <section id="contact" className="min-h-screen flex items-center justify-center py-32 relative z-10">
            <div className="container mx-auto px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Section Title */}
                    <motion.div
                        className="text-center mb-20"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={fadeInUp}
                    >
                        <div className="mb-6 inline-block px-4 py-2 border border-primary/30 rounded-full">
                            <span className="font-mono text-xs text-primary tracking-widest">CONNECT WITH US</span>
                        </div>
                        <h2 className="text-5xl sm:text-6xl md:text-7xl font-sentient mb-6">
                            Let's <span className="text-primary">Connect</span>
                        </h2>
                        <p className="font-mono text-base text-foreground/60 max-w-2xl mx-auto">
                            Join our community for exclusive drops, behind-the-scenes content, and style inspiration
                        </p>
                    </motion.div>

                    {/* Social Media Grid */}
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={staggerContainer}
                    >
                        {/* Instagram Card */}
                        <motion.div variants={staggerItem}>
                            <Link
                                href="https://ig.me/m/madebyYEAT"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group block h-full"
                            >
                                <motion.div
                                    className="relative glass-lg p-8 glass-hover h-full overflow-hidden"
                                    whileHover={{ y: -8 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {/* Gradient overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    <div className="relative flex items-start justify-between mb-6">
                                        <div className="p-3 glass-sm rounded-xl">
                                            <Instagram className="w-8 h-8 text-primary" />
                                        </div>
                                        <ArrowUpRight className="w-5 h-5 text-foreground/40 group-hover:text-primary transition-colors" />
                                    </div>

                                    <div className="relative">
                                        <p className="font-mono text-xs uppercase text-foreground/60 mb-2 tracking-wider">Instagram</p>
                                        <h3 className="font-sentient text-2xl mb-3 group-hover:text-white transition-colors">@madebyYEAT</h3>
                                        <p className="text-sm text-foreground/50 leading-relaxed">
                                            Daily style inspiration, product drops, and exclusive behind-the-scenes content
                                        </p>
                                    </div>
                                </motion.div>
                            </Link>
                        </motion.div>

                        {/* TikTok Card */}
                        <motion.div variants={staggerItem}>
                            <Link
                                href="https://www.tiktok.com/@madebyYEAT"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group block h-full"
                            >
                                <motion.div
                                    className="relative glass-lg p-8 glass-hover h-full overflow-hidden"
                                    whileHover={{ y: -8 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {/* Gradient overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    <div className="relative flex items-start justify-between mb-6">
                                        <div className="p-3 glass-sm rounded-xl">
                                            <TikTokIcon className="w-8 h-8 text-primary" />
                                        </div>
                                        <ArrowUpRight className="w-5 h-5 text-foreground/40 group-hover:text-primary transition-colors" />
                                    </div>

                                    <div className="relative">
                                        <p className="font-mono text-xs uppercase text-foreground/60 mb-2 tracking-wider">TikTok</p>
                                        <h3 className="font-sentient text-2xl mb-3 group-hover:text-white transition-colors">@madebyYEAT</h3>
                                        <p className="text-sm text-foreground/50 leading-relaxed">
                                            Trending styles, outfit ideas, and the latest streetwear culture
                                        </p>
                                    </div>
                                </motion.div>
                            </Link>
                        </motion.div>
                    </motion.div>

                    {/* Contact Info Card */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.8 }}
                        variants={fadeInUp}
                    >
                        <div className="glass-lg p-10 text-center relative overflow-hidden">
                            {/* Decorative gradient */}
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />

                            <div className="relative">
                                <div className="inline-flex items-center justify-center p-4 glass-sm rounded-full mb-6">
                                    <Mail className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="font-mono text-sm uppercase text-foreground/60 mb-4 tracking-widest">Business Inquiries</h3>
                                <a
                                    href="mailto:contact@yeat.com"
                                    className="font-sentient text-2xl md:text-3xl mb-4 inline-block hover:text-primary transition-colors"
                                >
                                    contact@yeat.com
                                </a>
                                <p className="font-mono text-xs text-foreground/60 mt-4">
                                    We typically respond within 24-48 hours
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
