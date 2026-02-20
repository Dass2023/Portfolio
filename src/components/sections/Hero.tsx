"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";

import { ErrorBoundary } from "../ui/ErrorBoundary";

const HeroBackground = dynamic(() => import("../3d/HeroBackgroundV2"), { ssr: false });

export default function Hero() {
    return (
        <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
            {/* 3D Background */}
            {/* 3D Background - z-0 to sit behind text */}
            <div className="absolute inset-0 z-0">
                <HeroBackground />
            </div>

            {/* Text Content - z-10 to sit ON TOP */}
            <div className="container relative z-10 text-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex flex-col items-center"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="mb-6 relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-accent/50 shadow-[0_0_30px_rgba(0,240,255,0.3)]"
                    >
                        <Image
                            src="/profile.jpg"
                            alt="Arockiadass D"
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover"
                            priority
                        />
                    </motion.div>

                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-accent text-sm md:text-base uppercase tracking-[0.2em] mb-4"
                    >
                        Digital Twin Architect | Creative Technologist & XR Director
                    </motion.span>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 drop-shadow-2xl">
                        Building <span className="text-gradient drop-shadow-lg">Real-Time Worlds</span> <br />
                        in <span className="text-white">XR</span>, <span className="text-white">AI</span> & <span className="text-white">3D</span>
                    </h1>

                    <p className="text-white/90 max-w-2xl text-lg md:text-xl mb-10 leading-relaxed font-medium drop-shadow-md">
                        Delivering <span className="text-white font-bold">scalable</span> digital twins, <span className="text-white font-bold">high-fidelity</span> visualizations, and <span className="text-white font-bold">automated</span> pipelines that drive business growth.
                    </p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                    >
                        <a href="#work" className="group relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-medium text-black bg-white rounded-full transition duration-300 ease-out hover:w-full hover:bg-accent">
                            <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-gray-700"></span>
                            <span className="relative">Explore My Work</span>
                        </a>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                >
                    <ArrowDown className="text-white/50 w-8 h-8" />
                </motion.div>
            </motion.div>
        </section>
    );
}
