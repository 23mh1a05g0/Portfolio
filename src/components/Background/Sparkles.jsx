import React from "react";
import { motion } from "framer-motion";

const Sparkles = () => {
  // Generate random bubble properties
  const bubbles = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    size: Math.random() * 8 + 4, // 4px to 12px
    left: Math.random() * 100, // 0% to 100%
    duration: Math.random() * 15 + 10, // 10s to 25s
    delay: Math.random() * 5, // 0s to 5s
    opacity: Math.random() * 0.4 + 0.1, // 0.1 to 0.5
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className="absolute rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]"
          style={{
            width: bubble.size,
            height: bubble.size,
            left: `${bubble.left}%`,
            bottom: "-20px",
            opacity: bubble.opacity,
          }}
          animate={{
            y: [0, -window.innerHeight - 100],
            x: [
              0,
              (Math.random() - 0.5) * 100,
              (Math.random() - 0.5) * 100,
            ],
            opacity: [0, bubble.opacity, bubble.opacity, 0],
          }}
          transition={{
            duration: bubble.duration,
            repeat: Infinity,
            delay: bubble.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default Sparkles;
