import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Calendar, Mail, Clock, Star, CheckCircle } from 'lucide-react';

interface DailyCalendarPageProps {
  onBack: () => void;
}

const weeklyPlan = [
  {
    day: 'Monday',
    emoji: '💫',
    theme: 'Compliment Monday',
    strategy: 'Start the week with genuine appreciation',
    examples: [
      "Good morning beautiful, hope your Monday is as amazing as you are ✨",
      "Just wanted to tell you that your smile has been stuck in my head all weekend",
      "Monday motivation: thinking about how incredible you looked on Friday 😍"
    ],
    psychology: "Mondays are tough - a genuine compliment sets a positive tone for their entire week",
    timing: "8-10 AM (start their day right)"
  },
  {
    day: 'Tuesday',
    emoji: '🔥',
    theme: 'Tease Tuesday',
    strategy: 'Playful teasing and dirty questions',
    examples: [
      "I have a very important question... what are you wearing? 😏",
      "Scale of 1-10, how much trouble would we get into if I was there right now?",
      "I'm trying to focus on work but you keep distracting my thoughts... what should I do about that? 😈"
    ],
    psychology: "Mid-week energy boost with playful tension and anticipation",
    timing: "2-4 PM (afternoon pick-me-up)"
  },
  {
    day: 'Wednesday',
    emoji: '💭',
    theme: 'What If Wednesday',
    strategy: 'Hypothetical scenarios that build fantasy',
    examples: [
      "What if we were stuck in an elevator together for an hour... what would happen? 🤔",
      "Hypothetically, if we were alone on a beach right now, what would you want to do first?",
      "What if I told you I've been thinking about you all day... what would you say? 😉"
    ],
    psychology: "Hump day needs imagination - hypotheticals let them fantasize safely",
    timing: "7-9 PM (evening wind-down)"
  },
  {
    day: 'Thursday',
    emoji: '📸',
    theme: 'Thirsty Thursday',
    strategy: 'Screenshot-worthy messages and photo requests',
    examples: [
      "Send me a pic of what you're doing right now... I want to see your world",
      "I bet you look incredible right now. Prove me right 📸",
      "Show me that smile that's been driving me crazy all week"
    ],
    psychology: "Almost weekend - time for visual connection and anticipation building",
    timing: "6-8 PM (after work, before evening plans)"
  },
  {
    day: 'Friday',
    emoji: '🌶️',
    theme: 'Frisky Friday',
    strategy: 'Bold and suggestive for weekend vibes',
    examples: [
      "If we were alone right now, I'd show you exactly how I've been thinking about you all week 🔥",
      "Weekend plans: you, me, and absolutely no interruptions... thoughts? 😈",
      "I have some very specific ideas about how we should celebrate the weekend..."
    ],
    psychology: "Weekend freedom allows for bolder, more suggestive content",
    timing: "5-7 PM (weekend anticipation peak)"
  },
  {
    day: 'Saturday',
    emoji: '🎵',
    theme: 'Seductive Saturday',
    strategy: 'Voice notes and intimate audio messages',
    examples: [
      "[Voice note]: 'Good morning gorgeous... I love how my voice sounds when I'm thinking about you'",
      "[Audio message]: 'I wish you could hear how you make me feel...'",
      "Send me a voice note saying my name... I want to hear how it sounds when you're thinking about me 🎵"
    ],
    psychology: "Weekends are for deeper intimacy - voice adds personal touch",
    timing: "10 AM-12 PM (lazy weekend morning)"
  },
  {
    day: 'Sunday',
    emoji: '👻',
    theme: 'Silent Sunday',
    strategy: 'Strategic silence to create longing',
    examples: [
      "[Don't text at all - let them wonder]",
      "[If they text first, wait 3-4 hours before responding]",
      "[Keep responses short and mysterious]"
    ],
    psychology: "Absence makes the heart grow fonder - strategic silence creates desire",
    timing: "All day (be mysteriously unavailable)"
  }
];

const DailyCalendarPage: React.FC<DailyCalendarPageProps> = ({ onBack }) => {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [emailSubscribed, setEmailSubscribed] = useState(false);

  const handleSubscribe = () => {
    setEmailSubscribed(true);
    // In a real app, this would integrate with an email service
  };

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
          <div className="text-6xl mb-4">📅</div>
          <h1 className="text-5xl font-black mb-6 neon-text">
            DAILY FLIRTING <span className="text-pink-400">CALENDAR</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Never run out of ideas again. Follow our scientifically-designed weekly plan 
            to keep them thinking about you 24/7.
          </p>
        </motion.div>

        {/* Email Subscription */}
        {!emailSubscribed ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="glass-effect rounded-3xl p-8 mb-12 text-center neon-glow"
          >
            <Mail className="w-12 h-12 mx-auto mb-4 text-pink-400" />
            <h2 className="text-2xl font-bold mb-4 text-pink-300">Get Daily Prompts Delivered</h2>
            <p className="text-gray-300 mb-6">
              Subscribe to receive personalized daily texting prompts straight to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-black/30 border-2 border-pink-400/50 rounded-xl px-4 py-3 text-white focus:border-pink-400 focus:outline-none"
              />
              <motion.button
                onClick={handleSubscribe}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-3 px-8 rounded-xl"
              >
                Subscribe Free 💌
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="glass-effect rounded-3xl p-8 mb-12 text-center bg-gradient-to-br from-green-500/20 to-blue-500/20 border border-green-400/30"
          >
            <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-400" />
            <h2 className="text-2xl font-bold mb-2 text-green-300">You're All Set! 🎉</h2>
            <p className="text-gray-300">
              Check your inbox for your first daily prompt. You'll receive a new one every day at 8 AM.
            </p>
          </motion.div>
        )}

        {/* Day Selector */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-12"
        >
          {weeklyPlan.map((day, index) => (
            <motion.button
              key={day.day}
              onClick={() => setSelectedDay(day.day)}
              initial={{ opacity: 0, rotateY: 90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              transition={{ delay: 0.4 + index * 0.05, duration: 0.3 }}
              whileHover={{ scale: 1.05, rotateY: 10 }}
              whileTap={{ scale: 0.95 }}
              className={`glass-effect rounded-2xl p-4 text-center transition-all duration-300 ${
                selectedDay === day.day
                  ? 'neon-glow border-2 border-pink-400'
                  : 'hover:border border-pink-400/30'
              }`}
            >
              <div className="text-3xl mb-2">{day.emoji}</div>
              <div className={`text-sm font-semibold ${
                selectedDay === day.day ? 'text-pink-300' : 'text-gray-300'
              }`}>
                {day.day}
              </div>
              <div className={`text-xs ${
                selectedDay === day.day ? 'text-pink-400' : 'text-gray-400'
              }`}>
                {day.theme.split(' ')[0]}
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Selected Day Content */}
        <AnimatePresence mode="wait">
          {weeklyPlan.map((day) => (
            selectedDay === day.day && (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, rotateY: 90, scale: 0.8 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: -90, scale: 0.8 }}
                transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
                className="glass-effect rounded-3xl p-8 neon-glow mb-12"
              >
                <div className="text-center mb-8">
                  <div className="text-8xl mb-4">{day.emoji}</div>
                  <h2 className="text-4xl font-bold text-pink-300 mb-2">{day.theme}</h2>
                  <p className="text-xl text-gray-300">{day.strategy}</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Left Column - Examples */}
                  <div>
                    <h3 className="text-xl font-bold text-pink-300 mb-6 flex items-center">
                      <Star className="w-5 h-5 mr-2" />
                      Example Messages
                    </h3>
                    <div className="space-y-4">
                      {day.examples.map((example, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1, duration: 0.3 }}
                          whileHover={{ x: 10, scale: 1.02 }}
                          className="bg-black/20 rounded-xl p-4 border border-pink-400/30 hover:border-pink-400/60 transition-all duration-300"
                        >
                          <p className="text-gray-200 leading-relaxed">{example}</p>
                          {day.day !== 'Sunday' && (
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

                  {/* Right Column - Strategy & Timing */}
                  <div className="space-y-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.4 }}
                      className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-purple-400/30"
                    >
                      <h4 className="text-lg font-bold text-purple-300 mb-3 flex items-center">
                        <Calendar className="w-5 h-5 mr-2" />
                        The Psychology
                      </h4>
                      <p className="text-gray-200 leading-relaxed">{day.psychology}</p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.4 }}
                      className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-6 border border-blue-400/30"
                    >
                      <h4 className="text-lg font-bold text-blue-300 mb-3 flex items-center">
                        <Clock className="w-5 h-5 mr-2" />
                        Optimal Timing
                      </h4>
                      <p className="text-gray-200 leading-relaxed">{day.timing}</p>
                    </motion.div>

                    {day.day === 'Sunday' && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.4 }}
                        className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-xl p-6 border border-yellow-400/30"
                      >
                        <h4 className="text-lg font-bold text-yellow-300 mb-3">⚠️ Advanced Strategy</h4>
                        <p className="text-gray-200 leading-relaxed">
                          This is the hardest day - resist the urge to text. Let them come to you. 
                          When they do text, keep responses brief and mysterious.
                        </p>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          ))}
        </AnimatePresence>

        {/* Weekly Overview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="glass-effect rounded-3xl p-8 mb-12"
        >
          <h2 className="text-3xl font-bold text-center mb-8 neon-text">
            📊 Weekly Strategy Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
            {weeklyPlan.map((day, index) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, rotateY: 90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                transition={{ delay: 0.8 + index * 0.05, duration: 0.3 }}
                whileHover={{ scale: 1.05, rotateY: 10 }}
                className="bg-gradient-to-br from-pink-500/10 to-purple-600/10 rounded-xl p-4 text-center border border-pink-400/20"
              >
                <div className="text-2xl mb-2">{day.emoji}</div>
                <div className="text-sm font-bold text-pink-300 mb-1">{day.day}</div>
                <div className="text-xs text-gray-400">{day.theme}</div>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-gray-400 mt-6">
            Follow this pattern for 2-3 weeks and watch them become completely obsessed 🔥
          </p>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-4 neon-text">Want Personalized Daily Prompts?</h3>
          <p className="text-gray-300 mb-6">
            Get custom messages tailored to your specific situation and personality.
          </p>
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(236, 72, 153, 0.8)" }}
            whileTap={{ scale: 0.9 }}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 px-12 rounded-full text-lg neon-glow"
          >
            Get Personalized Calendar 📅
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default DailyCalendarPage;