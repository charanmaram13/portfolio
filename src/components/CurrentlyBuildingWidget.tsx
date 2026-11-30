import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Hammer } from 'lucide-react';

export const CurrentlyBuildingWidget: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setClickCount(prev => prev + 1)}
      whileHover={{ y: -3 }}
      className="inline-flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-2xl bg-white border border-[#E8E8E3] shadow-sm hover:shadow-md hover:border-[#4169E1]/40 transition-all duration-300 cursor-pointer select-none max-w-md"
    >
      {/* Tiny Animated Geometric Assembly Scene */}
      <div className="relative w-14 h-12 flex items-end justify-center pb-1 bg-[#FAFAF7] rounded-xl border border-[#E8E8E3]/80 p-2 shrink-0">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[radial-gradient(#D8D8D3_1px,transparent_1px)] [background-size:6px_6px] opacity-40 rounded-xl" />

        {/* Foundation Slab */}
        <div className="relative flex flex-col items-center">
          {/* Top Geometric Apex Cube */}
          <motion.div
            key={`cube-${clickCount}`}
            animate={{
              y: isHovered ? [-2, -6, -2] : [0, -3, 0],
              rotate: isHovered ? [0, 8, -8, 0] : 0,
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-3.5 h-3.5 rounded-xs bg-[#4169E1] shadow-xs z-30 mb-0.5 border border-blue-600/20"
          />

          {/* Cross Beam */}
          <motion.div
            animate={{
              scaleX: isHovered ? 1.08 : 1,
            }}
            transition={{ duration: 0.3 }}
            className="w-7 h-2 rounded-xs bg-[#202124] shadow-2xs z-20 mb-0.5"
          />

          {/* Dual Pillar Blocks */}
          <div className="flex gap-1.5 z-10 mb-0.5">
            <motion.div 
              animate={{ height: isHovered ? 10 : 8 }}
              className="w-2.5 h-2 rounded-xs bg-[#6B7280]" 
            />
            <motion.div 
              animate={{ height: isHovered ? 10 : 8 }}
              className="w-2.5 h-2 rounded-xs bg-[#9CA3AF]" 
            />
          </div>

          {/* Base Foundation Plate */}
          <div className="w-10 h-1.5 rounded-full bg-[#E8E8E3]" />
        </div>
      </div>

      {/* Widget Text & Progress Details */}
      <div className="flex flex-col text-left">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4169E1] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4169E1]" />
          </span>
          <span className="text-[11px] font-semibold tracking-wider uppercase text-[#4169E1]">
            Currently Building
          </span>
        </div>

        <p className="text-xs font-medium text-[#202124] mt-0.5">
          Building ideas into useful products.
        </p>

        {/* Minimal Progress Indicator */}
        <div className="flex items-center gap-2.5 mt-2">
          <div className="w-28 sm:w-32 h-1.5 bg-[#F0F0EB] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#4169E1] rounded-full"
              initial={{ width: '45%' }}
              animate={{ width: isHovered ? '92%' : '76%' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </div>
          <span className="text-[10px] font-mono font-medium text-[#6B7280]">
            {isHovered ? '92%' : '76%'}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export const BuildInProgressWidget = CurrentlyBuildingWidget;
export default CurrentlyBuildingWidget;
