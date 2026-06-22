import {
  Shield,
  AudioLines,
  Radar,
  Brain,
} from "lucide-react";

const features = [
  {
    title: "Deepfake Detection",
    description:
      "Identify manipulated videos, images and synthetic content instantly.",
    icon: Shield,
  },
  {
    title: "Voice Clone Detection",
    description:
      "Detect AI-generated speech and cloned voices with high accuracy.",
    icon: AudioLines,
  },
  {
    title: "Threat Correlation",
    description:
      "Connect media manipulation events with real-time threat feeds.",
    icon: Radar,
  },
  {
    title: "Attack Prediction",
    description:
      "Predict emerging cyber campaigns before they escalate.",
    icon: Brain,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-32">
      <div className="text-center mb-20">
        <h2 className="text-5xl font-bold">
          Platform Capabilities
        </h2>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-6">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-white/5 p-10 rounded-3xl border border-white/10 hover:border-cyan-400 transition"
          >
            <item.icon size={40} className="text-cyan-400" />

            <h3 className="text-2xl mt-6 font-semibold">
              {item.title}
            </h3>

            <p className="text-gray-400 mt-4 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}