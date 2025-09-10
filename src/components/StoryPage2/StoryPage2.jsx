import React from 'react';
import { motion } from 'framer-motion';
import './StoryPage2.css';
import NavButtons from '../common/NavButtons';
import TypewriterText from '../common/TypewriterText';
import PlaceholderImage from '../common/PlaceholderImage';

const StoryPage2 = ({ goNext, goBack }) => {
  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-lavender-50 to-pastelPink-100 flex items-center justify-center p-6"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-6xl w-full">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Content Section */}
          <motion.div 
            className="space-y-6 order-2 md:order-1"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-lavender-200 border-glow">
              <motion.h2 
                className="text-3xl md:text-4xl font-handwritten text-lavender-600 mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
              >
                Toddler Years 🧸
              </motion.h2>
              
              <motion.div
                className="space-y-4 text-lg font-clean text-softGray leading-relaxed break-words"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.1 }}
              >
                <p>
                  <TypewriterText text={"As a tiny toddler, Ishika's giggles could light up an entire room ✨ She spent her early years in Delhi, learning to walk, talk, and spread happiness everywhere. Her innocence and charm made every moment magical for her family 💕"} />
                </p>
              </motion.div>
            </div>

            {/* Navigation */}
            <NavButtons onBack={goBack} onNext={goNext} step={2} totalSteps={15} />
          </motion.div>

          {/* Image Section */}
          <motion.div 
            className="relative order-1 md:order-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/80">
              <div className="relative">
                <PlaceholderImage alt="Toddler years" />
                <img
                  src="/images/story-02-toddler-years.webp"
                  alt="Toddler years"
                  className="absolute inset-0 w-full h-full rounded-2xl object-cover"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>
              <div className="absolute -top-4 -right-4 text-4xl animate-bounce">
                🌈
              </div>
              <div className="absolute -bottom-4 -left-4 text-3xl animate-pulse">
                💫
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default StoryPage2;
