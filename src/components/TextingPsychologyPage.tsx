import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Brain, Heart, Zap, Target, Eye, Users } from 'lucide-react';

interface TextingPsychologyPageProps {
  onBack: () => void;
}

const psychologyPrinciples = [
  {
    id: 'scarcity',
    title: "Scarcity Principle",
    icon: Target,
    description: "Make yourself seem valuable and in-demand",
    examples: [
      "I'm pretty busy this week, but I could make time for someone special 😉",
      "I don't usually text this much, but you're different",
      "I have to go soon, but I wanted to tell you..."
    ],
    psychology: "People want what they can't easily have. By showing you're selective with your time and attention, you increase your perceived value."
  },
  {
    id: 'reciprocity',
    title: "Reciprocity Effect",
    icon: Heart,
    description: "Give first, receive more in return",
    examples: [
      "I saw this and thought of you [share something thoughtful]",
      "You made my day better just by texting me",
      "I wanted to share this with you because I know you'd appreciate it"
    ],
    psychology: "When you give something (compliment, attention, thoughtfulness), people feel compelled to give back. This creates a positive cycle of escalating investment."
  },
  {
    id: 'mystery',
    title: "Curiosity Gap",
    icon: Eye,
    description: "Leave them wanting to know more",
    examples: [
      "I just realized something about you... I'll tell you later 😏",
      "Remind me to tell you about what happened today when I see you",
      "There's something I've been wanting to ask you, but not over text"
    ],
    psychology: "The human brain hates incomplete information. Creating curiosity gaps makes them think about you even when you're not texting."
  },
  {
    id: 'validation',
    title: "Intermittent Reinforcement",
    icon: Zap,
    description: "Vary your response patterns strategically",
    examples: [
      "[Sometimes respond immediately, sometimes wait hours]",
      "[Mix short responses with longer, thoughtful ones]",
      "[Occasionally leave them on read, then come back strong]"
    ],
    psychology: "Unpredictable rewards create stronger addiction than consistent ones. This is why slot machines are so addictive - and why varied texting patterns keep them hooked."
  },
  {
    id: 'social-proof',
    title: "Social Proof",
    icon: Users,
    description: "Show that others find you desirable",
    examples: [
      "My friends keep asking who I'm always texting and smiling about",
      "I had to turn down plans tonight because I'd rather talk to you",
      "Someone complimented me today, but your opinion matters more"
    ],
    psychology: "We look to others to determine value. Subtle hints that others find you attractive make you more desirable."
  },
  {
    id: 'emotional-peaks',
    title: "Emotional Peak-End Rule",
    icon: Brain,
    description: "End conversations on emotional highs",
    examples: [
      "[After a great exchange] I have to run, but this made my whole day ✨",
      "[After flirting] You're trouble... I like it 😈 [then go offline]",
      "[After deep conversation] I love talking to you. Sweet dreams 💕"
    ],
    psychology: "People remember experiences based on their peak moment and how they ended. Always end on a high note to leave a lasting positive impression."
  }
];

const TextingPsychologyPage: React.FC<TextingPsychologyPageProps> = ({ onBack }) => {
  const [selectedPrinciple, setSelectedPrinciple] = useState('scarcity');

  return (
    <div className="min-h-screen p-6">
      <div className="container mx-auto max-w-6xl">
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

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
          className="text-center mb-12"
        >
          <div className="text-6xl mb-4">🧠</div>
          <h1 className="text-5xl font-black mb-6 neon-text">
            TEXTING <span className="text-pink-400">PSYCHOLOGY</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Understand the psychological triggers that create attraction, desire, and obsession 
            through text. Master the science behind irresistible communication.
          </p>
        </motion.div>

        {/* Principle Selector */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12"
        >
          {psychologyPrinciples.map((principle, index) => (
            <motion.button
              key={principle.id}
              onClick={() => setSelectedPrinciple(principle.id)}
              initial={{ opacity: 0, rotateY: 90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              transition={{ delay: 0.3 + index * 0.05, duration: 0.3 }}
              whileHover={{ scale: 1.05, rotateY: 10 }}
              whileTap={{ scale: 0.95 }}
              className={`glass-effect rounded-2xl p-4 text-center transition-all duration-300 ${
                selectedPrinciple === principle.id
                  ? 'neon-glow border-2 border-pink-400'
                  : 'hover:border border-pink-400/30'
              }`}
            >
              <principle.icon className={`w-8 h-8 mx-auto mb-2 ${
                selectedPrinciple === principle.id ? 'text-pink-400' : 'text-gray-400'
              }`} />
              <div className={`text-sm font-semibold ${
                selectedPrinciple === principle.id ? 'text-pink-300' : 'text-gray-300'
              }`}>
                {principle.title.split(' ')[0]}
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Selected Principle Content */}
        <AnimatePresence mode="wait">
          {psychologyPrinciples.map((principle) => (
            selectedPrinciple === principle.id && (
              <motion.div
                key={principle.id}
                initial={{ opacity: 0, x: 100, rotateY: 45, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, x: -100, rotateY: -45, scale: 0.9 }}
                transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
                className="glass-effect rounded-3xl p-8 neon-glow mb-12"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Left Column - Theory */}
                  <div>
                    <div className="text-center mb-6">
                      <principle.icon className="w-16 h-16 mx-auto mb-4 text-pink-400" />
                      <h2 className="text-3xl font-bold text-pink-300 mb-2">{principle.title}</h2>
                      <p className="text-xl text-gray-300">{principle.description}</p>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.4 }}
                      className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-purple-400/30"
                    >
                      <h3 className="text-lg font-bold text-purple-300 mb-3 flex items-center">
                        <Brain className="w-5 h-5 mr-2" />
                        The Psychology
                      </h3>
                      <p className="text-gray-200 leading-relaxed">{principle.psychology}</p>
                    </motion.div>
                  </div>

                  {/* Right Column - Examples */}
                  <div>
                    <h3 className="text-xl font-bold text-pink-300 mb-6 flex items-center">
                      <Zap className="w-5 h-5 mr-2" />
                      Examples in Action
                    </h3>
                    <div className="space-y-4">
                      {principle.examples.map((example, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
                          whileHover={{ x: -10, scale: 1.02 }}
                          className="bg-black/20 rounded-xl p-4 border border-pink-400/30 hover:border-pink-400/60 transition-all duration-300"
                        >
                          <p className="text-gray-200 leading-relaxed">{example}</p>
                          <div className="flex justify-end mt-2">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="text-pink-400 hover:text-pink-300 text-sm font-semibold"
                            >
                              Copy 📋
                            </motion.button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          ))}
        </AnimatePresence>

        {/* Advanced Techniques Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="glass-effect rounded-3xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-8 neon-text">
            🎯 Advanced Psychological Techniques
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Anchoring Effect",
                description: "Set high expectations early, then exceed them",
                example: "I'm usually terrible at texting, but with you it feels natural"
              },
              {
                title: "Loss Aversion",
                description: "People fear losing something more than gaining it",
                example: "I almost didn't text you today... glad I changed my mind"
              },
              {
                title: "Contrast Principle",
                description: "Make yourself stand out by being different",
                example: "While everyone else is trying to impress you, I just want to know you"
              },
              {
                title: "Commitment Consistency",
                description: "Get them to make small commitments that build up",
                example: "You said you like adventure... prove it 😉"
              },
              {
                title: "Emotional Contagion",
                description: "Your emotions spread to them through text",
                example: "I'm smiling just thinking about our conversation yesterday"
              },
              {
                title: "Priming Effect",
                description: "Plant ideas that influence their thoughts",
                example: "I had the most amazing dream last night... what do you dream about?"
              }
            ].map((technique, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, rotateX: 45 }}
                animate={{ opacity: 1, rotateX: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl p-6 border border-blue-400/20"
              >
                <h4 className="text-lg font-bold text-blue-300 mb-2">{technique.title}</h4>
                <p className="text-gray-300 text-sm mb-3">{technique.description}</p>
                <div className="bg-black/20 rounded-lg p-3 border border-blue-400/20">
                  <p className="text-gray-200 text-sm italic">"{technique.example}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Warning Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-3xl p-8 border border-yellow-400/30 mb-12"
        >
          <div className="text-center">
            <div className="text-4xl mb-4">⚠️</div>
            <h3 className="text-2xl font-bold text-yellow-300 mb-4">Use Responsibly</h3>
            <p className="text-gray-200 leading-relaxed max-w-3xl mx-auto">
              These psychological principles are powerful tools for creating genuine connection and attraction. 
              Always use them ethically and with respect for the other person's feelings and autonomy. 
              The goal is mutual enjoyment and connection, not manipulation.
            </p>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-4 neon-text">Ready to Master the Mind Game?</h3>
          <p className="text-gray-300 mb-6">
            Get access to advanced psychological techniques and personalized strategies.
          </p>
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(236, 72, 153, 0.8)" }}
            whileTap={{ scale: 0.9 }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 px-12 rounded-full text-lg neon-glow"
          >
            Unlock Psychology Mastery 🧠
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default TextingPsychologyPage;