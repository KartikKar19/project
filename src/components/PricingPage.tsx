import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Star, Zap, Crown } from 'lucide-react';

interface PricingPageProps {
  results: any;
  onBack: () => void;
}

const pricingPlans = [
  {
    id: 'basic',
    name: 'Starter Pack',
    price: '₹69',
    originalPrice: '₹199',
    recommended: true,
    icon: Star,
    description: 'Perfect for beginners who want to level up fast',
    features: [
      'Complete texting guide',
      'Icebreaker templates',
      'Basic sexting progression',
      'Common mistakes to avoid',
      'Email support'
    ],
    tokens: 0,
    savings: '65% OFF'
  },
  {
    id: 'pro',
    name: 'Pro Charmer',
    price: '₹149',
    originalPrice: '₹399',
    icon: Zap,
    description: 'For those who want personalized guidance',
    features: [
      'Everything in Starter Pack',
      'AI-powered personalized tips',
      'Advanced roleplay scenarios',
      '50 AI consultation tokens',
      'Daily flirting calendar',
      'Screenshot analysis',
      'Priority support'
    ],
    tokens: 50,
    savings: '62% OFF'
  },
  {
    id: 'master',
    name: 'Master Seducer',
    price: '₹299',
    originalPrice: '₹799',
    icon: Crown,
    description: 'Ultimate package for texting mastery',
    features: [
      'Everything in Pro Charmer',
      'Unlimited AI consultations',
      'Custom texting strategy',
      '200 AI consultation tokens',
      'Voice note confidence guide',
      'One-on-one consultation call',
      'Lifetime updates',
      'VIP community access'
    ],
    tokens: 200,
    savings: '62% OFF'
  }
];

const PricingPage: React.FC<PricingPageProps> = ({ results, onBack }) => {
  const [selectedPlan, setSelectedPlan] = useState('basic');

  const handlePurchase = (planId: string) => {
    // In a real app, this would integrate with a payment processor
    alert(`Redirecting to payment for ${planId} plan...`);
  };

  return (
    <div className="min-h-screen p-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <button
            onClick={onBack}
            className="flex items-center text-pink-300 hover:text-pink-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Quiz
          </button>
        </motion.div>

        {/* Results Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-effect rounded-3xl p-8 mb-12 text-center"
        >
          <h1 className="text-4xl font-bold mb-4 neon-text">
            Your Texting Personality: {results?.personalityType} 🔥
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-pink-400">{results?.confidence}%</div>
              <div className="text-gray-300">Confidence Level</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">{results?.boldness}%</div>
              <div className="text-gray-300">Boldness Factor</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-pink-400">{results?.strategy}%</div>
              <div className="text-gray-300">Strategic Thinking</div>
            </div>
          </div>
          <p className="text-xl text-gray-300">
            Ready to unlock the secrets to mastering your texting game?
          </p>
        </motion.div>

        {/* Special Offer Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center mb-12"
        >
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl p-6 neon-glow">
            <h2 className="text-3xl font-bold mb-2">Special Launch Offer! 🚀</h2>
            <p className="text-xl">
              Only ₹69 for the full guide — guaranteed to make you a texting pro 😉
            </p>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * index, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative glass-effect rounded-3xl p-8 ${
                plan.recommended ? 'ring-2 ring-pink-400 neon-glow' : ''
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold">
                    RECOMMENDED
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <plan.icon className="w-12 h-12 mx-auto mb-4 text-pink-400" />
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-300 mb-4">{plan.description}</p>
                
                <div className="mb-4">
                  <div className="text-4xl font-black text-pink-400">{plan.price}</div>
                  <div className="text-gray-400 line-through text-lg">{plan.originalPrice}</div>
                  <div className="text-green-400 font-bold">{plan.savings}</div>
                </div>

                {plan.tokens > 0 && (
                  <div className="bg-purple-600/30 rounded-lg p-3 mb-4">
                    <div className="text-purple-300 font-bold">
                      {plan.tokens} AI Tokens Included
                    </div>
                    <div className="text-gray-400 text-sm">
                      Ask personalized questions & get custom advice
                    </div>
                  </div>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                onClick={() => handlePurchase(plan.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                  plan.recommended
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white neon-glow'
                    : 'bg-white/10 text-white border border-pink-400/50 hover:bg-pink-500/20'
                }`}
              >
                Get Started Now
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="glass-effect rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-4 neon-text">
              Want Daily Flirting Tips? 📅
            </h3>
            <p className="text-gray-300 mb-6">
              Subscribe to our newsletter and get daily conversation starters delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-black/30 border-2 border-pink-400/50 rounded-xl px-4 py-3 text-white focus:border-pink-400 focus:outline-none"
              />
              <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-3 px-8 rounded-xl hover:from-pink-400 hover:to-purple-500 transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PricingPage;