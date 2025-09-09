import React, { useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';

const random = (min, max) => Math.random() * (max - min) + min;

const Floater = ({ emoji, x, y, size = 48, constraintsRef }) => {
  const controls = useAnimation();

  const onTap = async () => {
    // Bounce and float away a bit, then return
    await controls.start({ scale: 1.2, transition: { type: 'spring', stiffness: 500, damping: 14 } });
    await controls.start({
      x: `+=${random(-120, 120)}`,
      y: `+=${random(-140, -60)}`,
      rotate: random(-30, 30),
      transition: { type: 'spring', stiffness: 140, damping: 12 }
    });
    await controls.start({ x: 0, y: 0, rotate: 0, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 12 } });
  };

  return (
    <motion.div
      style={{ left: x, top: y, fontSize: size, touchAction: 'none' }}
      className="absolute select-none cursor-pointer"
      drag
      dragElastic={0.2}
      dragMomentum={true}
      dragConstraints={constraintsRef}
      onTap={onTap}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      animate={controls}
      transition={{ type: 'spring', stiffness: 80, damping: 12 }}
    >
      {emoji}
    </motion.div>
  );
};

const InteractiveFloaters = () => {
  const constraintsRef = useRef(null);
  const floaters = [
    { emoji: '🎈', x: '10%', y: '15%', size: 56 },
    { emoji: '🎈', x: '80%', y: '10%', size: 48 },
    { emoji: '✨', x: '20%', y: '65%', size: 40 },
    { emoji: '💫', x: '85%', y: '55%', size: 44 },
    { emoji: '🎉', x: '45%', y: '20%', size: 52 },
  ];

  return (
    <div className="absolute inset-0" ref={constraintsRef}>
      {floaters.map((f, i) => (
        <Floater key={i} emoji={f.emoji} x={f.x} y={f.y} size={f.size} constraintsRef={constraintsRef} />
      ))}
      {/* Extra floaters away from CTA/text area (reserved center band) */}
      {[
        { emoji: '✨', x: '5%', y: '25%', size: 36 },
        { emoji: '✨', x: '90%', y: '30%', size: 36 },
        { emoji: '🎈', x: '8%', y: '75%', size: 50 },
        { emoji: '🎈', x: '92%', y: '70%', size: 50 },
        { emoji: '💫', x: '15%', y: '10%', size: 40 },
        { emoji: '💫', x: '85%', y: '85%', size: 40 },
      ].map((f, i) => (
        <Floater key={`extra-${i}`} emoji={f.emoji} x={f.x} y={f.y} size={f.size} constraintsRef={constraintsRef} />
      ))}
    </div>
  );
};

export default InteractiveFloaters;


