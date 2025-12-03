"use client"

export function About() {
    return (
        <section id="about" className="min-h-screen flex items-center justify-center py-32 relative z-10">
            <div className="container mx-auto px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Minimal Header */}
                    <div className="text-center mb-24">
                        <div className="inline-block">
                            <img
                                src="/logo.png"
                                alt="YEAT"
                                className="h-30 sm:h-40 md:h-48 w-auto mx-auto mb-4 animate-spin"
                                style={{ animationDuration: '10s' }}
                            />
                            <div className="flex items-center gap-4 justify-center">
                                <div className="h-[1px] w-16 bg-white/40"></div>
                                <p className="font-mono text-xs uppercase tracking-[0.3em] text-foreground/50">
                                    Premium Streetwear
                                </p>
                                <div className="h-[1px] w-16 bg-white/40"></div>
                            </div>
                        </div>
                    </div>

                    {/* Feature Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-24">
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 mx-auto mb-6 border border-white/20 flex items-center justify-center">
                                <div className="w-8 h-8 border border-white/40"></div>
                            </div>
                            <h3 className="font-mono text-sm uppercase tracking-widest text-white">
                                Crafted
                            </h3>
                            <p className="font-mono text-xs text-foreground/50 leading-relaxed max-w-[200px] mx-auto">
                                Exceptional quality in every detail
                            </p>
                        </div>

                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 mx-auto mb-6 border border-white/20 flex items-center justify-center">
                                <div className="w-8 h-8 border border-white/40 rotate-45"></div>
                            </div>
                            <h3 className="font-mono text-sm uppercase tracking-widest text-white">
                                Limited
                            </h3>
                            <p className="font-mono text-xs text-foreground/50 leading-relaxed max-w-[200px] mx-auto">
                                Exclusive releases for the few
                            </p>
                        </div>

                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 mx-auto mb-6 border border-white/20 flex items-center justify-center">
                                <div className="w-8 h-8 border border-white/40 rounded-full"></div>
                            </div>
                            <h3 className="font-mono text-sm uppercase tracking-widest text-white">
                                Timeless
                            </h3>
                            <p className="font-mono text-xs text-foreground/50 leading-relaxed max-w-[200px] mx-auto">
                                Beyond trends and seasons
                            </p>
                        </div>
                    </div>

                    {/* Statement */}
                </div>
            </div>
        </section>
    )
}
