import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './LoadingSpinner.css';

const messages = [
  "🗺️ Crafting your perfect itinerary...",
  "✈️ Exploring destinations...",
  "🏨 Finding the best stays...",
  "🍜 Discovering local cuisine...",
  "🎒 Planning adventures..."
];

const LoadingSpinner = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="spinner-overlay">
      <div className="spinner-container">
        <div className="spinner-ring"></div>
        <div className="spinner-inner-ring"></div>
      </div>
      
      <div className="spinner-message-container">
        <AnimatePresence mode="wait">
          <motion.p
            key={messageIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="spinner-message"
          >
            {messages[messageIndex]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LoadingSpinner;
