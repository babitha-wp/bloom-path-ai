// app/api/assessment/route.js
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  return NextResponse.json({ assessments: db.assessments });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { answers } = body; // Array of 15 numbers (0 to 3)

    if (!answers || !Array.isArray(answers) || answers.length !== 15) {
      return NextResponse.json(
        { error: "Invalid request. Assessment must contain exactly 15 answers." },
        { status: 400 }
      );
    }

    // Question categories by index:
    // Communication: 0, 4, 8, 12
    // Focus & Attention: 1, 5, 9, 13
    // Visual Learning: 2, 6, 10, 14
    // Academic & Routine: 3, 7, 11
    const categoryMapping = {
      communication: [0, 4, 8, 12],
      focus: [1, 5, 9, 13],
      visual: [2, 6, 10, 14],
      academic: [3, 7, 11]
    };

    let totalScore = 0;
    const categories = { communication: 0, focus: 0, visual: 0, academic: 0 };

    answers.forEach((val, idx) => {
      const numericVal = Number(val) || 0;
      totalScore += numericVal;

      if (categoryMapping.communication.includes(idx)) {
        categories.communication += numericVal;
      } else if (categoryMapping.focus.includes(idx)) {
        categories.focus += numericVal;
      } else if (categoryMapping.visual.includes(idx)) {
        categories.visual += numericVal;
      } else if (categoryMapping.academic.includes(idx)) {
        categories.academic += numericVal;
      }
    });

    const maxScore = 45; // 15 questions * 3 max points
    const percentage = Math.round((totalScore / maxScore) * 100);

    const newAssessment = {
      id: `assess-${Date.now()}`,
      userId: "user-1",
      date: new Date().toISOString(),
      answers,
      score: totalScore,
      percentage,
      categories
    };

    db.assessments.push(newAssessment);

    // Update progress weekly scores - keep the last 5
    db.progress.weeklyScores.push(percentage);
    if (db.progress.weeklyScores.length > 5) {
      db.progress.weeklyScores.shift();
    }

    // Add milestone
    const assessNumber = db.assessments.length;
    db.progress.milestones.unshift({
      title: `Assessment #${assessNumber} Completed`,
      date: new Date().toISOString().split("T")[0],
      status: "completed"
    });

    // Check for new badges
    if (assessNumber === 3) {
      const hasConsistencyBadge = db.progress.badges.some(b => b.id === "badge-consistency");
      if (!hasConsistencyBadge) {
        db.progress.badges.push({
          id: "badge-consistency",
          name: "Consistent Learner",
          desc: "Completed 3 full learning assessments",
          icon: "🎓",
          date: new Date().toISOString().split("T")[0]
        });
      }
    }

    return NextResponse.json({ success: true, assessment: newAssessment });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error: " + error.message },
      { status: 500 }
    );
  }
}
