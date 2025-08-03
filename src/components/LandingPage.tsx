import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Calendar, Shield, PlayCircle, AlertTriangle, Camera, Mic } from 'lucide-react';

interface LandingPageProps {
  onStartQuiz: () => void;
  onNavigate: (page: string) => void;
}

const features = [
  {
    id: 'texting-starters',
    icon: MessageCircle,
    title: "Texting Starters (Icebreakers)",
    description: "Never run out of conversation starters that actually work"
  },
  {
    id: 'sexting-progression',
    icon: Heart,
    title: "Sexting Progression 🤭",
    description: "Learn how to escalate conversations naturally and confidently"
  },
  {
    id: 'texting-psychology',
    icon: "🧠",
    title: "Texting Psychology",
    description: "Understand the psychology behind attraction through text"
  },
  {
    id: 'daily-calendar',
    icon: Calendar,
    title: "Daily Flirting Calendar",
    description: "Get daily prompts delivered to your inbox to keep the spark alive"
  },
  {
    id: 'roleplay-templates',
    icon: PlayCircle,
    title: "Roleplay Templates",
    description: "Ready-to-use scenarios that drive them wild"
  },
  {
    id: 'red-flags',
    icon: AlertTriangle,
    title: "Red Flags & Texting Mistakes",
    description: "Avoid the mistakes that kill attraction instantly"
  },
  {
    id: 'screenshot-examples',
    icon: Camera,
    title: "Screenshot Examples",
    description: "Real conversation examples that actually worked"
  },
  {
    id: 'voice-notes',
    icon: Mic,
    title: "Confidence Voice Notes",
    description: "Coming soon - Audio guides for next-level confidence"
  },
  {
    id: 'couple-mode',
    icon: "💕",
    title: "Couple Mode",
    description: "Future Drop - Spice up existing relationships"
  }
];

const LandingPage: React.FC<LandingPageProps> = ({ onStartQuiz, onNavigate }) => {
  return (
    <div className="min-h-screen text-white">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-8xl font-black mb-6 neon-text">
            TEXT LIKE A 
            <span className="text-pink-400"> PRO</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Master the art of seductive texting and never send a boring message again. 
            Turn your phone into the ultimate weapon of attraction.
          </p>
          
          <motion.button
            onClick={onStartQuiz}
            whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(236, 72, 153, 1)" }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 px-12 rounded-full text-xl neon-glow hover:from-pink-400 hover:to-purple-500 transition-all duration-300"
          >
            Let's Get Started 🔥
          </motion.button>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80, rotateX: 45 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: index * 0.05, duration: 0.4, type: "spring", stiffness: 120 }}
              whileHover={{ y: -15, scale: 1.05, rotateY: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate(feature.id)}
              className="glass-effect rounded-2xl p-6 hover:neon-glow transition-all duration-300 cursor-pointer"
            >
              <div className="text-4xl mb-4 text-center">
                {typeof feature.icon === 'string' ? (
                  <span>{feature.icon}</span>
                ) : (
                  <feature.icon className="w-10 h-10 mx-auto text-pink-400" />
                )}
              </div>
              <h3 className="text-lg font-bold mb-2 text-center text-pink-300">
                {feature.title}
              </h3>
              <p className="text-gray-300 text-sm text-center leading-relaxed">
                {feature.description}
              </p>
              {(feature.id === 'voice-notes' || feature.id === 'couple-mode') && (
                <div className="mt-3 text-center">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                    COMING SOON
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Daily Calendar Preview */}
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5, type: "spring", stiffness: 100 }}
          className="glass-effect rounded-3xl p-8 mb-20"
        >
          <h2 className="text-3xl font-bold text-center mb-8 neon-text">
            📅 Daily Flirting Calendar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
            {[
              { day: 'Mon', text: 'One-line compliment' },
              { day: 'Tue', text: 'Dirty question day' },
              { day: 'Wed', text: '"What if we were.." texts' },
              { day: 'Thu', text: 'Screenshot bait' },
              { day: 'Fri', text: '"If we were alone rn..."' },
              { day: 'Sat', text: 'Voice note + tease' },
              { day: 'Sun', text: 'No text - make them miss you' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, rotateY: 90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                transition={{ delay: 0.5 + index * 0.05, duration: 0.3 }}
                whileHover={{ scale: 1.1, rotateY: 10 }}
                className="bg-gradient-to-br from-pink-500/20 to-purple-600/20 rounded-xl p-4 text-center border border-pink-400/30"
              >
                <div className="font-bold text-pink-300 mb-2">{item.day}</div>
                <div className="text-xs text-gray-300">{item.text}</div>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-gray-400 mt-6">
            Get these delivered to your inbox daily when you subscribe to our newsletter 💌
          </p>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5, type: "spring", stiffness: 100 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold mb-6 neon-text">
            Ready to Level Up Your Game?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Take our personalized assessment and get your custom texting strategy
          </p>
          
          <motion.button
            onClick={onStartQuiz}
            whileHover={{ scale: 1.1, boxShadow: "0 0 50px rgba(236, 72, 153, 1)" }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.4 }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-6 px-16 rounded-full text-2xl neon-glow hover:from-pink-400 hover:to-purple-500 transition-all duration-300"
          >
            Start Your Assessment 🚀
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;