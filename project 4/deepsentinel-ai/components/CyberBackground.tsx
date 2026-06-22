"use client";

import { useEffect, useState } from "react";

type Node = {
    left: number;
    duration: number;
    delay: number;
};

export default function CyberBackground() {
    const [nodes, setNodes] = useState<Node[]>([]);

    useEffect(() => {
        const generated = Array.from({ length: 40 }, () => ({
            left: Math.random() * 100,
            duration: 8 + Math.random() * 10,
            delay: Math.random() * 5,
        }));

        setNodes(generated);
    }, []);

    return (
        <div className="fixed inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-0 cyber-grid" />

            {nodes.map((node, i) => (
                <div
                    key={i}
                    className="floating-node"
                    style={{
                        left: `${node.left}%`,
                        animationDuration: `${node.duration}s`,
                        animationDelay: `${node.delay}s`,
                    }}
                />
            ))}
        </div>
    );
}