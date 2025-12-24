// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useState } from "react";

export default function Loader() {
  // Generate once, safe & pure
  const [circles] = useState(() =>
    Array.from({ length: 5 }, (_, i) => ({
      size: 400 + i * 120,
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: 7 + i,
    }))
  );

  return (
    <div className="fixed bg-blue-300 inset-0 z-[9999] pointer-events-none overflow-hidden ">

      {/* FLOATING CIRCLES */}
      {circles.map((circle, i) => (
        <motion.div
          key={i}
          className="absolute bg-white rounded-full border"
          style={{
            width: circle.size,
            height: circle.size,
            top: `${circle.top}%`,
            left: `${circle.left}%`,
          }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{
            opacity: [0, 0.35, 0],
            scale: [0.6, 1, 1.2],
          }}
          transition={{
            duration: circle.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* CENTER CONTENT */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center gap-6"
        >
          {/* CLOTHING ICON MOTION */}
          <motion.div
            className="flex gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.4 }}
          >
            {["👔", "🧥", "👗"].map((icon, i) => (
              <motion.div
                key={i}
                className="text-3xl"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.4,
                }}
              >
                {icon}
              </motion.div>
            ))}
          </motion.div>

          {/* TEXT */}
          <motion.h1
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.15em" }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-white font-light text-2xl tracking-[0.3em]"
          >
            WELCOME TO
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 }}
            className="text-[#1e276a] text-4xl tracking-widest font-bold"
          >
            MR FINISHER
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 1.2 }}
            className="text-white text-2xl tracking-widest font-bold"
          >
            PERFECT FIT. EVERY TIME.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}