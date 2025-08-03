import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LandingPage from './components/LandingPage';
import Questionnaire from './components/Questionnaire';
import PricingPage from './components/PricingPage';
import TextingStartersPage from './components/TextingStartersPage';
import SextingProgressionPage from './components/SextingProgressionPage';
import TextingPsychologyPage from './components/TextingPsychologyPage';
import DailyCalendarPage from './components/DailyCalendarPage';
import RoleplayTemplatesPage from './components/RoleplayTemplatesPage';
import RedFlagsPage from './components/RedFlagsPage';
import ScreenshotExamplesPage from './components/ScreenshotExamplesPage';
import VoiceNotesPage from './components/VoiceNotesPage';
import CoupleModeePage from './components/CoupleModeePage';
import FloatingEmojis from './components/FloatingEmojis';
import './App.css';

interface QuizResults {
  [key: string]: string | number | boolean;
}

function App() {
  const [currentPage, setCurrentPage] = useState<string>('landing');
  const [quizResults, setQuizResults] = useState<QuizResults | null>(null);

  const handleStartQuiz = () => {
    setCurrentPage('questionnaire');
  };

  const handleQuizComplete = (results: QuizResults) => {
    setQuizResults(results);
    setCurrentPage('pricing');
  };

  const handleBackToLanding = () => {
    setCurrentPage('landing');
    setQuizResults(null);
  };

  const handleNavigateToPage = (page: string) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-black overflow-hidden relative">
      <FloatingEmojis />
      
      <AnimatePresence mode="wait">
        {currentPage === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.3 }}
          >
            <LandingPage onStartQuiz={handleStartQuiz} onNavigate={handleNavigateToPage} />
          </motion.div>
        )}
        
        {currentPage === 'questionnaire' && (
          <motion.div
            key="questionnaire"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ 
              duration: 0.6, 
              ease: [0.4, 0.0, 0.2, 1] // Smooth cubic-bezier easing
            }}
          >
            <Questionnaire onComplete={handleQuizComplete} onBack={handleBackToLanding} />
          </motion.div>
        )}
        
        {currentPage === 'pricing' && (
          <motion.div
            key="pricing"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25, duration: 0.4 }}
          >
            <PricingPage results={quizResults} onBack={handleBackToLanding} />
          </motion.div>
        )}
        
        {currentPage === 'texting-starters' && (
          <motion.div
            key="texting-starters"
            initial={{ rotateY: 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: -90, opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <TextingStartersPage onBack={handleBackToLanding} />
          </motion.div>
        )}
        
        {currentPage === 'sexting-progression' && (
          <motion.div
            key="sexting-progression"
            initial={{ scale: 0, rotate: 180, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0, rotate: -180, opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <SextingProgressionPage onBack={handleBackToLanding} />
          </motion.div>
        )}
        
        {currentPage === 'texting-psychology' && (
          <motion.div
            key="texting-psychology"
            initial={{ x: '-100%', skewX: 45, opacity: 0 }}
            animate={{ x: 0, skewX: 0, opacity: 1 }}
            exit={{ x: '100%', skewX: -45, opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <TextingPsychologyPage onBack={handleBackToLanding} />
          </motion.div>
        )}
        
        {currentPage === 'daily-calendar' && (
          <motion.div
            key="daily-calendar"
            initial={{ y: '-100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25, duration: 0.4 }}
          >
            <DailyCalendarPage onBack={handleBackToLanding} />
          </motion.div>
        )}
        
        {currentPage === 'roleplay-templates' && (
          <motion.div
            key="roleplay-templates"
            initial={{ opacity: 0, rotateX: 90 }}
            animate={{ opacity: 1, rotateX: 0 }}
            exit={{ opacity: 0, rotateX: -90 }}
            transition={{ duration: 0.4 }}
          >
            <RoleplayTemplatesPage onBack={handleBackToLanding} />
          </motion.div>
        )}
        
        {currentPage === 'red-flags' && (
          <motion.div
            key="red-flags"
            initial={{ x: '100%', y: '100%', opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            exit={{ x: '-100%', y: '-100%', opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <RedFlagsPage onBack={handleBackToLanding} />
          </motion.div>
        )}
        
        {currentPage === 'screenshot-examples' && (
          <motion.div
            key="screenshot-examples"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <ScreenshotExamplesPage onBack={handleBackToLanding} />
          </motion.div>
        )}
        
        {currentPage === 'voice-notes' && (
          <motion.div
            key="voice-notes"
            initial={{ opacity: 0, y: 50, rotateZ: 10 }}
            animate={{ opacity: 1, y: 0, rotateZ: 0 }}
            exit={{ opacity: 0, y: -50, rotateZ: -10 }}
            transition={{ duration: 0.4 }}
          >
            <VoiceNotesPage onBack={handleBackToLanding} />
          </motion.div>
        )}
        
        {currentPage === 'couple-mode' && (
          <motion.div
            key="couple-mode"
            initial={{ opacity: 0, scale: 0.8, rotateY: 45 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 1.2, rotateY: -45 }}
            transition={{ duration: 0.4 }}
          >
            <CoupleModeePage onBack={handleBackToLanding} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;