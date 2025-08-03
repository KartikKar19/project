import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const emojis = ['💦', '🔥', '😈', '🍆', '🍑', '💋', '😏', '🥵', '💕', '✨', '🌶️', '👅', '💥', '🎯', '⚡'];

interface FloatingEmoji {
  id: number;
  emoji: string;
  corner: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  delay: number;
}

const FloatingEmojis: React.FC = () => {
  const [activeEmojis, setActiveEmojis] = useState<FloatingEmoji[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const corners = ['top-left', 'top-right', 'bottom-left', 'bottom-right'] as const;
      const newEmoji: FloatingEmoji = {
        id: Date.now() + Math.random(),
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        corner: corners[Math.floor(Math.random() * corners.length)],
        delay: 0
      };

      setActiveEmojis(prev => [...prev, newEmoji]);

      // Remove emoji after animation completes
      setTimeout(() => {
        setActiveEmojis(prev => prev.filter(emoji => emoji.id !== newEmoji.id));
      }, 3000);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  const getInitialPosition = (corner: string) => {
    switch (corner) {
      case 'top-left':
        return { x: -100, y: -100 };
      case 'top-right':
        return { x: window.innerWidth + 100, y: -100 };
      case 'bottom-left':
        return { x: -100, y: window.innerHeight + 100 };
      case 'bottom-right':
        return { x: window.innerWidth + 100, y: window.innerHeight + 100 };
      default:
        return { x: -100, y: -100 };
    }
  };

  const getAnimatePosition = (corner: string) => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const offset = 150;
    
    switch (corner) {
      case 'top-left':
        return { x: centerX - offset, y: centerY - offset };
      case 'top-right':
        return { x: centerX + offset, y: centerY - offset };
      case 'bottom-left':
        return { x: centerX - offset, y: centerY + offset };
      case 'bottom-right':
        return { x: centerX + offset, y: centerY + offset };
      default:
        return { x: centerX, y: centerY };
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <AnimatePresence>
        {activeEmojis.map((emojiObj) => (
          <motion.div
            key={emojiObj.id}
            initial={{
              ...getInitialPosition(emojiObj.corner),
              opacity: 0,
              rotate: 0,
              scale: 0.3
            }}
            animate={{
              ...getAnimatePosition(emojiObj.corner),
              opacity: [0, 1, 1, 1, 0],
              rotate: [0, 180, 360],
              scale: [0.3, 1.5, 1.2, 1.2, 0.5]
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{
              duration: 3,
              ease: "easeInOut",
              times: [0, 0.2, 0.5, 0.8, 1]
            }}
            className="absolute text-5xl floating-emoji"
            style={{ zIndex: -1 }}
          >
            {emojiObj.emoji}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default FloatingEmojis;