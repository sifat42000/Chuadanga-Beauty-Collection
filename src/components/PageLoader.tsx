import React from 'react';
import { motion } from 'motion/react';

const PageLoader: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-white">
      <div className="relative w-24 h-24 mb-6">
        {/* Outer Ring */}
        <motion.div 
          className="absolute inset-0 border-t-2 border-r-2 border-primary rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        {/* Inner Ring */}
        <motion.div 
          className="absolute inset-2 border-b-2 border-l-2 border-[#BCAAA4] rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
        {/* Center Logo/Text */}
        <div className="absolute inset-0 flex items-center justify-center font-serif text-primary font-bold italic text-sm">
          রূপকথা
        </div>
      </div>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-[#332D2B] font-bold tracking-[0.2em] uppercase text-[10px]"
      >
        লোড হচ্ছে...
      </motion.p>
    </div>
  );
};

export default PageLoader;
