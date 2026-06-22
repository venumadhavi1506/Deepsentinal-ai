export default function TechStack() {
  const stack = [
    "BERT",
    "XGBoost",
    "XceptionNet",
    "Wav2Vec",
    "React",
    "Next.js",
    "FastAPI",
    "Node.js",
    "PostgreSQL",
    "MongoDB",
    "Docker",
    "AWS",
  ];

  return (
    <section id="tech" className="py-32">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-center text-5xl font-bold mb-16">
          Technology Stack
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {stack.map((tech) => (
            <div
              key={tech}
              className="
                bg-white/5
                border border-white/10
                rounded-2xl
                p-6
                text-center
                hover:border-cyan-400
                hover:bg-cyan-500/10
                transition-all duration-300
              "
            >
              {tech}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}