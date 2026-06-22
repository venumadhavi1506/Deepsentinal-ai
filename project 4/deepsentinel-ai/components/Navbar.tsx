"use client";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
      <h1 className="font-bold text-2xl text-cyan-400">
        DeepSentinel AI
      </h1>

      <div className="hidden md:flex gap-8">
        <a href="#features" className="hover:text-cyan-400 transition">
          Features
        </a>        <a href="#workflow">Workflow</a>
        <a href="#tech">Technology</a>
        <a href="#contact">Contact</a>
      </div>

      <button className="bg-cyan-500 px-5 py-2 rounded-full hover:scale-105 transition">
        Request Demo
      </button>
    </div>
    </nav>
  );
}