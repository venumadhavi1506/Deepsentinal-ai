"use client";
import { motion } from "framer-motion";


export default function Hero() {
  return (

    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-[500px] h-[500px] bg-cyan-500/20 blur-[180px] rounded-full animate-[floatGlow_8s_ease-in-out_infinite]" />
        <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-purple-600/20 blur-[180px] rounded-full animate-[floatGlow_10s_ease-in-out_infinite]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto text-center px-6">
        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-cyan-400 font-medium tracking-[0.3em] uppercase mb-6"
        >
          Introducing DeepSentinel AI
        </motion.p>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight"
        >
          Detect <span className="text-cyan-400">Deepfakes</span>.
          <br />
          Correlate <span className="text-purple-400">Threats</span>.
          <br />
          Predict <span className="text-cyan-400">Attacks</span>.
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-3xl mx-auto text-gray-300 text-xl mt-8 leading-relaxed"
        >
          The first unified platform that detects deepfakes and correlates them
          with real-time cyber threat intelligence — predicting attacks before
          damage occurs.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap justify-center gap-6 mt-12"
        >
          <button className="px-8 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 transition duration-300">
            Request Demo
          </button>

          <button className="px-8 py-4 rounded-full border border-cyan-500 hover:bg-cyan-500/10 transition duration-300">
            Explore Platform
          </button>
        </motion.div>
      </div>
    </section>
  );
}