// app/study/page.js
"use client";

import { useState } from "react";
import LearningVideoPlayer from "@/components/LearningVideoPlayer";

const categories = [
  {
    title: "Communication Skills",
    icon: "🗣️",
    desc: "Nurturing expressive language, social dialog loops, and clear speech structures in everyday interactions.",
    tips: [
      "Ask open-ended questions like 'What was the funniest part of your day?' instead of yes/no questions.",
      "Label kitchen utensils, toys, and grocery items during chores to build rapid vocabulary associations.",
      "Play speech repeat games where the child echoes your pitch, loudness, and phonetic timing."
    ],
    resources: ["Speech Worksheet PDF", "Vocabulary Builder Cards"]
  },
  {
    title: "Visual Learning",
    icon: "🎨",
    desc: "Utilizing diagrams, spatial graphs, colors, and interactive canvas vectors to improve visual logic.",
    tips: [
      "Use colorful highlight markers to highlight core verbs and nouns in textbooks.",
      "Incorporate graphic tables, sketches, and flowcharts rather than relying purely on text paragraphs.",
      "Arrange flashcards matching letter strings to animal icons."
    ],
    resources: ["Pattern Matching Sheets", "Visual Letter Cards"]
  },
  {
    title: "Focus & Attention",
    icon: "⏱️",
    desc: "Strengthening concentration spans, organizing routines, and minimizing learning environment clutter.",
    tips: [
      "Break study time into 15-minute segments followed by quick active breaks.",
      "Create a designated 'focus corner' at home that has no direct view of television or toy boxes.",
      "Establish a physical checklist of tasks that the child manually ticks off."
    ],
    resources: ["Daily Routine Planner", "15-Min Block Worksheet"]
  },
  {
    title: "Reading Skills",
    icon: "📚",
    desc: "Phonics building, syllable pronunciation, story comprehension, and reading confidence booster.",
    tips: [
      "Read out loud with character voices to capture child attention and enhance auditory memory.",
      "Encourage pointing fingers at each word as they spell out phonics.",
      "Revisit their favorite storybook to prompt rapid syllable recall."
    ],
    resources: ["Easy Phonics Stories PDF", "Sight Words Tracker"]
  },
  {
    title: "Mathematics & Logic",
    icon: "🔢",
    desc: "Counting up to 20, understanding shapes, sizes, arithmetic symbols, and visual counting objects.",
    tips: [
      "Count physical blocks, fruits, or stars together. Associate counting with objects.",
      "Introduce basic additions using colored tokens or beads.",
      "Use sorting games to separate circles from rectangles and triangles."
    ],
    resources: ["Math Counting Worksheet", "Geometric Shapes Board"]
  },
  {
    title: "Science Activities",
    icon: "🧪",
    desc: "Hands-on, sensory-rich home activities to foster inquiry, observational logic, and exploration.",
    tips: [
      "Observe plant growth over a week, sketching the size changes on chart paper.",
      "Conduct basic safe experiments, like testing which materials sink or float in water.",
      "Mix child-friendly paints to explore primary and secondary color combinations."
    ],
    resources: ["Water Sink/Float Guide", "Observational Sketchbook Template"]
  },
  {
    title: "Daily Routine Skills",
    icon: "🧼",
    desc: "Building independence in day-to-day hygiene, organization, packing school bags, and dress-up routines.",
    tips: [
      "Use sequence cards showing step-by-step hand washing or shoes tying.",
      "Turn room tidying into a 5-minute timed sweep race.",
      "Praise small incremental steps of independent chore completion."
    ],
    resources: ["Morning Check-list Card", "Hygiene Sequencing Poster"]
  }
];

const videos = [
  {
    id: "comm-video",
    title: "Communication Activities",
    category: "Communication Skills",
    description: "An animated guide showcasing interactive teacher dialogue, pronunciation sound checks, and child conversational drills.",
    scene: 2
  },
  {
    id: "visual-video",
    title: "Visual Learning Techniques",
    category: "Visual Learning",
    description: "Learn spelling alphabets using bright animal drawings, dynamic vector cards, and browser phonics vocalizations.",
    scene: 2
  },
  {
    id: "focus-video",
    title: "Focus Training Activities",
    category: "Focus & Attention",
    description: "Interactive counting stars quiz layout. Shows slow numerical incrementals from 1 to 20 designed to capture focal tracking.",
    scene: 3
  },
  {
    id: "routine-video",
    title: "Daily Routine Training",
    category: "Daily Routine Skills",
    description: "Cartoon sequence showing visual classroom rules, countdown schedules, and step-by-step tasks.",
    scene: 1
  },
  {
    id: "parent-video",
    title: "Parent Guidance & Quiz Demo",
    category: "Parent Guidance",
    description: "Explore Scene 4's interactive multi-choice quiz blocks, designed to gauge progress in a supportive environment.",
    scene: 4
  }
];

export default function StudySupportPage() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);
  const [videoStartScene, setVideoStartScene] = useState(1);

  const openPlayer = (sceneId) => {
    setVideoStartScene(sceneId);
    setShowVideoPlayer(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex-grow animate-fade-in">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-outfit">
          Study Support & Resource Center
        </h1>
        <p className="mt-4 text-slate-650 dark:text-slate-400">
          Access specialized cognitive resources, learning checklists, and visual study tools compiled by expert educators.
        </p>
      </div>

      {/* Main Section layout: Tabs on Left, Content on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
        {/* Tab triggers */}
        <div className="lg:col-span-4 space-y-2">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4 font-outfit px-3">
            Learning Domains
          </h2>
          <div className="flex lg:flex-col overflow-x-auto pb-2 lg:pb-0 gap-2 scrollbar-thin scrollbar-thumb-slate-200">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(idx)}
                className={`flex items-center space-x-3 w-full text-left px-4 py-3 rounded-2xl border text-sm font-semibold transition-all shrink-0 lg:shrink ${
                  activeCategory === idx
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/10"
                    : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700/60 text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <span className="text-xl">{cat.icon}</span>
                <span>{cat.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab content panel */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-6 sm:p-10 shadow-md transition-all duration-300">
          <div className="flex items-center space-x-3 mb-6">
            <span className="text-4xl">{categories[activeCategory].icon}</span>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-outfit">
                {categories[activeCategory].title}
              </h3>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold uppercase tracking-wider mt-0.5">
                Overview Guide
              </p>
            </div>
          </div>

          <p className="text-slate-600 dark:text-slate-350 leading-relaxed text-sm mb-8">
            {categories[activeCategory].desc}
          </p>

          <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider">
            💡 Practical Learning Tips
          </h4>
          <ul className="space-y-4 mb-8">
            {categories[activeCategory].tips.map((tip, idx) => (
              <li key={idx} className="flex items-start text-sm text-slate-600 dark:text-slate-350 leading-relaxed">
                <span className="text-indigo-600 dark:text-indigo-400 font-bold mr-2 mt-0.5">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>

          <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider">
            📁 Play & Study Resources (UI placeholders)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {categories[activeCategory].resources.map((res, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-900/30 group hover:border-indigo-400 dark:hover:border-indigo-500/40 transition-all cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-xl">📄</span>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{res}</span>
                </div>
                <span className="text-xs text-indigo-650 group-hover:underline">Download ⬇</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Library Section */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-outfit" id="videos">
            Interactive Video Library 🎬
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-450 text-sm">
            Launch cartoon learning canvases. Children can practice basic alphabets, count objects, and participate in pronunciation voice checks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((vid) => (
            <div
              key={vid.id}
              className="group bg-white dark:bg-slate-800 border border-slate-250 dark:border-slate-700/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-md hover:border-indigo-350 dark:hover:border-indigo-500/50 transition-all flex flex-col"
            >
              {/* Fake Video Thumbnail with Hover Zoom */}
              <div className="relative aspect-video bg-gradient-to-br from-indigo-950 to-indigo-900 flex items-center justify-center overflow-hidden">
                {/* Visual patterns inside thumbnail */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.5),transparent)]" />
                <span className="text-4xl transform group-hover:scale-125 transition-transform duration-300">
                  {vid.id === "focus-video" ? "⭐" : vid.id === "comm-video" ? "🗣️" : "🌱"}
                </span>

                {/* Overlaid Play Indicator */}
                <button
                  onClick={() => openPlayer(vid.scene)}
                  className="absolute w-12 h-12 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-200 cursor-pointer"
                >
                  <span className="text-lg ml-0.5">▶</span>
                </button>
              </div>

              {/* Video Info Content */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-650 dark:text-indigo-400">
                    {vid.category}
                  </span>
                  <h3 className="text-lg font-bold text-slate-905 dark:text-white mt-1 font-outfit">
                    {vid.title}
                  </h3>
                  <p className="text-xs text-slate-550 dark:text-slate-400 mt-2 leading-relaxed">
                    {vid.description}
                  </p>
                </div>
                
                <button
                  onClick={() => openPlayer(vid.scene)}
                  className="mt-6 w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Play Interactive Demo</span>
                  <span className="text-xs">▶</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Render Video Player Modal when state is active */}
      {showVideoPlayer && (
        <LearningVideoPlayer
          onClose={() => setShowVideoPlayer(false)}
          initialScene={videoStartScene}
        />
      )}
    </div>
  );
}
