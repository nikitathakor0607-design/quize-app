import React, { useState, useEffect, useCallback } from 'react'; // Added useCallback
import { motion, AnimatePresence } from 'framer-motion';
import '../style/Quiz.css';

const Quiz = ({ questions, onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

  // 1. Wrap handleNextQuestion in useCallback to fix the dependency warning
  const handleNextQuestion = useCallback((isCorrect) => {
    if (isCorrect) setScore((prev) => prev + 10);
    
    const nextQ = currentQuestion + 1;
    if (nextQ < questions.length) {
      setCurrentQuestion(nextQ);
      setTimeLeft(30); 
    } else {
      // Calculate final score correctly using functional update logic
      onComplete(score + (isCorrect ? 10 : 0));
    }
  }, [currentQuestion, questions.length, onComplete, score]);

  // 2. Timer Logic (Now with correct dependencies)
  useEffect(() => {
    if (timeLeft === 0) {
      handleNextQuestion(false);
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, handleNextQuestion]); // handleNextQuestion added here safely

  return (
    <div className="quiz-wrapper">
      <div className="bg-decor">
        <div className="purple-glow"></div>
      </div>

      <motion.div 
        className="quiz-card"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="quiz-header">
          <div className="progress-info">
            <span>Question {currentQuestion + 1}</span>
            <small>of {questions.length}</small>
          </div>
          <div className="timer-circle">
            <svg>
              <circle cx="25" cy="25" r="20"></circle>
              <circle 
                cx="25" 
                cy="25" 
                r="20" 
                style={{ strokeDashoffset: 125 - (125 * timeLeft) / 30 }}
              ></circle>
            </svg>
            <span className="time-text">{timeLeft}</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={currentQuestion}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            className="question-body"
          >
            <h2 className="question-text">{questions[currentQuestion].questionText}</h2>
            
            <div className="options-grid">
              {questions[currentQuestion].answerOptions.map((option, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02, backgroundColor: "rgba(108, 92, 231, 0.1)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleNextQuestion(option.isCorrect)}
                  className="option-btn"
                >
                  {option.answerText}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Quiz;