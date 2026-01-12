import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// @component: FuturisticButtonPage
export const FuturisticButtonPage = () => {
  const [isActive, setIsActive] = useState(false);
  const toggleState = () => setIsActive(prev => !prev);

  // Constants for colors
  const activeColor = "rgba(255, 30, 30, 0.8)"; // Red
  const idleColor = "rgba(30, 150, 255, 0.8)"; // Blue
  const activeGlow = "0 0 40px rgba(255, 30, 30, 0.4), 0 0 100px rgba(255, 30, 30, 0.2)";
  const idleGlow = "0 0 40px rgba(30, 150, 255, 0.4), 0 0 100px rgba(30, 150, 255, 0.2)";

  // @return
  return <div className="relative h-screen w-screen bg-[#050505] overflow-hidden flex flex-col items-center justify-center font-sans">
      {/* Viewport Edge Glow */}
      <motion.div animate={{
      boxShadow: isActive ? `inset 0 0 100px 20px rgba(255, 30, 30, 0.15)` : `inset 0 0 100px 20px rgba(30, 150, 255, 0.15)`
    }} transition={{
      duration: 0.6
    }} className="absolute inset-0 pointer-events-none z-0" />

      {/* Top Center Text */}
      <div className="absolute top-12 left-0 right-0 flex justify-center z-10">
        <div className="flex flex-col items-center">
          <motion.h1 initial={{
          opacity: 0,
          y: -20
        }} animate={{
          opacity: 1,
          y: 0
        }} className="text-white/40 text-xs tracking-[0.5em] uppercase font-light mb-2">
            System Status: {isActive ? "Red" : "Blue"}
          </motion.h1>
          <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} className="text-white text-2xl tracking-[0.3em] font-bold">
            {isActive ? "PLAYER 2" : "PLAYER 1"}
          </motion.div>
          <motion.div animate={{
          width: isActive ? "100%" : "40%",
          backgroundColor: isActive ? "#ff1e1e" : "#1e96ff"
        }} className="h-[1px] mt-2 transition-all duration-700 ease-out opacity-50" />
        </div>
      </div>

      {/* Main Interface Group */}
      <div className="relative flex items-center justify-center">
        
        {/* Chrome Bezel Outer Ring */}
        <div className="absolute w-[320px] h-[320px] rounded-full border border-white/5 bg-gradient-to-b from-white/10 to-transparent flex items-center justify-center backdrop-blur-sm shadow-2xl">
          {/* Internal Chrome Shadow / Depth */}
          <div className="w-[316px] h-[316px] rounded-full bg-black/40 shadow-inner flex items-center justify-center">
            
            {/* The "Light" in the center behind the button */}
            <motion.div animate={{
            backgroundColor: isActive ? activeColor : idleColor,
            boxShadow: isActive ? activeGlow : idleGlow,
            scale: [1, 1.05, 1]
          }} transition={{
            scale: {
              repeat: Infinity,
              duration: 3,
              ease: "easeInOut"
            },
            backgroundColor: {
              duration: 0.5
            },
            boxShadow: {
              duration: 0.5
            }
          }} className="absolute w-24 h-24 rounded-full blur-xl opacity-80" />

            {/* Futuristic Button */}
            <motion.button whileHover={{
            scale: 1.02
          }} whileTap={{
            scale: 0.95
          }} onClick={toggleState} className="relative z-20 group outline-none">
              {/* Button Body */}
              <div className="w-48 h-48 rounded-full bg-[#111] border-2 border-white/10 flex items-center justify-center overflow-hidden transition-colors duration-500 group-hover:border-white/20">
                
                {/* Micro-textures/Reflections */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
                
                {/* Button Icon / Core */}
                <div className="relative w-32 h-32 rounded-full border border-white/5 flex items-center justify-center">
                  <motion.div animate={{
                  borderColor: isActive ? "rgba(255, 30, 30, 0.5)" : "rgba(30, 150, 255, 0.5)",
                  opacity: isActive ? [0.5, 1, 0.5] : 1
                }} transition={isActive ? {
                  repeat: Infinity,
                  duration: 1.5
                } : {}} className="w-20 h-20 rounded-full border-4 flex items-center justify-center">
                    <motion.div animate={{
                    backgroundColor: isActive ? "#ff1e1e" : "#1e96ff",
                    scale: isActive ? [0.8, 1, 0.8] : 1
                  }} className="w-6 h-6 rounded-sm shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                  </motion.div>
                </div>

                {/* Circular Progress/Ring Decoration */}
                <svg className="absolute w-full h-full -rotate-90 pointer-events-none">
                  <circle cx="96" cy="96" r="90" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <motion.circle cx="96" cy="96" r="90" fill="transparent" stroke={isActive ? "#ff1e1e" : "#1e96ff"} strokeWidth="2" strokeDasharray="565" animate={{
                  strokeDashoffset: isActive ? 0 : 565,
                  opacity: isActive ? 0.6 : 0.2
                }} transition={{
                  duration: 1,
                  ease: "easeInOut"
                }} />
                </svg>
              </div>
            </motion.button>
          </div>
        </div>

        {/* Ambient Orbiting Elements */}
        {[0, 1, 2].map(i => <motion.div key={i} className="absolute border border-white/10 rounded-full pointer-events-none" style={{
        width: 380 + i * 60,
        height: 380 + i * 60
      }} animate={{
        rotate: 360
      }} transition={{
        duration: 20 + i * 10,
        repeat: Infinity,
        ease: "linear"
      }}>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white/20" />
          </motion.div>)}
      </div>

      {/* Dynamic Background Noise/Grid */}
      <div className="absolute inset-0 z-[-1] opacity-20 pointer-events-none">
        <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }} />
      </div>

      {/* Decorative Corner Text Elements */}
      <div className="absolute bottom-8 left-12 flex flex-col gap-1 z-10">
        <span className="text-white/20 text-[10px] tracking-widest uppercase" style={{
        display: "none"
      }}>System Core v4.2</span>
        <span className="text-white/10 text-[8px] tracking-[0.3em] uppercase" style={{
        display: "none"
      }}>Auth-Level: Commander</span>
      </div>
      
      <div className="absolute bottom-8 right-12 flex flex-col items-end gap-1 z-10">
        <span className="text-white/20 text-[10px] tracking-widest uppercase" style={{
        display: "none"
      }}>croakgantry</span>
        <span className="text-white/10 text-[8px] tracking-[0.3em] uppercase" style={{
        display: "none"
      }}>croakgantry</span>
      </div>

      {/* Pulse Overlays for State Change */}
      <AnimatePresence>
        {isActive && <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} className="absolute inset-0 pointer-events-none bg-red-500/5 z-0 mix-blend-screen" />}
      </AnimatePresence>
    </div>;
};