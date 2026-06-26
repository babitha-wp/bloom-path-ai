// lib/db.js

if (!global.mockDb) {
  global.mockDb = {
    assessments: [
      {
        id: "assess-1",
        userId: "user-1",
        date: "2026-06-12T10:00:00.000Z",
        answers: Array(15).fill(1),
        score: 15,
        percentage: 33,
        categories: { communication: 4, focus: 3, visual: 4, academic: 4 }
      },
      {
        id: "assess-2",
        userId: "user-1",
        date: "2026-06-19T14:30:00.000Z",
        answers: Array(15).fill(2),
        score: 30,
        percentage: 67,
        categories: { communication: 8, focus: 7, visual: 8, academic: 7 }
      }
    ],
    progress: {
      userId: "user-1",
      weeklyScores: [35, 48, 55, 67, 72],
      badges: [
        { id: "badge-1", name: "First Steps", desc: "Completed your first assessment", icon: "🌱", date: "2026-06-12" },
        { id: "badge-2", name: "Knowledge Seeker", desc: "Explored 3 study support modules", icon: "📚", date: "2026-06-19" },
        { id: "badge-3", name: "Active Mover", desc: "Completed an exercise routine", icon: "🧘", date: "2026-06-25" }
      ],
      milestones: [
        { title: "Initial Assessment Completed", date: "2026-06-12", status: "completed" },
        { title: "Study Guide Visited", date: "2026-06-19", status: "completed" },
        { title: "Physical Support Stretches Completed", date: "2026-06-25", status: "completed" },
        { title: "Weekly Improvement Target Met", date: "Ongoing", status: "pending" }
      ]
    },
    chats: [
      { sender: "ai", text: "Hello! I am your BloomPath AI Learning Assistant. How can I help you today? You can ask me questions about learning strategies, communication development, or physical exercise routines.", timestamp: new Date().toISOString() }
    ]
  };
}

export const db = global.mockDb;
