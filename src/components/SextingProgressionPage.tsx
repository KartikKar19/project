import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Flame, Lock, Eye, EyeOff } from 'lucide-react';

interface SextingProgressionPageProps {
  onBack: () => void;
}

const progressionSteps = [
  {
    level: 1,
    title: "Building Tension",
    icon: "😏",
    description: "Start with subtle hints and playful teasing",
    examples: [
      "I can't stop thinking about that smile of yours...",
      "You looked incredible today, just saying 😉",
      "I have a confession... you've been on my mind all day"
    ],
    tips: "Keep it light and gauge their response before escalating"
  },
  {
    level: 2,
    title: "Testing Waters",
    icon: "🌊",
    description: "Introduce slightly more suggestive content",
    examples: [
      "I wonder what you're wearing right now...",
      "You have no idea what you do to me 🔥",
      "I wish I could show you how you make me feel"
    ],
    tips: "Pay attention to their reactions and mirror their energy"
  },
  {
    level: 3,
    title: "Getting Bolder",
    icon: "🔥",
    description: "More direct and passionate language",
    examples: [
      "I can't get you out of my head... especially when I'm alone",
      "The things I want to do to you...",
      "You drive me absolutely wild, you know that?"
    ],
    tips: "Only proceed if they're actively engaging and reciprocating"
  },
  {
    level: 4,
    title: "Full Intensity",
    icon: "💥",
    description: "Explicit and passionate exchanges",
    examples: [
      "[Content too explicit for preview - unlock full guide]",
      "[Advanced techniques available in premium version]",
      "[Personalized scenarios in Master Seducer pack]"
    ],
    tips: "Ensure mutual consent and enthusiasm at every step"
  }
];

const SextingProgressionPage: React.FC<SextingProgressionPageProps> = ({ onBack }) => {
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [showWarning, setShowWarning] = useState(true);

  return (
    <div className="min-h-screen p-6">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-between mb-8"
        >
          <button
            onClick={onBack}
            className="flex items-center text-pink-300 hover:text-pink-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </button>
        </motion.div>

        {/* Warning Modal */}
        <AnimatePresence>
          {showWarning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-6"
            >
              <motion.div
                initial={{ scale: 0.8, rotateX: 45 }}
                animate={{ scale: 1, rotateX: 0 }}
                exit={{ scale: 0.8, rotateX: -45 }}
                transition={{ duration: 0.4 }}
                className="glass-effect rounded-3xl p-8 max-w-md text-center neon-glow"
              >
                <div className="text-6xl mb-4">🔞</div>
                <h3 className="text-2xl font-bold mb-4 text-pink-300">Adult Content Warning</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  This section contains mature content about intimate communication. 
                  Please confirm you're 18+ and comfortable with this material.
                </p>
                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowWarning(false)}
                    className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-3 px-6 rounded-xl"
                  >
                    I'm 18+ Continue
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onBack}
                    className="flex-1 bg-gray-600 text-white font-bold py-3 px-6 rounded-xl"
                  >
                    Go Back
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
          className="text-center mb-12"
        >
          <div className="text-6xl mb-4">🔥</div>
          <h1 className="text-5xl font-black mb-6 neon-text">
            SEXTING <span className="text-pink-400">PROGRESSION</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Master the art of escalation. Learn how to build tension and create 
            irresistible desire through strategic progression.
          </p>
        </motion.div>

        {/* Level Selector */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="flex justify-center mb-12"
        >
          <div className="glass-effect rounded-2xl p-2 flex gap-2">
            {progressionSteps.map((step) => (
              <motion.button
                key={step.level}
                onClick={() => setSelectedLevel(step.level)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                  selectedLevel === step.level
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white neon-glow'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                Level {step.level}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Selected Level Content */}
        <AnimatePresence mode="wait">
          {progressionSteps.map((step) => (
            selectedLevel === step.level && (
              <motion.div
                key={step.level}
                initial={{ opacity: 0, rotateY: 90, scale: 0.8 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: -90, scale: 0.8 }}
                transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
                className="glass-effect rounded-3xl p-8 neon-glow mb-12"
              >
                <div className="text-center mb-8">
                  <div className="text-6xl mb-4">{step.icon}</div>
                  <h2 className="text-3xl font-bold text-pink-300 mb-2">{step.title}</h2>
                  <p className="text-xl text-gray-300">{step.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Examples */}
                  <div>
                    <h3 className="text-xl font-bold text-pink-300 mb-4 flex items-center">
                      <Flame className="w-5 h-5 mr-2" />
                      Example Messages
                    </h3>
                    <div className="space-y-4">
                      {step.examples.map((example, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1, duration: 0.3 }}
                          whileHover={{ x: 10, scale: 1.02 }}
                          className="bg-black/20 rounded-xl p-4 border border-pink-400/30 hover:border-pink-400/60 transition-all duration-300"
                        >
                          <p className="text-gray-200 leading-relaxed">{example}</p>
                          {step.level <= 3 && (
                            <div className="flex justify-end mt-2">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="text-pink-400 hover:text-pink-300 text-sm font-semibold"
                              >
                                Copy 📋
                              </motion.button>
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Tips */}
                  <div>
                    <h3 className="text-xl font-bold text-pink-300 mb-4 flex items-center">
                      <Eye className="w-5 h-5 mr-2" />
                      Pro Tips
                    </h3>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.4 }}
                      className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-purple-400/30"
                    >
                      <p className="text-gray-200 leading-relaxed mb-4">{step.tips}</p>
                      
                      {step.level === 4 && (
                        <div className="mt-4 p-4 bg-yellow-500/20 rounded-lg border border-yellow-400/30">
                          <div className="flex items-center mb-2">
                            <Lock className="w-4 h-4 mr-2 text-yellow-400" />
                            <span className="text-yellow-400 font-semibold">Premium Content</span>
                          </div>
                          <p className="text-gray-300 text-sm">
                            Advanced techniques and explicit content available in our Master Seducer package.
                          </p>
                        </div>
                      )}
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )
          ))}
        </AnimatePresence>

        {/* Safety Guidelines */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="glass-effect rounded-3xl p-8 mb-12"
        >
          <h2 className="text-2xl font-bold text-center mb-6 neon-text">
            🛡️ Essential Safety Guidelines
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Consent is Key",
                description: "Always ensure your partner is comfortable and enthusiastic about the conversation"
              },
              {
                title: "Read the Signals",
                description: "If they seem uncomfortable or don't reciprocate, back off immediately"
              },
              {
                title: "Respect Boundaries",
                description: "Everyone has different comfort levels - respect them without question"
              },
              {
                title: "Privacy Matters",
                description: "Never share intimate conversations or images without explicit permission"
              }
            ].map((guideline, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, rotateX: 45 }}
                animate={{ opacity: 1, rotateX: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-xl p-6 border border-green-400/20"
              >
                <h4 className="text-lg font-bold text-green-300 mb-2">{guideline.title}</h4>
                <p className="text-gray-300">{guideline.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-4 neon-text">Ready to Master Advanced Techniques?</h3>
          <p className="text-gray-300 mb-6">
            Get access to explicit examples, personalized scenarios, and advanced escalation strategies.
          </p>
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(236, 72, 153, 0.8)" }}
            whileTap={{ scale: 0.9 }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 px-12 rounded-full text-lg neon-glow"
          >
            Unlock Master Seducer Pack 🔥
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default SextingProgressionPage;