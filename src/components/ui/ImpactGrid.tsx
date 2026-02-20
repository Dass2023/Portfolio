"use client";

import { motion } from "framer-motion";
import { TrendingUp, Clock, CheckCircle, Smartphone, Activity, Box, Shield } from "lucide-react";

const impactData = [
    {
        project: "Jotun LMS Simulator",
        useCase: "Observer training via immersive XR",
        roi: "40%",
        label: "Reduced Onboarding",
        icon: Clock
    },
    {
        project: "Qyntara AI Validator",
        useCase: "AI logic for 3D validation",
        roi: "90%",
        label: "Cut Rework",
        icon: CheckCircle
    },
    {
        project: "Kitchen Visualizer",
        useCase: "Real-time product configurator",
        roi: "70%",
        label: "Faster Design Time",
        icon: TrendingUp
    },
    {
        project: "AR Vanity System",
        useCase: "Mobile face-tracked AR try-on",
        roi: "High",
        label: "Engagement Boost",
        icon: Smartphone
    },
    {
        project: "IoT Simulations",
        useCase: "Live sensor-based visualization",
        roi: "Ops",
        label: "Improved Clarity",
        icon: Activity
    },
    {
        project: "Motion Graphics + VFX",
        useCase: "3D product storytelling",
        roi: "Brand",
        label: "Boosted Engagement",
        icon: Box
    },
    {
        project: "VR OHSAS Training",
        useCase: "Immersive safety training for oil & gas",
        roi: "Safety",
        label: "Improved Compliance",
        icon: Shield
    }
];

export default function ImpactGrid() {
    return (
        <div className="py-12 w-full max-w-6xl mx-auto">
            <h4 className="text-accent text-sm font-bold uppercase tracking-widest mb-8 text-center">
                Business Impact & ROI
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {impactData.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="bg-white/5 border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-colors group"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                                <item.icon className="w-6 h-6 text-accent" />
                            </div>
                            <div className="text-right">
                                <div className="text-3xl font-black text-white">{item.roi}</div>
                                <div className="text-[10px] text-accent uppercase tracking-wider font-bold">{item.label}</div>
                            </div>
                        </div>

                        <h5 className="text-lg font-bold text-white mb-2">{item.project}</h5>
                        <p className="text-sm text-white/60 leading-relaxed">
                            {item.useCase}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
