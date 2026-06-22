const steps = [
  "Upload Media",
  "Deepfake Detection",
  "Threat Correlation",
  "Risk Scoring",
  "Prediction",
  "Alert Generation",
];

export default function Workflow() {
  return (
    <section id="workflow" className="py-32">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-center text-5xl font-bold mb-20">
          How It Works
        </h2>

        <div className="flex flex-wrap justify-center items-center gap-4">

          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-cyan-500/10 border border-cyan-400/20 rounded-full px-8 py-4"
            >
              {step}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}