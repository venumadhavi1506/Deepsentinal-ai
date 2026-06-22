"use client";

import { motion } from "framer-motion";

const blocks = [
    "Media Input",
    "Deepfake Detection",
    "Threat Correlation",
    "Attack Prediction",
    "Alert Dashboard",
];

export default function Architecture() {
    return (
        <section className="py-32">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-center text-5xl font-bold mb-20">
                    DeepSentinel Architecture
                </h2>

                <div className="flex flex-col md:flex-row items-center justify-between gap-6">                    {blocks.map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15 }}
                        className="flex-1 bg-white/5 border border-white/10 rounded-3xl p-8 text-center"
                    >
                        <div className="text-cyan-400 text-sm mb-3">
                            STEP {i + 1}
                        </div>
                        <div className="hidden md:block text-cyan-400 text-3xl">
                            →
                        </div>
                        <div className="font-semibold text-xl">
                            {item}
                        </div>
                    </motion.div>
                ))}
                </div>
            </div>
        </section>
    );
}