import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Lock, Star, Zap } from 'lucide-react';

interface RoleplayTemplatesPageProps {
  onBack: () => void;
}

const roleplayCategories = [
  {
    id: 'strangers',
    title: "Strangers Meeting",
    icon: "🎭",
    difficulty: "Beginner",
    description: "Perfect for building initial chemistry",
    scenarios: [
      {
        title: "Coffee Shop Encounter",
        setup: "You're both at a coffee shop, pretending you've never met",
        starter: "Excuse me, is this seat taken? You look familiar... do I know you from somewhere? 😏",
        progression: "Build tension through 'accidental' touches and lingering glances",
        payoff: "Exchange 'numbers' and plan a 'first date'"
      },
      {
        title: "Elevator Tension",
        setup: "Stuck in an elevator together as 'strangers'",
        starter: "Well, this is awkward... or is it? 😈",
        progression: "Use the confined space to build sexual tension",
        payoff: "What happens when the elevator finally starts moving?"
      }
    ]
  },
  {
    id: 'forbidden',
    title: "Forbidden Romance",
    icon: "🚫",
    difficulty: "Intermediate",
    description: "The thrill of what you shouldn't do",
    scenarios: [
      {
        title: "Boss & Employee",
        setup: "One of you is the boss, the other is the employee",
        starter: "I need to see you in my office... and close the door behind you 😏",
        progression: "Professional boundaries slowly dissolving",
        payoff: "After-hours 'overtime' sessions"
      },
      {
        title: "Best Friend's Sibling",
        setup: "You're attracted to your best friend's sibling",
        starter: "Your brother/sister isn't home... want to keep me company? 😈",
        progression: "Sneaking around, stolen moments",
        payoff: "The risk of getting caught makes it hotter"
      }
    ]
  },
  {
    id: 'fantasy',
    title: "Fantasy Scenarios",
    icon: "✨",
    difficulty: "Advanced",
    description: "Let your imagination run wild",
    scenarios: [
      {
        title: "Vampire & Human",
        setup: "One is a seductive vampire, the other is their chosen human",
        starter: "I've been watching you... and I'm very, very hungry 🧛‍♀️",
        progression: "Supernatural seduction and forbidden desire",
        payoff: "The ultimate surrender to dark passion"
      },
      {
        title: "Time Travelers",
        setup: "Meeting across different time periods",
        starter: "I don't belong in this time... but I belong with you ⏰",
        progression: "Star-crossed lovers defying time itself",
        payoff: "Love that transcends all boundaries"
      }
    ]
  },
  {
    id: 'power-play',
    title: "Power Dynamics",
    icon: "👑",
    difficulty: "Expert",
    description: "For those who like to take control",
    scenarios: [
      {
        title: "Teacher & Student",
        setup: "Private tutoring session gets very personal",
        starter: "You've been a very bad student... I think you need some special attention 📚",
        progression: "Lessons in more than just academics",
        payoff: "Extra credit activities"
      },
      {
        title: "Dominant & Submissive",
        setup: "Clear power exchange dynamic",
        starter: "[Content locked - Available in Master Seducer Pack] 🔒",
        progression: "[Premium content - Unlock full scenarios]",
        payoff: "[Advanced techniques in premium version]"
      }
    ]
  }
];

const RoleplayTemplatesPage: React.FC<RoleplayTemplatesPageProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('strangers');
  const [selectedScenario, setSelectedScenario] = useState(0);

  const currentCategory = roleplayCategories.find(cat => cat.id === selectedCategory);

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
          <div className="text-6xl mb-4">🎭</div>
          <h1 className="text-5xl font-black mb-6 neon-text">
            ROLEPLAY <span className="text-pink-400">TEMPLATES</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Spice up your conversations with exciting roleplay scenarios. 
            From innocent to intense, we've got templates that drive them wild.
          </p>
        </motion.div>

        {/* Category Selector */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {roleplayCategories.map((category, index) => (
            <motion.button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id);
                setSelectedScenario(0);
              }}
              initial={{ opacity: 0, rotateY: 90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
              whileHover={{ scale: 1.05, rotateY: 10 }}
              whileTap={{ scale: 0.95 }}
              className={`glass-effect rounded-2xl p-6 text-center transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'neon-glow border-2 border-pink-400'
                  : 'hover:border border-pink-400/30'
              }`}
            >
              <div className="text-4xl mb-3">{category.icon}</div>
              <h3 className={`text-lg font-bold mb-2 ${
                selectedCategory === category.id ? 'text-pink-300' : 'text-gray-300'
              }`}>
                {category.title}
              </h3>
              <div className={`text-xs px-3 py-1 rounded-full mb-2 ${
                category.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-300' :
                category.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-300' :
                category.difficulty === 'Advanced' ? 'bg-orange-500/20 text-orange-300' :
                'bg-red-500/20 text-red-300'
              }`}>
                {category.difficulty}
              </div>
              <p className="text-gray-400 text-sm">{category.description}</p>
            </motion.button>
          ))}
        </motion.div>

        {/* Selected Category Content */}
        <AnimatePresence mode="wait">
          {currentCategory && (
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, rotateY: 90, scale: 0.8 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: -90, scale: 0.8 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
              className="glass-effect rounded-3xl p-8 neon-glow mb-12"
            >
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">{currentCategory.icon}</div>
                <h2 className="text-3xl font-bold text-pink-300 mb-2">{currentCategory.title}</h2>
                <p className="text-xl text-gray-300">{currentCategory.description}</p>
              </div>

              {/* Scenario Selector */}
              <div className="flex justify-center mb-8">
                <div className="glass-effect rounded-2xl p-2 flex gap-2">
                  {currentCategory.scenarios.map((scenario, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setSelectedScenario(index)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                        selectedScenario === index
                          ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white neon-glow'
                          : 'text-gray-300 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {scenario.title}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Selected Scenario */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedScenario}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                >
                  {/* Left Column - Scenario Details */}
                  <div className="space-y-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1, duration: 0.3 }}
                      className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-purple-400/30"
                    >
                      <h4 className="text-lg font-bold text-purple-300 mb-3 flex items-center">
                        <Play className="w-5 h-5 mr-2" />
                        The Setup
                      </h4>
                      <p className="text-gray-200 leading-relaxed">
                        {currentCategory.scenarios[selectedScenario].setup}
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.3 }}
                      className="bg-gradient-to-br from-pink-500/20 to-red-500/20 rounded-xl p-6 border border-pink-400/30"
                    >
                      <h4 className="text-lg font-bold text-pink-300 mb-3 flex items-center">
                        <Star className="w-5 h-5 mr-2" />
                        Opening Line
                      </h4>
                      <div className="bg-black/20 rounded-lg p-4 border border-pink-400/20">
                        <p className="text-gray-200 leading-relaxed italic">
                          "{currentCategory.scenarios[selectedScenario].starter}"
                        </p>
                        {!currentCategory.scenarios[selectedScenario].starter.includes('[Content locked]') && (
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
                      </div>
                    </motion.div>
                  </div>

                  {/* Right Column - Progression & Payoff */}
                  <div className="space-y-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.3 }}
                      className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-6 border border-blue-400/30"
                    >
                      <h4 className="text-lg font-bold text-blue-300 mb-3 flex items-center">
                        <Zap className="w-5 h-5 mr-2" />
                        How to Progress
                      </h4>
                      <p className="text-gray-200 leading-relaxed">
                        {currentCategory.scenarios[selectedScenario].progression}
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.3 }}
                      className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl p-6 border border-green-400/30"
                    >
                      <h4 className="text-lg font-bold text-green-300 mb-3">🎯 The Payoff</h4>
                      <p className="text-gray-200 leading-relaxed">
                        {currentCategory.scenarios[selectedScenario].payoff}
                      </p>
                      
                      {currentCategory.scenarios[selectedScenario].payoff.includes('[Premium content]') && (
                        <div className="mt-4 p-4 bg-yellow-500/20 rounded-lg border border-yellow-400/30">
                          <div className="flex items-center mb-2">
                            <Lock className="w-4 h-4 mr-2 text-yellow-400" />
                            <span className="text-yellow-400 font-semibold">Premium Content</span>
                          </div>
                          <p className="text-gray-300 text-sm">
                            Advanced roleplay scenarios available in Master Seducer package.
                          </p>
                        </div>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pro Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="glass-effect rounded-3xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-8 neon-text">
            🎭 Roleplay Mastery Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Stay in Character",
                description: "Commit to the role completely. The more believable you are, the more immersive the experience."
              },
              {
                title: "Build Gradually",
                description: "Start innocent and escalate slowly. The anticipation is often better than the destination."
              },
              {
                title: "Use Details",
                description: "Paint vivid pictures with your words. Describe settings, emotions, and sensations."
              },
              {
                title: "Read Their Energy",
                description: "Pay attention to their responses. Match their enthusiasm and comfort level."
              },
              {
                title: "Have Safe Words",
                description: "Establish boundaries beforehand. Make sure both parties are comfortable throughout."
              },
              {
                title: "Switch Roles",
                description: "Take turns being the initiator. Variety keeps things exciting and fresh."
              }
            ].map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, rotateX: 45 }}
                animate={{ opacity: 1, rotateX: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl p-6 border border-indigo-400/20"
              >
                <h4 className="text-lg font-bold text-indigo-300 mb-2">{tip.title}</h4>
                <p className="text-gray-300">{tip.description}</p>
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
          <h3 className="text-2xl font-bold mb-4 neon-text">Ready for Advanced Scenarios?</h3>
          <p className="text-gray-300 mb-6">
            Unlock explicit roleplay templates and personalized scenarios in our premium packages.
          </p>
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(236, 72, 153, 0.8)" }}
            whileTap={{ scale: 0.9 }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 px-12 rounded-full text-lg neon-glow"
          >
            Unlock Premium Scenarios 🎭
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default RoleplayTemplatesPage;