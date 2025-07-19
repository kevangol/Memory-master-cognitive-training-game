"use client";
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Target,
  Clock,
  Trophy,
  Zap,
  TrendingUp,
  Star,
  RotateCcw,
  Play,
  Pause,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const Home = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [splashAnimation, setSplashAnimation] = useState("entering");
  const [gameMode, setGameMode] = useState("beginner");
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [particles, setParticles] = useState([]);
  const [streak, setStreak] = useState(0);
  const [memoryScore, setMemoryScore] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [previewTime, setPreviewTime] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const [sessionStats, setSessionStats] = useState({
    gamesPlayed: 0,
    averageTime: 0,
    bestTime: Infinity,
    totalMatches: 0,
    accuracy: 100,
  });

  // State for client-only dynamic content
  const [isClient, setIsClient] = useState(false);
  const [floatingIcons, setFloatingIcons] = useState([]);
  const [currentYear, setCurrentYear] = useState(2024); // Default fallback

  // Enhanced card sets for different difficulty levels
  const cardSets = {
    beginner: {
      size: 12,
      symbols: [
        "🎯",
        "🎪",
        "🎨",
        "🎭",
        "🚀",
        "⭐",
        "🌙",
        "☀️",
        "🎮",
        "🎵",
        "🎬",
        "📚",
      ],
      previewTime: 5,
      name: "Beginner",
      shortName: "Easy",
    },
    intermediate: {
      size: 16,
      symbols: [
        "🎯",
        "🎪",
        "🎨",
        "🎭",
        "🚀",
        "⭐",
        "🌙",
        "☀️",
        "🎮",
        "🎵",
        "🎬",
        "📚",
        "🏆",
        "💎",
        "🔥",
        "⚡",
      ],
      previewTime: 4,
      name: "Intermediate",
      shortName: "Medium",
    },
    advanced: {
      size: 20,
      symbols: [
        "🎯",
        "🎪",
        "🎨",
        "🎭",
        "🚀",
        "⭐",
        "🌙",
        "☀️",
        "🎮",
        "🎵",
        "🎬",
        "📚",
        "🏆",
        "💎",
        "🔥",
        "⚡",
        "🌈",
        "🦋",
        "🎲",
        "🧩",
      ],
      previewTime: 3,
      name: "Advanced",
      shortName: "Hard",
    },
    expert: {
      size: 24,
      symbols: [
        "🎯",
        "🎪",
        "🎨",
        "🎭",
        "🚀",
        "⭐",
        "🌙",
        "☀️",
        "🎮",
        "🎵",
        "🎬",
        "📚",
        "🏆",
        "💎",
        "🔥",
        "⚡",
        "🌈",
        "🦋",
        "🎲",
        "🧩",
        "🎸",
        "🎺",
        "🎻",
        "🥁",
      ],
      previewTime: 2,
      name: "Expert",
      shortName: "Expert",
    },
  };

  // Memory training techniques
  const memoryTips = [
    "🧠 Create mental stories connecting the symbols",
    "🗺️ Use spatial memory - remember card positions",
    "🔄 Practice the chunking technique for better recall",
    "👁️ Focus intently during the preview phase",
    "🎯 Start with corner and edge cards first",
    "⚡ Quick glances help build visual memory",
    "🧘 Stay calm - stress reduces memory performance",
  ];

  const [currentTip, setCurrentTip] = useState(0);

  // Structured Data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Memory Master Pro",
    description:
      "Advanced cognitive training and memory enhancement game with 4 difficulty levels, performance tracking, and proven memory techniques.",
    url: "https://memory-master-pro.vercel.app",
    applicationCategory: "GameApplication",
    operatingSystem: "Web Browser",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "4 Difficulty Levels (Beginner to Expert)",
      "Real-time Performance Tracking",
      "Memory Enhancement Techniques",
      "Progressive Difficulty System",
      "Session Statistics",
      "Responsive Design",
    ],
    author: {
      "@type": "Person",
      name: "Kevan Gol",
      url: "https://kevangol.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Memory Master Pro",
    },
    inLanguage: "en-US",
    isAccessibleForFree: true,
    genre: ["Educational", "Brain Training", "Memory Game"],
    audience: {
      "@type": "Audience",
      audienceType: "General Public",
    },
    educationalAlignment: {
      "@type": "AlignmentObject",
      alignmentType: "teaches",
      educationalFramework: "Cognitive Skills",
      targetName: "Memory Enhancement",
    },
    interactionType: "Cognitive Training",
    learningResourceType: "Interactive Game",
    teaches: [
      "Memory Improvement",
      "Concentration Skills",
      "Focus Enhancement",
      "Cognitive Flexibility",
      "Visual Memory",
      "Pattern Recognition",
    ],
  };

  const gameStructuredData = {
    "@context": "https://schema.org",
    "@type": "Game",
    name: "Memory Master Pro - Memory Training Game",
    description:
      "Challenge your memory with this advanced cognitive training game featuring multiple difficulty levels and performance tracking.",
    genre: "Memory Game",
    gamePlatform: "Web Browser",
    numberOfPlayers: "1",
    playMode: "SinglePlayer",
    accessibilityFeature: [
      "keyboard navigation",
      "touch interface",
      "responsive design",
    ],
    accessibilityHazard: "none",
    accessibilityControl: [
      "fullKeyboardControl",
      "fullTouchControl",
      "fullMouseControl",
    ],
  };

  // Client-side initialization
  useEffect(() => {
    setIsClient(true);
    setCurrentYear(new Date().getFullYear());

    // Generate floating icons positions only on client
    const icons = [];
    for (let i = 0; i < 6; i++) {
      icons.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: i * 0.5,
      });
    }
    setFloatingIcons(icons);
  }, []);

  // Shuffle array function for consistent behavior
  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Initialize game with progressive difficulty
  const initializeGame = useCallback(() => {
    const currentSet = cardSets[gameMode];
    const symbols = currentSet.symbols.slice(0, currentSet.size);
    const pairs = [...symbols, ...symbols];
    const shuffled = shuffleArray(pairs);

    const gameCards = shuffled.map((symbol, index) => ({
      id: index,
      symbol,
      isFlipped: false,
      isMatched: false,
      position: index,
    }));

    setCards(gameCards);
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTime(0);
    setGameStarted(false);
    setGameWon(false);
    setParticles([]);
    setStreak(0);
    setShowPreview(true);
    setPreviewTime(currentSet.previewTime);
    setIsPaused(false);

    // Rotate memory tip
    setCurrentTip((prev) => (prev + 1) % memoryTips.length);
  }, [gameMode]);

  // Preview countdown
  useEffect(() => {
    if (showPreview && previewTime > 0) {
      const timer = setTimeout(() => {
        setPreviewTime((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (showPreview && previewTime === 0) {
      setShowPreview(false);
      // Flip all cards face down after preview
      setCards((prev) => prev.map((card) => ({ ...card, isFlipped: false })));
    }
  }, [showPreview, previewTime]);

  // Show all cards during preview
  useEffect(() => {
    if (showPreview) {
      setCards((prev) => prev.map((card) => ({ ...card, isFlipped: true })));
    }
  }, [showPreview]);

  // Main game timer
  useEffect(() => {
    let interval;
    if (gameStarted && !gameWon && !isPaused && !showPreview) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameStarted, gameWon, isPaused, showPreview]);

  // Initialize game on mount and mode change
  useEffect(() => {
    if (isClient) {
      initializeGame();
    }
  }, [initializeGame, isClient]);

  // Calculate memory score based on performance
  const calculateMemoryScore = (moves, time, cardCount) => {
    const optimalMoves = cardCount / 2;
    const optimalTime = cardCount * 2;
    const moveEfficiency = Math.max(
      0,
      100 - ((moves - optimalMoves) / optimalMoves) * 50
    );
    const timeEfficiency = Math.max(
      0,
      100 - ((time - optimalTime) / optimalTime) * 30
    );
    return Math.round((moveEfficiency + timeEfficiency) / 2);
  };

  // Create enhanced celebration particles
  const createParticles = () => {
    if (!isClient || typeof window === "undefined") return;

    const newParticles = [];
    for (let i = 0; i < 100; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        life: 150,
        color: ["#FFD700", "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"][
          Math.floor(Math.random() * 5)
        ],
      });
    }
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 4000);
  };

  // Enhanced card click handler
  const handleCardClick = (cardId) => {
    if (showPreview || isPaused) return;

    if (!gameStarted) setGameStarted(true);

    const card = cards.find((c) => c.id === cardId);
    if (card.isFlipped || card.isMatched || flippedCards.length === 2) return;

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, isFlipped: true } : c))
    );

    if (newFlippedCards.length === 2) {
      setMoves((prev) => prev + 1);

      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find((c) => c.id === firstId);
      const secondCard = cards.find((c) => c.id === secondId);

      if (firstCard.symbol === secondCard.symbol) {
        // Match found - enhance with streak system
        setStreak((prev) => prev + 1);

        setTimeout(() => {
          setMatchedCards((prev) => [...prev, firstId, secondId]);
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId
                ? { ...c, isMatched: true }
                : c
            )
          );
          setFlippedCards([]);

          // Check win condition
          if (matchedCards.length + 2 === cards.length) {
            const finalScore = calculateMemoryScore(
              moves + 1,
              time,
              cards.length
            );
            setMemoryScore(finalScore);
            setGameWon(true);
            createParticles();

            // Update session stats
            setSessionStats((prev) => ({
              gamesPlayed: prev.gamesPlayed + 1,
              averageTime: Math.round(
                (prev.averageTime * prev.gamesPlayed + time) /
                  (prev.gamesPlayed + 1)
              ),
              bestTime: Math.min(prev.bestTime, time),
              totalMatches: prev.totalMatches + cards.length / 2,
              accuracy: Math.round(
                (prev.accuracy * prev.gamesPlayed + finalScore) /
                  (prev.gamesPlayed + 1)
              ),
            }));
          }
        }, 600);
      } else {
        // No match - reset streak
        setStreak(0);
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId
                ? { ...c, isFlipped: false }
                : c
            )
          );
          setFlippedCards([]);
        }, 1200);
      }
    }
  };

  const togglePause = () => {
    if (gameStarted && !gameWon && !showPreview) {
      setIsPaused(!isPaused);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const getGridCols = () => {
    const size = cardSets[gameMode].size;
    if (size <= 12) return "grid-cols-3 sm:grid-cols-4 lg:grid-cols-4";
    if (size <= 16) return "grid-cols-3 sm:grid-cols-4 lg:grid-cols-4";
    if (size <= 20) return "grid-cols-4 sm:grid-cols-5 lg:grid-cols-5";
    return "grid-cols-4 sm:grid-cols-6 lg:grid-cols-6";
  };

  // Splash screen transition logic
  const handleSplashComplete = () => {
    setSplashAnimation("exiting");
    setTimeout(() => {
      setShowSplash(false);
    }, 800);
  };

  // Auto advance splash screen after delay
  useEffect(() => {
    const splashTimer = setTimeout(() => {
      if (showSplash && splashAnimation === "entering") {
        setSplashAnimation("ready");
      }
    }, 2000);
    return () => clearTimeout(splashTimer);
  }, [showSplash, splashAnimation]);

  // Animation variants for Framer Motion
  const splashVariants = {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.8 } },
  };

  const containerVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-20, 20, -20],
      rotate: [0, 180, 360],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.2, 1],
      opacity: [0.3, 0.6, 0.3],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  // Splash Screen Component
  const features = [
    { icon: Sparkles, text: "4 Difficulty Levels", color: "text-yellow-400" },
    { icon: Trophy, text: "Performance Tracking", color: "text-purple-400" },
    { icon: Zap, text: "Memory Techniques", color: "text-cyan-400" },
  ];

  if (showSplash) {
    return (
      <>
        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(gameStructuredData),
          }}
        />

        <AnimatePresence>
          <motion.div
            key="splash"
            variants={splashVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden flex items-center justify-center p-4"
          >
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
              <motion.div
                variants={pulseVariants}
                animate="animate"
                className="absolute top-10 left-10 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-30"
              />
              <motion.div
                variants={pulseVariants}
                animate="animate"
                transition={{ delay: 1 }}
                className="absolute top-20 right-10 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-30"
              />
              <motion.div
                variants={pulseVariants}
                animate="animate"
                transition={{ delay: 2 }}
                className="absolute bottom-10 left-20 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-30"
              />

              {/* Floating Brain Icons - Only render on client */}
              {isClient &&
                floatingIcons.map((icon) => (
                  <motion.div
                    key={icon.id}
                    variants={floatingVariants}
                    animate="animate"
                    transition={{ delay: icon.delay }}
                    className="absolute opacity-20 hidden sm:block"
                    style={{
                      left: `${icon.left}%`,
                      top: `${icon.top}%`,
                    }}
                  >
                    <Brain className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </motion.div>
                ))}
            </div>

            {/* Main Splash Content */}
            <motion.div
              variants={containerVariants}
              initial="initial"
              animate="animate"
              className="text-center z-10 max-w-4xl mx-auto px-4"
            >
              {/* Logo Animation */}
              <motion.div
                variants={itemVariants}
                className="mb-6 sm:mb-8 relative"
              >
                <div className="relative inline-block">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Brain className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 mx-auto text-cyan-400 mb-3 sm:mb-4" />
                  </motion.div>
                  <div className="absolute inset-0 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 mx-auto">
                    <motion.div
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 0.7, 0.3],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-0 rounded-full border-2 sm:border-4 border-cyan-400"
                    />
                    <motion.div
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.4, 0.8, 0.4],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5,
                      }}
                      className="absolute inset-1 sm:inset-2 rounded-full border-1 sm:border-2 border-purple-400"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Title */}
              <motion.h1
                variants={itemVariants}
                className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mb-3 sm:mb-4"
                style={{
                  backgroundSize: "200% auto",
                }}
                animate={{
                  backgroundPosition: ["0% center", "200% center"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                Memory Master Pro
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                className="text-base sm:text-xl md:text-2xl text-gray-300 mb-6 sm:mb-8 px-4"
              >
                Advanced Cognitive Training & Memory Enhancement
              </motion.p>

              {/* Feature Highlights */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-6 mb-8 sm:mb-12 px-4"
              >
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.2 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-3 py-2 sm:px-4 sm:py-2 border border-white/20 w-full sm:w-auto justify-center"
                  >
                    <feature.icon
                      className={`w-3 h-3 sm:w-4 sm:h-4 ${feature.color}`}
                    />
                    <span className="text-white text-xs sm:text-sm">
                      {feature.text}
                    </span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Start Button */}
              <AnimatePresence>
                {splashAnimation === "ready" && (
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    onClick={handleSplashComplete}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="group bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:from-cyan-400 hover:via-purple-400 hover:to-pink-400 text-white font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-xl sm:rounded-2xl shadow-2xl text-sm sm:text-base w-full sm:w-auto"
                  >
                    <motion.span
                      className="flex items-center justify-center gap-2 sm:gap-3"
                      animate={{ y: [0, -2, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      Begin Training
                      <motion.div
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      </motion.div>
                    </motion.span>
                  </motion.button>
                )}
              </AnimatePresence>

              {/* Loading Animation */}
              <AnimatePresence>
                {splashAnimation === "entering" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex justify-center"
                  >
                    <div className="flex gap-1 sm:gap-2">
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.5, 1, 0.5],
                          }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: "easeInOut",
                          }}
                          className="w-2 h-2 sm:w-3 sm:h-3 bg-cyan-400 rounded-full"
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Bottom Hint */}
            <AnimatePresence>
              {splashAnimation === "ready" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: 0.5 }}
                  className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 text-xs sm:text-sm px-4 text-center"
                >
                  <motion.span
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    Click to start your cognitive journey
                  </motion.span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </>
    );
  }

  return (
    <>
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(gameStructuredData),
        }}
      />

      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-2 sm:p-4 relative overflow-hidden">
        {/* Enhanced background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-48 h-48 sm:w-72 sm:h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div
            className="absolute top-20 right-10 w-48 h-48 sm:w-72 sm:h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute bottom-10 left-20 w-48 h-48 sm:w-72 sm:h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        {/* Enhanced particles - Only render on client */}
        {isClient &&
          particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute w-2 h-2 sm:w-3 sm:h-3 rounded-full pointer-events-none animate-ping"
              style={{
                left: particle.x,
                top: particle.y,
                backgroundColor: particle.color,
                animationDuration: "0.8s",
              }}
            />
          ))}

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Enhanced Header */}
          <div className="text-center mb-4 sm:mb-6">
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
              <Brain className="inline-block w-6 h-6 sm:w-10 sm:h-10 lg:w-12 lg:h-12 mr-2 sm:mr-3 text-cyan-400 animate-pulse" />
              <span className="hidden sm:inline">Memory Master Pro</span>
              <span className="sm:hidden">Memory Master</span>
            </h1>
            <p className="text-sm sm:text-lg text-gray-300 mb-3 sm:mb-4 px-4">
              <span className="hidden sm:inline">
                Advanced Cognitive Training & Memory Enhancement
              </span>
              <span className="sm:hidden">Cognitive Training</span>
            </p>

            {/* Memory Tip */}
            <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-md rounded-lg sm:rounded-xl p-2 sm:p-3 border border-blue-400/30 max-w-xs sm:max-w-2xl mx-auto">
              <p className="text-cyan-300 text-xs sm:text-sm font-medium">
                💡 <span className="hidden sm:inline">Memory Tip:</span>{" "}
                {memoryTips[currentTip]}
              </p>
            </div>
          </div>

          {/* Difficulty Selector */}
          <div className="flex justify-center gap-1 sm:gap-2 mb-4 sm:mb-6 flex-wrap px-2">
            {Object.entries(cardSets).map(([mode, config]) => (
              <button
                key={mode}
                onClick={() => setGameMode(mode)}
                className={`px-2 py-1 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl font-medium transition-all duration-300 text-xs sm:text-sm ${
                  gameMode === mode
                    ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg"
                    : "bg-white/10 text-gray-300 hover:bg-white/20"
                }`}
              >
                <span className="sm:hidden">{config.shortName}</span>
                <span className="hidden sm:inline">{config.name}</span>
              </button>
            ))}
          </div>

          {/* Enhanced Game Stats */}
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-4 mb-4 sm:mb-6 max-w-5xl mx-auto px-2">
            <div className="bg-white/10 backdrop-blur-md rounded-lg sm:rounded-xl p-2 sm:p-4 text-center border border-white/20">
              <div className="flex items-center justify-center gap-1 sm:gap-2 text-blue-300 mb-1">
                <Target className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-xs font-medium hidden sm:inline">
                  MOVES
                </span>
                <span className="text-xs font-medium sm:hidden">MOV</span>
              </div>
              <div className="text-lg sm:text-xl font-bold text-white">
                {moves}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-lg sm:rounded-xl p-2 sm:p-4 text-center border border-white/20">
              <div className="flex items-center justify-center gap-1 sm:gap-2 text-green-300 mb-1">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-xs font-medium">TIME</span>
              </div>
              <div className="text-lg sm:text-xl font-bold text-white">
                {formatTime(time)}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-lg sm:rounded-xl p-2 sm:p-4 text-center border border-white/20">
              <div className="flex items-center justify-center gap-1 sm:gap-2 text-purple-300 mb-1">
                <Trophy className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-xs font-medium hidden sm:inline">
                  PAIRS
                </span>
                <span className="text-xs font-medium sm:hidden">PAR</span>
              </div>
              <div className="text-lg sm:text-xl font-bold text-white">
                {matchedCards.length / 2}/{cards.length / 2}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-lg sm:rounded-xl p-2 sm:p-4 text-center border border-white/20">
              <div className="flex items-center justify-center gap-1 sm:gap-2 text-yellow-300 mb-1">
                <Zap className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-xs font-medium hidden sm:inline">
                  STREAK
                </span>
                <span className="text-xs font-medium sm:hidden">STR</span>
              </div>
              <div className="text-lg sm:text-xl font-bold text-white">
                {streak}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-lg sm:rounded-xl p-2 sm:p-4 text-center border border-white/20 col-span-3 sm:col-span-1">
              <div className="flex items-center justify-center gap-1 sm:gap-2 text-pink-300 mb-1">
                <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-xs font-medium">SCORE</span>
              </div>
              <div className="text-lg sm:text-xl font-bold text-white">
                {memoryScore || "--"}
              </div>
            </div>
          </div>

          {/* Preview Phase */}
          {showPreview && (
            <div className="text-center mb-4 sm:mb-6 px-4">
              <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-md rounded-xl p-4 sm:p-6 border border-yellow-400/30 max-w-sm sm:max-w-md mx-auto">
                <Brain className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 text-yellow-400 animate-pulse" />
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                  <span className="hidden sm:inline">
                    Memory Training Phase
                  </span>
                  <span className="sm:hidden">Study Phase</span>
                </h3>
                <p className="text-yellow-300 mb-3 text-sm sm:text-base">
                  <span className="hidden sm:inline">
                    Study the card positions carefully!
                  </span>
                  <span className="sm:hidden">Study the cards!</span>
                </p>
                <div className="text-2xl sm:text-3xl font-bold text-yellow-400">
                  {previewTime}
                </div>
              </div>
            </div>
          )}

          {/* Game Controls */}
          {gameStarted && !gameWon && !showPreview && (
            <div className="text-center mb-3 sm:mb-4">
              <button
                onClick={togglePause}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-2 px-4 sm:py-2 sm:px-6 rounded-lg sm:rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto text-sm sm:text-base"
              >
                {isPaused ? (
                  <Play className="w-3 h-3 sm:w-4 sm:h-4" />
                ) : (
                  <Pause className="w-3 h-3 sm:w-4 sm:h-4" />
                )}
                {isPaused ? "Resume" : "Pause"}
              </button>
            </div>
          )}

          {/* Pause Overlay */}
          {isPaused && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-40 p-4">
              <div className="bg-white/10 backdrop-blur-md p-6 sm:p-8 rounded-2xl sm:rounded-3xl text-center border border-white/20 max-w-sm sm:max-w-md mx-auto">
                <Pause className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 text-white" />
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
                  Game Paused
                </h2>
                <p className="text-gray-300 mb-6 text-sm sm:text-base">
                  Take a moment to rest your mind
                </p>
                <button
                  onClick={togglePause}
                  className="bg-gradient-to-r from-green-500 to-blue-600 text-white font-bold py-2 px-4 sm:py-3 sm:px-6 rounded-lg sm:rounded-xl hover:from-green-600 hover:to-blue-700 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
                >
                  Continue Training
                </button>
              </div>
            </div>
          )}

          {/* Enhanced Game Board */}
          <div
            className={`grid ${getGridCols()} gap-2 sm:gap-3 mb-4 sm:mb-6 max-w-5xl mx-auto justify-items-center px-2`}
          >
            {cards.map((card) => (
              <div
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                className={`
                  relative w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 cursor-pointer transform-gpu transition-all duration-500 
                  hover:scale-110 ${
                    card.isMatched ? "scale-105 animate-pulse" : ""
                  } ${showPreview ? "pointer-events-none" : ""}
                  perspective-1000
                `}
              >
                <div
                  className={`
                  relative w-full h-full transition-transform duration-700 transform-style-preserve-3d
                  ${
                    card.isFlipped || card.isMatched || showPreview
                      ? "rotate-y-180"
                      : ""
                  }
                `}
                >
                  {/* Enhanced Card Back */}
                  <div className="absolute inset-0 w-full h-full backface-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-lg sm:rounded-xl border-2 border-white/40 shadow-xl flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                      <Brain className="w-4 h-4 sm:w-6 sm:h-6 text-white/80 animate-pulse" />
                    </div>
                  </div>

                  {/* Enhanced Card Front */}
                  <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180">
                    <div
                      className={`
                      w-full h-full rounded-lg sm:rounded-xl border-2 shadow-xl flex items-center justify-center text-lg sm:text-2xl lg:text-3xl relative overflow-hidden
                      ${
                        card.isMatched
                          ? "bg-gradient-to-br from-emerald-400 to-green-500 border-emerald-300 animate-pulse"
                          : "bg-gradient-to-br from-white to-gray-100 border-gray-300"
                      }
                    `}
                    >
                      {card.isMatched && (
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/30 to-transparent animate-pulse"></div>
                      )}
                      {card.symbol}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Session Statistics */}
          {sessionStats.gamesPlayed > 0 && (
            <div className="bg-white/5 backdrop-blur-md rounded-lg sm:rounded-xl p-4 sm:p-6 mb-4 sm:mb-6 border border-white/10 mx-2">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4 text-center flex items-center justify-center gap-2">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
                <span className="hidden sm:inline">Training Session Stats</span>
                <span className="sm:hidden">Session Stats</span>
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 text-center">
                <div>
                  <div className="text-lg sm:text-2xl font-bold text-cyan-400">
                    {sessionStats.gamesPlayed}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-400">
                    <span className="hidden sm:inline">Games Played</span>
                    <span className="sm:hidden">Games</span>
                  </div>
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-bold text-green-400">
                    {formatTime(sessionStats.averageTime)}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-400">
                    Avg Time
                  </div>
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-bold text-purple-400">
                    {sessionStats.bestTime !== Infinity
                      ? formatTime(sessionStats.bestTime)
                      : "--"}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-400">
                    Best Time
                  </div>
                </div>
                <div>
                  <div className="text-lg sm:text-2xl font-bold text-yellow-400">
                    {sessionStats.accuracy}%
                  </div>
                  <div className="text-xs sm:text-sm text-gray-400">
                    Accuracy
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Control Buttons */}
          <div className="text-center mb-6 sm:mb-8 px-4">
            <button
              onClick={initializeGame}
              className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-xl sm:rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-2 sm:gap-3 mx-auto text-sm sm:text-base w-full sm:w-auto justify-center"
            >
              <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">New Training Session</span>
              <span className="sm:hidden">New Game</span>
            </button>
          </div>

          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="bg-white/5 backdrop-blur-md rounded-lg sm:rounded-xl p-4 sm:p-6 mt-6 sm:mt-8 border border-white/10 mx-2"
          >
            <div className="text-center">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
                {/* Copyright */}
                <motion.div
                  className="text-gray-400 text-xs sm:text-sm"
                  whileHover={{ color: "#ffffff" }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="flex items-center gap-2 justify-center sm:justify-start">
                    <span>© {currentYear}</span>
                    <span className="hidden lg:inline">
                      All rights reserved. Version 1.0
                    </span>
                  </p>
                </motion.div>

                {/* Developer Link */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <a
                    href="https://kevangol.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 hover:from-cyan-500/30 hover:to-purple-500/30 text-cyan-300 hover:text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl border border-cyan-400/30 hover:border-cyan-400/50 transition-all duration-300"
                  >
                    <Brain className="w-3 h-3 sm:w-4 sm:h-4 group-hover:animate-pulse" />
                    <span className="text-xs sm:text-sm font-medium">
                      <span className="hidden sm:inline">
                        Visit Developer Profile
                      </span>
                      <span className="sm:hidden">Developer</span>
                    </span>
                    <motion.div
                      className="text-cyan-400"
                      animate={{ x: [0, 2, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                    </motion.div>
                  </a>
                </motion.div>
              </div>

              {/* Additional Credits */}
              <motion.div
                className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-white/10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
              >
                <p className="text-xs text-gray-500">
                  <span className="hidden sm:inline">
                    Crafted with 💜 using React & Framer Motion • Enhancing
                    cognitive abilities worldwide
                  </span>
                  <span className="sm:hidden">
                    Crafted with 💜 • Enhancing cognitive abilities
                  </span>
                </p>
              </motion.div>
            </div>
          </motion.footer>

          {/* Enhanced Win Modal */}
          {gameWon && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
              <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-cyan-600 p-6 sm:p-8 rounded-2xl sm:rounded-3xl text-center shadow-2xl border border-white/30 max-w-sm sm:max-w-lg mx-4 w-full">
                <div className="text-5xl sm:text-8xl mb-3 sm:mb-4">🧠</div>
                <h2 className="text-2xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">
                  <span className="hidden sm:inline">Cognitive Victory!</span>
                  <span className="sm:hidden">Victory!</span>
                </h2>
                <div className="bg-white/20 rounded-lg sm:rounded-xl p-3 sm:p-4 mb-4 sm:mb-6">
                  <div className="grid grid-cols-2 gap-2 sm:gap-4 text-white">
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-cyan-300">
                        {memoryScore}
                      </div>
                      <div className="text-xs sm:text-sm">
                        <span className="hidden sm:inline">Memory Score</span>
                        <span className="sm:hidden">Score</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-green-300">
                        {moves}
                      </div>
                      <div className="text-xs sm:text-sm">Moves</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-yellow-300">
                        {formatTime(time)}
                      </div>
                      <div className="text-xs sm:text-sm">Time</div>
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-purple-300">
                        {streak}
                      </div>
                      <div className="text-xs sm:text-sm">
                        <span className="hidden sm:inline">Max Streak</span>
                        <span className="sm:hidden">Streak</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-white/90 mb-4 sm:mb-6 text-sm sm:text-base px-2">
                  <span className="hidden sm:inline">
                    Excellent memory performance! Your cognitive skills are
                    improving.
                  </span>
                  <span className="sm:hidden">
                    Excellent performance! Your skills are improving.
                  </span>
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                  <button
                    onClick={initializeGame}
                    className="bg-white text-purple-600 font-bold py-2 px-4 sm:py-3 sm:px-6 rounded-lg sm:rounded-xl hover:bg-gray-100 transition-colors duration-300 text-sm sm:text-base w-full sm:w-auto"
                  >
                    Train Again
                  </button>
                  <button
                    onClick={() => {
                      const modes = Object.keys(cardSets);
                      const currentIndex = modes.indexOf(gameMode);
                      if (currentIndex < modes.length - 1) {
                        setGameMode(modes[currentIndex + 1]);
                      }
                    }}
                    className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-2 px-4 sm:py-3 sm:px-6 rounded-lg sm:rounded-xl hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto"
                    disabled={gameMode === "expert"}
                  >
                    Level Up
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <style jsx>{`
          .perspective-1000 {
            perspective: 1000px;
          }
          .transform-style-preserve-3d {
            transform-style: preserve-3d;
          }
          .backface-hidden {
            backface-visibility: hidden;
          }
          .rotate-y-180 {
            transform: rotateY(180deg);
          }
        `}</style>
      </div>
    </>
  );
};

export default Home;
