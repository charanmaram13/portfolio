import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Terminal, ShieldCheck, Zap } from 'lucide-react';
import { soundEngine } from '../utils/audioEngine';

interface LoadingScreenProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  "INITIALIZING CHARAN.AI ARCHITECTURE...",
  "LOADING NEURAL WEIGHTS & CORE LOGIC...",
  "INITIALIZING THREE.JS 3D ROBOT RIG [NOVA v2.4]...",
  "ESTABLISHING CONVERSATIONAL KNOWLEDGE BASE...",
  "SYNCING HYDERABAD TELEMETRY MATRIX...",
  "ILLUMINATING NOVA CYAN OCULAR SENSORS...",
  "ALL SYSTEMS ENGAGED. READY FOR TRANSMISSION."
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(10);

  useEffect(() => {
    // Sound FX
    soundEngine.playBootSound();

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < BOOT_LOGS.length - 1) {
          soundEngine.playBeep(600 + prev * 120, 0.04);
          setProgress(Math.min(100, Math.round(((prev + 2) / BOOT_LOGS.length) * 100)));
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 600);
          return prev;
        }
      });
    }, 450);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#05070d] text-cyan-400 p-6 select-none overflow-hidden">
      {/* Background Cyber Grid */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, #00f0ff 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="relative max-w-lg w-full flex flex-col items-center">
        {/* Animated Robot Eye Illumination Graphic */}
        <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-cyan-500/30 animate-ping opacity-30" />
          <div className="absolute inset-2 rounded-full border border-blue-500/40 animate-spin" style={{ animationDuration: '6s' }} />
          
          <div className="relative w-20 h-20 rounded-2xl bg-slate-950 border border-cyan-400/60 shadow-[0_0_35px_rgba(0,240,255,0.4)] flex items-center justify-around px-2">
            <motion.div
              animate={{
                scale: [0.2, 1.2, 1],
                opacity: [0.2, 1, 0.9],
              }}
              transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse" }}
              className="w-4 h-2.5 bg-cyan-400 rounded-xs shadow-[0_0_15px_#00f0ff]"
            />
            <motion.div
              animate={{
                scale: [0.2, 1.2, 1],
                opacity: [0.2, 1, 0.9],
              }}
              transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse", delay: 0.1 }}
              className="w-4 h-2.5 bg-cyan-400 rounded-xs shadow-[0_0_15px_#00f0ff]"
            />
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono tracking-widest uppercase mb-2">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>NOVA Core Online</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-wider text-white">
            CHARAN<span className="text-cyan-400">.AI</span>
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1 tracking-wide">
            "I Don't Just Write Code. I Build Possibilities."
          </p>
        </div>

        {/* Boot Logs Terminal Screen */}
        <div className="w-full bg-slate-950/80 border border-cyan-500/30 rounded-xl p-4 font-mono text-xs shadow-2xl backdrop-blur-md mb-6">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-cyan-500/20 text-[10px] text-slate-500">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3 h-3 text-cyan-400" /> SYSTEM BOOT DIAGNOSTICS
            </span>
            <span>MEM: 64TB // SECURE</span>
          </div>

          <div className="space-y-1.5 min-h-[90px]">
            {BOOT_LOGS.slice(0, currentStep + 1).map((log, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-slate-300"
              >
                <span className="text-cyan-400 font-bold">&gt;</span>
                <span className={idx === currentStep ? "text-cyan-300 font-semibold" : "text-slate-400"}>
                  {log}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full space-y-2">
          <div className="flex justify-between text-xs font-mono text-slate-400">
            <span>SYNCHRONIZING DIGITAL ENVIRONMENT</span>
            <span className="text-cyan-400 font-bold">{progress}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-cyan-500/30">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-cyan-300"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Skip Button */}
        <button
          onClick={() => {
            soundEngine.playSuccess();
            onComplete();
          }}
          className="mt-6 text-xs font-mono text-slate-400 hover:text-cyan-300 transition underline underline-offset-4 tracking-wider"
        >
          [ Skip Boot Sequence ]
        </button>
      </div>
    </div>
  );
};

