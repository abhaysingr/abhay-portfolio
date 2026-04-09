'use client';

import { motion } from 'framer-motion';

interface MarqueeProps {
  text: string;
  speed?: number;
}

export default function Marquee({ text, speed = 20 }: MarqueeProps) {
  // We duplicate the text array (must be an even number like 4) to ensure seamless -50% looping
  const words = Array(4).fill(text);

  return (
    <div className="relative w-full overflow-hidden whitespace-nowrap border-y border-white/20 bg-[#121212] py-4 md:py-8 flex items-center">
      <motion.div
        className="flex w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: speed,
        }}
      >
        {words.map((w, idx) => (
          <h1 
            key={idx} 
            className="text-6xl md:text-[8rem] font-black tracking-tighter uppercase !bg-clip-text [-webkit-text-stroke:2px_rgba(255,255,255,0.8)] [-webkit-text-fill-color:transparent] opacity-80 select-none pr-16 md:pr-32"
          >
            {w}
          </h1>
        ))}
      </motion.div>
    </div>
  );
}
