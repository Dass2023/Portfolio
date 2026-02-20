"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Play, ExternalLink, Cpu, Layers, Calendar, User } from "lucide-react";
import Image from "next/image";

// Helper for 'gradient' placeholders
function getGradient(id: string) {
    const map: any = {
        "ecoverse-digital-twin": "from-blue-900 to-black",
        "cyber-configurator": "from-emerald-900 to-black",
        "neon-racer": "from-orange-900 to-black",
        "archviz-vr": "from-purple-900 to-black",
    };
    return map[id] || "from-gray-900 to-black";
}

export default function ProjectDetailClient({ project }: { project: any }) {
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);

    return (
        <main className="min-h-screen bg-black text-white selection:bg-accent selection:text-black">

            {/* 1. CINEMATIC HERO */}
            <section className="relative h-[80vh] w-full overflow-hidden flex items-end pb-20">
                {/* Background (Video or Gradient) */}
                <div className={`absolute inset-0 bg-gradient-to-br ${getGradient(project.id)}`}>
                    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
                </div>

                {/* Dark Gradient Overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                <div className="container relative z-10 px-4">
                    <Link href="/#work" className="inline-flex items-center gap-2 text-white/50 hover:text-white mb-6 transition-colors uppercase tracking-widest text-xs font-bold">
                        <ArrowLeft size={16} /> Back to Projects
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-accent font-mono text-sm tracking-widest uppercase mb-4 block">
                            /// {project.category}
                        </span>
                        <h1 className="text-4xl md:text-7xl font-bold leading-tight mb-6">
                            {project.title}
                        </h1>
                    </motion.div>
                </div>
            </section>

            {/* 2. PROJECT STATS (Glassmorphism) */}
            <section className="border-b border-white/10 bg-white/5 backdrop-blur-md sticky top-0 z-40">
                <div className="container px-4 py-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
                        <div>
                            <span className="text-white/40 block mb-1 flex items-center gap-2"><User size={14} /> Role</span>
                            <span className="font-bold text-white">{project.role}</span>
                        </div>
                        <div>
                            <span className="text-white/40 block mb-1 flex items-center gap-2"><Calendar size={14} /> Year</span>
                            <span className="font-bold text-white">{project.year}</span>
                        </div>
                        <div>
                            <span className="text-white/40 block mb-1 flex items-center gap-2"><Layers size={14} /> Client</span>
                            <span className="font-bold text-white">{project.client}</span>
                        </div>
                        <div>
                            <span className="text-white/40 block mb-1 flex items-center gap-2"><Cpu size={14} /> Tech Stack</span>
                            <span className="font-bold text-white truncate">{project.tools.join(" • ")}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. CASE STUDY CONTENT */}
            <section className="py-24 container px-4 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-1 gap-16"
                >
                    {/* Description */}
                    <div className="space-y-8">
                        <h2 className="text-3xl font-bold uppercase tracking-wide decoration-accent underline underline-offset-8">
                            The Challenge & Solution
                        </h2>
                        <p className="text-xl md:text-2xl leading-relaxed text-white/80 font-light">
                            {project.fullDesc}
                        </p>
                        <p className="text-white/60 leading-relaxed">
                            We leveraged {project.tools[0]} to achieve real-time performance.
                            The pipeline required custom shaders and optimized geometry to ensure
                            smooth playback across all target devices.
                        </p>
                    </div>

                    {/* Main Video Embed */}
                    <div className="relative aspect-video bg-white/5 rounded-2xl overflow-hidden border border-white/10 group cursor-pointer" onClick={() => setIsVideoPlaying(true)}>
                        {!isVideoPlaying ? (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-20 h-20 bg-accent/20 backdrop-blur rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Play className="fill-accent text-accent ml-1" size={32} />
                                </div>
                                <span className="absolute bottom-4 text-xs font-mono text-white/50">CLICK TO PLAY DEEP DIVE</span>
                            </div>
                        ) : (
                            <iframe
                                className="w-full h-full"
                                src={`${project.videoUrl}?autoplay=1`}
                                title="Project Video"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        )}
                    </div>
                </motion.div>
            </section>

            {/* 4. GALLERY GRID */}
            <section className="py-12 bg-white/5">
                <div className="container px-4">
                    <h3 className="text-2xl font-bold mb-8 uppercase text-white/50">Process Gallery</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Mock Grids since we lack images, using colored blocks */}
                        <div className="aspect-[4/3] bg-gradient-to-tr from-white/5 to-white/10 rounded-xl border border-white/10" />
                        <div className="aspect-[4/3] bg-gradient-to-bl from-white/10 to-white/5 rounded-xl border border-white/10" />
                    </div>
                </div>
            </section>

            {/* 5. NEXT PROJECT FOOTER */}
            <Link href="/#work" className="block py-20 bg-accent hover:bg-white transition-colors text-center group relative overflow-hidden">
                <div className="relative z-10">
                    <span className="text-black/50 font-bold tracking-widest uppercase text-sm mb-2 block">Next</span>
                    <h2 className="text-4xl md:text-6xl font-black text-black uppercase group-hover:tracking-widest transition-all">
                        View All Projects <ExternalLink className="inline mb-4" size={40} />
                    </h2>
                </div>
            </Link>

        </main>
    );
}
