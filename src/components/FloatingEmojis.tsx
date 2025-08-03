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
      }, 4500); // Increased to match longer animation duration
    }, 1200); // Slightly slower spawn rate for better performance

    return () => clearInterval(interval);
  }, []);

  const getInitialPosition = (corner: string) => {
    const margin = 50; // Distance from edge where emojis start
    switch (corner) {
      case 'top-left':
        return { x: margin, y: margin };
      case 'top-right':
        return { x: window.innerWidth - margin, y: margin };
      case 'bottom-left':
        return { x: margin, y: window.innerHeight - margin };
      case 'bottom-right':
        return { x: window.innerWidth - margin, y: window.innerHeight - margin };
      default:
        return { x: margin, y: margin };
    }
  };

  const getAnimatePosition = (corner: string) => {
    const margin = 50;
    const range = 120; // Maximum distance from corner
    
    // Generate random position within corner area
    const randomX = Math.random() * range;
    const randomY = Math.random() * range;
    
    switch (corner) {
      case 'top-left':
        return { 
          x: margin + randomX, 
          y: margin + randomY 
        };
      case 'top-right':
        return { 
          x: window.innerWidth - margin - randomX, 
          y: margin + randomY 
        };
      case 'bottom-left':
        return { 
          x: margin + randomX, 
          y: window.innerHeight - margin - randomY 
        };
      case 'bottom-right':
        return { 
          x: window.innerWidth - margin - randomX, 
          y: window.innerHeight - margin - randomY 
        };
      default:
        return { x: margin, y: margin };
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
              scale: 0.5
            }}
            animate={{
              ...getAnimatePosition(emojiObj.corner),
              opacity: [0, 1, 1, 1, 0],
              rotate: [0, 90, 180, 270, 360],
              scale: [0.5, 1.2, 1, 1, 0.3],
              y: [
                getInitialPosition(emojiObj.corner).y,
                getAnimatePosition(emojiObj.corner).y - 20,
                getAnimatePosition(emojiObj.corner).y,
                getAnimatePosition(emojiObj.corner).y - 10,
                getAnimatePosition(emojiObj.corner).y
              ]
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{
              duration: 4,
              ease: [0.4, 0.0, 0.2, 1],
              times: [0, 0.25, 0.5, 0.75, 1]
            }}
            className="absolute text-4xl floating-emoji"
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