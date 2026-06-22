"use client";

import { useEffect, useState } from "react";

type Particle = {
    left: number;
    top: number;
    duration: number;
};

export default function CyberParticles() {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        const generated = Array.from({ length: 40 }, () => ({
            left: Math.random() * 100,
            top: Math.random() * 100,
            duration: 2 + Math.random() * 5,
        }));

        setParticles(generated);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {particles.map((particle, i) => (
                <div
                    key={i}
                    className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-60 animate-pulse"
                    style={{
                        left: `${particle.left}%`,
                        top: `${particle.top}%`,
                        animationDuration: `${particle.duration}s`,
                    }}
                />
            ))}
        </div>
    );
}