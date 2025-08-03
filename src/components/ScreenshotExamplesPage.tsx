import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Camera, Star, Zap, Heart, MessageCircle } from 'lucide-react';

interface ScreenshotExamplesPageProps {
  onBack: () => void;
}

const conversationCategories = [
  {
    id: 'openers',
    title: "Opening Messages",
    icon: "🚀",
    description: "First messages that actually get responses",
    examples: [
      {
        title: "The Curiosity Hook",
        context: "Matched on dating app, she has travel photos",
        messages: [
          { sender: "You", text: "I have a theory about you based on your photos... 🤔", time: "2:34 PM" },
          { sender: "Her", text: "Oh really? Let's hear it 😏", time: "2:41 PM" },
          { sender: "You", text: "You're the type who says 'just one drink' and ends up closing down the bar 😈", time: "2:43 PM" },
          { sender: "Her", text: "Hahaha how did you know?? 😂 Guilty as charged", time: "2:45 PM" }
        ],
        analysis: "Works because it's specific, playful, and creates immediate engagement. She feels seen and understood."
      },
      {
        title: "The Bold Compliment",
        context: "Instagram DM to someone you know casually",
        messages: [
          { sender: "You", text: "That smile in your latest post is absolutely dangerous 😍", time: "7:22 PM" },
          { sender: "Her", text: "Dangerous how? 😉", time: "7:28 PM" },
          { sender: "You", text: "The kind that makes guys walk into glass doors while staring 🚪💥", time: "7:30 PM" },
          { sender: "Her", text: "STOP 😂😂 you're ridiculous", time: "7:31 PM" },
          { sender: "You", text: "Ridiculously honest* 😏", time: "7:32 PM" }
        ],
        analysis: "Specific compliment + humor + confidence. The glass door joke shows personality while maintaining the flirtation."
      }
    ]
  },
  {
    id: 'escalation',
    title: "Escalation Examples",
    icon: "🔥",
    description: "How to build sexual tension naturally",
    examples: [
      {
        title: "The Slow Burn",
        context: "Been texting for a week, building rapport",
        messages: [
          { sender: "Her", text: "Just got out of the shower, finally relaxing", time: "9:15 PM" },
          { sender: "You", text: "Dangerous information to share with me 😏", time: "9:18 PM" },
          { sender: "Her", text: "Why's that? 😉", time: "9:20 PM" },
          { sender: "You", text: "Because now I'm picturing you all relaxed and... never mind 🙈", time: "9:22 PM" },
          { sender: "Her", text: "No no, finish that thought 😈", time: "9:23 PM" }
        ],
        analysis: "Perfect escalation - she opened the door, he stepped through carefully, she invited him to continue."
      },
      {
        title: "The Tease and Retreat",
        context: "Flirty conversation getting heated",
        messages: [
          { sender: "You", text: "You have no idea what you do to me when you talk like that 🔥", time: "10:45 PM" },
          { sender: "Her", text: "Tell me... what do I do to you? 😏", time: "10:47 PM" },
          { sender: "You", text: "Nice try 😈 Some things are better shown than told", time: "10:49 PM" },
          { sender: "Her", text: "Tease!! When can you show me? 😩", time: "10:50 PM" },
          { sender: "You", text: "Patience, beautiful. Good things come to those who wait 😉", time: "10:52 PM" }
        ],
        analysis: "Creates desire through anticipation. The 'show don't tell' line is incredibly effective for building tension."
      }
    ]
  },
  {
    id: 'recovery',
    title: "Recovery Conversations",
    icon: "🔄",
    description: "How to bounce back from mistakes",
    examples: [
      {
        title: "The Comeback",
        context: "She went cold after you came on too strong",
        messages: [
          { sender: "You", text: "Hey stranger, how's life treating you? ✨", time: "3 days later" },
          { sender: "Her", text: "Oh hey! Life's good, just been super busy", time: "2 hours later" },
          { sender: "You", text: "I figured. You seem like someone who's always got something interesting going on", time: "4:20 PM" },
          { sender: "Her", text: "Actually yeah, started a new project at work. It's pretty exciting!", time: "4:25 PM" }
        ],
        analysis: "Casual re-entry, no mention of previous intensity. Shows you're confident and not needy."
      }
    ]
  },
  {
    id: 'advanced',
    title: "Advanced Techniques",
    icon: "🎯",
    description: "Master-level conversation skills",
    examples: [
      {
        title: "The Psychological Hook",
        context: "Creating deep connection through vulnerability",
        messages: [
          { sender: "You", text: "Random thought: you're one of the few people I can actually be myself around", time: "8:30 PM" },
          { sender: "Her", text: "Really? What do you mean?", time: "8:35 PM" },
          { sender: "You", text: "Most people I feel like I have to perform for. With you it just feels... natural", time: "8:37 PM" },
          { sender: "Her", text: "I feel the same way actually. It's rare to find that", time: "8:40 PM" }
        ],
        analysis: "Creates emotional intimacy through selective vulnerability. Makes her feel special and chosen."
      }
    ]
  }
];

const ScreenshotExamplesPage: React.FC<ScreenshotExamplesPageProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('openers');
  const [selectedExample, setSelectedExample] = useState(0);

  const currentCategory = conversationCategories.find(cat => cat.id === selectedCategory);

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
          <div className="text-6xl mb-4">📱</div>
          <h1 className="text-5xl font-black mb-6 neon-text">
            SCREENSHOT <span className="text-pink-400">EXAMPLES</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Real conversations that actually worked. Study these proven examples 
            and learn exactly what to say in every situation.
          </p>
        </motion.div>

        {/* Category Selector */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {conversationCategories.map((category, index) => (
            <motion.button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id);
                setSelectedExample(0);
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

              {/* Example Selector */}
              {currentCategory.examples.length > 1 && (
                <div className="flex justify-center mb-8">
                  <div className="glass-effect rounded-2xl p-2 flex gap-2">
                    {currentCategory.examples.map((example, index) => (
                      <motion.button
                        key={index}
                        onClick={() => setSelectedExample(index)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                          selectedExample === index
                            ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white neon-glow'
                            : 'text-gray-300 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {example.title}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* Selected Example */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedExample}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                >
                  {/* Left Column - Context */}
                  <div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1, duration: 0.3 }}
                      className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-6 border border-blue-400/30 mb-6"
                    >
                      <h4 className="text-lg font-bold text-blue-300 mb-3 flex items-center">
                        <Camera className="w-5 h-5 mr-2" />
                        Context
                      </h4>
                      <p className="text-gray-200 leading-relaxed">
                        {currentCategory.examples[selectedExample].context}
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.3 }}
                      className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl p-6 border border-green-400/30"
                    >
                      <h4 className="text-lg font-bold text-green-300 mb-3 flex items-center">
                        <Star className="w-5 h-5 mr-2" />
                        Why It Works
                      </h4>
                      <p className="text-gray-200 leading-relaxed">
                        {currentCategory.examples[selectedExample].analysis}
                      </p>
                    </motion.div>
                  </div>

                  {/* Right Column - Conversation */}
                  <div className="lg:col-span-2">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.3 }}
                      className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl p-6 border border-gray-600/30"
                    >
                      <h4 className="text-lg font-bold text-gray-300 mb-6 flex items-center">
                        <MessageCircle className="w-5 h-5 mr-2" />
                        The Conversation
                      </h4>
                      
                      <div className="space-y-4 max-h-96 overflow-y-auto">
                        {currentCategory.examples[selectedExample].messages.map((message, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 + index * 0.1, duration: 0.3 }}
                            className={`flex ${message.sender === 'You' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div className={`max-w-xs lg:max-w-sm px-4 py-3 rounded-2xl ${
                              message.sender === 'You'
                                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                                : 'bg-gray-700 text-gray-200'
                            }`}>
                              <p className="text-sm leading-relaxed">{message.text}</p>
                              <p className={`text-xs mt-1 ${
                                message.sender === 'You' ? 'text-pink-200' : 'text-gray-400'
                              }`}>
                                {message.time}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Analysis Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="glass-effect rounded-3xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-8 neon-text">
            📊 What Makes These Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Emotional Hooks",
                description: "Every message creates curiosity, excitement, or anticipation",
                icon: Heart
              },
              {
                title: "Perfect Timing",
                description: "Responses are timed to maintain interest without seeming desperate",
                icon: Zap
              },
              {
                title: "Escalation Control",
                description: "Sexual tension builds gradually with clear consent signals",
                icon: Star
              },
              {
                title: "Personality Shine",
                description: "Each message shows confidence, humor, and authentic personality",
                icon: Camera
              },
              {
                title: "Strategic Restraint",
                description: "Knowing when to pull back creates more desire than pushing forward",
                icon: MessageCircle
              },
              {
                title: "Emotional Intelligence",
                description: "Reading between the lines and responding to unspoken needs",
                icon: Heart
              }
            ].map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, rotateX: 45 }}
                animate={{ opacity: 1, rotateX: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-6 border border-purple-400/20"
              >
                <principle.icon className="w-8 h-8 text-purple-400 mb-3" />
                <h4 className="text-lg font-bold text-purple-300 mb-2">{principle.title}</h4>
                <p className="text-gray-300">{principle.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Practice Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="glass-effect rounded-3xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-8 neon-text">
            🎯 Practice Scenarios
          </h2>
          <div className="space-y-6">
            {[
              {
                scenario: "She just posted a gym selfie on Instagram",
                challenge: "Compliment her without being generic or creepy",
                hint: "Focus on her dedication/effort rather than just her appearance"
              },
              {
                scenario: "She hasn't responded to your last message for 2 days",
                challenge: "Re-engage without seeming needy or desperate",
                hint: "Bring new value/energy, don't reference the silence"
              },
              {
                scenario: "Conversation is getting flirty but she seems hesitant",
                challenge: "Build comfort while maintaining sexual tension",
                hint: "Use humor to ease tension while showing you respect her pace"
              }
            ].map((practice, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.2, duration: 0.4 }}
                className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-xl p-6 border border-yellow-400/20"
              >
                <h4 className="text-lg font-bold text-yellow-300 mb-2">Scenario {index + 1}</h4>
                <p className="text-gray-200 mb-3">{practice.scenario}</p>
                <p className="text-orange-300 font-semibold mb-2">Challenge: {practice.challenge}</p>
                <p className="text-gray-400 text-sm">💡 Hint: {practice.hint}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-4 neon-text">Want More Real Examples?</h3>
          <p className="text-gray-300 mb-6">
            Get access to 100+ real conversation screenshots and personalized analysis of your own chats.
          </p>
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(236, 72, 153, 0.8)" }}
            whileTap={{ scale: 0.9 }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 px-12 rounded-full text-lg neon-glow"
          >
            Unlock Full Screenshot Library 📱
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default ScreenshotExamplesPage;