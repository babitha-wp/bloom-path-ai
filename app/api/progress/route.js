// app/api/progress/route.js
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const assessments = db.assessments;
    let latestPercentage = 0;
    let latestScore = 0;
    let lowestCategory = "None";
    let highestCategory = "None";

    if (assessments.length > 0) {
      const latest = assessments[assessments.length - 1];
      latestPercentage = latest.percentage;
      latestScore = latest.score;

      // Find lowest and highest categories from latest assessment
      const cats = latest.categories; // { communication, focus, visual, academic }
      let minVal = Infinity;
      let maxVal = -Infinity;

      Object.entries(cats).forEach(([cat, val]) => {
        if (val < minVal) {
          minVal = val;
          lowestCategory = cat;
        }
        if (val > maxVal) {
          maxVal = val;
          highestCategory = cat;
        }
      });
    }

    const progressSummary = {
      userId: db.progress.userId,
      weeklyScores: db.progress.weeklyScores,
      badges: db.progress.badges,
      milestones: db.progress.milestones,
      stats: {
        totalAssessments: assessments.length,
        latestPercentage,
        latestScore,
        lowestCategory: lowestCategory.charAt(0).toUpperCase() + lowestCategory.slice(1),
        highestCategory: highestCategory.charAt(0).toUpperCase() + highestCategory.slice(1)
      }
    };

    return NextResponse.json(progressSummary);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error: " + error.message },
      { status: 500 }
    );
  }
}
