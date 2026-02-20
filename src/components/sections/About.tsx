"use client";

import { motion } from "framer-motion";
import SkillsTimeline from "../ui/SkillsTimeline";

function HolographicHUD() {
    return (
        <div className="relative w-full h-[500px] flex items-center justify-center perspective-1000">
            {/* 3D Tilt Container - BRIGHTER GLOW & LIGHTER BACKGROUND */}
            <motion.div
                initial={{ rotateY: 15, rotateX: 5 }}
                whileHover={{ rotateY: 0, rotateX: 0 }}
                transition={{ type: "spring", stiffness: 50 }}
                className="relative w-full max-w-[350px] h-[480px] glass-panel border border-accent/50 rounded-2xl overflow-hidden flex flex-col justify-between p-8 shadow-[0_0_80px_rgba(14,165,233,0.25)] bg-slate-900/40 backdrop-blur-md group"
            >
                {/* HUD Overlay Elements */}
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-30 pointer-events-none" />
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-80 animate-scan" />

                {/* Top Header */}
                <div className="flex justify-between items-center border-b border-white/20 pb-4">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-accent font-mono tracking-widest text-shadow-glow">IDENTITY_VERIFIED</span>
                        <span className="text-2xl font-black text-white tracking-wider drop-shadow-md">A.DASS</span>
                    </div>
                    {/* Pulsing Status Light */}
                    <div className="relative w-8 h-8 flex items-center justify-center">
                        <div className="absolute inset-0 bg-accent/30 rounded-full animate-ping" />
                        <div className="relative w-3 h-3 bg-accent rounded-full shadow-[0_0_10px_rgba(14,165,233,1)]" />
                    </div>
                </div>

                {/* Central Data Viz */}
                <div className="space-y-5 my-8 font-mono text-xs text-blue-200/90 font-medium">
                    <div className="flex justify-between items-center">
                        <span className="text-white/60">CREATIVE_INDEX</span>
                        <div className="w-28 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "98%" }}
                                transition={{ duration: 1.5, delay: 0.5 }}
                                className="h-full bg-accent shadow-[0_0_10px_rgba(14,165,233,0.8)]"
                            />
                        </div>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-white/60">TECH_STACK</span>
                        <div className="w-28 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "95%" }}
                                transition={{ duration: 1.5, delay: 0.7 }}
                                className="h-full bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.8)]"
                            />
                        </div>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-white/60">XR_PIPELINE</span>
                        <div className="w-28 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "92%" }}
                                transition={{ duration: 1.5, delay: 0.9 }}
                                className="h-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"
                            />
                        </div>
                    </div>

                    <div className="mt-6 p-4 bg-black/60 rounded border border-white/10 text-[11px] leading-relaxed text-blue-100 shadow-inner">
                        <span className="text-accent">{`>`}</span> {`initializing neural_link...`} <br />
                        <span className="text-accent">{`>`}</span> {`optimizing geometry...`} <br />
                        <span className="text-accent">{`>`}</span> {`baking lightmaps...`} <br />
                        <span className="text-emerald-400 font-bold">{`> STATUS: READY_TO_CREATE`}</span>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="flex justify-between items-end border-t border-white/10 pt-4">
                    <div>
                        <span className="text-[10px] text-white/40 block mb-1 tracking-wider">LOCATION</span>
                        <span className="text-sm font-bold text-white flex items-center gap-1">
                            CHENNAI, IN <span className="text-emerald-500 text-[10px]">●</span>
                        </span>
                    </div>
                    <div className="text-right">
                        <span className="text-[10px] text-white/40 block mb-1 tracking-wider">EXP. LEVEL</span>
                        <span className="text-3xl font-black text-white/90 drop-shadow-lg">15<span className="text-accent text-xl">+</span></span>
                    </div>
                </div>

                {/* Corner Decorations */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent/80 rounded-tl-lg" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent/80 rounded-tr-lg" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent/80 rounded-bl-lg" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent/80 rounded-br-lg" />
            </motion.div>
        </div>
    );
}

export default function About() {
    return (
        <section id="about" className="relative min-h-screen py-24 flex flex-col items-center justify-center overflow-x-hidden bg-black w-full">

            {/* Cyber Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-50" />

            {/* Spotlight Effect behind text */}
            <div className="absolute left-0 top-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container max-w-6xl mx-auto px-4 z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start mb-24">

                    {/* Left: Biography */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="text-sm font-bold tracking-[0.3em] text-accent uppercase mb-6 flex items-center gap-3">
                            <span className="w-8 h-[2px] bg-accent shadow-[0_0_10px_rgba(14,165,233,0.8)]" /> About the Architect
                        </div>

                        <h2 className="text-4xl md:text-6xl font-black leading-tight mb-8 text-white drop-shadow-2xl">
                            Bridging <span className="text-white">Human Imagination</span> <br />
                            & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 filter drop-shadow-[0_0_20px_rgba(14,165,233,0.4)]">Digital Reality</span>.
                        </h2>

                        <div className="space-y-6 text-lg text-slate-300 leading-relaxed font-light max-w-xl">
                            <p>
                                I am <strong className="text-white font-semibold">Arockiadass D</strong>, a <strong className="text-white font-semibold">Digital Twin Architect</strong> & Creative Technologist with 15+ years of experience building Agentic AI pipelines and Industrial Metaverse ecosystems.
                            </p>
                            <p>
                                My expertise lies in solving the <em className="text-accent not-italic font-medium">"CAD-to-Real-Time" gap</em>. From architecting scalable OpenUSD workflows to deploying AI-driven validation tools, I deliver 100% data parity between engineering models and digital visualization.
                            </p>
                            <p className="text-sm border-l-2 border-accent pl-4 text-blue-200/80 italic">
                                "Proven track record of architecting scalable OpenUSD workflows that reduced iteration cycles by 90% for enterprise manufacturing and retail clients."
                            </p>
                        </div>

                        <div className="mt-10 flex gap-12 border-t border-white/10 pt-8">
                            <div className="flex flex-col">
                                <span className="text-4xl font-black text-white">50+</span>
                                <span className="text-[10px] uppercase tracking-widest text-accent font-bold mt-1">Projects Shipped</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-4xl font-black text-white">100%</span>
                                <span className="text-[10px] uppercase tracking-widest text-accent font-bold mt-1">Success Rate</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Holographic HUD */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="lg:mt-12"
                    >
                        <HolographicHUD />
                    </motion.div>
                </div>

                {/* Skills Section */}
                <SkillsTimeline />
            </div>
        </section>
    );
}
