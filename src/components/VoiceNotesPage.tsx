import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Mic, Lock, Star, Volume2, Play } from 'lucide-react';

interface VoiceNotesPageProps {
  onBack: () => void;
}

const VoiceNotesPage: React.FC<VoiceNotesPageProps> = ({ onBack }) => {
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
          <div className="text-6xl mb-4">🎵</div>
          <h1 className="text-5xl font-black mb-6 neon-text">
            CONFIDENCE <span className="text-pink-400">VOICE NOTES</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Master the art of seductive voice messages. Your voice is your secret weapon - 
            learn how to use it to drive them absolutely wild.
          </p>
        </motion.div>

        {/* Coming Soon Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="glass-effect rounded-3xl p-12 text-center neon-glow mb-12"
        >
          <div className="text-8xl mb-6">🚀</div>
          <h2 className="text-4xl font-bold mb-6 text-yellow-300">Coming Very Soon!</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            We're putting the finishing touches on our revolutionary voice note training system. 
            This will include audio examples, tone analysis, and personalized voice coaching.
          </p>
          
          <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl p-6 border border-yellow-400/30 mb-8">
            <h3 className="text-2xl font-bold text-yellow-300 mb-4">What's Coming:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {[
                "🎤 Professional voice coaching techniques",
                "🔥 Seductive tone and pacing guides", 
                "💬 Voice message templates that work",
                "📊 Tone analysis and feedback tools",
                "🎯 Situation-specific voice strategies",
                "💕 Confidence building exercises"
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1, duration: 0.3 }}
                  className="flex items-center"
                >
                  <span className="text-gray-200">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Preview Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="glass-effect rounded-3xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-8 neon-text">
            🎯 Preview: Voice Note Mastery
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column - Techniques */}
            <div>
              <h3 className="text-xl font-bold text-pink-300 mb-6 flex items-center">
                <Mic className="w-5 h-5 mr-2" />
                Core Techniques
              </h3>
              <div className="space-y-4">
                {[
                  {
                    title: "The Whisper Effect",
                    description: "Lower your voice to create intimacy and draw them in closer"
                  },
                  {
                    title: "Strategic Pauses",
                    description: "Use silence to build anticipation and emphasize key words"
                  },
                  {
                    title: "Emotional Layering",
                    description: "Convey multiple emotions simultaneously through tone variation"
                  },
                  {
                    title: "The Confidence Breath",
                    description: "Breathing techniques that project natural confidence and calm"
                  }
                ].map((technique, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.3 }}
                    whileHover={{ x: 10, scale: 1.02 }}
                    className="bg-black/20 rounded-xl p-4 border border-pink-400/30 hover:border-pink-400/60 transition-all duration-300"
                  >
                    <h4 className="font-bold text-pink-300 mb-2">{technique.title}</h4>
                    <p className="text-gray-300 text-sm">{technique.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Column - Scenarios */}
            <div>
              <h3 className="text-xl font-bold text-purple-300 mb-6 flex items-center">
                <Volume2 className="w-5 h-5 mr-2" />
                Voice Note Scenarios
              </h3>
              <div className="space-y-4">
                {[
                  {
                    scenario: "Good Morning Message",
                    preview: "Warm, sleepy voice that makes them wish they were waking up next to you"
                  },
                  {
                    scenario: "Flirty Tease",
                    preview: "Playful tone with strategic pauses that leave them wanting more"
                  },
                  {
                    scenario: "Late Night Seduction",
                    preview: "Husky, intimate whisper that sends shivers down their spine"
                  },
                  {
                    scenario: "Confidence Boost",
                    preview: "Strong, assured tone that shows you know your worth"
                  }
                ].map((scenario, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.3 }}
                    whileHover={{ x: -10, scale: 1.02 }}
                    className="bg-black/20 rounded-xl p-4 border border-purple-400/30 hover:border-purple-400/60 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-purple-300">{scenario.scenario}</h4>
                      <Play className="w-4 h-4 text-gray-500" />
                    </div>
                    <p className="text-gray-300 text-sm">{scenario.preview}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Early Access */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="glass-effect rounded-3xl p-8 mb-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30"
        >
          <div className="text-center">
            <Lock className="w-12 h-12 mx-auto mb-4 text-purple-400" />
            <h2 className="text-3xl font-bold mb-4 text-purple-300">Get Early Access</h2>
            <p className="text-xl text-gray-300 mb-6 max-w-2xl mx-auto">
              Be among the first to master voice note seduction. Early access members get 
              exclusive content and personalized voice coaching sessions.
            </p>
            
            <div className="bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-2xl p-6 mb-6">
              <h3 className="text-xl font-bold text-pink-300 mb-3">Early Access Includes:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left">
                {[
                  "✨ First access to all voice content",
                  "🎤 Personal voice coaching session",
                  "📱 Custom voice message templates",
                  "🔥 Advanced seduction techniques",
                  "💎 Exclusive community access",
                  "🎯 Lifetime updates and new content"
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + index * 0.05, duration: 0.3 }}
                    className="text-gray-200"
                  >
                    {benefit}
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(147, 51, 234, 0.8)" }}
              whileTap={{ scale: 0.9 }}
              className="bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold py-4 px-12 rounded-full text-lg neon-glow"
            >
              Join Early Access List 🎵
            </motion.button>
            
            <p className="text-gray-400 text-sm mt-4">
              Available exclusively to Master Seducer Pack members
            </p>
          </div>
        </motion.div>

        {/* Why Voice Notes Work */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="glass-effect rounded-3xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-8 neon-text">
            🧠 Why Voice Notes Are So Powerful
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Emotional Connection",
                description: "Your voice conveys emotions that text simply cannot. It creates instant intimacy and deeper connection.",
                icon: "💕"
              },
              {
                title: "Stands Out",
                description: "In a world of endless texts, a voice note immediately grabs attention and shows extra effort.",
                icon: "⭐"
              },
              {
                title: "Builds Anticipation",
                description: "They have to actively listen, creating focused attention and anticipation for your message.",
                icon: "🔥"
              }
            ].map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, rotateY: 90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                transition={{ delay: 1 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="text-center"
              >
                <div className="text-4xl mb-4">{reason.icon}</div>
                <h3 className="text-xl font-bold text-pink-300 mb-3">{reason.title}</h3>
                <p className="text-gray-300 leading-relaxed">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-4 neon-text">Be the First to Know</h3>
          <p className="text-gray-300 mb-6">
            Get notified the moment Voice Note Mastery launches. Plus, receive exclusive preview content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-6">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 bg-black/30 border-2 border-pink-400/50 rounded-xl px-4 py-3 text-white focus:border-pink-400 focus:outline-none"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-3 px-8 rounded-xl"
            >
              Notify Me 🔔
            </motion.button>
          </div>
          <p className="text-gray-400 text-sm">
            Join 10,000+ people waiting for this game-changing content
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default VoiceNotesPage;