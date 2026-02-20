"use client";

import { motion } from "framer-motion";
import { Play, Maximize, Film } from "lucide-react";

export default function Showreel() {
    return (
        <section id="showreel" className="py-32 bg-black relative overflow-hidden">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container px-4 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        <span className="text-[10px] uppercase tracking-widest text-white/60 font-mono font-bold">Live Render Feed</span>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tight text-white">
                        Cinematic <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">Showreel</span>
                    </h2>
                    <p className="text-white/60 max-w-2xl mx-auto text-lg">
                        Pushing the boundaries of Real-Time Rendering, Digital Twins, and Immersive Storytelling.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative aspect-video w-full max-w-5xl mx-auto rounded-xl overflow-hidden group cursor-pointer"
                >
                    {/* Holographic Border Frame */}
                    <div className="absolute inset-0 border border-white/10 rounded-xl z-20 group-hover:border-accent/40 transition-colors duration-500" />

                    {/* Corner Brackets */}
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent/50 rounded-tl-lg z-30" />
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent/50 rounded-tr-lg z-30" />
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent/50 rounded-bl-lg z-30" />
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent/50 rounded-br-lg z-30" />

                    {/* Placeholder for Video */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black z-0">
                        {/* This would be the actual video element */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-30 bg-[url('/grid.svg')] bg-cover" />
                    </div>

                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors z-40 backdrop-blur-[2px] group-hover:backdrop-blur-none">
                        <div className="relative">
                            <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl group-hover:blur-2xl transition-all" />
                            <div className="w-24 h-24 bg-white/5 border border-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform relative z-10 group-hover:border-accent">
                                <Play className="fill-white text-white ml-2" size={32} />
                            </div>
                        </div>
                    </div>

                    {/* Meta Data Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent z-30 flex justify-between items-end">
                        <div className="text-left">
                            <div className="flex items-center gap-2 text-accent font-mono text-xs tracking-widest mb-1">
                                <Film size={12} /> 2024_REEL_FINAL.mp4
                            </div>
                            <div className="text-white/40 text-[10px] font-mono">
                                4K // 60FPS // UNREAL ENGINE 5
                            </div>
                        </div>
                        <Maximize className="text-white/50 hover:text-white transition-colors" size={20} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
