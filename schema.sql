-- ============================================
-- AI Mental Health Chat Assistant - SQL Schema
-- ============================================

-- Mood Logs Table
CREATE TABLE IF NOT EXISTS mood_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    mood TEXT NOT NULL,
    emoji TEXT NOT NULL,
    intensity INTEGER NOT NULL CHECK(intensity >= 1 AND intensity <= 10),
    note TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Chat History Table
CREATE TABLE IF NOT EXISTS chat_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sender TEXT NOT NULL CHECK(sender IN ('user', 'bot')),
    message TEXT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Activities Table (pre-populated)
CREATE TABLE IF NOT EXISTS activities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    mood_category TEXT NOT NULL,
    activity_name TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT NOT NULL
);

-- ============================================
-- Pre-populate Activities
-- ============================================

-- Activities for SAD mood
INSERT INTO activities (mood_category, activity_name, description, icon) VALUES
('sad', 'Gratitude Journaling', 'Write down 3 things you are grateful for today. Focusing on positive aspects can shift your perspective.', '📝'),
('sad', 'Listen to Uplifting Music', 'Put on your favorite feel-good playlist and let the music lift your spirits.', '🎵'),
('sad', 'Call a Friend', 'Reach out to someone you trust. Talking about how you feel can lighten the burden.', '📞'),
('sad', 'Watch a Comedy', 'Laughter truly is medicine. Watch a funny show or movie to boost your mood.', '😂'),
('sad', 'Take a Warm Bath', 'A warm bath with soothing scents can help relax your body and calm your mind.', '🛁'),
('sad', 'Go for a Walk', 'A gentle walk outdoors, even for 10 minutes, can clear your head and improve your mood.', '🚶');

-- Activities for HAPPY mood
INSERT INTO activities (mood_category, activity_name, description, icon) VALUES
('happy', 'Share Your Joy', 'Tell someone about what made you happy today. Sharing multiplies happiness!', '💬'),
('happy', 'Creative Expression', 'Channel your positive energy into painting, writing, or any creative outlet you enjoy.', '🎨'),
('happy', 'Try Something New', 'Your good mood is perfect fuel to try a new recipe, hobby, or activity.', '🌟'),
('happy', 'Exercise', 'Ride the wave of positive energy with a workout, dance session, or a run.', '🏃'),
('happy', 'Practice Mindfulness', 'Take a moment to savor this feeling. Sit quietly and appreciate the present moment.', '🧘'),
('happy', 'Help Someone', 'Pay it forward! Your positive energy can brighten someone else''s day too.', '🤝');

-- Activities for ANXIOUS mood
INSERT INTO activities (mood_category, activity_name, description, icon) VALUES
('anxious', 'Box Breathing', 'Breathe in 4 seconds, hold 4 seconds, breathe out 4 seconds, hold 4 seconds. Repeat 5 times.', '🌬️'),
('anxious', '5-4-3-2-1 Grounding', 'Name 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste.', '🖐️'),
('anxious', 'Progressive Muscle Relaxation', 'Tense and release each muscle group from toes to head. Hold tension for 5 seconds.', '💪'),
('anxious', 'Write Down Your Worries', 'Put your anxious thoughts on paper. Externalizing them makes them feel more manageable.', '📓'),
('anxious', 'Listen to Calming Sounds', 'Play nature sounds, rain, or ambient music. Let the sounds wash away the tension.', '🌊'),
('anxious', 'Gentle Stretching', 'Slow, gentle stretches release physical tension that accompanies anxiety.', '🤸');

-- Activities for ANGRY mood
INSERT INTO activities (mood_category, activity_name, description, icon) VALUES
('angry', 'Physical Exercise', 'Channel that energy into a run, push-ups, or any vigorous activity. Let your body process the emotion.', '🥊'),
('angry', 'Write an Unsent Letter', 'Write out everything you want to say. You don''t have to send it — just release it.', '✉️'),
('angry', 'Count to 10 Slowly', 'Pause. Take deep breaths and count slowly to 10. Give yourself space to cool down.', '🔢'),
('angry', 'Squeeze an Ice Cube', 'Hold an ice cube in your hand. The intense sensation can interrupt the anger cycle.', '🧊'),
('angry', 'Listen to Heavy Music', 'Sometimes matching the energy helps process it. Listen, then transition to calmer tracks.', '🎸'),
('angry', 'Take a Cold Shower', 'A brief cold shower can reset your nervous system and calm intense emotions.', '🚿');

-- Activities for STRESSED mood
INSERT INTO activities (mood_category, activity_name, description, icon) VALUES
('stressed', 'Brain Dump', 'Write down everything on your mind — tasks, worries, ideas. Getting it out of your head reduces overwhelm.', '🧠'),
('stressed', 'Prioritize 3 Tasks', 'Pick the 3 most important things. Focus only on those. Everything else can wait.', '📋'),
('stressed', 'Take a Break', 'Step away for 15 minutes. Stretch, hydrate, look at something far away. Your brain needs rest.', '☕'),
('stressed', 'Deep Breathing', 'Inhale for 4 counts, exhale for 6 counts. Longer exhales activate your calming nervous system.', '🌬️'),
('stressed', 'Organize Your Space', 'Clear your desk or room. An organized environment helps create an organized mind.', '🧹'),
('stressed', 'Nature Time', 'Spend time outdoors. Even looking at trees or sky for a few minutes reduces cortisol.', '🌳');

-- Activities for LONELY mood
INSERT INTO activities (mood_category, activity_name, description, icon) VALUES
('lonely', 'Reach Out to Someone', 'Send a text, make a call. Connection is just one message away.', '📱'),
('lonely', 'Join an Online Community', 'Find a group related to your interests. Shared passions create meaningful connections.', '🌐'),
('lonely', 'Volunteer', 'Helping others creates connection and gives a sense of purpose and belonging.', '❤️'),
('lonely', 'Write a Letter', 'Write a heartfelt letter to someone you care about. The act itself feels connecting.', '💌'),
('lonely', 'Visit a Public Place', 'Go to a café, library, or park. Being around people, even strangers, can ease loneliness.', '🏛️'),
('lonely', 'Pet Therapy', 'Spend time with an animal. Pets offer unconditional love and companionship.', '🐾');

-- Activities for NEUTRAL/OKAY mood
INSERT INTO activities (mood_category, activity_name, description, icon) VALUES
('neutral', 'Set a Small Goal', 'Use this balanced state to accomplish something small but meaningful today.', '🎯'),
('neutral', 'Learn Something New', 'Watch a documentary, read an article, or take an online lesson on something interesting.', '📚'),
('neutral', 'Meal Prep', 'Prepare a healthy meal. Nourishing your body is an act of self-care.', '🍳'),
('neutral', 'Declutter', 'Organize a drawer, folder, or area of your life. Small improvements add up.', '🗂️'),
('neutral', 'Plan Something Fun', 'Give yourself something to look forward to — a trip, a movie night, or trying a new restaurant.', '📅'),
('neutral', 'Meditate', 'A neutral mood is perfect for building a meditation practice. Start with 5 minutes.', '🕯️');
