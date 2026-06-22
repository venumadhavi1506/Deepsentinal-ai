"use client";

import { Particles } from "react-tsparticles";

export default function CyberNetwork() {
    const particlesOptions = {
        background: {
            color: "transparent",
        },
        particles: {
            number: {
                value: 80,
            },
            color: {
                value: "#00e5ff",
            },
            links: {
                enable: true,
                color: "#00e5ff",
                distance: 150,
                opacity: 0.25,
            },
            move: {
                enable: true,
                speed: 1,
            },
            size: {
                value: 2,
            },
        },
    } as const;
    return (
        <Particles
            id="tsparticles"
            options={particlesOptions}
            className="fixed inset-0 -z-10"
        />
    );
}