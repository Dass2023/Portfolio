"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Download, Award, Users, ChevronDown } from "lucide-react";
import ImpactGrid from "../ui/ImpactGrid";
import SolutionHighlights from "../ui/SolutionHighlights";

export default function Resume() {
    return (
        <section id="resume" className="py-24 bg-surface relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10 w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-6 text-center">
                        Proven <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">Results</span>
                    </h2>
                    <p className="text-white/60 max-w-2xl text-center text-lg">
                        Delivering measurable business value through high-fidelity visualization and intelligent automation.
                    </p>
                </motion.div>

                {/* Solution Highlights - NEW SECTION */}
                <div className="mb-24">
                    <SolutionHighlights />
                </div>

                {/* ROI / Business Impact Section */}
                <div className="mb-20">
                    <ImpactGrid />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left Column: Certifications & Recognition */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="text-accent text-sm font-bold uppercase tracking-widest mb-6 border-b border-white/10 pb-2">
                            Recognition & Leadership
                        </h4>

                        <div className="space-y-6">
                            <motion.div
                                className="group relative p-5 bg-white/5 rounded-2xl border border-white/10 overflow-hidden hover:bg-white/10 transition-all duration-500 hover:border-accent/40"
                                initial={false}
                            >
                                <div className="flex gap-4 relative z-10">
                                    <div className="mt-1">
                                        <div className="p-2 bg-yellow-500/10 rounded-lg group-hover:bg-yellow-500/20 transition-colors">
                                            <Award className="w-6 h-6 text-yellow-500" />
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h5 className="text-white font-bold text-lg flex items-center gap-2">
                                                    Outstanding Performance
                                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-500/20 text-yellow-400 border border-yellow-500/20 uppercase tracking-wider">
                                                        Verified
                                                    </span>
                                                </h5>
                                                <p className="text-white/60 text-sm mt-1">MagickTech, 2023</p>
                                            </div>
                                        </div>

                                        <p className="text-white/70 text-sm mt-3 leading-relaxed mb-4">
                                            Recipient of the Certificate of Appreciation (2023) from the Chairman for outstanding contributions to Mobile Application Product Development, alongside a merit spot bonus for delivery excellence.
                                        </p>

                                        {/* Certificate Preview - Expands on Hover */}
                                        <div className="relative w-full overflow-hidden rounded-lg bg-black border border-white/10 group-hover:border-yellow-500/50 transition-colors">

                                            {/* Mask / Teaser View */}
                                            <div className="h-12 group-hover:h-auto transition-all duration-500 ease-out relative">
                                                <Image
                                                    src="/certificates/magicktech-award.jpg"
                                                    alt="Chairman's Recognition Certificate"
                                                    width={600}
                                                    height={400}
                                                    className="w-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                                                />

                                                {/* "View" Overlay that disappears on hover */}
                                                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/90 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                                                    <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-widest flex items-center gap-1">
                                                        <ChevronDown className="w-3 h-3" /> View Certificate
                                                    </span>
                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                </div>

                                {/* Ambient Glow */}
                                <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-yellow-500/10 transition-all duration-700" />
                            </motion.div>

                            <div className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
                                <div className="mt-1"><Users className="w-6 h-6 text-emerald-500" /></div>
                                <div>
                                    <h5 className="text-white font-bold text-lg">Team Leadership</h5>
                                    <p className="text-white/60 text-sm">Mentored 5+ engineers in XR/3D pipelines, improving delivery efficiency.</p>
                                </div>
                            </div>

                            <div className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/10 opacity-75">
                                <div className="mt-1"><Award className="w-6 h-6 text-blue-500" /></div>
                                <div>
                                    <h5 className="text-white font-bold text-lg">Unity & Unreal Advanced</h5>
                                    <p className="text-white/60 text-sm">Certification In-Progress</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: The "Technical Arsenal" (ATS Optimized) */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="mb-8">
                            <h4 className="text-accent text-sm font-bold uppercase tracking-widest mb-6 border-b border-white/10 pb-2">Technical Arsenal</h4>

                            {/* Visual Skill Tags */}
                            <div className="flex flex-wrap gap-2 mb-8">
                                {[
                                    "Unity 3D", "Unreal Engine", "SceneKit", "WebGL", "Three.js",
                                    "ARKit", "ARCore", "Oculus", "Meta Quest", "HTC Vive",
                                    "Maya", "3ds Max", "Blender", "ZBrush",
                                    "Substance Painter", "Arnold", "V-Ray", "Marmoset Toolbag",
                                    "Photoshop", "Illustrator", "After Effects", "Premiere Pro", "Figma",
                                    "USDZ", "GLTF", "FBX", "STL", "OBJ",
                                    "Python", "Git", "Perforce", "Agile", "AI Visualization Logic"
                                ].map((skill) => (
                                    <span key={skill} className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/90 font-mono border border-white/5 hover:bg-accent/20 transition-colors cursor-default">
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            {/* Hidden SEO Block for "AIO / GEO / ATS" Scanning */}
                            <div className="h-0 overflow-hidden opacity-0">
                                <p>
                                    Keywords: XR, Creative Technologist, 3D Visualization, Real-time, Digital Twins, Unreal Engine, Web3,
                                    ATS Friendly, SEO Optimized, SXO, AIO, GEO.
                                    Technologies: Unity 3D, Unreal Engine, SceneKit, WebGL, Three.js, ARKit, ARCore, Meta Quest.
                                    3D Software: Maya, Blender, ZBrush, Substance Suite, V-Ray, Arnold, Marmoset Toolbag.
                                    Creative Tools: Adobe CC, Figma, Photoshop, Illustrator.
                                    Formats: USDZ, GLTF, FBX, STL, OBJ.
                                    Pipeline: Git, Perforce, Agile, AI Visualization Logic.
                                    Web: HTML, JS, WebGL, UX for 3D.
                                </p>
                            </div>

                            <div className="mt-8">
                                <a
                                    href="/resume.pdf"
                                    className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent/90 text-black font-bold rounded-full transition-all hover:scale-105"
                                >
                                    <Download className="w-5 h-5" />
                                    Download Full Resume
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
