import React, { useEffect, useState } from 'react';

const TypewriterText = ({ text = '', speed = 25, className = '' }) => {
  const [output, setOutput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    let i = 0;
    let timer;
    const step = () => {
      i += 1;
      setOutput(text.slice(0, i));
      if (i < text.length) {
        timer = setTimeout(step, speed);
      } else {
        setIsTyping(false);
      }
    };
    setOutput('');
    setIsTyping(true);
    step();
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [text, speed]);

  return (
    <span className={`typewriter ${className}`}>
      {output}
      {isTyping && <span className="typewriter-caret" />}
    </span>
  );
};

export default TypewriterText;


