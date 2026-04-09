'use client';

import { motion, useTransform, AnimatePresence } from 'framer-motion';
import { useContext, useState, useEffect } from 'react';
import { ScrollContext } from './ScrollyCanvas';
import RollingText from './RollingText';

export default function Overlay() {
  const scrollYProgress = useContext(ScrollContext);
  const [roleIndex, setRoleIndex] = useState(0);

  const roles = [
    { ghost: "JAVA FS", main: "JAVA FULL STACK\nDEVELOPER" },
    { ghost: "FRONTEND", main: "FRONTEND\nDEVELOPER" },
    { ghost: "BACKEND", main: "BACKEND\nDEVELOPER" },
    { ghost: "AI & ML", main: "AI & ML\nDEVELOPER" },
    { ghost: "FULL STACK", main: "FULL STACK\nDEVELOPER" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  if (!scrollYProgress) return null;

  // Section 1: "My Name. Creative Developer."
  const opacity1 = useTransform(scrollYProgress, [0, 0.05, 0.15, 0.2, 1], [1, 1, 0, 0, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.15, 1], [0, -100, -100]);
  const display1 = useTransform(scrollYProgress, (pos) => pos > 0.2 ? "none" : "flex");

  // Section 2: "I build digital experiences."
  const opacity2 = useTransform(scrollYProgress, [0, 0.2, 0.25, 0.35, 0.4, 1], [0, 0, 1, 1, 0, 0]);
  const y2 = useTransform(scrollYProgress, [0, 0.2, 0.25, 0.35, 0.4, 1], [100, 100, 0, 0, -100, -100]);
  const display2 = useTransform(scrollYProgress, (pos) => pos < 0.2 || pos > 0.45 ? "none" : "block");

  // Section 3: "Learning by building..."
  const opacity3 = useTransform(scrollYProgress, [0, 0.45, 0.5, 0.6, 0.65, 1], [0, 0, 1, 1, 0, 0]);
  const y3 = useTransform(scrollYProgress, [0, 0.45, 0.5, 0.6, 0.65, 1], [100, 100, 0, 0, -100, -100]);
  const display3 = useTransform(scrollYProgress, (pos) => pos < 0.45 || pos > 0.75 ? "none" : "block");

  // Section 4: "Opportunities"
  const opacity4 = useTransform(scrollYProgress, [0, 0.75, 0.8, 0.95, 0.98, 1], [0, 0, 1, 1, 0, 0]);
  const y4 = useTransform(scrollYProgress, [0, 0.75, 0.8, 0.95, 0.98, 1], [100, 100, 0, 0, -100, -100]);
  const display4 = useTransform(scrollYProgress, (pos) => pos < 0.75 || pos > 1 ? "none" : "block");

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-10 p-8 md:p-16 flex flex-col justify-center">

      {/* Background Glows */}
      <div className="absolute top-[20%] left-[20%] w-96 h-96 bg-[#c084fc]/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[30rem] h-[30rem] bg-[#c084fc]/15 rounded-full blur-[120px] pointer-events-none" />

      {/* 0% Scroll - Split Design */}
      <motion.div
        style={{ opacity: opacity1, y: y1, display: display1 }}
        className="absolute inset-x-8 md:inset-x-32 top-1/2 -translate-y-1/2 flex items-center justify-between"
      >
        {/* Left Typography */}
        <div className="flex flex-col text-left">
          <p className="text-[#c084fc] text-lg md:text-xl font-semibold mb-1 tracking-wider">Hello! I&apos;m</p>
          <h1 className="text-4xl md:text-7xl font-black text-white shadow-black/50 drop-shadow-2xl leading-[1.1] tracking-tighter uppercase">
            <RollingText text="ABHAY" transition={{ duration: 0.5, delay: 0.05 }} />
            <br />
            <RollingText text="SINGH" transition={{ duration: 0.5, delay: 0.05 }} />
            <br />
            <RollingText text="RATHORE" transition={{ duration: 0.5, delay: 0.05 }} />
          </h1>
        </div>

        {/* Right Typography */}
        <div className="flex flex-col text-right hidden md:flex min-w-[400px]">
          <p className="text-[#c084fc] text-xl md:text-2xl font-semibold mb-2 tracking-wider mr-2">A Creative</p>
          <div className="relative inline-block text-right h-[180px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={roleIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="absolute right-0 top-0 w-max"
              >
                <h2 className="text-5xl md:text-[5rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-[#c084fc]/40 to-[#c084fc]/10 select-none absolute -top-10 -right-2 tracking-tighter blur-[2px] whitespace-nowrap">
                  <RollingText text={roles[roleIndex].ghost} transition={{ duration: 0.5, delay: 0.03 }} />
                </h2>
                <h2 className="text-3xl md:text-5xl font-black text-white shadow-black/50 drop-shadow-2xl tracking-tighter relative z-10 uppercase text-right flex flex-col items-end gap-1 md:gap-2 mt-2">
                  {roles[roleIndex].main.split('\n').map((line, i) => (
                    <span key={i} className="block relative z-9">
                      <RollingText text={line} transition={{ duration: 0.5, delay: 0.03 }} />
                    </span>
                  ))}
                </h2>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* 30% Scroll */}
      <motion.div
        style={{ opacity: opacity2, y: y2, display: display2 }}
        className="absolute left-8 md:left-24 max-w-2xl"
      >
        <h2 className="text-3xl md:text-3xl font-bold tracking-tighter leading-tight text-white drop-shadow-2xl">
          <RollingText text="Building things that actually work," transition={{ duration: 0.5, delay: 0.04 }} /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400"><RollingText text="scalable" transition={{ duration: 0.5, delay: 0.04 }} /></span>, <br /> <RollingText text="not just look good." transition={{ duration: 0.5, delay: 0.04 }} />
        </h2>
      </motion.div>

      {/* 60% Scroll */}
      <motion.div
        style={{ opacity: opacity3, y: y3, display: display3 }}
        className="absolute right-8 md:right-24 max-w-2xl text-right"
      >
        <h2 className="text-3xl md:text-3xl font-bold tracking-tighter leading-tight text-white drop-shadow-2xl">
          <RollingText text="Learning by building real projects," transition={{ duration: 0.5, delay: 0.04 }} /> <br /> <RollingText text="one step at a time." transition={{ duration: 0.5, delay: 0.04 }} />
        </h2>
      </motion.div>

      {/* 90% Scroll */}
      <motion.div
        style={{ opacity: opacity4, y: y4, display: display4 }}
        className="absolute left-8 md:left-24 top-[60%] max-w-2xl"
      >
        <h2 className="text-3xl md:text-3xl font-bold tracking-tighter leading-tight text-white drop-shadow-2xl">
          <RollingText text="Looking for opportunities to" transition={{ duration: 0.5, delay: 0.04 }} /> <br /> 
          <RollingText text="build, learn, and contribute" transition={{ duration: 0.5, delay: 0.04 }} /> <br /> 
          <span className="text-[#c084fc]"><RollingText text="to real-world products." transition={{ duration: 0.5, delay: 0.04 }} /></span>
        </h2>
      </motion.div>

    </div>
  );
}
