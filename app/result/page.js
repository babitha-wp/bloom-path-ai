// app/result/page.js
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ResultPage() {
  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchResults() {
      try {
        const res = await fetch("/api/assessment");
        const data = await res.json();
        if (data.assessments && data.assessments.length > 0) {
          // Get the most recent assessment
          const sorted = [...data.assessments].sort(
            (a, b) => new Date(b.date) - new Date(a.date)
          );
          setAssessment(sorted[0]);
        }
      } catch (err) {
        console.error("Error fetching assessment results:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchResults();
  }, []);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center flex-grow flex flex-col justify-center">
        <div className="flex justify-center mb-4">
          <svg className="animate-spin h-10 w-10 text-indigo-600" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        </div>
        <p className="text-slate-650 dark:text-slate-400 font-medium">Analyzing evaluation data...</p>
      </div>
    );
  }

  // Handle case where no assessment has been completed yet
  if (!assessment) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center flex-grow flex flex-col justify-center animate-fade-in">
        <div className="text-6xl mb-6">📋</div>
        <h2 className="text-2xl font-bold font-outfit text-slate-900 dark:text-white mb-2">No Assessments Completed Yet</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
          Please complete the 15-question learning assessment to view personalized recommendations and performance metrics.
        </p>
        <Link
          href="/assessment"
          className="inline-flex justify-center items-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-indigo-500 transition-all duration-200"
        >
          Take Assessment Now
        </Link>
      </div>
    );
  }

  const { score, percentage, categories } = assessment;

  // Max points: Communication=12, Focus=12, Visual=12, Academic=9
  const catStats = [
    { name: "Communication", score: categories.communication, max: 12, percentage: Math.round((categories.communication / 12) * 100), color: "from-blue-500 to-indigo-500" },
    { name: "Focus & Attention", score: categories.focus, max: 12, percentage: Math.round((categories.focus / 12) * 100), color: "from-purple-500 to-pink-500" },
    { name: "Visual Learning", score: categories.visual, max: 12, percentage: Math.round((categories.visual / 12) * 100), color: "from-emerald-500 to-teal-500" },
    { name: "Academic & Routine", score: categories.academic, max: 9, percentage: Math.round((categories.academic / 9) * 100), color: "from-amber-500 to-orange-500" }
  ];

  // Dynamic recommendations depending on scores
  const getRecs = () => {
    const list = [];
    if (categories.communication < 8) {
      list.push({
        title: "Communication Development",
        icon: "🗣️",
        color: "border-blue-200 bg-blue-50/20 dark:bg-blue-950/10 dark:border-blue-900/40 text-blue-700 dark:text-blue-400",
        tips: [
          "Interactive Reading: Read storybooks together and pause to ask, 'What will happen next?'.",
          "Word Games: Practice naming objects and describing their functions around the house.",
          "Role Playing: Act out situations (like shopping or ordering food) to practice structured talking."
        ]
      });
    }
    if (categories.focus < 8) {
      list.push({
        title: "Focus & Concentration Hacks",
        icon: "⏱️",
        color: "border-purple-200 bg-purple-50/20 dark:bg-purple-950/10 dark:border-purple-900/40 text-purple-700 dark:text-purple-400",
        tips: [
          "Pomodoro Intervals: Divide learning sessions into 15-minute intervals followed by 3-minute physical stretch breaks.",
          "Minimalist Workspace: Keep study desks clear of extraneous toys, screens, or clutter.",
          "Chore Checklists: Provide a printed, highly visual list of 3-4 daily steps to build routines."
        ]
      });
    }
    if (categories.visual < 8) {
      list.push({
        title: "Visual-Spatial Learning Strategies",
        icon: "🎨",
        color: "border-emerald-200 bg-emerald-50/20 dark:bg-emerald-950/10 dark:border-emerald-900/40 text-emerald-700 dark:text-emerald-400",
        tips: [
          "Diagrammatic Teaching: Use color-coded notes, shapes, patterns, or drawings instead of pure text explanations.",
          "Spatial Puzzles: Work on mazes, geometric blocks, or matching cards daily to build scanning paths.",
          "Inclusive Animations: Incorporate learning videos (like alphabet and numerical cartoons) to spark sensory recall."
        ]
      });
    }
    if (categories.academic < 6) {
      list.push({
        title: "Daily Academic & Routine Adaptations",
        icon: "✏️",
        color: "border-amber-200 bg-amber-50/20 dark:bg-amber-950/10 dark:border-amber-900/40 text-amber-700 dark:text-amber-400",
        tips: [
          "Scheduled Morning Stretches: Engage in safe hand and leg stretching before school to stimulate focus.",
          "Guided Checklists: Create a chore-matching game for dressing up, packing books, and tracking accomplishments.",
          "Confidence Building: Set up mini-quizzes where the student plays the teacher to build autonomy."
        ]
      });
    }

    // Default suggestions if all scores are great
    if (list.length === 0) {
      list.push({
        title: "Maintain & Challenge Growth",
        icon: "🚀",
        color: "border-indigo-200 bg-indigo-50/20 dark:bg-indigo-950/10 dark:border-indigo-900/40 text-indigo-700 dark:text-indigo-400",
        tips: [
          "Introduce complex spatial puzzles, word games, or reading logs.",
          "Promote peer interaction by encouraging the child to explain complex topics to siblings or friends.",
          "Integrate structured balance and breathing exercises to bolster executive focus."
        ]
      });
    }
    return list;
  };

  const recommendations = getRecs();

  // SVG Gauge calculations
  const radius = 60;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex-grow animate-fade-in">
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-outfit">Assessment Evaluation Summary</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Review overall scores, skill-wise metrics, and localized developmental suggestions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column: Scorecard summary */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-8 shadow-md flex flex-col items-center justify-between text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
              Active Assessment
            </span>
          </div>

          <div className="mt-4">
            <h2 className="text-lg font-bold text-slate-700 dark:text-slate-300 font-outfit">Total Score Metrics</h2>
            <p className="text-xs text-slate-450 dark:text-slate-400 mt-1">Based on 15 questions, max score 45</p>
          </div>

          {/* SVG Gauge */}
          <div className="relative my-8 flex items-center justify-center">
            <svg className="w-40 h-40 transform -rotate-90">
              {/* Background circle */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                className="stroke-slate-100 dark:stroke-slate-700"
                strokeWidth={strokeWidth}
                fill="transparent"
              />
              {/* Foreground circle */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                className="stroke-indigo-600 dark:stroke-indigo-500"
                strokeWidth={strokeWidth}
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-outfit">{percentage}%</span>
              <span className="text-[10px] text-slate-550 dark:text-slate-400 font-semibold uppercase tracking-wider">Score Value</span>
            </div>
          </div>

          <div className="mb-6 bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl w-full border border-slate-100 dark:border-slate-800">
            <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 font-outfit">
              {score} <span className="text-sm font-normal text-slate-500 dark:text-slate-400">/ 45 points</span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Score tier: {percentage < 50 ? "Emerging Skills" : percentage < 75 ? "Developing Skills" : "Proficient Skills"}
            </p>
          </div>

          <Link
            href="/progress"
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-md transition-all"
          >
            Track in Progress Dashboard
          </Link>
        </div>

        {/* Right column: Charts & breakdown */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Category score chart (SVG Custom Bar Chart) */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-md">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 font-outfit">Category Performance Details</h2>
            
            <div className="space-y-6">
              {catStats.map((cat, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between text-sm font-semibold">
                    <span className="text-slate-700 dark:text-slate-300">{cat.name}</span>
                    <span className="text-slate-550 dark:text-slate-450 text-xs">
                      {cat.score} / {cat.max} ({cat.percentage}%)
                    </span>
                  </div>
                  
                  {/* Custom animated bar */}
                  <div className="h-4 w-full bg-slate-100 dark:bg-slate-700 rounded-lg overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${cat.color} rounded-lg transition-all duration-1000 ease-out`}
                      style={{ width: `${cat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <p className="text-xs text-slate-450 dark:text-slate-400 mt-6 leading-relaxed bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 p-3.5 rounded-xl text-amber-700 dark:text-amber-400">
              💡 <strong>Guidance Tip:</strong> Categories with scores below 70% represent key targets for speech games, spatial visual worksheets, or physical balancing play.
            </p>
          </div>

          {/* Warning card (Soft orange/red theme) */}
          <div className="bg-orange-50 dark:bg-amber-950/30 border border-orange-200 dark:border-amber-900/40 rounded-2xl p-5 flex items-start space-x-3.5">
            <span className="text-2xl mt-0.5">⚠️</span>
            <div>
              <h4 className="text-sm font-bold text-orange-850 dark:text-orange-300">Important Safety Notice</h4>
              <p className="text-xs text-orange-700 dark:text-orange-400 mt-1 leading-relaxed">
                This evaluation report is entirely educational, designed to guide home-support study and simple stretching options. It does not constitute pediatric diagnostics, physiotherapeutic treatment, or clinical assessment. Do not force movements.
              </p>
            </div>
          </div>
          
        </div>
      </div>

      {/* Recommendations Cards Grid */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 font-outfit text-center md:text-left">
          Personalized Development Recommendations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {recommendations.map((rec, idx) => (
            <div
              key={idx}
              className={`border border-slate-200 dark:border-slate-700 rounded-3xl p-6 sm:p-8 flex flex-col bg-white dark:bg-slate-800 shadow-sm`}
            >
              <div className="flex items-center space-x-3 mb-5">
                <span className="text-3xl">{rec.icon}</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white font-outfit">
                  {rec.title}
                </h3>
              </div>
              <ul className="space-y-4 flex-grow">
                {rec.tips.map((tip, tIdx) => {
                  const parts = tip.split(":");
                  return (
                    <li key={tIdx} className="flex items-start text-sm leading-relaxed text-slate-600 dark:text-slate-350">
                      <span className="text-indigo-600 dark:text-indigo-400 mr-2 mt-0.5 font-bold">▪</span>
                      <span>
                        {parts.length > 1 ? (
                          <>
                            <strong className="text-slate-850 dark:text-slate-200">{parts[0]}:</strong>
                            {parts.slice(1).join(":")}
                          </>
                        ) : (
                          tip
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
