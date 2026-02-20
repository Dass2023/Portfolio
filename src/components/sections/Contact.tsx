"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Hash, Mail, User, MessageSquare, X, Copy, ExternalLink, Check } from "lucide-react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
    const [showModal, setShowModal] = useState(false);
    const [copied, setCopied] = useState(false);

    const subject = `Portfolio Inquiry from ${formData.name}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setShowModal(true);
    };

    const handleProviderClick = (type: 'gmail' | 'outlook' | 'yahoo' | 'default' | 'copy') => {
        const encodedSubject = encodeURIComponent(subject);
        const encodedBody = encodeURIComponent(body);

        switch (type) {
            case 'gmail':
                window.open(`https://mail.google.com/mail/u/0/?view=cm&fs=1&to=arockiadass85@gmail.com&su=${encodedSubject}&body=${encodedBody}`, '_blank');
                break;
            case 'outlook':
                window.open(`https://outlook.office.com/mail/deeplink/compose?to=arockiadass85@gmail.com&subject=${encodedSubject}&body=${encodedBody}`, '_blank');
                break;
            case 'yahoo':
                window.open(`https://compose.mail.yahoo.com/?to=arockiadass85@gmail.com&subject=${encodedSubject}&body=${encodedBody}`, '_blank');
                break;
            case 'default':
                window.location.href = `mailto:arockiadass85@gmail.com?subject=${encodedSubject}&body=${encodedBody}`;
                break;
            case 'copy':
                navigator.clipboard.writeText(`To: arockiadass85@gmail.com\nSubject: ${subject}\n\n${body}`);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
                return; // Don't close modal yet
        }

        // After action, show sent state
        setShowModal(false);
        setStatus("sent");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
    };

    return (
        <section id="contact" className="py-20 md:py-32 relative overflow-hidden bg-surface">
            {/* Background Grid & Decor */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] opacity-20 pointer-events-none" />

            {/* Ambient Spotlights */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container max-w-6xl mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="px-3 py-1 rounded-full border border-accent/20 bg-accent/5 text-accent text-xs font-mono font-bold tracking-widest uppercase mb-6 inline-block backdrop-blur-sm">
                            ● Communication Link
                        </span>

                        <h2 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
                            Let's <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">Collaborate</span>
                        </h2>

                        <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-md mb-12">
                            Ready to push the boundaries of what's possible? Whether it's <span className="text-white">XR Strategy</span>, <span className="text-white">Digital Twins</span>, or <span className="text-white">Real-Time Visualization</span>.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-white/50 group">
                                <div className="p-3 rounded-lg bg-white/5 border border-white/10 group-hover:border-accent/50 transition-colors">
                                    <Mail className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <span className="block text-xs uppercase tracking-wider mb-0.5">Direct Channel</span>
                                    <a href="mailto:arockiadass85@gmail.com" className="text-white font-mono group-hover:text-accent transition-colors hover:underline">arockiadass85@gmail.com</a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Holographic Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        {/* Decorative Borders */}
                        <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-accent/30 rounded-tl-3xl pointer-events-none" />
                        <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-accent/30 rounded-br-3xl pointer-events-none" />

                        <form onSubmit={handleSubmit} className="bg-black/40 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden group">

                            {/* Animated Scanline */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent -translate-x-full group-hover:animate-scan opacity-50" />

                            <div className="grid gap-8">
                                <div className="space-y-2 group/input">
                                    <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 group-focus-within/input:text-accent transition-colors">
                                        <User size={14} /> Identity
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-white/5 border-b border-white/10 p-4 text-white focus:outline-none focus:border-accent focus:bg-white/10 transition-all placeholder:text-white/20 font-mono text-sm"
                                        placeholder="ENTER YOUR NAME"
                                    />
                                </div>

                                <div className="space-y-2 group/input">
                                    <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 group-focus-within/input:text-accent transition-colors">
                                        <Hash size={14} /> Coordinates
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-white/5 border-b border-white/10 p-4 text-white focus:outline-none focus:border-accent focus:bg-white/10 transition-all placeholder:text-white/20 font-mono text-sm"
                                        placeholder="ENTER EMAIL ADDRESS"
                                    />
                                </div>

                                <div className="space-y-2 group/input">
                                    <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 group-focus-within/input:text-accent transition-colors">
                                        <MessageSquare size={14} /> Transmission
                                    </label>
                                    <textarea
                                        rows={4}
                                        required
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full bg-white/5 border-b border-white/10 p-4 text-white focus:outline-none focus:border-accent focus:bg-white/10 transition-all placeholder:text-white/20 font-mono text-sm resize-none"
                                        placeholder="INITIATE MESSAGE SEQUENCE..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === "sending"}
                                    className="w-full py-5 bg-gradient-to-r from-accent to-blue-600 text-black font-black uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 rounded hover:shadow-[0_0_30px_rgba(14,165,233,0.4)] flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {status === "idle" && <>Select Mail App <ExternalLink size={18} /></>}
                                    {status === "sent" && "Transmission Sent!"}
                                </button>
                            </div>

                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Email Provider Selection Modal */}
            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowModal(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="relative w-full max-w-md bg-stone-950 border border-white/10 rounded-2xl p-6 shadow-2xl overflow-hidden"
                        >
                            <div className="relative z-10">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-xl font-bold text-white">Choose Transmission Channel</h3>
                                    <button onClick={() => setShowModal(false)} className="p-2 hover:bg-white/5 rounded-full text-white/60 hover:text-white transition-colors">
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    <button onClick={() => handleProviderClick('default')} className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-accent/50 rounded-xl group transition-all">
                                        <span className="flex items-center gap-3 font-medium text-white group-hover:text-accent">
                                            <Mail size={18} /> System Default App
                                        </span>
                                        <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </button>

                                    <div className="h-px bg-white/5 my-2" />

                                    <button onClick={() => handleProviderClick('gmail')} className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-red-500/50 rounded-xl group transition-all">
                                        <span className="flex items-center gap-3 font-medium text-white group-hover:text-red-400">
                                            <span className="w-4 h-4 bg-red-500 rounded-sm" /> Gmail (Web)
                                        </span>
                                        <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </button>

                                    <button onClick={() => handleProviderClick('outlook')} className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-blue-500/50 rounded-xl group transition-all">
                                        <span className="flex items-center gap-3 font-medium text-white group-hover:text-blue-400">
                                            <span className="w-4 h-4 bg-blue-500 rounded-sm" /> Outlook (Web)
                                        </span>
                                        <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </button>

                                    <button onClick={() => handleProviderClick('yahoo')} className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-purple-500/50 rounded-xl group transition-all">
                                        <span className="flex items-center gap-3 font-medium text-white group-hover:text-purple-400">
                                            <span className="w-4 h-4 bg-purple-500 rounded-sm" /> Yahoo Mail
                                        </span>
                                        <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </button>

                                    <div className="h-px bg-white/5 my-2" />

                                    <button onClick={() => handleProviderClick('copy')} className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-green-500/50 rounded-xl group transition-all">
                                        <span className="flex items-center gap-3 font-medium text-white group-hover:text-green-400">
                                            {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                                            {copied ? "Copied to Clipboard!" : "Copy Text Manually"}
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
