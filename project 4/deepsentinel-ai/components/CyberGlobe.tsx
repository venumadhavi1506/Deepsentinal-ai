export default function CyberBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#00d4ff22,transparent_70%)]" />

            {Array.from({ length: 80 }).map((_, i) => (
                <div
                    key={i}
                    className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                />
            ))}
        </div>
    );
}