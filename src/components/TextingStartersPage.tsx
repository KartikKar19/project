import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageCircle, Zap, Heart, Star } from 'lucide-react';

interface TextingStartersPageProps {
  onBack: () => void;
}

const icebreakers = [
  {
    category: "Playful & Flirty",
    icon: "😏",
    starters: [
      "I just had the weirdest dream about you... should I be worried? 😈",
      "Quick question: are you always this distractingly attractive or is today special?",
      "I'm conducting a very important survey... what's your favorite way to be spoiled?",
      "Warning: I might be developing a serious crush on your personality 🔥"
    ]
  },
  {
    category: "Mysterious & Intriguing",
    icon: "🕵️‍♀️",
    starters: [
      "I have a confession to make... but you'll have to guess what it is first",
      "Three things about me: I'm thinking about you, I'm smiling, and... you'll have to ask for the third",
      "I just realized something about you that I can't unsee...",
      "There's something I've been wanting to tell you, but I'm not sure you're ready to hear it 😉"
    ]
  },
  {
    category: "Bold & Direct",
    icon: "🔥",
    starters: [
      "I can't stop thinking about that thing you said... it's driving me crazy",
      "Fair warning: I'm about to make your day significantly better",
      "I have a theory about us... want to hear it?",
      "You've been on my mind all day and I'm not even sorry about it"
    ]
  },
  {
    category: "Sweet & Charming",
    icon: "💕",
    starters: [
      "Random thought: you have the most amazing energy",
      "I just wanted to tell you that you made me smile today without even trying",
      "Question: how do you manage to be so effortlessly captivating?",
      "I hope your day is as wonderful as the way you make me feel"
    ]
  }
];

const TextingStartersPage: React.FC<TextingStartersPageProps> = ({ onBack }) => {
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

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
          className="text-center mb-12"
        >
          <div className="text-6xl mb-4">💬</div>
          <h1 className="text-5xl font-black mb-6 neon-text">
            TEXTING <span className="text-pink-400">STARTERS</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Never run out of conversation starters again. These proven icebreakers will 
            get them hooked from the very first message.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {[
            { icon: MessageCircle, stat: "95%", label: "Response Rate" },
            { icon: Zap, stat: "3x", label: "More Engaging" },
            { icon: Heart, stat: "87%", label: "Lead to Dates" }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, rotateY: 90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="glass-effect rounded-2xl p-6 text-center"
            >
              <item.icon className="w-8 h-8 mx-auto mb-3 text-pink-400" />
              <div className="text-3xl font-bold text-pink-300 mb-2">{item.stat}</div>
              <div className="text-gray-300">{item.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Icebreakers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {icebreakers.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, x: categoryIndex % 2 === 0 ? -100 : 100, rotateX: 45 }}
              animate={{ opacity: 1, x: 0, rotateX: 0 }}
              transition={{ delay: 0.4 + categoryIndex * 0.1, duration: 0.5, type: "spring", stiffness: 100 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-effect rounded-3xl p-8 neon-glow"
            >
              <div className="text-center mb-6">
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="text-2xl font-bold text-pink-300">{category.category}</h3>
              </div>
              
              <div className="space-y-4">
                {category.starters.map((starter, starterIndex) => (
                  <motion.div
                    key={starterIndex}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + categoryIndex * 0.1 + starterIndex * 0.05, duration: 0.3 }}
                    whileHover={{ x: 10, scale: 1.02 }}
                    className="bg-black/20 rounded-xl p-4 border border-pink-400/30 hover:border-pink-400/60 transition-all duration-300 cursor-pointer"
                  >
                    <p className="text-gray-200 leading-relaxed">{starter}</p>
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
            </motion.div>
          ))}
        </div>

        {/* Pro Tips Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-16 glass-effect rounded-3xl p-8"
        >
          <div className="text-center mb-8">
            <Star className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
            <h2 className="text-3xl font-bold neon-text">Pro Tips for Maximum Impact</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                tip: "Timing is Everything",
                description: "Send these between 7-9 PM when they're most likely to be relaxed and responsive"
              },
              {
                tip: "Personalize It",
                description: "Reference something from their profile or previous conversations to make it feel genuine"
              },
              {
                tip: "Read the Room",
                description: "Match their energy level - if they're playful, be playful. If they're more serious, adjust accordingly"
              },
              {
                tip: "Follow Up Smart",
                description: "If they don't respond immediately, wait 24-48 hours before trying a different approach"
              }
            ].map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, rotateX: 45 }}
                animate={{ opacity: 1, rotateX: 0 }}
                transition={{ delay: 1 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-pink-500/10 to-purple-600/10 rounded-xl p-6 border border-pink-400/20"
              >
                <h4 className="text-lg font-bold text-pink-300 mb-2">{tip.tip}</h4>
                <p className="text-gray-300">{tip.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold mb-4 neon-text">Ready for More Advanced Techniques?</h3>
          <p className="text-gray-300 mb-6">
            These are just the basics. Get access to our complete texting mastery course.
          </p>
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(236, 72, 153, 0.8)" }}
            whileTap={{ scale: 0.9 }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 px-12 rounded-full text-lg neon-glow"
          >
            Unlock Full Course 🚀
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default TextingStartersPage;