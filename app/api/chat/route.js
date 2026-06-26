// app/api/chat/route.js
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Invalid request. Message is required." },
        { status: 400 }
      );
    }

    const lowerMessage = message.toLowerCase();
    let responseText = "";

    // Keyword matching for smart mock responses
    if (lowerMessage.includes("focus") || lowerMessage.includes("attention")) {
      responseText = "Improving focus can be achieved by breaking study blocks into short 15-minute chunks with 5-minute movement breaks (the Pomodoro technique for kids). Try visual schedules and a clean workspace with minimal distractions.";
    } else if (lowerMessage.includes("assessment") || lowerMessage.includes("score") || lowerMessage.includes("quiz")) {
      responseText = "Our 15-question learning assessment is designed to map visual learning, communication, academic skills, and attention spans. Once completed, your scores are charted on the Progress dashboard, accompanied by custom recommendation cards.";
    } else if (lowerMessage.includes("exercise") || lowerMessage.includes("stretching") || lowerMessage.includes("posture") || lowerMessage.includes("physical")) {
      responseText = "Physical coordination and comfortable postures are critical for seated learning. We offer sitting posture guidelines and light exercises (like chest stretches and standing balance routines). Remember, parent supervision is recommended, and always stop if there is any discomfort.";
    } else if (lowerMessage.includes("math") || lowerMessage.includes("number")) {
      responseText = "Mathematics is easiest to learn through tactile and visual aids. Try using physical objects (like counting blocks or fruits) and counting along with child-friendly animations. We recommend interactive counting exercises up to 20.";
    } else if (lowerMessage.includes("read") || lowerMessage.includes("write") || lowerMessage.includes("speak") || lowerMessage.includes("communication")) {
      responseText = "Encourage expressive communication by reading storybooks aloud together, pausing to ask interactive questions like 'What do you think happens next?'. Labeling household items and playing vocabulary games also boosts language development.";
    } else if (lowerMessage.includes("aws") || lowerMessage.includes("database") || lowerMessage.includes("dynamodb")) {
      responseText = "BloomPath is currently using local memory and storage to demonstrate full-stack abilities during this hackathon. The proposed cloud architecture involves Next.js API Routes deployed to AWS Lambda, connected to AWS DynamoDB for fast user profile storage and AWS S3 for resource files.";
    } else {
      responseText = "I'm here to support you! You can ask me about study schedules, speech and communication activities, concentration techniques, or posture tips. What specific area of learning support can I assist you with today?";
    }

    const aiMessage = {
      sender: "ai",
      text: responseText,
      timestamp: new Date().toISOString()
    };

    // Store in global memory (limit history to last 20 messages to prevent memory leak)
    db.chats.push({ sender: "user", text: message, timestamp: new Date().toISOString() });
    db.chats.push(aiMessage);
    if (db.chats.length > 25) {
      db.chats = [db.chats[0], ...db.chats.slice(-20)];
    }

    return NextResponse.json({ reply: responseText });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error: " + error.message },
      { status: 500 }
    );
  }
}
