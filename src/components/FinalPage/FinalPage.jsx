import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import './FinalPage.css';
import LottiePlayer from '../common/LottiePlayer';

const FinalPage = ({ goBack }) => {
  const [showFirstMessage, setShowFirstMessage] = useState(true);
  const [showFinalMessage, setShowFinalMessage] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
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

    // Show final message after 3 seconds
    const timer = setTimeout(() => {
      setShowFirstMessage(false);
      setTimeout(() => {
        setShowFinalMessage(true);
        setShowConfetti(true);
      }, 500);
    }, 3000);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-gold-100 via-pastelPink-100 to-lavender-100 flex flex-col items-center justify-center relative overflow-hidden p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {showConfetti && !prefersReducedMotion && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={true}
          numberOfPieces={150}
          colors={['#f8b2d4', '#e6e6fa', '#ffd700', '#f8f8f2', '#ff9ff3']}
        />
      )}

      {/* Optional Lottie animation placeholder (pass animationData to enable) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <LottiePlayer
          animationUrl={prefersReducedMotion ? null : 'https://assets7.lottiefiles.com/packages/lf20_u4yrau.json'}
          height={240}
          width={240}
          style={{ opacity: 0.2 }}
        />
      </div>

      {/* Floating celebration elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-10 left-10 text-6xl"
          animate={{ 
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          🎈
        </motion.div>
        <motion.div
          className="absolute top-20 right-20 text-5xl"
          animate={{ 
            y: [0, -25, 0],
            rotate: [0, -15, 15, 0]
          }}
          transition={{ 
            duration: 3.5, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 1
          }}
        >
          🎊
        </motion.div>
        <motion.div
          className="absolute bottom-20 left-20 text-4xl"
          animate={{ 
            y: [0, -20, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 5, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 2
          }}
        >
          🌟
        </motion.div>
        <motion.div
          className="absolute bottom-10 right-10 text-5xl"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 1.5
          }}
        >
          🎁
        </motion.div>
      </div>

      <div className="text-center z-10 max-w-4xl">
        <AnimatePresence mode="wait">
          {showFirstMessage && (
            <motion.div
              key="first"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 1 }}
              className="space-y-6"
            >
              <motion.h1 
                className="text-4xl md:text-6xl font-handwritten text-gold-600 mb-8"
                animate={{ 
                  scale: [1, 1.05, 1],
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                And here we are today... 🌸
              </motion.h1>
              
              <motion.h2 
                className="text-3xl md:text-5xl font-elegant text-pastelPink-600"
                animate={{ 
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ 
                  duration: 7, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 0.5
                }}
              >
                11 September 2025
              </motion.h2>
              
              <motion.h3 
                className="text-2xl md:text-4xl font-handwritten text-lavender-600"
                animate={{ 
                  y: [0, -5, 0]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 1
                }}
              >
                Happy 24th Birthday Ishika! 🎂
              </motion.h3>
            </motion.div>
          )}

          {showFinalMessage && (
            <motion.div
              key="final"
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="space-y-8"
            >
              <motion.div 
                className="border-glow p-[2px] rounded-3xl"
                animate={{ 
                  boxShadow: [
                    "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                    "0 25px 50px -12px rgba(255, 215, 0, 0.3)",
                    "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                  ]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-12 shadow-2xl">
                <motion.div 
                  className="mb-6 flex justify-center gap-2"
                  animate={{ 
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                >
                  <span className="text-3xl">💖</span>
                  <span className="text-4xl">💝</span>
                  <span className="text-3xl">💖</span>
                </motion.div>

                <motion.h1 
                  className="text-4xl md:text-6xl font-handwritten text-pastelPink-600 mb-4"
                >
                  Happy Birthday Ishika,
                </motion.h1>
                
                <motion.h2 
                  className="text-3xl md:text-5xl font-handwritten text-lavender-700 mb-8"
                >
                  I love you Ishika
                </motion.h2>
                
                <div className="mx-auto my-6 h-px w-24 bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

                <motion.p 
                  className="text-2xl md:text-3xl font-elegant text-gold-600"
                  animate={{ 
                    opacity: [0.8, 1, 0.8]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: 2
                  }}
                >
                  ~ Kartikeya 💌
                </motion.p>

                <motion.div 
                  className="mt-8 flex justify-center gap-4"
                  animate={{ 
                    y: [0, -10, 0]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: 3
                  }}
                >
                  <span className="text-4xl">🕯️</span>
                  <span className="text-4xl">🕯️</span>
                  <span className="text-4xl">🕯️</span>
                </motion.div>

                <motion.p 
                  className="mt-6 text-xl font-handwritten text-pastelPink-500"
                  animate={{ 
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    duration: 2.5, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: 4
                  }}
                >
                  Make a wish! 🎂
                </motion.p>
                </div>
              </motion.div>

              {/* Back to beginning button */}
              <motion.button
                onClick={() => window.location.reload()}
                className="px-8 py-4 bg-gradient-to-r from-pastelPink-300 to-lavender-300 text-softGray font-handwritten text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-gold-400"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 2 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🔄 Experience the journey again
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sparkles background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          >
            ✨
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default FinalPage;
