"use client"

import Link from "next/link"
import Image from "next/image"
import { Instagram } from "lucide-react"
import { motion } from "framer-motion"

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

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="relative z-10 border-t border-white/10">
            <div className="container mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Section */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="inline-block mb-6">
                            <Image
                                src="/logo.png"
                                alt="YEAT"
                                width={100}
                                height={100}
                                className="h-16 w-auto object-contain pointer-events-none"
                            />
                        </Link>
                        <p className="text-foreground/60 font-mono text-sm mb-6 max-w-md leading-relaxed">
                            Premium streetwear designed for those who own their narrative.
                            Defining modern style culture, one piece at a time.
                        </p>
                        <div className="flex items-center gap-4">
                            <Link
                                href="https://ig.me/m/madebyYEAT"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass-sm p-3 hover:bg-primary/10 transition-colors group"
                            >
                                <Instagram className="w-5 h-5 text-foreground/60 group-hover:text-primary transition-colors" />
                            </Link>
                            <Link
                                href="https://www.tiktok.com/@madebyYEAT"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass-sm p-3 hover:bg-primary/10 transition-colors group"
                            >
                                <TikTokIcon className="w-5 h-5 text-foreground/60 group-hover:text-primary transition-colors" />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-mono text-xs uppercase text-foreground/60 tracking-widest mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            {["Shop", "Collections", "About", "Contact"].map((item) => (
                                <li key={item}>
                                    <Link
                                        href={`#${item.toLowerCase()}`}
                                        className="text-foreground/60 hover:text-primary transition-colors font-mono text-sm"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-mono text-xs uppercase text-foreground/60 tracking-widest mb-6">Support</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/#faq" className="text-foreground/60 hover:text-primary transition-colors font-mono text-sm">
                                    FAQ
                                </Link>
                            </li>
                            <li>
                                <Link href="/#shipping" className="text-foreground/60 hover:text-primary transition-colors font-mono text-sm">
                                    Shipping
                                </Link>
                            </li>
                            <li>
                                <Link href="/#returns" className="text-foreground/60 hover:text-primary transition-colors font-mono text-sm">
                                    Returns
                                </Link>
                            </li>
                            <li>
                                <Link href="/#privacy" className="text-foreground/60 hover:text-primary transition-colors font-mono text-sm">
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="font-mono text-xs text-foreground/60">
                            © {currentYear} YEAT. All rights reserved.
                        </p>
                        <p className="font-mono text-xs text-foreground/60">
                            Crafted with <span >passion</span> With <span className="text-primary">MHmdDx</span>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
