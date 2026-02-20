"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ProjectProps {
    id: string; // Changed from number to string to match new data
    title: string;
    category: string;
    // image: string; // Removed temporary image prop as we use placeholders
    shortDesc: string; // Changed from description
    tools: string[]; // Changed from tags
}

export default function ProjectCard({ project, index }: { project: any; index: number }) {
    return (
        <Link href={`/work/${project.id}`} className="block w-full">
            <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative h-[400px] w-full rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-accent/50 transition-colors duration-500"
            >
                {/* Background Image */}
                {/* Background Image */}
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                    <Image
                        src={project.gallery[0]}
                        alt={project.title}
                        fill
                        className="object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    {/* Gradient Overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                </div>

                {/* Scanning Line Effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/10 to-transparent translate-y-[-100%] group-hover:animate-scan pointer-events-none" />

                {/* Overlay Content */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="mb-2">
                        <span className="text-accent text-xs tracking-widest uppercase font-bold px-2 py-1 bg-accent/10 rounded backdrop-blur-sm border border-accent/20">
                            {project.category}
                        </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-accent transition-colors drop-shadow-lg">
                        {project.title}
                    </h3>
                    <p className="text-white/80 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 line-clamp-2 leading-relaxed">
                        {project.shortDesc}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150">
                        {project.tools.slice(0, 3).map((tag: string) => (
                            <span key={tag} className="text-[10px] px-2 py-1 bg-white/10 rounded-full border border-white/20 text-white/90 font-medium">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <button className="flex items-center gap-2 text-white font-bold group-hover:gap-3 transition-all duration-300 text-sm uppercase tracking-wider">
                        View Case Study <ArrowUpRight className="w-4 h-4 text-accent" />
                    </button>
                </div>
            </motion.div>
        </Link>
    );
}

// Helper to generate distinct gradients for placeholders
function getGradient(index: number) {
    const gradients = [
        "from-blue-900 to-purple-900",
        "from-emerald-900 to-teal-900",
        "from-orange-900 to-red-900",
        "from-indigo-900 to-cyan-900",
    ];
    return gradients[index % gradients.length];
}
