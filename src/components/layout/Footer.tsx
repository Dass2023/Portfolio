"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-black py-20 border-t border-white/10 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-8xl font-black uppercase tracking-tighter mb-8 text-white">
                        Let's Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-600">The Future</span>
                    </h2>
                    <p className="text-white/50 text-lg mb-12 max-w-2xl mx-auto">
                        Open for leadership roles in XR, Digital Twins, and Creative Technology.
                    </p>

                    <div className="flex justify-center gap-6 mb-16">
                        <a href="https://linkedin.com/in/arockiadass" target="_blank" className="p-4 bg-white/5 rounded-full hover:bg-accent hover:scale-110 transition-all group">
                            <Linkedin className="w-6 h-6 text-white group-hover:text-black" />
                        </a>
                        <a href="mailto:arockiadass85@gmail.com" className="p-4 bg-white/5 rounded-full hover:bg-accent hover:scale-110 transition-all group">
                            <Mail className="w-6 h-6 text-white group-hover:text-black" />
                        </a>
                        <a href="https://github.com" target="_blank" className="p-4 bg-white/5 rounded-full hover:bg-accent hover:scale-110 transition-all group">
                            <Github className="w-6 h-6 text-white group-hover:text-black" />
                        </a>
                    </div>

                    <div className="flex flex-col items-center">
                        <button
                            onClick={scrollToTop}
                            className="flex flex-col items-center gap-2 text-white/30 hover:text-accent transition-colors text-xs tracking-widest uppercase font-bold"
                        >
                            <ArrowUp className="animate-bounce" />
                            Back to Top
                        </button>
                    </div>
                </motion.div>

                <div className="mt-20 text-[10px] text-white/20 font-mono">
                    &copy; 2024 AROCKIADASS D. SYSTEM STATUS: ONLINE.
                </div>
            </div>
        </footer>
    );
}
