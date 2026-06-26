// app/progress/page.js
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ProgressPage() {
  const [progressData, setProgressData] = useState(null);
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [progRes, assessRes] = await Promise.all([
          fetch("/api/progress"),
          fetch("/api/assessment")
        ]);
        
        const progData = await progRes.json();
        const assessData = await assessRes.json();
        
        setProgressData(progData);
        setAssessments(assessData.assessments || []);
      } catch (err) {
        console.error("Error loading progress dashboards:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center flex-grow flex flex-col justify-center">
        <div className="flex justify-center mb-4">
          <svg className="animate-spin h-10 w-10 text-indigo-650" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        </div>
        <p className="text-slate-650 dark:text-slate-400 font-medium">Aggregating progress parameters...</p>
      </div>
    );
  }

  const { weeklyScores = [0], badges = [], milestones = [], stats = {} } = progressData || {};

  // Custom SVG Chart Path Calculations
  // Chart dimensions: width 500, height 180
  // Left padding 40, Right padding 30, Top padding 20, Bottom padding 30
  const chartWidth = 500;
  const chartHeight = 180;
  const graphWidth = chartWidth - 70;
  const graphHeight = chartHeight - 50;

  // Generate SVG coordinates for weekly progress scores
  const getChartCoordinates = () => {
    const totalPoints = weeklyScores.length;
    if (totalPoints === 0) return { linePath: "", areaPath: "", points: [] };
    
    const points = weeklyScores.map((score, idx) => {
      const x = 50 + (idx / Math.max(1, totalPoints - 1)) * graphWidth;
      const y = chartHeight - 30 - (score / 100) * graphHeight;
      return { x, y, score };
    });

    const linePath = points.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
    const areaPath = `${linePath} L ${points[points.length - 1].x} ${chartHeight - 30} L ${points[0].x} ${chartHeight - 30} Z`;

    return { linePath, areaPath, points };
  };

  const { linePath, areaPath, points } = getChartCoordinates();

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex-grow animate-fade-in">
      {/* Header section */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-3xl font-bold text-slate-905 dark:text-white font-outfit">Progress & Analytics Dashboard</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Review dynamic cognitive improvement metrics, earned badges, assessment history, and conceptual database structures.
        </p>
      </div>

      {/* KPI Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700/60 shadow-sm flex flex-col justify-between">
          <span className="text-slate-450 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Assessments</span>
          <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white font-outfit mt-2">{stats.totalAssessments || 0}</h3>
          <span className="text-[10px] text-indigo-650 dark:text-indigo-400 mt-2 font-medium">Completed evaluations</span>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700/60 shadow-sm flex flex-col justify-between">
          <span className="text-slate-450 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Latest Score</span>
          <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white font-outfit mt-2">{stats.latestPercentage || 0}%</h3>
          <span className="text-[10px] text-emerald-500 mt-2 font-medium">Percentage value</span>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700/60 shadow-sm flex flex-col justify-between">
          <span className="text-slate-450 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Strength Domain</span>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white font-outfit mt-2 truncate">{stats.highestCategory || "None"}</h3>
          <span className="text-[10px] text-emerald-500 mt-2 font-medium">Highest score bracket</span>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700/60 shadow-sm flex flex-col justify-between">
          <span className="text-slate-450 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Target Focus</span>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white font-outfit mt-2 truncate">{stats.lowestCategory || "None"}</h3>
          <span className="text-[10px] text-amber-500 mt-2 font-medium">Lowest score bracket</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        
        {/* Left Column: Weekly Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-outfit">Evaluation History Graph</h2>
            <p className="text-xs text-slate-500 mt-1">Weekly percentage ratings progression</p>
          </div>

          {/* Custom SVG Line Chart */}
          <div className="w-full my-6 bg-slate-50 dark:bg-slate-900/30 p-4 border border-slate-100 dark:border-slate-800 rounded-2xl relative">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="w-full h-full text-slate-400 font-semibold"
            >
              {/* Gradients */}
              <defs>
                <linearGradient id="chart-line-grad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#4f46e5" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
                <linearGradient id="chart-area-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Y Axis Gridlines */}
              {[0, 25, 50, 75, 100].map((gridVal) => {
                const yPos = chartHeight - 30 - (gridVal / 100) * graphHeight;
                return (
                  <g key={gridVal}>
                    <line
                      x1="45"
                      y1={yPos}
                      x2={chartWidth - 20}
                      y2={yPos}
                      className="stroke-slate-200 dark:stroke-slate-800"
                      strokeWidth="1"
                      strokeDasharray="4,4"
                    />
                    <text x="35" y={yPos + 4} className="text-[10px] text-right font-mono" textAnchor="end" fill="currentColor">
                      {gridVal}%
                    </text>
                  </g>
                );
              })}

              {/* Chart Line and Filled Area */}
              {points.length > 0 && (
                <>
                  <path d={areaPath} fill="url(#chart-area-grad)" />
                  <path d={linePath} fill="none" stroke="url(#chart-line-grad)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  
                  {/* Point circles */}
                  {points.map((p, idx) => (
                    <g key={idx} className="group cursor-pointer">
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r="5.5"
                        className="fill-white stroke-indigo-600 dark:stroke-indigo-400"
                        strokeWidth="2.5"
                      />
                      {/* Tooltip value */}
                      <text x={p.x} y={p.y - 12} className="text-[10px] font-bold text-slate-800 dark:text-white" textAnchor="middle" fill="currentColor">
                        {p.score}%
                      </text>
                    </g>
                  ))}
                </>
              )}

              {/* X Axis Labels */}
              {points.map((p, idx) => (
                <text
                  key={idx}
                  x={p.x}
                  y={chartHeight - 10}
                  className="text-[9px] font-bold tracking-wider"
                  textAnchor="middle"
                  fill="currentColor"
                >
                  Wk {idx + 1}
                </text>
              ))}
            </svg>
          </div>

          <p className="text-xs text-slate-450 dark:text-slate-400 mt-2">
            💡 Dynamic visualization compiles your latest 5 assessments. Weekly points reflect adaptive capabilities and routine developments.
          </p>
        </div>

        {/* Right Column: Badges */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white font-outfit">Achievement Badges</h2>
            <p className="text-xs text-slate-550 mt-1">Motivational awards unlocked during study journeys</p>
          </div>

          {/* Badges Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className="flex items-center space-x-3.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-850 hover:border-indigo-300 dark:hover:border-indigo-800 transition-all"
              >
                <div className="text-3xl bg-white dark:bg-slate-800 w-12 h-12 rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-750 shadow-sm animate-float">
                  {badge.icon}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white font-outfit">{badge.name}</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-450 mt-0.5 leading-tight">{badge.desc}</p>
                </div>
              </div>
            ))}
            {badges.length === 0 && (
              <p className="text-xs text-slate-500 py-6 text-center w-full col-span-2">No badges unlocked yet.</p>
            )}
          </div>

          <div className="bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/40 p-4 rounded-2xl">
            <span className="text-[11px] font-bold text-indigo-650 dark:text-indigo-400 block uppercase tracking-widest">
              🌟 Next Badge Goal
            </span>
            <p className="text-xs text-slate-600 dark:text-slate-350 mt-1">
              Complete 3 total assessments to unlock the "Consistent Learner" badge. Keep it up!
            </p>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        
        {/* Left columns: Milestone Timeline */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white font-outfit mb-6">Learning Milestones</h2>
          
          <div className="space-y-6 relative border-l border-slate-100 dark:border-slate-700/60 ml-3.5">
            {milestones.map((m, idx) => (
              <div key={idx} className="relative pl-6">
                {/* Node icon indicators */}
                <span className={`absolute -left-3 top-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center text-[10px] ${
                  m.status === "completed"
                    ? "bg-emerald-600 border-emerald-400 text-white"
                    : "bg-slate-100 dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-400"
                }`}>
                  {m.status === "completed" ? "✓" : "⌛"}
                </span>

                <div>
                  <h4 className={`text-xs font-bold ${
                    m.status === "completed" ? "text-slate-900 dark:text-white" : "text-slate-500"
                  }`}>
                    {m.title}
                  </h4>
                  <span className="text-[9px] text-slate-450 dark:text-slate-500 mt-1 block">
                    {m.date}
                  </span>
                </div>
              </div>
            ))}
            {milestones.length === 0 && (
              <p className="text-xs text-slate-500 py-6 text-center">No milestones tracked yet.</p>
            )}
          </div>
        </div>

        {/* Right columns: Assessment History Table */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white font-outfit mb-4">Assessment History Log</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-455 font-bold uppercase tracking-wider bg-slate-50 dark:bg-slate-900/30">
                  <th className="py-3.5 px-4 rounded-tl-xl">ID</th>
                  <th className="py-3.5 px-4">Completion Date</th>
                  <th className="py-3.5 px-4 text-center">Score</th>
                  <th className="py-3.5 px-4 text-center rounded-tr-xl">Percentage</th>
                </tr>
              </thead>
              <tbody>
                {assessments.map((a) => (
                  <tr key={a.id} className="border-b border-slate-100 dark:border-slate-750 hover:bg-slate-50/50 dark:hover:bg-slate-900/10">
                    <td className="py-3 px-4 font-mono font-bold text-indigo-650 dark:text-indigo-400">
                      {a.id.slice(0, 9)}...
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-350">
                      {new Date(a.date).toLocaleDateString()} {new Date(a.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="py-3 px-4 text-center font-semibold text-slate-850 dark:text-slate-200">
                      {a.score} / 45
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className="px-2.5 py-1 rounded bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold">
                        {a.percentage}%
                      </span>
                    </td>
                  </tr>
                ))}
                {assessments.length === 0 && (
                  <tr>
                    <td colSpan="4" className="py-6 text-center text-slate-500">
                      No evaluations registered. Complete a checklist assessment to log history.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* AWS Cloud Architecture Section (UI Mock) */}
      <div className="border-t border-slate-200 dark:border-slate-800 pt-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-outfit">
            ☁️ AWS Cloud Architecture Diagram
          </h2>
          <p className="text-slate-650 dark:text-slate-400 text-xs mt-2">
            Scalability projection: migrating from our lightweight in-memory mock schema to standard serverless AWS infrastructure.
          </p>
        </div>

        {/* Diagram Flow Board */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-3xl p-6 sm:p-10 shadow-sm max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-around gap-6 relative">
            
            {/* User Terminal */}
            <div className="flex flex-col items-center bg-slate-50 dark:bg-slate-900/60 p-4 border border-slate-100 dark:border-slate-800 rounded-2xl w-full max-w-[150px] shadow-sm z-10 hover:border-indigo-400 transition-all">
              <span className="text-3xl">💻</span>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white font-outfit mt-2">User Client</h4>
              <p className="text-[9px] text-slate-500 text-center mt-1">React + Next.js App</p>
            </div>

            <span className="text-slate-400 text-2xl rotate-90 md:rotate-0">➡️</span>

            {/* Vercel Host */}
            <div className="flex flex-col items-center bg-slate-50 dark:bg-slate-900/60 p-4 border border-slate-100 dark:border-slate-800 rounded-2xl w-full max-w-[150px] shadow-sm z-10 hover:border-indigo-400 transition-all">
              <span className="text-3xl">▲</span>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white font-outfit mt-2">Vercel Edge</h4>
              <p className="text-[9px] text-slate-500 text-center mt-1">Hosting & Routing</p>
            </div>

            <span className="text-slate-400 text-2xl rotate-90 md:rotate-0">➡️</span>

            {/* AWS Lambda Node */}
            <div className="flex flex-col items-center bg-indigo-50 dark:bg-indigo-950/20 p-4 border border-indigo-100 dark:border-indigo-900/60 rounded-2xl w-full max-w-[150px] shadow-sm z-10 hover:border-indigo-400 transition-all animate-pulse-border">
              <span className="text-3xl">⚙️</span>
              <h4 className="text-xs font-bold text-indigo-650 dark:text-indigo-400 font-outfit mt-2">AWS Lambda</h4>
              <p className="text-[9px] text-slate-500 text-center mt-1">Serverless API Routes</p>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4 rotate-90 md:rotate-0">
              <span className="text-slate-400 text-2xl rotate-90 md:rotate-0">➡️</span>
            </div>

            {/* Split Database vs Storage */}
            <div className="flex flex-col gap-4 w-full max-w-[160px]">
              {/* DynamoDB */}
              <div className="flex items-center space-x-3 bg-emerald-50 dark:bg-emerald-950/20 p-3.5 border border-emerald-100 dark:border-emerald-900/50 rounded-2xl shadow-sm hover:border-emerald-450 transition-all">
                <span className="text-2xl">💾</span>
                <div>
                  <h4 className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 font-outfit">DynamoDB</h4>
                  <p className="text-[9px] text-slate-500">Assessments & Profile Data</p>
                </div>
              </div>
              
              {/* S3 Storage */}
              <div className="flex items-center space-x-3 bg-amber-50 dark:bg-amber-950/20 p-3.5 border border-amber-100 dark:border-amber-900/50 rounded-2xl shadow-sm hover:border-amber-450 transition-all">
                <span className="text-2xl">🪣</span>
                <div>
                  <h4 className="text-[11px] font-bold text-amber-600 dark:text-amber-400 font-outfit">AWS S3 Bucket</h4>
                  <p className="text-[9px] text-slate-500">PDF Worksheets & Audios</p>
                </div>
              </div>
            </div>

          </div>

          {/* Description details */}
          <div className="border-t border-slate-100 dark:border-slate-700/60 pt-6 mt-8 text-slate-500 text-[11px] leading-relaxed grid grid-cols-1 sm:grid-cols-2 gap-4">
            <p>
              🌟 <strong>Next.js Backend Routing:</strong> Currently, `/api/assessment` and `/api/chat` process requests in Next.js Server Components. In production, these deploy as standalone microservices inside serverless Lambda handlers.
            </p>
            <p>
              🔐 <strong>DynamoDB Partitioning:</strong> Historical evaluation logs partition by `userId` (hash key) and `date` (range key), providing swift, sub-millisecond retrieval speeds suitable for student progress timelines.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
