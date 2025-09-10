import React from 'react';
import { motion } from 'framer-motion';
import './StoryPage3.css';
import NavButtons from '../common/NavButtons';
import TypewriterText from '../common/TypewriterText';
import PlaceholderImage from '../common/PlaceholderImage';

const StoryPage3 = ({ goNext, goBack }) => {
  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-pastelPink-50 to-lavender-100 flex items-center justify-center p-6"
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
              <div className="relative">
                <PlaceholderImage alt="School in Noida" />
                <img
                  src="/images/story-03-school-noida.webp"
                  alt="School in Noida"
                  className="absolute inset-0 w-full h-full rounded-2xl object-cover"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>
              <div className="absolute -top-4 -right-4 text-4xl animate-bounce">
                🌸
              </div>
              <div className="absolute -bottom-4 -left-4 text-3xl animate-pulse">
                ⭐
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
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-pastelPink-200 border-glow">
              <motion.h2 
                className="text-3xl md:text-4xl font-handwritten text-pastelPink-600 mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
              >
                School in Noida 🎒
              </motion.h2>
              
              <motion.div
                className="space-y-4 text-lg font-clean text-softGray leading-relaxed break-words"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.3 }}
              >
                <p>
                  <TypewriterText text={"Soon, a new chapter began when Ishika moved to Noida 🌸 She stepped into the classrooms of Ryan International School, carrying curiosity in her heart. Bright-eyed and eager 📚, she started her journey of learning and growing."} />
                </p>
              </motion.div>

              <motion.div 
                className="mt-6 flex justify-center gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 2 }}
              >
                <span className="text-2xl animate-bounce">🏫</span>
                <span className="text-2xl animate-pulse">📖</span>
                <span className="text-2xl animate-bounce" style={{ animationDelay: '0.5s' }}>✏️</span>
              </motion.div>
            </div>

            {/* Navigation */}
            <NavButtons onBack={goBack} onNext={goNext} step={3} totalSteps={15} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default StoryPage3;
