"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Terminal } from "lucide-react";

const faqs = [
    {
        id: "01",
        question: "What is 3D visualization in real-time platforms?",
        answer: "Real-time 3D visualization uses game engines like Unreal Engine 5 or WebGL to render high-fidelity, interactive environments instantly. Unlike traditional offline rendering, this allows users to explore, configure, and interact with digital twins and architectural spaces in real-time."
    },
    {
        id: "02",
        question: "How do digital twins integrate with XR?",
        answer: "Digital Twins provide the live, data-rich 3D replica of a physical asset. XR (Extended Reality) acts as the immersive interface layer, allowing operators to visualize complex IoT data, simulate scenarios, and perform training within that 3D replica using VR headsets or AR overlays."
    },
    {
        id: "03",
        question: "What tools does Arockiadass use in cinematic XR?",
        answer: "I leverage a hybrid pipeline including Unreal Engine 5 (for real-time fidelity), NVIDIA Omniverse (for collaboration), Blender/Maya (for asset creation), and Stable Diffusion/ComfyUI (for AI-assisted texture and concept generation)."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-32 relative overflow-hidden bg-black">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none" />
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="container max-w-4xl mx-auto px-4 relative z-10">

                <div className="text-center mb-16">
                    <span className="text-accent font-mono text-xs font-bold tracking-widest uppercase mb-2 block">Knowledge Base</span>
                    <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight">
                        F.A.Q <span className="text-white/20">Protocol</span>
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <motion.div
                                key={index}
                                initial={false}
                                animate={{ borderColor: isOpen ? "rgba(14, 165, 233, 0.5)" : "rgba(255, 255, 255, 0.1)" }}
                                className={`border rounded-xl overflow-hidden transition-all duration-500 ${isOpen ? "bg-white/5 shadow-[0_0_30px_rgba(14,165,233,0.1)]" : "bg-white/5 hover:bg-white/10"}`}
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="w-full flex items-center justify-between p-6 md:p-8 text-left group"
                                >
                                    <div className="flex items-start gap-6">
                                        <span className={`font-mono text-sm mt-1 transition-colors ${isOpen ? "text-accent" : "text-white/30"}`}>
                                            /{faq.id}
                                        </span>
                                        <span className={`font-bold text-lg md:text-xl transition-colors ${isOpen ? "text-white" : "text-white/80 group-hover:text-white"}`}>
                                            {faq.question}
                                        </span>
                                    </div>

                                    <div className={`p-2 rounded-full border transition-all duration-300 ${isOpen ? "border-accent bg-accent/10 text-accent rotate-180" : "border-white/10 text-white/50 group-hover:border-white/30"}`}>
                                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                                    </div>
                                </button>

                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            <div className="px-6 pb-8 md:px-8 md:pb-8 pl-[4.5rem] md:pl-[5.5rem]">
                                                <div className="h-px w-full bg-gradient-to-r from-accent/50 to-transparent mb-6" />
                                                <p className="text-blue-100/70 text-base md:text-lg leading-relaxed font-light">
                                                    <Terminal className="inline-block w-4 h-4 mr-2 text-accent mb-0.5" />
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
