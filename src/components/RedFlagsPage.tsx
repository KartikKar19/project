import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, AlertTriangle, X, CheckCircle, Eye } from 'lucide-react';

interface RedFlagsPageProps {
  onBack: () => void;
}

const redFlagCategories = [
  {
    id: 'timing',
    title: "Timing Mistakes",
    icon: "⏰",
    description: "When you text can kill attraction instantly",
    flags: [
      {
        mistake: "Double/Triple Texting",
        example: "Hey! / Hello? / Are you ignoring me?",
        why: "Shows desperation and neediness. Makes you look like you have nothing else going on.",
        fix: "Wait at least 24 hours before sending another message. If they don't respond, move on."
      },
      {
        mistake: "Immediate Responses",
        example: "Replying within seconds every single time",
        why: "Makes you seem too available and kills the mystery. No challenge = no excitement.",
        fix: "Vary your response times. Sometimes quick, sometimes hours later. Keep them guessing."
      },
      {
        mistake: "Late Night Desperation",
        example: "2 AM: 'You up?' / 3 AM: 'Miss you'",
        why: "Screams booty call or drunk texting. Shows you only think of them when lonely.",
        fix: "Save late night texts for when you're already intimate. Otherwise, wait until morning."
      }
    ]
  },
  {
    id: 'content',
    title: "Content Killers",
    icon: "💀",
    description: "Messages that instantly turn them off",
    flags: [
      {
        mistake: "Generic Compliments",
        example: "You're beautiful / You're hot / Nice pic",
        why: "They've heard it a million times. Shows you put zero effort into getting to know them.",
        fix: "Compliment something specific and unique. 'I love how your eyes light up when you smile in that photo.'"
      },
      {
        mistake: "Interview Mode",
        example: "How was your day? / What do you do? / Where are you from?",
        why: "Boring and predictable. Feels like a job interview, not flirting.",
        fix: "Make statements instead of questions. 'You look like someone who has interesting stories to tell.'"
      },
      {
        mistake: "Oversharing Too Soon",
        example: "My ex used to... / I have trust issues / My mom says...",
        why: "TMI creates awkwardness and emotional burden. They're not your therapist.",
        fix: "Keep early conversations light and fun. Save deep stuff for when you're closer."
      }
    ]
  },
  {
    id: 'escalation',
    title: "Escalation Errors",
    icon: "🚨",
    description: "How to kill sexual tension in seconds",
    flags: [
      {
        mistake: "Going 0-100 Too Fast",
        example: "Hey / [immediately sends explicit message]",
        why: "Comes across as creepy and desperate. No buildup = no excitement.",
        fix: "Build tension gradually. Start with subtle hints and escalate based on their responses."
      },
      {
        mistake: "Ignoring Their Comfort Level",
        example: "Continuing sexual talk when they change the subject",
        why: "Shows you don't respect boundaries. Major turn-off and potentially harassment.",
        fix: "Always match their energy. If they pull back, you pull back too."
      },
      {
        mistake: "Asking for Nudes Too Early",
        example: "Send me a pic / Show me more / You're so hot, I need to see you",
        why: "Makes them feel objectified. Shows you're only interested in their body.",
        fix: "Let them offer first, or wait until you're much more intimate. Focus on connection first."
      }
    ]
  },
  {
    id: 'emotional',
    title: "Emotional Red Flags",
    icon: "😤",
    description: "Emotional mistakes that push them away",
    flags: [
      {
        mistake: "Getting Angry at No Response",
        example: "Fine, ignore me then / Whatever, your loss / I guess you're too good for me",
        why: "Shows you can't handle rejection maturely. Major red flag for potential relationship.",
        fix: "Stay cool and confident. If they don't respond, assume they're busy and move on."
      },
      {
        mistake: "Love Bombing",
        example: "You're perfect / I think I'm falling for you / You're the one",
        why: "Too intense too fast. Feels fake and manipulative, even if you mean it.",
        fix: "Express genuine interest gradually. Let feelings develop naturally over time."
      },
      {
        mistake: "Jealousy and Possessiveness",
        example: "Who's that guy in your story? / Why didn't you text me back? / Are you talking to other people?",
        why: "Shows insecurity and controlling behavior. Major relationship red flag.",
        fix: "Trust them and focus on being your best self. Confidence is attractive, jealousy isn't."
      }
    ]
  }
];

const RedFlagsPage: React.FC<RedFlagsPageProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('timing');
  const [selectedFlag, setSelectedFlag] = useState(0);

  const currentCategory = redFlagCategories.find(cat => cat.id === selectedCategory);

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
          <div className="text-6xl mb-4">🚩</div>
          <h1 className="text-5xl font-black mb-6 neon-text">
            RED FLAGS & <span className="text-red-400">MISTAKES</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Learn from others' mistakes. These texting red flags will kill attraction instantly - 
            avoid them at all costs and watch your success rate skyrocket.
          </p>
        </motion.div>

        {/* Warning Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-400/30 rounded-3xl p-6 mb-12 text-center"
        >
          <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-red-400" />
          <h2 className="text-2xl font-bold text-red-300 mb-2">⚠️ Critical Warning</h2>
          <p className="text-gray-200">
            These mistakes have killed more potential relationships than anything else. 
            Study them carefully and never make them again.
          </p>
        </motion.div>

        {/* Category Selector */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {redFlagCategories.map((category, index) => (
            <motion.button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id);
                setSelectedFlag(0);
              }}
              initial={{ opacity: 0, rotateY: 90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.3 }}
              whileHover={{ scale: 1.05, rotateY: 10 }}
              whileTap={{ scale: 0.95 }}
              className={`glass-effect rounded-2xl p-6 text-center transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'neon-glow border-2 border-red-400'
                  : 'hover:border border-red-400/30'
              }`}
            >
              <div className="text-4xl mb-3">{category.icon}</div>
              <h3 className={`text-lg font-bold mb-2 ${
                selectedCategory === category.id ? 'text-red-300' : 'text-gray-300'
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
                <h2 className="text-3xl font-bold text-red-300 mb-2">{currentCategory.title}</h2>
                <p className="text-xl text-gray-300">{currentCategory.description}</p>
              </div>

              {/* Flag Selector */}
              <div className="flex justify-center mb-8 overflow-x-auto">
                <div className="glass-effect rounded-2xl p-2 flex gap-2 min-w-max">
                  {currentCategory.flags.map((flag, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setSelectedFlag(index)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-4 py-2 rounded-xl font-bold transition-all duration-300 whitespace-nowrap ${
                        selectedFlag === index
                          ? 'bg-gradient-to-r from-red-500 to-orange-600 text-white neon-glow'
                          : 'text-gray-300 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {flag.mistake}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Selected Flag Details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedFlag}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                >
                  {/* Left Column - The Problem */}
                  <div className="space-y-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1, duration: 0.3 }}
                      className="bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-xl p-6 border border-red-400/30"
                    >
                      <h4 className="text-lg font-bold text-red-300 mb-3 flex items-center">
                        <X className="w-5 h-5 mr-2" />
                        The Mistake
                      </h4>
                      <h5 className="text-xl font-bold text-red-200 mb-3">
                        {currentCategory.flags[selectedFlag].mistake}
                      </h5>
                      <div className="bg-black/30 rounded-lg p-4 border border-red-400/20">
                        <p className="text-gray-200 leading-relaxed italic">
                          "{currentCategory.flags[selectedFlag].example}"
                        </p>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.3 }}
                      className="bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-xl p-6 border border-orange-400/30"
                    >
                      <h4 className="text-lg font-bold text-orange-300 mb-3 flex items-center">
                        <Eye className="w-5 h-5 mr-2" />
                        Why It Kills Attraction
                      </h4>
                      <p className="text-gray-200 leading-relaxed">
                        {currentCategory.flags[selectedFlag].why}
                      </p>
                    </motion.div>
                  </div>

                  {/* Right Column - The Solution */}
                  <div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.3 }}
                      className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl p-6 border border-green-400/30 h-full"
                    >
                      <h4 className="text-lg font-bold text-green-300 mb-3 flex items-center">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        How to Fix It
                      </h4>
                      <p className="text-gray-200 leading-relaxed mb-6">
                        {currentCategory.flags[selectedFlag].fix}
                      </p>
                      
                      <div className="bg-green-500/10 rounded-lg p-4 border border-green-400/20">
                        <h5 className="text-green-300 font-semibold mb-2">💡 Pro Tip:</h5>
                        <p className="text-gray-300 text-sm">
                          The opposite of every red flag is usually the right approach. 
                          If the mistake is being too available, be less available. 
                          If it's being too intense, be more relaxed.
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Recovery Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="glass-effect rounded-3xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-8 neon-text">
            🔄 How to Recover from Mistakes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Acknowledge Silently",
                description: "Don't apologize or draw attention to the mistake. Just change your behavior going forward."
              },
              {
                title: "Give Them Space",
                description: "Back off completely for 3-7 days. Let the awkwardness fade and their interest potentially return."
              },
              {
                title: "Come Back Different",
                description: "When you re-engage, be the opposite of whatever mistake you made. Show growth through actions."
              },
              {
                title: "Lower the Intensity",
                description: "If you came on too strong, dial it way back. Be casual, fun, and non-threatening."
              },
              {
                title: "Add Value",
                description: "Share something interesting, funny, or helpful. Remind them why they were interested initially."
              },
              {
                title: "Know When to Walk Away",
                description: "Sometimes the damage is too great. Be willing to cut your losses and learn for next time."
              }
            ].map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, rotateX: 45 }}
                animate={{ opacity: 1, rotateX: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl p-6 border border-blue-400/20"
              >
                <h4 className="text-lg font-bold text-blue-300 mb-2">{tip.title}</h4>
                <p className="text-gray-300">{tip.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Success Stories */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="glass-effect rounded-3xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-8 neon-text">
            ✅ Success Stories: From Red Flag to Green Light
          </h2>
          <div className="space-y-6">
            {[
              {
                before: "Used to double text constantly and get angry when ignored",
                after: "Now I send one message and wait. My response rate went from 20% to 80%",
                lesson: "Patience and self-control are incredibly attractive"
              },
              {
                before: "Would immediately ask for nudes and get blocked",
                after: "I focus on building connection first. Now they often send pics without me asking",
                lesson: "Respect and patience lead to much better outcomes"
              },
              {
                before: "Got jealous and possessive, pushed everyone away",
                after: "I work on my confidence and trust. My relationships are so much healthier now",
                lesson: "Security and confidence are magnetic qualities"
              }
            ].map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.2, duration: 0.4 }}
                className="bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-xl p-6 border border-green-400/20"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-red-300 font-bold mb-2">❌ Before:</h4>
                    <p className="text-gray-300 mb-4">{story.before}</p>
                  </div>
                  <div>
                    <h4 className="text-green-300 font-bold mb-2">✅ After:</h4>
                    <p className="text-gray-300 mb-4">{story.after}</p>
                  </div>
                </div>
                <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-400/20">
                  <h5 className="text-blue-300 font-semibold mb-2">💡 Key Lesson:</h5>
                  <p className="text-gray-300">{story.lesson}</p>
                </div>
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
          <h3 className="text-2xl font-bold mb-4 neon-text">Ready to Avoid These Mistakes Forever?</h3>
          <p className="text-gray-300 mb-6">
            Get personalized feedback on your texting style and learn advanced recovery techniques.
          </p>
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(236, 72, 153, 0.8)" }}
            whileTap={{ scale: 0.9 }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 px-12 rounded-full text-lg neon-glow"
          >
            Get Personal Texting Analysis 🔍
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default RedFlagsPage;