import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StartScreen from './components/StartScreen';
import ScrollingWorld from './components/ScrollingWorld';

function App() {
  const [gameStarted, setGameStarted] = useState(false);
  
  // Handle ESC key to return to start screen
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && gameStarted) {
        setGameStarted(false);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [gameStarted]);
  
  // Add Minecraft font
  useEffect(() => {
    // Create a link element for the Minecraft font
    const fontLink = document.createElement('link');
    fontLink.href = 'https://fonts.cdnfonts.com/css/minecraft-4';
    fontLink.rel = 'stylesheet';
    document.head.appendChild(fontLink);
    
    return () => {
      document.head.removeChild(fontLink);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-minecraft-night to-minecraft-dirt overflow-x-hidden cursor-minecraft">
      <AnimatePresence mode="wait">
        {!gameStarted ? (
          <StartScreen key="start" onStartGame={() => setGameStarted(true)} />
        ) : (
          <ScrollingWorld key="game" />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;