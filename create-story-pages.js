const fs = require('fs');
const path = require('path');

const storyPages = [
  {
    num: 4,
    title: "Good Girl 👨‍👩‍👧",
    emoji: "👨‍👩‍👧",
    content: [
      "Ishika has always been the soul of her family 💖 —",
      "a daughter who made her parents proud,",
      "a sister who shared endless love,",
      "and a cousin who kept every bond alive with joy and kindness 🌷"
    ],
    bgGradient: "from-pastelPink-50 to-lavender-100",
    cardBorder: "border-pastelPink-200",
    titleColor: "text-pastelPink-600"
  },
  {
    num: 5,
    title: "Humor 😂",
    emoji: "😂",
    content: [
      "Among all the cousins, Ishika was the one with the sparkling wit 🌟",
      "Her jokes and playful humor would turn any dull moment into laughter.",
      "She carried sunshine ☀️ in her words, making memories brighter for everyone."
    ],
    bgGradient: "from-lavender-50 to-gold-100",
    cardBorder: "border-gold-200",
    titleColor: "text-gold-600"
  },
  {
    num: 6,
    title: "Commerce Stream 📖",
    emoji: "📊",
    content: [
      "As school years passed, Ishika chose the Commerce stream with courage and confidence 📊",
      "Her dedication shone through late-night study sessions and endless hard work.",
      "She proved that excellence comes from both passion and persistence 🌼"
    ],
    bgGradient: "from-pastelPink-50 to-lavender-100",
    cardBorder: "border-lavender-200",
    titleColor: "text-lavender-600"
  },
  {
    num: 7,
    title: "University (DU) 🎓",
    emoji: "🏛️",
    content: [
      "Her efforts opened the doors of Delhi University 🏛️,",
      "where Ishika began her B.Com Honors journey.",
      "Walking through the grand campus, she carried dreams that sparkled with ambition 🌟"
    ],
    bgGradient: "from-gold-50 to-pastelPink-100",
    cardBorder: "border-gold-200",
    titleColor: "text-gold-600"
  },
  {
    num: 8,
    title: "College Life 🎭",
    emoji: "🎭",
    content: [
      "College was more than books for Ishika — it was life itself 🌸",
      "She led societies, engaged in social work, made beautiful friendships,",
      "and still shined academically 🌷.",
      "She became a leader with both heart and purpose."
    ],
    bgGradient: "from-lavender-50 to-pastelPink-100",
    cardBorder: "border-pastelPink-200",
    titleColor: "text-pastelPink-600"
  },
  {
    num: 9,
    title: "First Job 💼",
    emoji: "💼",
    content: [
      "With determination, Ishika cracked her very first job at KPMG as an auditor ✨",
      "It was the beginning of her professional journey,",
      "where she stepped into the world of finance with strength and pride 🌟"
    ],
    bgGradient: "from-pastelPink-50 to-gold-100",
    cardBorder: "border-gold-200",
    titleColor: "text-gold-600"
  },
  {
    num: 10,
    title: "Auditor Role 🕵️",
    emoji: "🔍",
    content: [
      "As an auditor, Ishika's sharp eyes and bright mind uncovered truths hidden in numbers 📊",
      "She helped bring honesty into finance,",
      "making an impact that went far beyond the office walls 🌍"
    ],
    bgGradient: "from-lavender-50 to-pastelPink-100",
    cardBorder: "border-lavender-200",
    titleColor: "text-lavender-600"
  },
  {
    num: 11,
    title: "Inspiration 🌈",
    emoji: "💡",
    content: [
      "Her time at KPMG was more than just work — it was inspiration 🌸",
      "Each challenge reminded her of her limitless potential.",
      "Ishika began to dream even bigger, ready to embrace new horizons ✨"
    ],
    bgGradient: "from-gold-50 to-lavender-100",
    cardBorder: "border-gold-200",
    titleColor: "text-gold-600"
  },
  {
    num: 12,
    title: "MBA Prep 📚",
    emoji: "📚",
    content: [
      "When it came to chasing dreams, Ishika never held back 🌷",
      "Day and night 🌙☀️, she poured her heart into preparing for the CAT exam.",
      "Her resilience was her magic — and her dreams began to take flight 🕊️"
    ],
    bgGradient: "from-pastelPink-50 to-lavender-100",
    cardBorder: "border-pastelPink-200",
    titleColor: "text-pastelPink-600"
  },
  {
    num: 14,
    title: "College Life II 🌸",
    emoji: "🎀",
    content: [
      "At IIM, Ishika embraced a new chapter full of colors 🎀",
      "She enjoyed her fresher's days 🎶, built bonds, and created lifelong memories.",
      "It was a celebration of growth, courage, and joy ✨"
    ],
    bgGradient: "from-lavender-50 to-gold-100",
    cardBorder: "border-lavender-200",
    titleColor: "text-lavender-600"
  },
  {
    num: 15,
    title: "Alumni Connection 🤝",
    emoji: "👑",
    content: [
      "Her journey of leadership continued when she was chosen for Alcom 💼,",
      "the Alumni Committee of IIM Amritsar.",
      "Here, she strengthened connections, built bridges 🌉,",
      "and left her mark of grace 🌷"
    ],
    bgGradient: "from-gold-50 to-pastelPink-100",
    cardBorder: "border-gold-200",
    titleColor: "text-gold-600"
  }
];

const createStoryPageComponent = (story) => {
  const componentContent = `import React from 'react';
import { motion } from 'framer-motion';
import './StoryPage${story.num}.css';
import NavButtons from '../common/NavButtons';

const StoryPage${story.num} = ({ goNext, goBack }) => {
  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br ${story.bgGradient} flex items-center justify-center p-6"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-6xl w-full">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Image Section */}
          <motion.div 
            className="relative ${story.num % 2 === 0 ? 'order-1 md:order-2' : ''}"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl ${story.cardBorder}">
              <div className="aspect-square bg-gradient-to-br from-pastelPink-100 to-lavender-100 rounded-2xl flex items-center justify-center text-8xl">
                ${story.emoji}
              </div>
              <div className="absolute -top-4 -right-4 text-4xl animate-bounce">
                💖
              </div>
              <div className="absolute -bottom-4 -left-4 text-3xl animate-pulse">
                ✨
              </div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div 
            className="space-y-6 ${story.num % 2 === 0 ? 'order-2 md:order-1' : ''}"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl ${story.cardBorder}">
              <motion.h2 
                className="text-3xl md:text-4xl font-handwritten ${story.titleColor} mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
              >
                ${story.title}
              </motion.h2>
              
              <motion.div
                className="space-y-4 text-lg font-clean text-softGray leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.3 }}
              >
                ${story.content.map((line, idx) => `<p${idx === 0 ? ' className="typewriter"' : ''}>${line}</p>`).join('\n                ')}
              </motion.div>
            </div>

            {/* Navigation */}
            <NavButtons onBack={goBack} onNext={goNext} step={${story.num}} totalSteps={15} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default StoryPage${story.num};`;

  return componentContent;
};

const createStoryPageCSS = (story) => {
  return `/* StoryPage${story.num} specific styles */
.story-card-${story.num} {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
}

.typewriter {
  overflow: visible;
  white-space: normal;
}`;
};

// Create all story page files
storyPages.forEach(story => {
  const componentDir = `src/components/StoryPage${story.num}`;
  const componentPath = path.join(componentDir, `StoryPage${story.num}.jsx`);
  const cssPath = path.join(componentDir, `StoryPage${story.num}.css`);
  
  // Create component file
  fs.writeFileSync(componentPath, createStoryPageComponent(story));
  
  // Create CSS file
  fs.writeFileSync(cssPath, createStoryPageCSS(story));
  
  console.log(`Created StoryPage${story.num}`);
});

console.log('All story pages created successfully!');
