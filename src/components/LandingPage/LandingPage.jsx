import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import './LandingPage.css';
import InteractiveFloaters from './InteractiveFloaters';

const LandingPage = ({ goNext }) => {
  const [showConfetti, setShowConfetti] = useState(true);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    
    // Stop confetti after 5 seconds
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 5000);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div 
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-pastelPink-100 via-lavender-100 to-pastelPink-200"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {showConfetti && !prefersReducedMotion && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={200}
          colors={['#f8b2d4', '#e6e6fa', '#ffd700', '#f8f8f2', '#ff9ff3']}
        />
      )}

      {/* Center overlay removed to avoid cross/overlay artifacts */}

      {/* Interactive floaters (balloons/sparkles) */}
      <InteractiveFloaters />

      {/* Main content */}
      <div className="text-center z-10 px-6">
        <motion.h1 
          className="text-4xl md:text-6xl font-handwritten text-pastelPink-600 mb-4 flex items-center gap-3"
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            duration: 1, 
            delay: 0.5, 
            type: "spring", 
            bounce: 0.6 
          }}
        >
          <span className="heart-beat">💖</span>
          <span>What is today?!</span>
        </motion.h1>

        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <h2 className="text-2xl md:text-4xl font-handwritten text-lavender-600 mb-2">
            It's 11 September...
          </h2>
          <h2 className="text-3xl md:text-5xl font-handwritten text-gold-500 font-bold">
            It's Ishika's birthday! 🎂
          </h2>
        </motion.div>

        <motion.div
          className="flex justify-center items-center gap-4 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
        >
          <span className="text-4xl animate-bounce">🎉</span>
          <span className="text-5xl animate-pulse">🎊</span>
          <span className="text-4xl animate-bounce" style={{ animationDelay: '0.5s' }}>🌟</span>
          <span className="text-5xl animate-pulse" style={{ animationDelay: '1s' }}>🎁</span>
        </motion.div>

        <motion.button
          onClick={goNext}
          className="px-8 py-4 bg-gradient-to-r from-pastelPink-300 to-lavender-300 text-softGray font-handwritten text-xl rounded-full border-2 border-gold-400 shadow-lg transition-all duration-300"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 10 }}
          transition={{ duration: 0.8, delay: 3 }}
          whileHover={{ 
            y: 18,
            scale: 1.06,
            boxShadow: "0 25px 30px -10px rgba(0,0,0,0.2)"
          }}
          whileTap={{ y: 22, scale: 0.98 }}
        >
          ✨ Click me to see your journey so far ✨
        </motion.button>

        <motion.p
          className="mt-6 text-lg font-clean text-softGray opacity-80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 1, delay: 4 }}
        >
          A magical story awaits... 💫
        </motion.p>
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 text-2xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          ✨
        </motion.div>
        <motion.div
          className="absolute top-1/3 right-1/3 text-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.3, 1, 0.3]
          }}
          transition={{ 
            duration: 2.5, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 1
          }}
        >
          💫
        </motion.div>
        <motion.div
          className="absolute bottom-1/3 left-1/3 text-2xl"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 2
          }}
        >
          🌟
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LandingPage;
