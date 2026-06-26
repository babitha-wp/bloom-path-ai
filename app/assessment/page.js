// app/assessment/page.js
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const questions = [
  // Communication
  {
    id: 1,
    category: "communication",
    text: "Does the child express their thoughts or needs clearly using full sentences?",
    helpText: "Observe speech clarity, structure, and ability to describe simple events."
  },
  {
    id: 2,
    category: "focus",
    text: "Can the child sustain focus on a single quiet task (like reading or drawing) for 10-15 minutes?",
    helpText: "Look for continuous engagement without needing constant redirection."
  },
  {
    id: 3,
    category: "visual",
    text: "Does the child respond positively to visual aids (pictures, drawings, videos) when learning?",
    helpText: "Notice if visual diagrams trigger quicker comprehension than verbal descriptions."
  },
  {
    id: 4,
    category: "academic",
    text: "Does the child complete daily routine chores (like packing school bags or dressing up) independently?",
    helpText: "Check for reliance on parental prompts for repetitive tasks."
  },
  // Round 2
  {
    id: 5,
    category: "communication",
    text: "Does the child respond appropriately and make eye contact when their name is called?",
    helpText: "Observe responsiveness and level of joint attention during direct interaction."
  },
  {
    id: 6,
    category: "focus",
    text: "Is the child easily distracted by surrounding ambient noises or movements during study times?",
    helpText: "Note if they stop tasks to observe minor changes in their vicinity."
  },
  {
    id: 7,
    category: "visual",
    text: "Does the child easily recognize differences in puzzle shapes, patterns, or matching blocks?",
    helpText: "Observe visual sorting, shape matching, and geometry problem solving."
  },
  {
    id: 8,
    category: "academic",
    text: "Does the child follow simple multi-step commands (e.g., 'Take the book, put it on the desk, then sit down')?",
    helpText: "Assesses auditory retention and logical execution of actions."
  },
  // Round 3
  {
    id: 9,
    category: "communication",
    text: "Does the child participate in back-and-forth conversations with peers or family members?",
    helpText: "Check for turn-taking, answering queries, and asking follow-up questions."
  },
  {
    id: 10,
    category: "focus",
    text: "Does the child struggle to keep their study desk, books, and educational items organized?",
    helpText: "Looks at executive planning and structural concentration."
  },
  {
    id: 11,
    category: "visual",
    text: "Does the child enjoy drawing, copying letters, or tracing shapes accurately?",
    helpText: "Measures visual-motor coordination and writing precision."
  },
  {
    id: 12,
    category: "academic",
    text: "Does the child demonstrate enthusiasm and curiosity when introduced to new learning topics?",
    helpText: "Evaluates motivation and intrinsic learning interest."
  },
  // Round 4
  {
    id: 13,
    category: "communication",
    text: "Can the child convey feelings or retell a story from a book they recently read?",
    helpText: "Assesses narrative organization and expressive vocabulary."
  },
  {
    id: 14,
    category: "focus",
    text: "Does the child jump rapidly between different tasks, leaving them partially completed?",
    helpText: "Tracks task persistence and impulsivity."
  },
  {
    id: 15,
    category: "visual",
    text: "Does the child understand directions or trace pathways and mazes easily on paper?",
    helpText: "Measures spatial awareness and visual scanning ability."
  }
];

const options = [
  { label: "Never", value: 0, desc: "Rarely or not observed" },
  { label: "Sometimes", value: 1, desc: "Occasional or context-dependent" },
  { label: "Often", value: 2, desc: "Frequent or standard behavior" },
  { label: "Always", value: 3, desc: "Consistently and routinely shown" }
];

export default function AssessmentPage() {
  const router = useRouter();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState(Array(15).fill(null));
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSelectOption = (value) => {
    const updated = [...answers];
    updated[currentIdx] = value;
    setAnswers(updated);
    
    // Auto-advance to next question after selection (with a minor delayed smooth flow)
    if (currentIdx < 14) {
      setTimeout(() => {
        setCurrentIdx(prev => prev + 1);
      }, 300);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) setCurrentIdx(prev => prev - 1);
  };

  const handleNext = () => {
    if (currentIdx < 14) setCurrentIdx(prev => prev + 1);
  };

  const handleSubmit = async () => {
    // Validate that all questions are answered
    if (answers.includes(null)) {
      alert("Please answer all 15 questions before submitting.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers })
      });

      const data = await response.json();
      if (response.ok && data.success) {
        // Redirect to result page
        router.push("/result");
      } else {
        alert("Failed to submit assessment: " + (data.error || "Unknown error"));
        setIsSubmitting(false);
      }
    } catch (err) {
      alert("Network error: " + err.message);
      setIsSubmitting(false);
    }
  };

  const progressPercentage = Math.round(((currentIdx + 1) / 15) * 100);
  const currentAnswer = answers[currentIdx];
  const allAnswered = !answers.includes(null);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 flex-grow flex flex-col justify-center animate-fade-in">
      {/* Upper header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold font-outfit bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Learning & Support Assessment
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          Help us understand the child's learning patterns. Choose the option that best describes their regular routine.
        </p>
      </div>

      {/* Main card */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden flex flex-col">
        {/* Progress Bar & Counter */}
        <div className="flex items-center justify-between text-sm font-semibold text-slate-600 dark:text-slate-300 mb-4">
          <span>Question {currentIdx + 1} of 15</span>
          <span>{progressPercentage}% Complete</span>
        </div>
        <div className="h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full mb-8 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-300 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Category Badge */}
        <div className="mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 capitalize">
            Category: {questions[currentIdx].category}
          </span>
        </div>

        {/* Question Text */}
        <div className="min-h-[140px] flex flex-col justify-center">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug font-outfit mb-3">
            {questions[currentIdx].text}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 italic">
            💡 {questions[currentIdx].helpText}
          </p>
        </div>

        {/* Answer Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleSelectOption(opt.value)}
              className={`p-5 rounded-2xl border text-left transition-all duration-200 flex flex-col ${
                currentAnswer === opt.value
                  ? "bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-500 ring-2 ring-indigo-500/20"
                  : "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="font-semibold text-slate-900 dark:text-white">{opt.label}</span>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  currentAnswer === opt.value
                    ? "border-indigo-600 bg-indigo-600"
                    : "border-slate-300 dark:border-slate-600"
                }`}>
                  {currentAnswer === opt.value && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                {opt.desc}
              </span>
            </button>
          ))}
        </div>

        {/* Bottom Navigation Controls */}
        <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700/60 pt-6 mt-10">
          <button
            onClick={handlePrev}
            disabled={currentIdx === 0}
            className="px-5 py-2.5 rounded-xl border border-slate-250 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-850 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            ← Previous
          </button>

          {currentIdx < 14 ? (
            <button
              onClick={handleNext}
              disabled={currentAnswer === null}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Next →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!allAnswered || isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-lg shadow-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Submitting...</span>
                </>
              ) : (
                <span>Submit Assessment 🚀</span>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
