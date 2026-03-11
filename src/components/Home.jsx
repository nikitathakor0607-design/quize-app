import React, { useState } from 'react';
import { motion } from 'framer-motion';
import '../style/Home.css';

const Home = ({ onStart }) => {
  const [selectedCategory, setSelectedCategory] = useState('React');

  // Animation variants
  const containerVars = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { duration: 0.5, staggerChildren: 0.2 } 
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="home-wrapper">
      {/* Animated background elements */}
      <div className="gradient-bg-blobs">
        <div className="purple-circle"></div>
        <div className="indigo-circle"></div>
      </div>

      <motion.div 
        className="glass-card-elite"
        variants={containerVars}
        initial="hidden"
        animate="visible"
      >
        <motion.span className="elite-badge" variants={itemVars}>
          ✨ Professional Series
        </motion.span>

        <motion.h1 className="hero-heading" variants={itemVars}>
          Royal Quiz <span className="gold-accent">Elite</span>
        </motion.h1>

        <motion.p className="hero-subtext" variants={itemVars}>
          Evaluate your architectural knowledge with high-fidelity technical assessments.
        </motion.p>

        <motion.div className="stats-row" variants={itemVars}>
          <div className="stat-pill">⏱️ 30s Timer</div>
          <div className="stat-pill">📈 Adaptive</div>
        </motion.div>

        <motion.div className="input-container" variants={itemVars}>
          <label className="input-label">Select Your Discipline</label>
          <select 
            className="elite-dropdown"
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="React">React Architecture</option>
            <option value="JS">JavaScript</option>
            <option value="Architecture">Frontend Design Systems</option>
          </select>
        </motion.div>

        <motion.button 
          className="start-button"
          variants={itemVars}
          whileHover={{ scale: 1.03, boxShadow: "0 10px 30px rgba(108, 92, 231, 0.4)" }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onStart(selectedCategory)}
        >
          START ASSESSMENT
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Home;