import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const LoadingScreen = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [currentGreeting, setCurrentGreeting] = useState(0);

  const greetings = [
    { text: 'Hello', lang: 'English' },
    { text: 'Bonjour', lang: 'Français' },
    { text: 'Hola', lang: 'Español' },
    { text: 'Ciao', lang: 'Italiano' },
    { text: 'Hallo', lang: 'Deutsch' },
    { text: 'こんにちは', lang: '日本語' },
    { text: 'नमस्ते', lang: 'हिंदी' },
    { text: 'مرحبا', lang: 'العربية' }
  ];

  useEffect(() => {
    // Cycle through greetings
    const greetingInterval = setInterval(() => {
      setCurrentGreeting((prev) => (prev + 1) % greetings.length);
    }, 400);

    // Complete loading sequence
    const loadingTimer = setTimeout(() => {
      clearInterval(greetingInterval);
      setTimeout(() => setIsLoading(false), 500);
    }, 3500);

    return () => {
      clearInterval(greetingInterval);
      clearTimeout(loadingTimer);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ 
          y: '-100%',
          transition: { 
            duration: 0.8, 
            ease: [0.4, 0, 0.2, 1] 
          }
        }}
        className="loading-screen fixed inset-0 z-[100] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center overflow-hidden"
      >
        {/* Glassmorphism Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        {/* Main Content - Free Motion Greeting */}
        <div className="relative z-10 text-center">
          <AnimatePresence mode="wait">
            <motion.h1
              key={currentGreeting}
              initial={{ 
                opacity: 0, 
                y: 30,
                scale: 0.9
              }}
              animate={{ 
                opacity: 1, 
                y: 0,
                scale: 1
              }}
              exit={{ 
                opacity: 0, 
                y: -30,
                scale: 1.1
              }}
              transition={{ 
                duration: 0.4,
                ease: [0.4, 0, 0.2, 1]
              }}
              className="text-7xl md:text-8xl lg:text-9xl font-light text-white"
              style={{
                textShadow: '0 0 40px rgba(6, 182, 212, 0.3)',
                filter: 'drop-shadow(0 4px 20px rgba(0, 0, 0, 0.3))'
              }}
            >
              {greetings[currentGreeting].text}
            </motion.h1>
          </AnimatePresence>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: 0 
              }}
              animate={{
                y: [null, Math.random() * window.innerHeight],
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
              className="absolute w-1 h-1 bg-white rounded-full"
            />
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LoadingScreen;
