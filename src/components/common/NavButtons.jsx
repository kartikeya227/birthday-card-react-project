import React from 'react';
import { motion } from 'framer-motion';

const NavButtons = ({ onBack, onNext, step, totalSteps }) => {
  return (
    <motion.div 
      className="flex justify-between items-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <motion.button
        onClick={onBack}
        className="px-6 py-3 bg-lavender-200 hover:bg-lavender-300 text-softGray font-clean rounded-full shadow-lg transition-all duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ← Back
      </motion.button>
      
      <div className="text-center">
        <span className="text-sm font-clean text-softGray bg-white/70 px-3 py-1 rounded-full">
          {step} of {totalSteps}
        </span>
      </div>

      <motion.button
        onClick={onNext}
        className="px-6 py-3 bg-gradient-to-r from-pastelPink-300 to-gold-300 text-softGray font-handwritten text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Next ✨
      </motion.button>
    </motion.div>
  );
};

export default NavButtons;


