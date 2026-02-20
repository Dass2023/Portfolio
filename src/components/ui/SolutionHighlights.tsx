"use client";

import { motion } from "framer-motion";
import {
    Cpu, Activity, BookOpen, Globe, Shield,
    LayoutTemplate, Aperture, Box, Film
} from "lucide-react";

const solutions = [
    {
        title: "Digital Twin Engineering",
        desc: "Engineered a multi-stage digital twin of Jotun’s operational equipment and workflows.",
        icon: Cpu,
        color: "text-blue-400"
    },
    {
        title: "Industrial Simulation",
        desc: "Simulated industrial systems: tank operations, valve control, pressure gauges, and user flow.",
        icon: Activity,
        color: "text-emerald-400"
    },
    {
        title: "Interactive Training",
        desc: "Integrated guided training content, visual feedback, and assessment checkpoints.",
        icon: BookOpen,
        color: "text-amber-400"
    },
    {
        title: "Cross-Platform Deployment",
        desc: "Deployed via Unity on desktop and mobile with performance-optimized rendering.",
        icon: Globe,
        color: "text-cyan-400"
    },
    {
        title: "VR Safety Modules",
        desc: "Built VR-based OHSAS training modules for multiple oil & gas enterprises.",
        icon: Shield,
        color: "text-red-400"
    },
    {
        title: "AI Product Visualization",
        desc: "Developed AI-powered kitchen visualizer with animated models and layout logic.",
        icon: LayoutTemplate,
        color: "text-purple-400"
    },
    {
        title: "Photorealistic Rendering",
        desc: "Applied AO baking and UV mapping for photorealism in real-time environments.",
        icon: Aperture,
        color: "text-pink-400"
    },
    {
        title: "AR USDZ Pipeline",
        desc: "Created USDZ export pipeline enabling AR interaction for real-time product previews.",
        icon: Box,
        color: "text-orange-400"
    },
    {
        title: "Immersive Motion Graphics",
        desc: "Produced motion graphics explainers and animated visuals for immersive interfaces.",
        icon: Film,
        color: "text-indigo-400"
    }
];

export default function SolutionHighlights() {
    return (
        <div className="w-full max-w-7xl mx-auto py-16">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
                    Solution <span className="text-accent">Highlights</span>
                </h3>
                <p className="text-white/60 max-w-2xl mx-auto">
                    Architecting high-fidelity digital solutions that bridge the gap between industrial complexity and user-centric experience.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {solutions.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05, duration: 0.4 }}
                        viewport={{ once: true }}
                        className="group relative p-6 rounded-2xl bg-surface border border-white/5 hover:border-accent/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] overflow-hidden"
                    >
                        {/* Hover Gradient Background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative z-10 flex flex-col h-full">
                            <div className={`mb-4 w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors ${item.color}`}>
                                <item.icon strokeWidth={1.5} className="w-6 h-6" />
                            </div>

                            <h4 className="text-lg font-bold text-white mb-3 group-hover:text-accent transition-colors">
                                {item.title}
                            </h4>

                            <p className="text-sm text-white/50 leading-relaxed">
                                {item.desc}
                            </p>
                        </div>

                        {/* Decoration Corner */}
                        <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-white/10 group-hover:bg-accent/50 transition-colors" />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
