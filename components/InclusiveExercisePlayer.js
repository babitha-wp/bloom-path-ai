// components/InclusiveExercisePlayer.js
"use client";

import { useState, useEffect } from "react";

export default function InclusiveExercisePlayer({ onClose }) {
  const [scene, setScene] = useState(1); // 1: Welcome, 2: Exercises, 3: Motivation, 4: Guided Breathing
  const [isPlaying, setIsPlaying] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [exerciseIdx, setExerciseIdx] = useState(0);

  const exercises = [
    { name: "Hand & Wrist Stretches", instructions: "Extend arms forward, bend wrist up and down slowly.", duration: "30s", target: "Wrist joints", arrows: "↔️" },
    { name: "Shoulder Rolls", instructions: "Shrug shoulders upwards, roll back, then drop them down.", duration: "45s", target: "Shoulder alignment", arrows: "🔄" },
    { name: "Head Tilts (Neck Relax)", instructions: "Gently tilt head left ear to left shoulder, then repeat right.", duration: "30s", target: "Cervical relaxation", arrows: "↕️" }
  ];

  const speakText = (text) => {
    if (!soundEnabled || typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.85;
    utterance.pitch = 1.1;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (!isPlaying) {
      window.speechSynthesis?.cancel();
      return;
    }

    if (scene === 1) {
      speakText("Welcome to the inclusive movement room! Let's do some gentle physical exercises together. Everyone can participate, whether standing or seated!");
      const timer = setTimeout(() => {
        setScene(2);
      }, 7000);
      return () => clearTimeout(timer);
    }

    if (scene === 2) {
      const current = exercises[exerciseIdx];
      speakText(`Exercise ${exerciseIdx + 1}: ${current.name}. ${current.instructions}`);
      
      const timer = setTimeout(() => {
        if (exerciseIdx < exercises.length - 1) {
          setExerciseIdx(prev => prev + 1);
        } else {
          setExerciseIdx(0);
          setScene(3);
        }
      }, 7500);
      return () => clearTimeout(timer);
    }

    if (scene === 3) {
      speakText("Fantastic job! Remember, consistent light movement helps improve sitting balance, coordinates the nervous system, and builds high confidence!");
      const timer = setTimeout(() => {
        setScene(4);
      }, 7500);
      return () => clearTimeout(timer);
    }

    if (scene === 4) {
      speakText("Let's finish with relaxing breathing. Breathe in... and breathe out...");
    }
  }, [isPlaying, scene, exerciseIdx]);

  const changeScene = (newScene) => {
    setScene(newScene);
    setIsPlaying(false);
    if (newScene === 2) setExerciseIdx(0);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/90 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-950 border border-slate-800 rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl relative flex flex-col">
        
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-800 text-white">
          <div className="flex items-center space-x-2">
            <span className="text-xl">🧘</span>
            <span className="font-bold text-sm font-outfit uppercase tracking-wider text-emerald-400">
              Inclusive Educational Exercises
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="text-slate-400 hover:text-white transition-colors"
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

        {/* Viewport animation screen */}
        <div className="flex-grow aspect-video bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-6 flex flex-col items-center justify-center relative min-h-[350px]">
          
          {/* Scene 1: Instructor Welcome */}
          {scene === 1 && (
            <div className="text-center flex flex-col items-center justify-center space-y-6 animate-fade-in">
              <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center text-4xl border border-emerald-400/40 animate-bounce">
                🙋‍♀️
              </div>
              <h2 className="text-2xl font-extrabold text-white font-outfit">Friendly Movement Session</h2>
              <p className="text-slate-400 text-sm max-w-md">
                Meet Coach Anna! She will guide us through simple stretches designed for children of all physical abilities.
              </p>
              <span className="text-xs px-3 py-1 bg-emerald-950 border border-emerald-900 text-emerald-400 rounded-full font-mono">
                {isPlaying ? "🗣️ Speaking introductory guidelines..." : "💤 Autoplay Off"}
              </span>
            </div>
          )}

          {/* Scene 2: Exercise Display */}
          {scene === 2 && (
            <div className="text-center flex flex-col items-center justify-center space-y-6 animate-fade-in w-full">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Scene 2: Gentle Adaptive Stretches (Stretches & Mobility)
              </span>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-12 max-w-2xl bg-slate-900/40 p-6 rounded-2xl border border-slate-800">
                {/* SVG Character Animation showing wrist flex */}
                <div className="relative w-36 h-36 flex items-center justify-center">
                  <div className="absolute inset-0 bg-emerald-500/10 rounded-full blur-xl animate-pulse" />
                  
                  {/* Wheelchair User Vector Graphic */}
                  <svg className="w-28 h-28 text-emerald-400" viewBox="0 0 100 100">
                    {/* Head */}
                    <circle cx="50" cy="30" r="10" fill="none" stroke="currentColor" strokeWidth="4" />
                    {/* Body Spine */}
                    <path d="M 50 40 L 50 65" stroke="currentColor" strokeWidth="4" />
                    {/* Arm stretching forward with arrows */}
                    <path d="M 50 48 L 78 48" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="animate-float" />
                    {/* Hand joint flex */}
                    <circle cx="78" cy="48" r="3" fill="currentColor" />
                    {/* Wheelchair base */}
                    <circle cx="45" cy="75" r="16" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="6,4" />
                    <path d="M 28 65 L 50 65 L 50 82" fill="none" stroke="currentColor" strokeWidth="4" />
                  </svg>
                  
                  {/* Direction Arrow */}
                  <span className="absolute right-0 top-1/2 text-2xl animate-ping">{exercises[exerciseIdx].arrows}</span>
                </div>

                <div className="text-center sm:text-left space-y-2">
                  <span className="px-2.5 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-900 text-[10px] font-bold rounded">
                    Exercise {exerciseIdx + 1} / 3
                  </span>
                  <h3 className="text-xl font-bold text-white font-outfit mt-1">
                    {exercises[exerciseIdx].name}
                  </h3>
                  <p className="text-slate-350 text-xs leading-relaxed max-w-sm">
                    {exercises[exerciseIdx].instructions}
                  </p>
                  <div className="flex space-x-4 pt-1">
                    <span className="text-slate-400 text-xs">⏱️ Duration: <strong>{exercises[exerciseIdx].duration}</strong></span>
                    <span className="text-slate-400 text-xs">🎯 Target: <strong>{exercises[exerciseIdx].target}</strong></span>
                  </div>
                </div>
              </div>

              {/* Slider nodes */}
              <div className="flex items-center space-x-2 pt-2">
                <button
                  onClick={() => setExerciseIdx(prev => Math.max(0, prev - 1))}
                  className="px-2.5 py-1 rounded bg-slate-800 text-xs hover:bg-slate-700 text-slate-200"
                >
                  ◀
                </button>
                <span className="text-slate-400 text-xs">
                  {exerciseIdx + 1} / 3
                </span>
                <button
                  onClick={() => setExerciseIdx(prev => Math.min(exercises.length - 1, prev + 1))}
                  className="px-2.5 py-1 rounded bg-slate-800 text-xs hover:bg-slate-700 text-slate-200"
                >
                  ▶
                </button>
              </div>
            </div>
          )}

          {/* Scene 3: Cheerful Encouragement */}
          {scene === 3 && (
            <div className="text-center flex flex-col items-center justify-center space-y-6 animate-fade-in max-w-md">
              <span className="text-5xl">🏆</span>
              <h3 className="text-2xl font-bold text-white font-outfit">Active Effort & Encouragement</h3>
              <p className="text-slate-350 text-xs leading-relaxed">
                "Movement is a celebration of what our bodies can do, not a test of limitation."
              </p>
              <p className="text-slate-450 text-[11px] leading-relaxed italic bg-emerald-950/20 border border-emerald-900/35 p-3 rounded-xl">
                Encouraging inclusive environments builds high self-confidence and aids fine motor muscle growth.
              </p>
            </div>
          )}

          {/* Scene 4: Breathing Guide */}
          {scene === 4 && (
            <div className="text-center flex flex-col items-center justify-center space-y-6 animate-fade-in w-full">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Scene 4: Relaxation & Core Breathing
              </span>

              {/* Breathing Circle with keyframe expansions */}
              <div className="flex items-center justify-center relative w-48 h-48">
                {/* Outer halo pulsing */}
                <div className="absolute inset-0 bg-teal-500/10 rounded-full scale-110 blur-xl animate-pulse" />
                
                {/* Expanding breathing SVG circle */}
                <svg className="w-40 h-40 text-teal-400" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="30"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    className="origin-center scale-95"
                    style={{
                      animation: "pulse 4s ease-in-out infinite",
                      transformBox: "fill-box"
                    }}
                  />
                  <text x="50" y="55" textAnchor="middle" fill="currentColor" className="text-[10px] font-bold tracking-wider" style={{ fill: "white" }}>
                    BREATHE
                  </text>
                </svg>
              </div>

              <div className="space-y-1">
                <h4 className="text-lg font-bold text-white font-outfit">Slow Deep Breaths</h4>
                <p className="text-slate-400 text-xs max-w-xs mx-auto">
                  Inhale as the circle grows, exhale as it shrinks. Let's do this 3 times to relax muscles.
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Video Control Bar */}
        <div className="px-6 py-4 bg-slate-900 border-t border-slate-850 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 text-slate-400">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold font-outfit uppercase tracking-wider text-white transition-all ${
                isPlaying
                  ? "bg-amber-600 hover:bg-amber-500"
                  : "bg-emerald-600 hover:bg-emerald-500"
              }`}
            >
              {isPlaying ? "⏸️ Pause Routine" : "▶️ Play Routine"}
            </button>
          </div>

          {/* Scene selector tabs */}
          <div className="flex bg-slate-950 p-1 border border-slate-800 rounded-xl space-x-1">
            {[
              { id: 1, name: "1. Intro" },
              { id: 2, name: "2. Exercises" },
              { id: 3, name: "3. Cheers" },
              { id: 4, name: "4. Breathing" }
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => changeScene(s.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  scene === s.id
                    ? "bg-emerald-600 text-white"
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
