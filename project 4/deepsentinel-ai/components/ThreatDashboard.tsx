"use client";

import { motion } from "framer-motion";

export default function ThreatDashboard() {
    return (
        <section className="py-32">
            <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-center text-5xl font-bold mb-16">
                    Real-Time Threat Dashboard
                </h2>

                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-xl"
                >
                    <div className="grid md:grid-cols-4 gap-6">

                        <div className="bg-black/40 p-6 rounded-2xl">
                            <p className="text-gray-400">Threat Level</p>
                            <h3 className="text-red-500 text-3xl font-bold mt-2">
                                Critical
                            </h3>
                        </div>

                        <div className="bg-black/40 p-6 rounded-2xl">
                            <p className="text-gray-400">Deepfake Score</p>
                            <h3 className="text-cyan-400 text-3xl font-bold mt-2">
                                99.1%
                            </h3>
                        </div>

                        <div className="bg-black/40 p-6 rounded-2xl">
                            <p className="text-gray-400">Voice Clone</p>
                            <h3 className="text-yellow-400 text-3xl font-bold mt-2">
                                Detected
                            </h3>
                        </div>

                        <div className="bg-black/40 p-6 rounded-2xl">
                            <p className="text-gray-400">Risk Score</p>
                            <h3 className="text-green-400 text-3xl font-bold mt-2">
                                92 / 100
                            </h3>
                        </div>

                    </div>
                </motion.div>
            </div>
        </section>
    );
}