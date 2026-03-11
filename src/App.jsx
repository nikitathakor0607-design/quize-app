import React, { useState } from 'react';
import Home from './components/Home';
import Quiz from './components/Quiz';
import Result from './components/Result';
import { quizData } from './data/questions';

function App() {
  // Screens: 'home', 'quiz', 'result'
  const [gameState, setGameState] = useState('home');
  const [userScore, setUserScore] = useState(0);

  // Triggered when "START CHALLENGE" is clicked
  const handleStart = (selectedCat) => {
    // Note: We receive selectedCat from Home, but if we don't 
    // need to filter questions yet, we just trigger the state change.
    console.log("Beginning assessment for:", selectedCat);
    setUserScore(0);
    setGameState('quiz');
  };

  // Triggered when the final question is answered
  const handleComplete = (finalScore) => {
    setUserScore(finalScore);
    setGameState('result');
  };

  // Reset to landing page
  const handleRestart = () => {
    setGameState('home');
  };

  return (
    <div className="App">
      {gameState === 'home' && (
        <Home onStart={handleStart} />
      )}

      {gameState === 'quiz' && (
        <Quiz 
          questions={quizData} 
          onComplete={handleComplete} 
        />
      )}

      {gameState === 'result' && (
        <Result 
          score={userScore} 
          totalQuestions={quizData.length} 
          onRestart={handleRestart} 
        />
      )}
    </div>
  );
}

export default App;