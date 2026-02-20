"use client";

import { motion } from "framer-motion";

const timelineData = [
    {
        year: "Feb 2023 - Present",
        title: "Acting Creative & Technical Lead",
        company: "MagickTech Pvt Ltd | Founding Team",
        description: "Established the Digital Twin & XR roadmap as Employee #1. Architected Qyntara AI (Agentic Remediation) cutting validation cycles by 90%. Built 'Kitchen Catalog' system for 2,600+ OpenUSD assets."
    },
    {
        year: "Oct 2022 - Jan 2023",
        title: "Lead Game Artist",
        company: "Shamla Tech Solutions",
        description: "Streamlined high-volume asset pipelines for mobile game production, ensuring performance budget compliance across multiple platforms."
    },
    {
        year: "Feb 2022 - Oct 2022",
        title: "Lead Animator",
        company: "Rams Creative Technologies",
        description: "Led cross-functional teams to deliver high-fidelity character performances for complex simulation projects."
    },
    {
        year: "Jan 2020 - Jan 2022",
        title: "Lead Product Engineer",
        company: "Cognitive Platform Solutions",
        description: "Managed end-to-end development of industrial Digital Twin simulations and XR training modules for enterprise clients."
    },
    {
        year: "2016 - 2019",
        title: "Senior Graphics Designer",
        company: "Hi-Tech Company Software Solutions",
        description: "Focus on UI/UX and graphic assets for software applications."
    }
];

export default function SkillsTimeline() {
    return (
        <div className="py-20 w-full">
            <h3 className="text-2xl md:text-3xl font-bold mb-10 text-center text-white/90">
                <span className="text-accent">Professional</span> Timeline
            </h3>

            <div className="max-w-4xl mx-auto">
                <div className="relative border-l border-white/20 ml-6 md:ml-12 space-y-12">
                    {timelineData.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="relative pl-8 md:pl-12"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-accent rounded-full shadow-[0_0_10px_rgba(14,165,233,0.8)]" />

                            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                                <h4 className="text-xl font-bold text-white tracking-wide">{project.title}</h4>
                                <span className="text-accent font-mono text-sm">{project.year}</span>
                            </div>

                            <p className="text-white/50 text-sm font-semibold uppercase tracking-wider mb-3">
                                {project.company}
                            </p>

                            <p className="text-white/70 leading-relaxed max-w-3xl">
                                {project.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
