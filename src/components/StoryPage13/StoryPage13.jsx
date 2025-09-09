import React from 'react';
import { motion } from 'framer-motion';
import './StoryPage13.css';
import TypewriterText from '../common/TypewriterText';

const StoryPage13 = ({ goNext, goBack }) => {
  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-gold-50 to-pastelPink-100 flex items-center justify-center p-6"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-6xl w-full">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Image Section */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/80">
              <div className="aspect-square bg-gradient-to-br from-gold-100 to-pastelPink-100 rounded-2xl flex items-center justify-center text-8xl relative">
                🏛️
                <motion.div 
                  className="absolute top-4 left-4 text-3xl"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  🎓
                </motion.div>
                <motion.div 
                  className="absolute bottom-4 right-4 text-3xl"
                  animate={{ 
                    y: [0, -10, 0],
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                  ⭐
                </motion.div>
              </div>
              <div className="absolute -top-4 -right-4 text-4xl animate-bounce">
                🎉
              </div>
              <div className="absolute -bottom-4 -left-4 text-3xl animate-pulse">
                💫
              </div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gold-200">
              <motion.h2 
                className="text-3xl md:text-4xl font-handwritten text-gold-600 mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
              >
                IIM Admission 🎓
              </motion.h2>
              
              <motion.div
                className="space-y-4 text-lg font-clean text-softGray leading-relaxed break-words"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.3 }}
              >
                <p>
                  <TypewriterText text={"The hard work blossomed into success when Ishika was admitted to IIM Amritsar 🎉 It was one of India's finest business schools, and she entered with the sparkle of achievement in her eyes 💖"} />
                </p>
              </motion.div>

              <motion.div 
                className="mt-6 flex justify-center gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 2 }}
              >
                <motion.span 
                  className="text-3xl"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  🏆
                </motion.span>
                <span className="text-2xl animate-pulse">🌟</span>
                <motion.span 
                  className="text-3xl"
                  animate={{ 
                    y: [0, -5, 0],
                    rotate: [0, -10, 10, 0]
                  }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                >
                  🎊
                </motion.span>
              </motion.div>
            </div>

            {/* Navigation */}
            <motion.div 
              className="flex justify-between items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 2.5 }}
            >
              <motion.button
                onClick={goBack}
                className="px-6 py-3 bg-lavender-200 hover:bg-lavender-300 text-softGray font-clean rounded-full shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ← Back
              </motion.button>
              
              <div className="text-center">
                <span className="text-sm font-clean text-softGray bg-white/70 px-3 py-1 rounded-full">
                  13 of 15
                </span>
              </div>

              <motion.button
                onClick={goNext}
                className="px-6 py-3 bg-gradient-to-r from-gold-300 to-pastelPink-300 text-softGray font-handwritten text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Next ✨
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default StoryPage13;
