import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface QuestionnaireProps {
  onComplete: (results: any) => void;
  onBack: () => void;
}

const questions = [
  {
    id: 1,
    question: "What do you usually do when someone sends a risky or flirty text?",
    options: [
      "Screenshot and send to bestie 🤭",
      "Overthink my reply",
      "Act cool but die inside",
      "Mirror the energy back 😈"
    ]
  },
  {
    id: 2,
    question: "What's your ultimate goal when texting someone you like?",
    options: [
      "To get them obsessed with me 🔥",
      "To make them laugh and feel close 😄",
      "To smoothly move to flirting/sexting 😉",
      "To keep it casual and fun"
    ]
  },
  {
    id: 3,
    question: "What's the most embarrassing thing you've texted (or wanted to)?",
    options: [
      "Sent a flirty text and regretted it 😳",
      "Wanted to say something spicy but chickened out 😬",
      "Accidentally sent something too bold 😏",
      "I'm always fearless with texts 😈"
    ]
  },
  {
    id: 4,
    question: "How do you usually feel when you don't get a reply?",
    options: [
      "Anxious and overthinking 🙈",
      "Play it cool, wait for them 😎",
      "I move on quickly 💨",
      "I send a follow-up text (maybe too soon) 📲"
    ]
  },
  {
    id: 5,
    question: "Which texting vibe do you want to master?",
    options: [
      "Mysterious and irresistible 🕵️‍♀️",
      "Funny and charming 😄",
      "Bold and seductive 🔥",
      "Sweet and caring 💕"
    ]
  },
  {
    id: 6,
    question: "Have you ever used emojis to send a secret message? Which one?",
    type: "text",
    placeholder: "Type your fav emoji → Next"
  },
  {
    id: 7,
    question: "Do you know how to turn a casual convo into a flirty one without being awkward?",
    options: [
      "Yes, sometimes 😅",
      "Not really, I freeze up 🥶",
      "I want step-by-step guidance"
    ]
  },
  {
    id: 8,
    question: "How much do you trust your texting instincts?",
    options: [
      "100% confident 💯",
      "I'm learning but unsure 🤔",
      "I always second-guess myself 🙃"
    ]
  },
  {
    id: 9,
    question: "Would you rather get a perfect flirty text ready-to-send, or learn how to write your own?",
    options: [
      "Ready-to-send texts 📝",
      "Learn to write my own ✍️"
    ]
  },
  {
    id: 10,
    question: "What's your biggest fear about sexting or flirty texting?",
    options: [
      "Saying the wrong thing 😬",
      "Being judged or embarrassed 😳",
      "Not knowing when to stop 🚦",
      "Getting ghosted or ignored 👻"
    ]
  }
];

const Questionnaire: React.FC<QuestionnaireProps> = ({ onComplete, onBack }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<any[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [textAnswer, setTextAnswer] = useState<string>('');

  const question = questions[currentQuestion];

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    const answer = question.type === 'text' ? textAnswer : selectedAnswer;
    const newAnswers = [...answers, { questionId: question.id, answer }];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer('');
      setTextAnswer('');
    } else {
      // Calculate results based on answers
      const results = calculateResults(newAnswers);
      onComplete(results);
    }
  };

  const calculateResults = (answers: any[]) => {
    // Simple scoring logic - in a real app this would be more sophisticated
    let confidence = 0;
    let boldness = 0;
    let strategy = 0;

    answers.forEach(answer => {
      if (answer.answer.includes('confident') || answer.answer.includes('fearless') || answer.answer.includes('😈')) {
        confidence += 1;
        boldness += 1;
      }
      if (answer.answer.includes('step-by-step') || answer.answer.includes('learn')) {
        strategy += 1;
      }
    });

    return {
      confidence: Math.min(100, (confidence / answers.length) * 100 + 20),
      boldness: Math.min(100, (boldness / answers.length) * 100 + 15),
      strategy: Math.min(100, (strategy / answers.length) * 100 + 25),
      personalityType: confidence > 3 ? 'Bold Seducer' : strategy > 3 ? 'Strategic Charmer' : 'Sweet Romantic'
    };
  };

  const canProceed = question.type === 'text' ? textAnswer.trim() !== '' : selectedAnswer !== '';

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onBack}
              className="flex items-center text-pink-300 hover:text-pink-200 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </button>
            <span className="text-pink-300 font-semibold">
              {currentQuestion + 1} / {questions.length}
            </span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.3 }}
              className="bg-gradient-to-r from-pink-500 to-purple-600 h-2 rounded-full"
            />
          </div>
        </motion.div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ 
              duration: 0.5, 
              ease: [0.4, 0.0, 0.2, 1] // Custom easing for smooth appearance
            }}
            className="glass-effect rounded-3xl p-8 neon-glow"
          >
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
              className="text-2xl font-bold text-center mb-8 text-white leading-relaxed"
            >
              {question.question}
            </motion.h2>

            {question.type === 'text' ? (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4, ease: "easeOut" }}
                className="mb-8"
              >
                <input
                  type="text"
                  value={textAnswer}
                  onChange={(e) => setTextAnswer(e.target.value)}
                  placeholder={question.placeholder}
                  className="w-full bg-black/30 border-2 border-pink-400/50 rounded-xl px-6 py-4 text-white text-lg focus:border-pink-400 focus:outline-none transition-all duration-300"
                />
              </motion.div>
            ) : (
              <div className="space-y-4 mb-8">
                {question.options?.map((option, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                      delay: 0.3 + (index * 0.1), 
                      duration: 0.4, 
                      ease: [0.4, 0.0, 0.2, 1]
                    }}
                    onClick={() => handleAnswer(option)}
                    whileHover={{ 
                      scale: 1.02, 
                      y: -2,
                      transition: { duration: 0.2, ease: "easeOut" }
                    }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 ${
                      selectedAnswer === option
                        ? 'bg-gradient-to-r from-pink-500/30 to-purple-600/30 border-pink-400 neon-glow'
                        : 'bg-black/20 border-gray-600 hover:border-pink-400/50 hover:bg-pink-500/10'
                    }`}
                  >
                    <span className="text-white font-medium">{option}</span>
                  </motion.button>
                ))}
              </div>
            )}

            <motion.button
              onClick={handleNext}
              disabled={!canProceed}
              whileHover={canProceed ? { 
                scale: 1.02, 
                y: -2,
                boxShadow: "0 10px 40px rgba(236, 72, 153, 0.4)",
                transition: { duration: 0.2, ease: "easeOut" }
              } : {}}
              whileTap={canProceed ? { scale: 0.98 } : {}}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4, ease: "easeOut" }}
              className={`w-full flex items-center justify-center py-4 px-8 rounded-xl font-bold text-lg transition-all duration-300 ${
                canProceed
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white neon-glow hover:from-pink-400 hover:to-purple-500'
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              }`}
            >
              {currentQuestion === questions.length - 1 ? 'Get My Results' : 'Next Question'}
              <ArrowRight className="w-5 h-5 ml-2" />
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Questionnaire;