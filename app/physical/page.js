// app/physical/page.js
"use client";

import { useState } from "react";
import InclusiveExercisePlayer from "@/components/InclusiveExercisePlayer";

const exerciseCategories = [
  {
    id: "basic",
    name: "Basic Movement",
    icon: "💪",
    items: [
      {
        title: "Hand Stretching",
        difficulty: "Easy",
        duration: "30 seconds",
        steps: [
          "Extend both arms straight out in front of you.",
          "Gently point fingers up towards the ceiling, flexing wrists.",
          "Hold for 10 seconds, then point fingers down and hold."
        ],
        description: "Improves joint lubrication, relieves stiffness, and stretches forearm muscles."
      },
      {
        title: "Finger Mobility",
        difficulty: "Easy",
        duration: "1 minute",
        steps: [
          "Make a soft fist with both hands.",
          "Slowly extend and spread all fingers wide.",
          "Repeat the squeeze-and-extend cycle continuously."
        ],
        description: "Excellent for fine motor skills development and preparing hands for writing."
      },
      {
        title: "Leg Stretching",
        difficulty: "Medium",
        duration: "1 minute",
        steps: [
          "Sit upright in a stable chair with feet flat.",
          "Slowly lift one leg straight in front of you.",
          "Hold for 5 seconds, lower, and alternate to the next leg."
        ],
        description: "Strengthens hamstring stability and supports thigh muscle tone."
      }
    ]
  },
  {
    id: "posture",
    name: "Posture Correction",
    icon: "🪑",
    items: [
      {
        title: "Sitting Posture Guide",
        difficulty: "Easy",
        duration: "Continuous",
        steps: [
          "Keep feet flat on the floor, knees at a 90-degree angle.",
          "Sit back in the chair so the lower spine is fully supported.",
          "Relax shoulders away from ears, aligning ears over shoulders."
        ],
        description: "Prevents slouching, reduces spinal fatigue, and enhances seated focus spans."
      },
      {
        title: "Standing Balance",
        difficulty: "Easy",
        duration: "1 minute",
        steps: [
          "Stand tall near a stable wall or table for light support.",
          "Lift one foot slightly off the ground, balancing on the other.",
          "Hold for 15 seconds, switch sides. Keep torso aligned."
        ],
        description: "Trains core stability, ankle strength, and erect spatial positioning."
      },
      {
        title: "Spine Alignment",
        difficulty: "Medium",
        duration: "30 seconds",
        steps: [
          "Stand flat with heels, hips, and back touching a wall.",
          "Raise both arms flat against the wall (forming a 'W' shape).",
          "Slide arms slowly up and down without losing contact."
        ],
        description: "Corrects rounded shoulders, activates upper back muscles, and opens chests."
      }
    ]
  },
  {
    id: "balance",
    name: "Balance & Coordination",
    icon: "🤸",
    items: [
      {
        title: "Simple Balance Tilt",
        difficulty: "Easy",
        duration: "1 minute",
        steps: [
          "Extend arms sideways like airplane wings.",
          "Lift the left knee slightly and tilt slowly left to right.",
          "Drop the foot and repeat with the right leg."
        ],
        description: "Promotes inner ear vestibular equilibrium and lateral weight shifting."
      },
      {
        title: "Walking Coordination",
        difficulty: "Medium",
        duration: "2 minutes",
        steps: [
          "Tape a straight line on the floor (2-3 meters long).",
          "Walk heel-to-toe carefully along the line.",
          "Focus on looking forward rather than staring down."
        ],
        description: "Strengthens heel-toe transition gait and fine motor walking accuracy."
      }
    ]
  },
  {
    id: "routine",
    name: "Daily Home Routine",
    icon: "🏠",
    items: [
      {
        title: "Morning Stretches",
        difficulty: "Easy",
        duration: "2 minutes",
        steps: [
          "Interlock fingers and reach arms high above the head.",
          "Stretch tall like reaching for stars, standing on tiptoes.",
          "Bend gently sideways, then lower arms with a deep breath."
        ],
        description: "Energizes the muscles, wakes up core motor nerves, and lifts spirits."
      },
      {
        title: "Relaxing Breathing",
        difficulty: "Easy",
        duration: "1 minute",
        steps: [
          "Place one hand on the chest and one on the belly.",
          "Inhale slowly through the nose, feeling the belly rise.",
          "Exhale slowly through mouth. Repeat 5 cycles."
        ],
        description: "Activates parasympathetic relaxation, lowering school-related anxiety."
      }
    ]
  }
];

const videoDemos = [
  { id: "v1", title: "Basic Movement Demo Videos", desc: "Watch Coach Anna demonstrate gentle wrist flexes and shoulder shrug exercises." },
  { id: "v2", title: "Posture Correction Videos", desc: "Interactive guidelines showing how to sit flat and practice back spine alignments." },
  { id: "v3", title: "Balance Training Videos", desc: "Fun vestibular balance tests, lateral tilting, and straight line walking coordination." },
  { id: "v4", title: "Daily Routine Exercise Videos", desc: "Warm-ups, deep abdominal breathing, and progressive relaxation activities." }
];

export default function PhysicalPage() {
  const [activeTab, setActiveTab] = useState("basic");
  const [showPlayer, setShowPlayer] = useState(false);

  const selectedCategory = exerciseCategories.find(c => c.id === activeTab);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex-grow animate-fade-in">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white font-outfit">
          Physical Development & Posture Support
        </h1>
        <p className="mt-4 text-slate-650 dark:text-slate-400">
          Incorporate light physical movements and healthy seating habits to support child focus and motor development.
        </p>
      </div>

      {/* Safety Notice Warning Card */}
      <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 rounded-3xl p-6 mb-12 shadow-sm max-w-4xl mx-auto">
        <div className="flex items-start space-x-4">
          <span className="text-3xl text-red-500">⚠️</span>
          <div>
            <h3 className="text-lg font-bold text-red-800 dark:text-red-400 font-outfit">
              Essential Safety Guidelines
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 text-sm text-red-700 dark:text-red-300">
              <div className="flex items-center space-x-2">
                <span className="text-red-500 font-bold">✓</span>
                <span>Do NOT force any stretch or joint movement.</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-red-500 font-bold">✓</span>
                <span>Active parental/teacher supervision is required.</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-red-500 font-bold">✓</span>
                <span>Stop immediately if pain or discomfort occurs.</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-red-500 font-bold">✓</span>
                <span>Consult physical therapists for medical plans.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category selector tabs */}
      <div className="flex justify-center mb-10">
        <div className="flex overflow-x-auto bg-white dark:bg-slate-800 p-2 border border-slate-200 dark:border-slate-700/80 rounded-2xl gap-2 shadow-sm scrollbar-none">
          {exerciseCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shrink-0 ${
                activeTab === cat.id
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-750"
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Exercises cards list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {selectedCategory.items.map((ex, idx) => (
          <div
            key={idx}
            className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 rounded-3xl p-8 shadow-sm hover:shadow-md hover:border-emerald-400 dark:hover:border-emerald-500/50 transition-all flex flex-col justify-between"
          >
            <div>
              {/* Exercise Header */}
              <div className="flex items-start justify-between">
                <span className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-lg">
                  {idx + 1}
                </span>
                <div className="flex space-x-2">
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-905 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    {ex.duration}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    ex.difficulty === "Easy"
                      ? "bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400"
                      : "bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400"
                  }`}>
                    {ex.difficulty}
                  </span>
                </div>
              </div>

              {/* Title & Desc */}
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-4 font-outfit">
                {ex.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-2 italic">
                {ex.description}
              </p>

              {/* Steps list */}
              <div className="border-t border-slate-100 dark:border-slate-700/50 pt-4 mt-6">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                  Step-by-step Guide
                </h4>
                <ol className="space-y-3.5">
                  {ex.steps.map((step, sIdx) => (
                    <li key={sIdx} className="flex items-start text-xs leading-relaxed text-slate-650 dark:text-slate-350">
                      <span className="w-5 h-5 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-705 flex items-center justify-center font-bold mr-2 text-[10px] shrink-0 text-slate-500">
                        {sIdx + 1}
                      </span>
                      <span className="mt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Video references section */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-outfit">
            📺 Reference Video Demos
          </h2>
          <p className="text-slate-600 dark:text-slate-405 text-sm mt-3">
            Open our inclusive exercise canvas demo to watch animations detailing wrist bends, posture alignments, and calming breathing bubbles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {videoDemos.map((vid) => (
            <div
              key={vid.id}
              className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-emerald-350 dark:hover:border-emerald-500/50 transition-all flex flex-col justify-between"
            >
              <div className="p-6">
                <div className="relative aspect-video bg-gradient-to-br from-emerald-950 to-emerald-900 flex items-center justify-center overflow-hidden rounded-xl">
                  {/* Glowing vector play button overlay */}
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.5),transparent)]" />
                  <button
                    onClick={() => setShowPlayer(true)}
                    className="w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-md transform group-hover:scale-110 transition-transform duration-200 cursor-pointer"
                  >
                    <span className="text-sm ml-0.5">▶</span>
                  </button>
                </div>
                
                <h3 className="text-md font-bold text-slate-900 dark:text-white mt-4 font-outfit">
                  {vid.title}
                </h3>
                <p className="text-xs text-slate-550 dark:text-slate-400 mt-2 leading-relaxed">
                  {vid.desc}
                </p>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => setShowPlayer(true)}
                  className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-450 text-xs font-semibold text-slate-650 dark:text-slate-300 hover:text-emerald-650 dark:hover:text-emerald-400 transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <span>Watch Demo Video</span>
                  <span className="text-[10px]">▶</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Render Exercise Player Modal */}
      {showPlayer && (
        <InclusiveExercisePlayer onClose={() => setShowPlayer(false)} />
      )}
    </div>
  );
}
