// lib/db.js
import { Pool } from "pg";
import { Signer } from "@aws-sdk/rds-signer";
import fs from "fs";
import path from "path";

// Initialize mock DB in global scope for Next.js hot-reloads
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

let pool = null;

// Initialize the PostgreSQL connection pool
export function getPool() {
  if (pool) return pool;
  if (!process.env.DB_HOST) {
    console.log("No DB_HOST configured in environment. Using in-memory mock DB.");
    return null;
  }

  try {
    const isIamAuth = process.env.USE_AWS_IAM_AUTH === "true";
    const sslCertPath = process.env.DB_SSL_CERT_PATH || "./global-bundle.pem";
    
    const poolConfig = {
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || "5432", 10),
      database: process.env.DB_NAME || "postgres",
      user: process.env.DB_USER || "postgres",
    };

    // Configure SSL root certificate
    const fullCertPath = path.resolve(process.cwd(), sslCertPath);
    if (fs.existsSync(fullCertPath)) {
      poolConfig.ssl = {
        rejectUnauthorized: true,
        ca: fs.readFileSync(fullCertPath, "utf8"),
      };
      console.log(`Loaded AWS RDS SSL certificate from: ${fullCertPath}`);
    } else {
      console.warn(`SSL Certificate not found at ${fullCertPath}. Using standard SSL without verification.`);
      poolConfig.ssl = { rejectUnauthorized: false };
    }

    // Dynamic IAM credentials setup if enabled
    if (isIamAuth) {
      console.log("Using AWS IAM Database Authentication. Generating dynamic auth tokens.");
      const signer = new Signer({
        region: process.env.DB_REGION || "ap-southeast-1",
        hostname: poolConfig.host,
        port: poolConfig.port,
        username: poolConfig.user,
      });

      poolConfig.password = async () => {
        // This function runs dynamically whenever a new connection is established
        return await signer.getAuthToken();
      };
    } else {
      poolConfig.password = process.env.DB_PASSWORD || "";
    }

    pool = new Pool(poolConfig);
    return pool;
  } catch (err) {
    console.error("Failed to initialize PostgreSQL pool:", err.message);
    return null;
  }
}

// Wrapper database interaction functions with graceful fallback to local storage
export async function getAssessments(userId = "user-1") {
  const activePool = getPool();
  if (activePool) {
    try {
      const res = await activePool.query(
        'SELECT id, user_id as "userId", date, answers, score, percentage, categories FROM assessments WHERE user_id = $1 ORDER BY date ASC',
        [userId]
      );
      return res.rows;
    } catch (err) {
      console.error("Postgres error fetching assessments. Falling back to mock DB. Error:", err.message);
    }
  }
  return global.mockDb.assessments;
}

export async function addAssessment(assessment) {
  const activePool = getPool();
  let savedToPostgres = false;

  if (activePool) {
    try {
      await activePool.query(
        'INSERT INTO assessments (id, user_id, date, answers, score, percentage, categories) VALUES ($1, $2, $3, $4, $5, $6, $7)',
        [
          assessment.id,
          assessment.userId,
          assessment.date,
          assessment.answers,
          assessment.score,
          assessment.percentage,
          JSON.stringify(assessment.categories)
        ]
      );
      savedToPostgres = true;
      console.log("Successfully saved assessment to PostgreSQL");
    } catch (err) {
      console.error("Postgres error saving assessment. Falling back to mock DB. Error:", err.message);
    }
  }

  // Always keep mock DB synchronized as a fallback / local cache
  global.mockDb.assessments.push(assessment);
  return savedToPostgres;
}

export async function getProgress(userId = "user-1") {
  const activePool = getPool();
  if (activePool) {
    try {
      const res = await activePool.query(
        'SELECT user_id as "userId", weekly_scores as "weeklyScores", badges, milestones FROM progress WHERE user_id = $1',
        [userId]
      );
      if (res.rows.length > 0) {
        return res.rows[0];
      }
    } catch (err) {
      console.error("Postgres error fetching progress. Falling back to mock DB. Error:", err.message);
    }
  }
  return global.mockDb.progress;
}

export async function updateProgress(userId, progressData) {
  const activePool = getPool();
  let updatedInPostgres = false;

  if (activePool) {
    try {
      await activePool.query(
        `INSERT INTO progress (user_id, weekly_scores, badges, milestones)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (user_id) 
         DO UPDATE SET weekly_scores = $2, badges = $3, milestones = $4`,
        [
          userId,
          progressData.weeklyScores,
          JSON.stringify(progressData.badges),
          JSON.stringify(progressData.milestones)
        ]
      );
      updatedInPostgres = true;
      console.log("Successfully updated progress in PostgreSQL");
    } catch (err) {
      console.error("Postgres error updating progress. Falling back to mock DB. Error:", err.message);
    }
  }

  // Keep mock DB synchronized
  global.mockDb.progress = {
    userId,
    weeklyScores: progressData.weeklyScores,
    badges: progressData.badges,
    milestones: progressData.milestones
  };
  return updatedInPostgres;
}

export async function addChatMessage(sender, text) {
  const activePool = getPool();
  let savedToPostgres = false;

  if (activePool) {
    try {
      await activePool.query(
        'INSERT INTO chats (sender, text) VALUES ($1, $2)',
        [sender, text]
      );
      savedToPostgres = true;
      console.log("Successfully saved chat message to PostgreSQL");
    } catch (err) {
      console.error("Postgres error saving chat. Falling back to mock DB. Error:", err.message);
    }
  }

  // Keep mock DB synchronized
  global.mockDb.chats.push({ sender, text, timestamp: new Date().toISOString() });
  if (global.mockDb.chats.length > 25) {
    global.mockDb.chats = [global.mockDb.chats[0], ...global.mockDb.chats.slice(-20)];
  }
  return savedToPostgres;
}

export async function getChats() {
  const activePool = getPool();
  if (activePool) {
    try {
      const res = await activePool.query(
        'SELECT sender, text, timestamp FROM chats ORDER BY timestamp ASC'
      );
      return res.rows;
    } catch (err) {
      console.error("Postgres error fetching chats. Falling back to mock DB. Error:", err.message);
    }
  }
  return global.mockDb.chats;
}

// Keep db export for generic raw queries if needed
export const db = global.mockDb;
