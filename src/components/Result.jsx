import React from 'react';
import { motion } from 'framer-motion';
import '../style/Result.css';

const Result = ({ score, totalQuestions, onRestart }) => {
  const percentage = (score / (totalQuestions * 10)) * 100;

  // Custom messages based on performance
  const getPerformanceMessage = () => {
    if (percentage >= 80) return { rank: "Architect", msg: "Master Class Performance!" };
    if (percentage >= 50) return { rank: "Developer", msg: "Great Job! Keep Learning." };
    return { rank: "Junior", msg: "Practice makes perfect." };
  };

  const performance = getPerformanceMessage();

  return (
    <div className="result-wrapper">
      <motion.div 
        className="certificate-card"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="cert-header">
          <span className="cert-badge">Official Result</span>
          <h1 className="cert-title">Assessment <span className="gold-text">Report</span></h1>
        </div>

        <div className="score-circle-container">
          <div className="score-display">
            <h2>{score}</h2>
            <p>Total Points</p>
          </div>
        </div>

        <div className="rank-info">
          <h3>Rank: <span className="rank-name">{performance.rank}</span></h3>
          <p className="rank-desc">{performance.msg}</p>
        </div>

        <div className="stats-grid">
          <div className="stat-box">
            <span>Accuracy</span>
            <strong>{percentage}%</strong>
          </div>
          <div className="stat-box">
            <span>Status</span>
            <strong>{percentage >= 50 ? "PASSED" : "RETAKE"}</strong>
          </div>
        </div>

        <motion.button 
          className="restart-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRestart}
        >
          RETAKE ASSESSMENT
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Result;