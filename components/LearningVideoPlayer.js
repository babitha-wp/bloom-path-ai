// components/LearningVideoPlayer.js
"use client";

import { useState, useEffect, useRef } from "react";

const alphabetData = [
  { letter: "A", word: "Apple", icon: "🍎", phonetic: "A for Apple" },
  { letter: "B", word: "Ball", icon: "🏀", phonetic: "B for Ball" },
  { letter: "C", word: "Cat", icon: "🐱", phonetic: "C for Cat" },
  { letter: "D", word: "Dog", icon: "🐶", phonetic: "D for Dog" },
  { letter: "E", word: "Elephant", icon: "🐘", phonetic: "E for Elephant" },
  { letter: "F", word: "Fish", icon: "🐟", phonetic: "F for Fish" },
  { letter: "G", word: "Grapes", icon: "🍇", phonetic: "G for Grapes" },
  { letter: "H", word: "Hat", icon: "🎩", phonetic: "H for Hat" },
  { letter: "I", word: "Ice Cream", icon: "🍦", phonetic: "I for Ice Cream" },
  { letter: "J", word: "Jar", icon: "🍯", phonetic: "J for Jar" },
  { letter: "K", word: "Kite", icon: "🪁", phonetic: "K for Kite" },
  { letter: "L", word: "Lion", icon: "🦁", phonetic: "L for Lion" },
  { letter: "M", word: "Monkey", icon: "🐵", phonetic: "M for Monkey" },
  { letter: "N", word: "Nest", icon: "🪺", phonetic: "N for Nest" },
  { letter: "O", word: "Orange", icon: "🍊", phonetic: "O for Orange" },
  { letter: "P", word: "Pen", icon: "🖊️", phonetic: "P for Pen" },
  { letter: "Q", word: "Queen", icon: "👑", phonetic: "Q for Queen" },
  { letter: "R", word: "Rose", icon: "🌹", phonetic: "R for Rose" },
  { letter: "S", word: "Sun", icon: "☀️", phonetic: "S for Sun" },
  { letter: "T", word: "Toy", icon: "🧸", phonetic: "T for Toy" },
  { letter: "U", word: "Umbrella", icon: "☂️", phonetic: "U for Umbrella" },
  { letter: "V", word: "Van", icon: "🚐", phonetic: "V for Van" },
  { letter: "W", word: "Water", icon: "💧", phonetic: "W for Water" },
  { letter: "X", word: "Xylophone", icon: "🎼", phonetic: "X for Xylophone" },
  { letter: "Y", word: "Yo-yo", icon: "🪀", phonetic: "Y for Yo-yo" },
  { letter: "Z", word: "Zebra", icon: "🦓", phonetic: "Z for Zebra" }
];

export default function LearningVideoPlayer({ onClose, initialScene = 1 }) {
  const [scene, setScene] = useState(initialScene); // 1: Classroom, 2: Alphabets, 3: Numbers, 4: Quiz
  const [isPlaying, setIsPlaying] = useState(false);
  const [alphabetIdx, setAlphabetIdx] = useState(0);
  const [numberCount, setNumberCount] = useState(1);
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  // Quiz states
  const [quizQuestion, setQuizQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizFeedback, setQuizFeedback] = useState("");

  const speechTimeoutRef = useRef(null);

  // Web Speech API helper
  const speakText = (text) => {
    if (!soundEnabled || typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.85; // Slow and clear for children
    utterance.pitch = 1.25; // Friendly high pitch
    window.speechSynthesis.speak(utterance);
  };

  // Handle autoplay loop logic for scenes
  useEffect(() => {
    if (!isPlaying) {
      window.speechSynthesis?.cancel();
      return;
    }

    if (scene === 1) {
      speakText("Welcome to BloomPath Classroom! I am your AI Teacher. Today we are going to learn alphabets and numbers!");
      const timer = setTimeout(() => {
        setScene(2);
      }, 5500);
      return () => clearTimeout(timer);
    } 
    
    if (scene === 2) {
      const current = alphabetData[alphabetIdx];
      speakText(`${current.letter}... ${current.phonetic}`);
      
      const timer = setTimeout(() => {
        if (alphabetIdx < alphabetData.length - 1) {
          setAlphabetIdx(prev => prev + 1);
        } else {
          setAlphabetIdx(0);
          setScene(3); // Go to number scene
        }
      }, 3500);
      return () => clearTimeout(timer);
    } 
    
    if (scene === 3) {
      speakText(`Let's count! Number ${numberCount}.`);
      
      const timer = setTimeout(() => {
        if (numberCount < 20) {
          setNumberCount(prev => prev + 1);
        } else {
          setNumberCount(1);
          setScene(4); // Go to quiz scene
        }
      }, 3000);
      return () => clearTimeout(timer);
    }

    if (scene === 4) {
      speakText("Quiz time! Can you help me solve this quiz?");
    }
  }, [isPlaying, scene, alphabetIdx, numberCount]);

  // Handle manual scene switching speeches
  const changeScene = (newScene) => {
    setScene(newScene);
    setIsPlaying(false);
    setSelectedAnswer(null);
    setQuizFeedback("");
    if (newScene === 1) {
      speakText("Classroom intro.");
    } else if (newScene === 2) {
      setAlphabetIdx(0);
      speakText("Let's study the alphabets!");
    } else if (newScene === 3) {
      setNumberCount(1);
      speakText("Let's count numbers!");
    } else if (newScene === 4) {
      setQuizQuestion(Math.floor(Math.random() * 3));
      speakText("Quiz time! Pick the right answer.");
    }
  };

  const handleQuizAnswer = (option, isCorrect) => {
    setSelectedAnswer(option);
    if (isCorrect) {
      setQuizFeedback("Great job! That is correct! 🎉");
      speakText("Great job! That is correct!");
    } else {
      setQuizFeedback("Oh, try again! You can do it! 🌟");
      speakText("Try again! You can do it!");
    }
  };

  const quizData = [
    {
      q: "Which letter is for Apple? 🍎",
      options: [
        { label: "B", isCorrect: false },
        { label: "A", isCorrect: true },
        { label: "C", isCorrect: false }
      ]
    },
    {
      q: "Which letter is for Cat? 🐱",
      options: [
        { label: "D", isCorrect: false },
        { label: "F", isCorrect: false },
        { label: "C", isCorrect: true }
      ]
    },
    {
      q: "What number comes after 4?",
      options: [
        { label: "3", isCorrect: false },
        { label: "5", isCorrect: true },
        { label: "6", isCorrect: false }
      ]
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-950 border border-slate-800 rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl relative flex flex-col">
        
        {/* Header toolbar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-800 text-white">
          <div className="flex items-center space-x-2">
            <span className="text-xl">🎬</span>
            <span className="font-bold text-sm font-outfit uppercase tracking-wider text-indigo-400">
              Interactive Educational Canvas
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="text-slate-400 hover:text-white transition-colors"
              title={soundEnabled ? "Mute audio" : "Enable audio"}
            >
              {soundEnabled ? "🔊 Voice: On" : "🔇 Voice: Off"}
            </button>
            <button
              onClick={() => {
                window.speechSynthesis?.cancel();
                onClose();
              }}
              className="text-slate-400 hover:text-white text-lg font-bold"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Video Canvas viewport */}
        <div className="flex-grow aspect-video bg-gradient-to-b from-indigo-900/40 via-slate-950 to-slate-950 p-6 flex flex-col items-center justify-center relative min-h-[350px]">
          
          {/* Scene 1: Classroom Screen */}
          {scene === 1 && (
            <div className="text-center space-y-6 flex flex-col items-center animate-fade-in">
              {/* Teacher AI Character */}
              <div className="relative w-32 h-32 flex items-center justify-center">
                {/* Glowing halo */}
                <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-xl animate-pulse" />
                <svg className="w-24 h-24 text-indigo-400 animate-float" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="5" />
                  <circle cx="35" cy="45" r="5" fill="currentColor" />
                  <circle cx="65" cy="45" r="5" fill="currentColor" />
                  <path d="M 35 65 Q 50 80 65 65" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
                  BloomPath Classroom 🌱
                </h2>
                <p className="text-slate-450 mt-2 text-sm max-w-md">
                  Say hello to your virtual AI Teacher! Sit back and enjoy spelling alphabets and counting numbers.
                </p>
              </div>
              {/* Classroom blackboard visual */}
              <div className="w-full max-w-sm py-3 px-6 bg-emerald-950/80 border border-emerald-800 rounded-xl text-center">
                <span className="text-emerald-400 font-mono text-sm">
                  {isPlaying ? "💬 Speaking: Hello friends!..." : "💤 Autoplay Paused"}
                </span>
              </div>
            </div>
          )}

          {/* Scene 2: Alphabet Screen */}
          {scene === 2 && (
            <div className="text-center flex flex-col items-center justify-center space-y-6 animate-fade-in w-full">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Scene 2: Alphabet Learning (A to Z)
              </span>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-12">
                {/* Large letter frame */}
                <div className="w-36 h-36 rounded-3xl bg-indigo-600 border-2 border-indigo-400 flex items-center justify-center text-6xl font-extrabold text-white shadow-xl animate-bounce">
                  {alphabetData[alphabetIdx].letter}
                </div>
                <div className="text-center sm:text-left space-y-2">
                  <div className="text-7xl">{alphabetData[alphabetIdx].icon}</div>
                  <h3 className="text-3xl font-bold text-white tracking-wide font-outfit">
                    {alphabetData[alphabetIdx].word}
                  </h3>
                  <p className="text-indigo-300 text-sm italic">
                    "{alphabetData[alphabetIdx].phonetic}"
                  </p>
                </div>
              </div>
              {/* Carousel navigation nodes */}
              <div className="flex justify-center space-x-2 pt-4">
                <button
                  onClick={() => setAlphabetIdx(prev => Math.max(0, prev - 1))}
                  className="px-3 py-1 rounded bg-slate-800 text-xs hover:bg-slate-700 text-slate-200"
                >
                  ◀ Prev
                </button>
                <span className="text-slate-400 text-xs px-2 self-center">
                  {alphabetIdx + 1} / 26
                </span>
                <button
                  onClick={() => setAlphabetIdx(prev => Math.min(25, prev + 1))}
                  className="px-3 py-1 rounded bg-slate-800 text-xs hover:bg-slate-700 text-slate-200"
                >
                  Next ▶
                </button>
              </div>
            </div>
          )}

          {/* Scene 3: Numbers Screen */}
          {scene === 3 && (
            <div className="text-center flex flex-col items-center justify-center space-y-6 animate-fade-in w-full">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Scene 3: Number Learning (1 to 20)
              </span>
              <div className="text-7xl font-extrabold text-indigo-400 font-outfit">
                {numberCount}
              </div>

              {/* Grid of counting objects */}
              <div className="max-w-md flex flex-wrap justify-center gap-3 py-2 bg-slate-900/40 p-6 rounded-2xl border border-slate-800">
                {Array.from({ length: numberCount }).map((_, idx) => (
                  <span
                    key={idx}
                    className="text-3xl animate-float"
                    style={{ animationDelay: `${idx * 150}ms` }}
                  >
                    ⭐
                  </span>
                ))}
              </div>

              {/* Number controls */}
              <div className="flex justify-center space-x-3">
                <button
                  onClick={() => setNumberCount(prev => Math.max(1, prev - 1))}
                  className="px-3 py-1 bg-slate-850 rounded text-xs text-slate-350 hover:bg-slate-800"
                >
                  -1 Less
                </button>
                <button
                  onClick={() => setNumberCount(prev => Math.min(20, prev + 1))}
                  className="px-3 py-1 bg-slate-850 rounded text-xs text-slate-350 hover:bg-slate-800"
                >
                  +1 More
                </button>
              </div>
            </div>
          )}

          {/* Scene 4: Quiz Screen */}
          {scene === 4 && (
            <div className="text-center flex flex-col items-center justify-center space-y-6 animate-fade-in w-full max-w-lg">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Scene 4: Quiz Practice Time! 🧠
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-outfit mb-4">
                {quizData[quizQuestion].q}
              </h3>

              <div className="grid grid-cols-3 gap-4 w-full px-8">
                {quizData[quizQuestion].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuizAnswer(opt.label, opt.isCorrect)}
                    className={`py-4 rounded-xl text-lg font-bold border transition-all ${
                      selectedAnswer === opt.label
                        ? opt.isCorrect
                          ? "bg-emerald-600 border-emerald-400 text-white"
                          : "bg-red-600 border-red-400 text-white"
                        : "bg-slate-850 border-slate-700 hover:border-indigo-400 text-slate-200"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Feedback text */}
              {quizFeedback && (
                <div className="text-sm font-semibold mt-4 text-emerald-450 dark:text-emerald-400 animate-pulse">
                  {quizFeedback}
                </div>
              )}

              <button
                onClick={() => {
                  setSelectedAnswer(null);
                  setQuizFeedback("");
                  setQuizQuestion(prev => (prev + 1) % 3);
                }}
                className="mt-6 px-4 py-2 bg-indigo-650 hover:bg-indigo-600 rounded-xl text-xs text-white transition-all font-semibold"
              >
                🔄 Load Another Question
              </button>
            </div>
          )}

        </div>

        {/* Video Control Bar */}
        <div className="px-6 py-4 bg-slate-900 border-t border-slate-850 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 text-slate-400">
          {/* Autoplay Play/Pause */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold font-outfit uppercase tracking-wider text-white transition-all ${
                isPlaying
                  ? "bg-amber-600 hover:bg-amber-500"
                  : "bg-emerald-600 hover:bg-emerald-500"
              }`}
            >
              {isPlaying ? "⏸️ Pause Autoplay" : "▶️ Start Autoplay"}
            </button>
          </div>

          {/* Scene selector buttons */}
          <div className="flex bg-slate-950 p-1 border border-slate-800 rounded-xl space-x-1">
            {[
              { id: 1, name: "1. Intro" },
              { id: 2, name: "2. Alphabet" },
              { id: 3, name: "3. Numbers" },
              { id: 4, name: "4. Quiz" }
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => changeScene(s.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  scene === s.id
                    ? "bg-indigo-600 text-white"
                    : "hover:bg-slate-800 hover:text-white"
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
