"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "../ui/ProjectCard";

import { projects } from "@/lib/projects";

const categories = ["All", "XR Systems", "AI Pipelines", "3D Visualization", "Film & VFX"];

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects = activeCategory === "All"
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <section id="work" className="py-20 bg-black min-h-screen">
            <div className="container px-4">
                <div className="flex flex-col items-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center"
                    >
                        <span className="px-3 py-1 rounded-full border border-accent/20 bg-accent/5 text-accent text-xs font-mono font-bold tracking-widest uppercase mb-6 inline-block backdrop-blur-sm">
                            ● Selected Works
                        </span>

                        <h2 className="text-5xl md:text-7xl font-black text-white mb-8 text-center leading-tight uppercase tracking-tighter">
                            Innovation <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">In Action</span>
                        </h2>
                    </motion.div>

                    {/* Filter Tabs */}
                    <div className="flex flex-wrap justify-center gap-3">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-300 border ${activeCategory === cat
                                    ? "bg-accent text-black border-accent font-bold shadow-[0_0_20px_rgba(14,165,233,0.3)]"
                                    : "bg-white/5 text-white/60 border-white/10 hover:border-accent/50 hover:text-white hover:bg-white/10"
                                    }`}
                            >
                                {cat.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Projects Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
