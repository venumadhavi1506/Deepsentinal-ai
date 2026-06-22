"use client";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";
import Innovation from "../components/Innovation";
import DetectionCases from "../components/DetectionShowcase";
import Workflow from "../components/Workflow";
import Architecture from "../components/Architecture";
import ThreatSimulation from "../components/ThreatSimulation";
import TechStack from "../components/TechStack";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import CyberParticles from "../components/CyberParticles";
import dynamic from "next/dynamic";

const CyberBackground = dynamic(
  () => import("../components/CyberBackground"),
  {
    ssr: false,
  }
);
export default function Home() {
  return (
    <main className="bg-[#050816] text-white overflow-hidden">
      <CyberBackground />
      <CyberParticles />
      <Navbar />

      <Hero />

      <Stats />

      <Features />

      <Innovation />

      <DetectionCases />

      <Workflow />

      <Architecture />

      <ThreatSimulation />

      <TechStack />

      <CTA />

      <Footer />
    </main>
  );
}