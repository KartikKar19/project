import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Lock, Star, Zap, Users } from 'lucide-react';

interface CoupleModePageProps {
  onBack: () => void;
}

const CoupleModeePage: React.FC<CoupleModePageProps> = ({ onBack }) => {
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
          <div className="text-6xl mb-4">💕</div>
          <h1 className="text-5xl font-black mb-6 neon-text">
            COUPLE <span className="text-pink-400">MODE</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Reignite the spark in your relationship. Advanced texting techniques 
            to keep long-term partners obsessed and craving more.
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
          <h2 className="text-4xl font-bold mb-6 text-yellow-300">Coming Soon!</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            We're developing the ultimate relationship revival system. This will help couples 
            rediscover passion and maintain excitement even after years together.
          </p>
          
          <div className="bg-gradient-to-br from-pink-500/20 to-red-500/20 rounded-2xl p-6 border border-pink-400/30 mb-8">
            <h3 className="text-2xl font-bold text-pink-300 mb-4">What's Coming:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {[
                "💑 Relationship-specific texting strategies",
                "🔥 Reigniting passion after years together", 
                "💬 Breaking routine conversation patterns",
                "🎯 Surprise and delight techniques",
                "💕 Emotional intimacy builders",
                "🌶️ Spicing up long-distance relationships"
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
            💡 Preview: Relationship Revival Techniques
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column - Challenges */}
            <div>
              <h3 className="text-xl font-bold text-red-300 mb-6 flex items-center">
                <Zap className="w-5 h-5 mr-2" />
                Common Relationship Texting Problems
              </h3>
              <div className="space-y-4">
                {[
                  {
                    problem: "Boring Routine",
                    description: "Same 'how was your day?' conversations every single day"
                  },
                  {
                    problem: "Lost Excitement",
                    description: "Texts feel more like logistics than romance"
                  },
                  {
                    problem: "Taking Each Other for Granted",
                    description: "Stopped putting effort into making each other feel special"
                  },
                  {
                    problem: "Decreased Intimacy",
                    description: "Sexual tension has faded into comfortable friendship"
                  }
                ].map((issue, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.3 }}
                    whileHover={{ x: 10, scale: 1.02 }}
                    className="bg-black/20 rounded-xl p-4 border border-red-400/30 hover:border-red-400/60 transition-all duration-300"
                  >
                    <h4 className="font-bold text-red-300 mb-2">{issue.problem}</h4>
                    <p className="text-gray-300 text-sm">{issue.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Column - Solutions */}
            <div>
              <h3 className="text-xl font-bold text-green-300 mb-6 flex items-center">
                <Heart className="w-5 h-5 mr-2" />
                Couple Mode Solutions
              </h3>
              <div className="space-y-4">
                {[
                  {
                    solution: "Surprise Elements",
                    description: "Unexpected messages that break patterns and create excitement"
                  },
                  {
                    solution: "Appreciation Amplifiers",
                    description: "Techniques to make your partner feel seen and valued again"
                  },
                  {
                    solution: "Intimacy Rebuilders",
                    description: "Gradual escalation methods to reignite physical desire"
                  },
                  {
                    solution: "Adventure Creators",
                    description: "Text-based games and challenges to bring back playfulness"
                  }
                ].map((solution, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.3 }}
                    whileHover={{ x: -10, scale: 1.02 }}
                    className="bg-black/20 rounded-xl p-4 border border-green-400/30 hover:border-green-400/60 transition-all duration-300"
                  >
                    <h4 className="font-bold text-green-300 mb-2">{solution.solution}</h4>
                    <p className="text-gray-300 text-sm">{solution.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Relationship Stages */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="glass-effect rounded-3xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-8 neon-text">
            📈 Strategies for Every Relationship Stage
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                stage: "New Relationship",
                timeframe: "0-6 months",
                focus: "Maintaining mystery while building deeper connection",
                icon: "🌱"
              },
              {
                stage: "Established Couple",
                timeframe: "6 months - 3 years",
                focus: "Breaking routine and preventing relationship plateau",
                icon: "🌳"
              },
              {
                stage: "Long-term Partners",
                timeframe: "3+ years",
                focus: "Reigniting passion and rediscovering each other",
                icon: "🌺"
              }
            ].map((stage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, rotateY: 90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="text-center bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-6 border border-purple-400/20"
              >
                <div className="text-4xl mb-4">{stage.icon}</div>
                <h3 className="text-xl font-bold text-purple-300 mb-2">{stage.stage}</h3>
                <p className="text-pink-400 font-semibold mb-3">{stage.timeframe}</p>
                <p className="text-gray-300 text-sm leading-relaxed">{stage.focus}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Early Access */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="glass-effect rounded-3xl p-8 mb-12 bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-400/30"
        >
          <div className="text-center">
            <Lock className="w-12 h-12 mx-auto mb-4 text-pink-400" />
            <h2 className="text-3xl font-bold mb-4 text-pink-300">Exclusive Early Access</h2>
            <p className="text-xl text-gray-300 mb-6 max-w-2xl mx-auto">
              Be the first to access Couple Mode when it launches. Available exclusively 
              to Master Seducer Pack members as a special bonus.
            </p>
            
            <div className="bg-gradient-to-r from-pink-600/30 to-purple-600/30 rounded-2xl p-6 mb-6">
              <h3 className="text-xl font-bold text-pink-300 mb-3">Early Access Includes:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left">
                {[
                  "💕 Complete relationship revival system",
                  "🎯 Stage-specific strategies and templates",
                  "📱 Couple challenges and games",
                  "🔥 Intimacy rebuilding techniques",
                  "💎 Exclusive couple community access",
                  "🎁 Bonus: Partner onboarding guide"
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.05, duration: 0.3 }}
                    className="text-gray-200"
                  >
                    {benefit}
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(236, 72, 153, 0.8)" }}
              whileTap={{ scale: 0.9 }}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 px-12 rounded-full text-lg neon-glow"
            >
              Get Master Seducer Pack 💕
            </motion.button>
            
            <p className="text-gray-400 text-sm mt-4">
              Couple Mode included free with Master Seducer Pack
            </p>
          </div>
        </motion.div>

        {/* Success Stories Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="glass-effect rounded-3xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-8 neon-text">
            💬 What Couples Are Saying
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                quote: "We were in a texting rut after 3 years together. These techniques brought back the excitement we had when we first met!",
                author: "Sarah & Mike",
                relationship: "3 years together"
              },
              {
                quote: "I thought the spark was gone forever. Now my husband texts me like he's trying to win me over again. It's incredible!",
                author: "Jessica",
                relationship: "Married 7 years"
              },
              {
                quote: "Long distance was killing our relationship. These strategies kept us connected and more intimate than ever.",
                author: "Alex & Jordan",
                relationship: "2 years LDR"
              },
              {
                quote: "We went from boring 'how was work' texts to flirting like teenagers again. Our relationship feels brand new!",
                author: "Emma & David",
                relationship: "5 years together"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, rotateX: 45 }}
                animate={{ opacity: 1, rotateX: 0 }}
                transition={{ delay: 1.2 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-xl p-6 border border-green-400/20"
              >
                <p className="text-gray-200 italic mb-4 leading-relaxed">"{testimonial.quote}"</p>
                <div className="text-right">
                  <p className="text-green-300 font-semibold">{testimonial.author}</p>
                  <p className="text-gray-400 text-sm">{testimonial.relationship}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, duration: 0.5 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-4 neon-text">Save Your Relationship</h3>
          <p className="text-gray-300 mb-6">
            Don't let your relationship become another statistic. Get notified when Couple Mode launches.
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
              Save My Spot 💕
            </motion.button>
          </div>
          <p className="text-gray-400 text-sm">
            Join thousands of couples waiting to reignite their spark
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default CoupleModeePage;