// app/page.js
import Link from "next/link";

const features = [
  {
    title: "Learning Assessment",
    description: "A comprehensive 15-question scoring assessment that maps cognitive traits, focus spans, and learning preferences.",
    icon: "📋",
    color: "from-blue-500 to-indigo-600",
    link: "/assessment",
    details: ["Instant Scoring", "Multi-Category Breakdown", "Visual charts"]
  },
  {
    title: "Study Support Guide",
    description: "Personalized learning exercises, tips, and an interactive video library for children to study basic alphabets & numbers.",
    icon: "📚",
    color: "from-purple-500 to-indigo-600",
    link: "/study",
    details: ["Visual Learning Tips", "Interactive Cartoon Player", "Daily Routines"]
  },
  {
    title: "AI Chat Assistant",
    description: "Talk to our supportive virtual counselor to receive prompt assistance, schedules, and helpful education tips.",
    icon: "🤖",
    color: "from-purple-500 to-pink-600",
    link: "/chat",
    details: ["Instant Mock Replies", "Guided Prompt Buttons", "Adaptive Support Tips"]
  },
  {
    title: "Physical Development",
    description: "Safe educational physical exercises, posture correction routines, and balance movements designed for youngsters.",
    icon: "🧘",
    color: "from-emerald-500 to-teal-600",
    link: "/physical",
    details: ["Guided Step-by-Step Stretches", "Sitting Posture Guides", "Inclusive Animation"]
  },
  {
    title: "Progress Dashboard",
    description: "Track performance growth, visualize weekly evaluation histories, and collect cute motivational badges.",
    icon: "📈",
    color: "from-indigo-500 to-emerald-500",
    link: "/progress",
    details: ["Custom SVG Graphs", "Milestone Checklist", "AWS Cloud Architecture Map"]
  }
];

export default function Home() {
  return (
    <div className="relative isolate px-6 pt-10 pb-20 lg:px-8">
      {/* Hero Section */}
      <div className="mx-auto max-w-4xl text-center py-12 sm:py-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 mb-6 animate-pulse-border">
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            🌱 Hackathon Prototype Ready
          </span>
        </div>
        
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl font-outfit">
          Empowering Every Learner with{" "}
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-500 bg-clip-text text-transparent">
            BloomPath
          </span>
        </h1>
        
        <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          BloomPath is an AI-powered educational support platform providing personalized learning assessments, developmental exercise guides, real-time AI assistance, and progress tracking for students, parents, and teachers.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            href="/assessment"
            className="rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-500 hover:shadow-indigo-500/35 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Start Assessment 📋
          </Link>
          <Link
            href="/progress"
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm px-6 py-3.5 text-base font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-350 transform hover:-translate-y-0.5"
          >
            Go to Dashboard 📊
          </Link>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl font-outfit">
            Explore BloomPath Modules
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-450">
            A comprehensive suite of support tools designed to improve cognitive and motor development in children.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group relative flex flex-col bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 rounded-3xl p-8 hover:shadow-xl hover:border-indigo-400 dark:hover:border-indigo-500/60 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {/* Feature Icon Container */}
              <div className={`flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} text-2xl text-white shadow-md mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                {feature.icon}
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 font-outfit">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-350 flex-grow mb-6">
                {feature.description}
              </p>

              {/* Bullet details */}
              <ul className="space-y-2 mb-8 border-t border-slate-100 dark:border-slate-700/50 pt-4">
                {feature.details.map((detail, dIdx) => (
                  <li key={dIdx} className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                    <span className="text-emerald-500 mr-2">✓</span>
                    {detail}
                  </li>
                ))}
              </ul>

              {/* CTA Link */}
              <Link
                href={feature.link}
                className="inline-flex items-center text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 transition-colors"
              >
                Launch Module
                <svg className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
