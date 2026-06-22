export default function Stats() {
  const stats = [
    "98.7%",
    "1M+",
    "24/7",
    "10x"
  ];

  const labels = [
    "Detection Accuracy",
    "Threat Indicators",
    "Monitoring",
    "Faster Response"
  ];

  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">

        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center"
          >
            <h2 className="text-5xl text-cyan-400 font-bold">
              {stat}
            </h2>

            <p className="mt-4 text-gray-400">
              {labels[index]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}