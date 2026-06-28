// app/api/assessment/route.js
import { NextResponse } from "next/server";
import { getAssessments, addAssessment, getProgress, updateProgress } from "@/lib/db";

export async function GET() {
  const assessments = await getAssessments();
  return NextResponse.json({ assessments });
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

    const assessments = await getAssessments();
    const progress = await getProgress();

    await addAssessment(newAssessment);

    // Update progress weekly scores - keep the last 5
    const updatedWeeklyScores = [...progress.weeklyScores, percentage];
    if (updatedWeeklyScores.length > 5) {
      updatedWeeklyScores.shift();
    }

    // Add milestone
    const assessNumber = assessments.length + 1;
    const updatedMilestones = [
      {
        title: `Assessment #${assessNumber} Completed`,
        date: new Date().toISOString().split("T")[0],
        status: "completed"
      },
      ...progress.milestones
    ];

    // Check for new badges
    const updatedBadges = [...progress.badges];
    if (assessNumber === 3) {
      const hasConsistencyBadge = updatedBadges.some(b => b.id === "badge-consistency");
      if (!hasConsistencyBadge) {
        updatedBadges.push({
          id: "badge-consistency",
          name: "Consistent Learner",
          desc: "Completed 3 full learning assessments",
          icon: "🎓",
          date: new Date().toISOString().split("T")[0]
        });
      }
    }

    await updateProgress("user-1", {
      weeklyScores: updatedWeeklyScores,
      badges: updatedBadges,
      milestones: updatedMilestones
    });

    return NextResponse.json({ success: true, assessment: newAssessment });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error: " + error.message },
      { status: 500 }
    );
  }
}
