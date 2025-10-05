import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const HeroSection: React.FC = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [typewriterText, setTypewriterText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [greeting, setGreeting] = useState('');
  const [showGreeting, setShowGreeting] = useState(true);

  const flipWords = ['DevOps Engineer', 'Cloud Architect'];
  const typewriterFullText = 'Turning Infrastructure Chaos into Automated Excellence.';

  // Greeting effect based on user's timezone
  useEffect(() => {
    const getGreeting = () => {
      const hour = new Date().getHours();
      if (hour >= 5 && hour < 12) {
        return 'Good Morning';
      } else if (hour >= 12 && hour < 17) {
        return 'Good Afternoon';
      } else if (hour >= 17 && hour < 22) {
        return 'Good Evening';
      } else {
        return 'Good Night';
      }
    };

    setGreeting(getGreeting());

    // Show greeting for 3 seconds, then hide
    const timer = setTimeout(() => {
      setShowGreeting(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Text flip effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % flipWords.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Typewriter effect
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    const startTyping = () => {
      setIsTyping(true);
      let currentIndex = 0;
      
      const typeNextChar = () => {
        if (currentIndex < typewriterFullText.length) {
          setTypewriterText(typewriterFullText.slice(0, currentIndex + 1));
          currentIndex++;
          timeout = setTimeout(typeNextChar, 80);
        } else {
          setIsTyping(false);
        }
      };
      
      typeNextChar();
    };

    // Start typing after a delay
    timeout = setTimeout(startTyping, 1000);

    return () => clearTimeout(timeout);
  }, []);



  // Helper function to render typewriter text with colored words
  const renderTypewriterText = () => {
    const words = typewriterText.split(' ');
    return words.map((word, index) => {
      const isLastWord = index === words.length - 1;
      const cleanWord = word.replace('.', '');
      
      if (cleanWord.toLowerCase() === 'chaos' || cleanWord.toLowerCase() === 'excellence') {
        return (
          <span key={index} className="text-blue-400 font-semibold">
            {word}{!isLastWord ? ' ' : ''}
          </span>
        );
      }
      return (
        <span key={index}>
          {word}{!isLastWord ? ' ' : ''}
        </span>
      );
    });
  };

  return (
    <section className="relative min-h-screen bg-slate-950 flex items-center justify-center overflow-hidden">
      {/* Lamp Background Effects - Positioned Higher */}
      <div className="absolute inset-0 flex items-start justify-center pt-40">
        <div className="relative flex w-full flex-1 scale-y-100 items-center justify-center isolate z-0">
          <motion.div
            initial={{ opacity: 0.3, width: "15rem" }}
            whileInView={{ opacity: 0.8, width: "30rem" }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              ease: "easeInOut",
            }}
            style={{
              backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
            }}
            className="absolute inset-auto right-1/2 h-48 overflow-visible w-[30rem] bg-gradient-conic from-cyan-500 via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top]"
          >
            <div className="absolute w-[100%] left-0 bg-slate-950 h-32 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
            <div className="absolute w-32 h-[100%] left-0 bg-slate-950 bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0.3, width: "15rem" }}
            whileInView={{ opacity: 0.8, width: "30rem" }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              ease: "easeInOut",
            }}
            style={{
              backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
            }}
            className="absolute inset-auto left-1/2 h-48 w-[30rem] bg-gradient-conic from-transparent via-transparent to-cyan-500 text-white [--conic-position:from_290deg_at_center_top]"
          >
            <div className="absolute w-32 h-[100%] right-0 bg-slate-950 bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
            <div className="absolute w-[100%] right-0 bg-slate-950 h-32 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
          </motion.div>
          <div className="absolute top-1/2 h-40 w-full translate-y-8 scale-x-150 bg-slate-950 blur-2xl"></div>
          <div className="absolute top-1/2 z-50 h-40 w-full bg-transparent opacity-5 backdrop-blur-md"></div>
          <div className="absolute inset-auto z-50 h-32 w-[24rem] -translate-y-1/2 rounded-full bg-cyan-500 opacity-30 blur-3xl"></div>
          <motion.div
            initial={{ width: "8rem" }}
            whileInView={{ width: "16rem" }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              ease: "easeInOut",
            }}
            className="absolute inset-auto z-30 h-32 w-64 -translate-y-[5rem] rounded-full bg-cyan-400 blur-2xl opacity-40"
          ></motion.div>
          <motion.div
            initial={{ width: "15rem" }}
            whileInView={{ width: "30rem" }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              ease: "easeInOut",
            }}
            className="absolute inset-auto z-50 h-0.5 w-[30rem] -translate-y-[6rem] bg-cyan-400 opacity-60"
          ></motion.div>
          <div className="absolute inset-auto z-40 h-36 w-full -translate-y-[10rem] bg-slate-950"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-50 max-w-6xl mx-auto px-6 text-center pt-20">
        {/* Greeting Slider */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ 
            opacity: showGreeting ? 1 : 0, 
            y: showGreeting ? 0 : -20 
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className={`fixed top-24 left-1/2 transform -translate-x-1/2 z-60 ${showGreeting ? 'pointer-events-auto' : 'pointer-events-none'}`}
        >
          <div className="bg-gradient-to-r from-cyan-500/90 to-blue-500/90 backdrop-blur-xl rounded-full px-8 py-3 shadow-2xl border border-cyan-400/30">
            <span className="text-white font-semibold text-lg tracking-wide">
              {greeting}! 👋
            </span>
          </div>
        </motion.div>

        {/* Line 1 - Text Flip Effect */}
        <motion.div
          initial={{ opacity: 0.5, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-tight text-slate-200">
            Hi, I'm{' '}
            <span className="font-semibold bg-gradient-to-br from-slate-300 to-slate-500 bg-clip-text text-transparent">
              Dhanush
            </span>
            , a{' '}
            <span className="inline-block relative">
              <span
                key={currentWordIndex}
                className="absolute inset-0 font-semibold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent"
                style={{
                  animation: 'flipIn 0.6s ease-in-out forwards',
                  transformOrigin: 'center',
                  filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.8))',
                }}
              >
                {flipWords[currentWordIndex]}
              </span>
              <span className="invisible font-semibold">
                DevOps Engineer {/* Placeholder for consistent spacing */}
              </span>
            </span>
          </h1>
        </motion.div>

        {/* Line 2 - Typewriter Effect */}
        <motion.div
          initial={{ opacity: 0.5, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.5,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="mb-12"
        >
          <p className="text-xl md:text-2xl lg:text-3xl font-light text-slate-300 min-h-[2.5rem] max-w-4xl mx-auto">
            {renderTypewriterText()}
            {isTyping && (
              <span className="inline-block w-1 h-6 md:h-8 bg-cyan-400 ml-1 animate-pulse"></span>
            )}
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0.5, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.7,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="mt-12 flex flex-row gap-6 justify-center items-center"
        >
          <button 
            onClick={() => {
              const aboutSection = document.querySelector('#about');
              if (aboutSection) {
                aboutSection.scrollIntoView({ 
                  behavior: 'smooth',
                  block: 'start'
                });
              }
            }}
            className="group relative px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full font-semibold text-white text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_50px_rgba(6,182,212,0.7)]"
          >
            <span className="relative z-10">View My Work</span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

          <button 
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-4 bg-transparent border-2 border-cyan-500 rounded-full font-semibold text-slate-200 text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:bg-cyan-500/10"
          >
            <span className="relative z-10">Let's Connect</span>
          </button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0.5, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.9,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="mt-8 flex justify-center gap-6"
        >
          <a
            href="https://linkedin.com/in/dhanush"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-12 h-12 bg-gradient-to-r from-cyan-600 to-cyan-700 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300 hover:scale-110 hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]"
          >
            <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
          </a>

          <a
            href="https://github.com/dhanush"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-12 h-12 bg-gradient-to-r from-gray-700 to-gray-800 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300 hover:scale-110 hover:shadow-[0_0_30px_rgba(107,114,128,0.6)]"
          >
            <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            <div className="absolute inset-0 bg-gradient-to-r from-gray-600 to-gray-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
          </a>

          <a
            href="mailto:dhanush@example.com"
            className="group relative w-12 h-12 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300 hover:scale-110 hover:shadow-[0_0_30px_rgba(147,51,234,0.6)]"
          >
            <svg className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;