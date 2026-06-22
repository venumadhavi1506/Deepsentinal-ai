"use client";

export default function ThreatSimulation() {
    return (
        <section className="py-32">
            <div className="max-w-5xl mx-auto px-6">

                <h2 className="text-center text-5xl font-bold mb-20">
                    Live Threat Intelligence
                </h2>

                <div className="bg-black/60 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-8 font-mono text-green-400 shadow-[0_0_40px_rgba(0,255,255,0.15)]">

                    <p>{">"} Voice Clone Detected</p>
                    <p>{">"} Confidence Score: 99.1%</p>
                    <p>{">"} Threat Feed Match Found</p>
                    <p>{">"} Campaign Type: Spear Phishing</p>
                    <p>{">"} Risk Level: Critical</p>
                    <p>{">"} Attack Prediction Generated</p>

                    <p className="animate-pulse text-cyan-400">
                        {">"} Alert Sent...
                    </p>

                </div>
            </div>
        </section>
    );
}