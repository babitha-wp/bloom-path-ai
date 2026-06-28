-- schema.sql
-- Create table for assessments
CREATE TABLE IF NOT EXISTS assessments (
    id VARCHAR(255) PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL,
    date TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    answers INT[] NOT NULL,
    score INT NOT NULL,
    percentage INT NOT NULL,
    categories JSONB NOT NULL
);

-- Create table for progress
CREATE TABLE IF NOT EXISTS progress (
    user_id VARCHAR(255) PRIMARY KEY,
    weekly_scores INT[] NOT NULL DEFAULT '{}',
    badges JSONB NOT NULL DEFAULT '[]',
    milestones JSONB NOT NULL DEFAULT '[]'
);

-- Create table for chats
CREATE TABLE IF NOT EXISTS chats (
    id SERIAL PRIMARY KEY,
    sender VARCHAR(50) NOT NULL,
    text TEXT NOT NULL,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Insert initial progress data if not exists
INSERT INTO progress (user_id, weekly_scores, badges, milestones)
VALUES (
    'user-1', 
    ARRAY[35, 48, 55, 67, 72], 
    '[
        {"id": "badge-1", "name": "First Steps", "desc": "Completed your first assessment", "icon": "🌱", "date": "2026-06-12"},
        {"id": "badge-2", "name": "Knowledge Seeker", "desc": "Explored 3 study support modules", "icon": "📚", "date": "2026-06-19"},
        {"id": "badge-3", "name": "Active Mover", "desc": "Completed an exercise routine", "icon": "🧘", "date": "2026-06-25"}
    ]'::jsonb,
    '[
        {"title": "Initial Assessment Completed", "date": "2026-06-12", "status": "completed"},
        {"title": "Study Guide Visited", "date": "2026-06-19", "status": "completed"},
        {"title": "Physical Support Stretches Completed", "date": "2026-06-25", "status": "completed"},
        {"title": "Weekly Improvement Target Met", "date": "Ongoing", "status": "pending"}
    ]'::jsonb
)
ON CONFLICT (user_id) DO NOTHING;

-- Insert initial assessments
INSERT INTO assessments (id, user_id, date, answers, score, percentage, categories)
VALUES 
('assess-1', 'user-1', '2026-06-12T10:00:00.000Z', ARRAY[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1], 15, 33, '{"communication": 4, "focus": 3, "visual": 4, "academic": 4}'::jsonb),
('assess-2', 'user-1', '2026-06-19T14:30:00.000Z', ARRAY[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2], 30, 67, '{"communication": 8, "focus": 7, "visual": 8, "academic": 7}'::jsonb)
ON CONFLICT (id) DO NOTHING;
