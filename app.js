/* ============================================
   AI Mental Health Chat Assistant - App Logic
   ============================================ */

// ---- Global State ----
let db = null;
let selectedMood = null;
let chartPeriod = 7;

// ---- Chatbot Response Library ----
const BOT_RESPONSES = {
    greetings: {
        keywords: ['hi', 'hello', 'hey', 'good morning', 'good evening', 'good afternoon', 'howdy', 'greetings'],
        responses: [
            "Hello! 😊 I'm MindfulAI, your mental health companion. How are you feeling today?",
            "Hey there! 💜 Welcome back. I'm here to listen. What's on your mind?",
            "Hi! 🌟 It's great to see you. How has your day been so far?",
            "Hello, friend! I'm always here for you. Would you like to talk about how you're feeling?"
        ]
    },
    happy: {
        keywords: ['happy', 'great', 'amazing', 'wonderful', 'fantastic', 'good', 'awesome', 'excited', 'joyful', 'blessed', 'grateful', 'cheerful', 'delighted', 'thrilled', 'elated', 'love'],
        responses: [
            "That's wonderful to hear! 😊 Your happiness is radiating. What's making you feel so good today?",
            "I'm so glad you're feeling happy! 🌟 Moments like these are precious — try to really soak it in.",
            "Amazing! 💛 Happiness looks great on you. Would you like to do an activity to amplify this feeling?",
            "So happy to hear that! ✨ Remember this feeling — it can be your anchor during tougher times.",
            "That's beautiful! 🎉 Consider writing down what's making you happy so you can revisit it later."
        ]
    },
    sad: {
        keywords: ['sad', 'unhappy', 'depressed', 'down', 'crying', 'tears', 'heartbroken', 'miserable', 'hopeless', 'empty', 'numb', 'grief', 'loss', 'hurt', 'pain', 'broken'],
        responses: [
            "I'm sorry you're feeling this way. 💙 Remember, it's okay to feel sad sometimes. I'm here for you.",
            "That sounds really tough. 🤗 Your feelings are completely valid. Would you like to talk more about what's bothering you?",
            "I hear you, and I want you to know you're not alone. 💜 Sometimes just acknowledging our sadness is the first step.",
            "Sending you a virtual hug. 🫂 It takes courage to share how you feel. What would help you feel even a tiny bit better right now?",
            "I'm here to listen. 💙 Sadness is your mind's way of processing things. Be gentle with yourself today."
        ]
    },
    anxious: {
        keywords: ['anxious', 'anxiety', 'worried', 'nervous', 'panic', 'scared', 'fear', 'overthinking', 'restless', 'uneasy', 'tense', 'dread', 'overwhelmed', 'freaking'],
        responses: [
            "I understand anxiety can feel overwhelming. 🌊 Let's try something together — take 3 deep breaths with me right now.",
            "You're safe here. 💜 Anxiety often makes things feel bigger than they are. Can you tell me what's worrying you?",
            "I hear you. 🤗 Remember: your anxiety is not your truth. Try the 5-4-3-2-1 grounding technique — I can guide you!",
            "It's okay to feel anxious. 💙 Your body is trying to protect you. Let's work through this together.",
            "You're doing better than you think. 🌟 Anxiety lies to us. Right now, in this moment, you are okay."
        ]
    },
    angry: {
        keywords: ['angry', 'mad', 'furious', 'frustrated', 'irritated', 'annoyed', 'rage', 'hate', 'pissed', 'livid', 'enraged', 'agitated', 'infuriated'],
        responses: [
            "I can feel your frustration. 🔥 Anger is a powerful emotion — it's telling you something important. What triggered it?",
            "It's completely okay to feel angry. 💪 The key is how we channel it. Would you like to try an activity to release this energy?",
            "I hear you. 💜 Take a moment — breathe in for 4 counts, out for 6. You don't have to solve everything right now.",
            "Your anger is valid. 🙏 Sometimes writing down what you're feeling can help clear the storm inside.",
            "Anger often masks deeper feelings like hurt or disappointment. 💙 When you're ready, let's explore what's underneath."
        ]
    },
    stressed: {
        keywords: ['stressed', 'stress', 'overwhelmed', 'pressure', 'burden', 'exhausted', 'burnt out', 'burnout', 'overworked', 'swamped', 'too much', 'cant cope', 'drowning'],
        responses: [
            "Stress can feel like carrying the world. 🌍 Let's lighten that load — what's the ONE thing bothering you most?",
            "You're doing more than you realize. 💜 It's okay to pause. Sometimes the most productive thing is rest.",
            "I hear how overwhelmed you feel. 🤗 Try this: write down everything on your mind, then pick just 3 priorities.",
            "Your wellbeing matters more than any deadline. 💙 Let's take a 2-minute breathing break together.",
            "Burnout is real and valid. 🌟 You deserve rest. What's one small thing you can take off your plate today?"
        ]
    },
    lonely: {
        keywords: ['lonely', 'alone', 'isolated', 'no friends', 'nobody', 'no one', 'disconnected', 'abandoned', 'left out', 'invisible'],
        responses: [
            "I'm here with you right now. 💜 You're not as alone as loneliness makes you feel.",
            "Loneliness is one of the hardest feelings. 🤗 But reaching out here shows strength. I'm glad you're talking to me.",
            "You matter, and you are seen. 💙 Connection can start small — maybe a text to someone you haven't talked to in a while?",
            "I understand that feeling all too well. 🌟 Would you like to try an activity that could help you feel more connected?",
            "Being alone and feeling lonely are different things. 💜 Let's explore what kind of connection you're craving right now."
        ]
    },
    thankful: {
        keywords: ['thank', 'thanks', 'grateful', 'appreciate', 'helped', 'helpful'],
        responses: [
            "You're so welcome! 💜 I'm always here whenever you need me.",
            "Thank YOU for sharing with me. 🤗 It takes courage to open up.",
            "I'm glad I could help! 🌟 Remember, you can come back anytime.",
            "You're welcome! 💙 Being here for you is what I'm here for."
        ]
    },
    help: {
        keywords: ['help', 'what can you do', 'how does this work', 'what do you do', 'features'],
        responses: [
            "I'm MindfulAI, your mental health companion! Here's what I can do:\n\n💬 **Chat** — Talk to me about your feelings. I'll listen and offer support.\n📊 **Mood Tracker** — Log your mood daily to see patterns over time.\n🎯 **Activities** — Get personalized activity suggestions based on how you feel.\n📅 **History** — Review your mood journey.\n\nJust tell me how you're feeling, and I'll guide you from there! 💜"
        ]
    },
    sleep: {
        keywords: ['sleep', 'insomnia', 'cant sleep', 'tired', 'fatigue', 'exhaustion', 'restless nights', 'sleeping'],
        responses: [
            "Sleep troubles can really affect everything. 🌙 Have you tried a bedtime wind-down routine? I can suggest some calming activities.",
            "Not being able to sleep is exhausting, both physically and mentally. 💜 Try avoiding screens 30 minutes before bed and try some deep breathing.",
            "Rest is essential for mental health. 🌟 A warm drink, a dim room, and some gentle stretching can signal your body it's time to wind down."
        ]
    },
    default: {
        responses: [
            "Thank you for sharing that with me. 💜 How does that make you feel?",
            "I appreciate you opening up. 🤗 Can you tell me more about what you're experiencing?",
            "I'm here to listen. 💙 Is there something specific you'd like to talk about or work through?",
            "I value what you're telling me. 🌟 Would you like to log your current mood or try a suggested activity?",
            "I hear you. 💜 Sometimes just talking about things helps. Would you like to explore how you're feeling with our mood tracker?"
        ]
    }
};

// Affirmations for the success modal
const AFFIRMATIONS = [
    "You're doing amazing by checking in with yourself!",
    "Self-awareness is a superpower. You have it! 💪",
    "Every mood logged is a step toward understanding yourself better.",
    "Being honest about your feelings takes real courage. 💜",
    "You matter, and so do your emotions. Keep going!",
    "This small act of self-care makes a big difference. 🌟",
    "Tracking your mood is a beautiful form of self-love."
];

// ============================================
// DATABASE INITIALIZATION
// ============================================
async function initDatabase() {
    const SQL = await initSqlJs({
        locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`
    });

    // Try to load existing database from localStorage
    const savedDB = localStorage.getItem('mindfulai_db');
    if (savedDB) {
        const buf = new Uint8Array(JSON.parse(savedDB));
        db = new SQL.Database(buf);
    } else {
        db = new SQL.Database();
        // Initialize schema
        const schemaResponse = await fetch('schema.sql');
        const schema = await schemaResponse.text();
        db.run(schema);
        saveDatabase();
    }
}

function saveDatabase() {
    const data = db.export();
    const arr = Array.from(data);
    localStorage.setItem('mindfulai_db', JSON.stringify(arr));
}

// ============================================
// TAB NAVIGATION
// ============================================
function initNavigation() {
    const navBtns = document.querySelectorAll('.nav-btn');
    const tabs = document.querySelectorAll('.tab-content');

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;

            // Update nav
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update tabs
            tabs.forEach(t => t.classList.remove('active'));
            document.getElementById(`tab-${tabId}`).classList.add('active');

            // Close mobile sidebar
            document.getElementById('sidebar').classList.remove('open');
            document.querySelector('.sidebar-overlay')?.classList.remove('active');

            // Refresh tab data
            if (tabId === 'activities') loadActivities();
            if (tabId === 'history') loadHistory();
            if (tabId === 'mood') drawMoodChart();
        });
    });

    // Mobile menu
    document.getElementById('menu-toggle').addEventListener('click', () => {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.toggle('open');
        let overlay = document.querySelector('.sidebar-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'sidebar-overlay';
            document.body.appendChild(overlay);
            overlay.addEventListener('click', () => {
                sidebar.classList.remove('open');
                overlay.classList.remove('active');
            });
        }
        overlay.classList.toggle('active');
    });

    // FAB button -> mood tab
    document.getElementById('fab-mood').addEventListener('click', () => {
        navBtns.forEach(b => b.classList.remove('active'));
        document.getElementById('nav-mood').classList.add('active');
        tabs.forEach(t => t.classList.remove('active'));
        document.getElementById('tab-mood').classList.add('active');
        drawMoodChart();
    });
}

// ============================================
// CHATBOT ENGINE
// ============================================
function initChat() {
    const form = document.getElementById('chat-form');
    const input = document.getElementById('chat-input');
    const messagesContainer = document.getElementById('chat-messages');

    // Load chat history
    loadChatHistory();

    // If empty, show welcome
    if (messagesContainer.children.length === 0) {
        addBotMessage("Hello! 👋 I'm MindfulAI, your mental health companion. I'm here to listen, support, and help you feel better. How are you feeling today?");
    }

    // Send message
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const message = input.value.trim();
        if (!message) return;

        addUserMessage(message);
        input.value = '';

        // Show typing indicator then respond
        showTypingIndicator();
        setTimeout(() => {
            removeTypingIndicator();
            const response = generateResponse(message);
            addBotMessage(response);
        }, 800 + Math.random() * 1200);
    });

    // Quick replies
    document.querySelectorAll('.quick-reply-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            input.value = btn.dataset.message;
            form.dispatchEvent(new Event('submit'));
        });
    });

    // Clear chat
    document.getElementById('clear-chat-btn').addEventListener('click', () => {
        if (confirm('Clear all chat history?')) {
            db.run('DELETE FROM chat_history');
            saveDatabase();
            messagesContainer.innerHTML = '';
            addBotMessage("Chat cleared! 🧹 I'm still here. How are you feeling?");
        }
    });
}

function generateResponse(userMessage) {
    const lower = userMessage.toLowerCase();

    // Check each mood category
    for (const [category, data] of Object.entries(BOT_RESPONSES)) {
        if (category === 'default') continue;
        for (const keyword of data.keywords) {
            if (lower.includes(keyword)) {
                const responses = data.responses;
                return responses[Math.floor(Math.random() * responses.length)];
            }
        }
    }

    // Default response
    const defaults = BOT_RESPONSES.default.responses;
    return defaults[Math.floor(Math.random() * defaults.length)];
}

function addUserMessage(text) {
    const container = document.getElementById('chat-messages');
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const el = document.createElement('div');
    el.className = 'message user';
    el.innerHTML = `
        <div class="message-avatar">👤</div>
        <div>
            <div class="message-bubble">${escapeHtml(text)}</div>
            <div class="message-time">${time}</div>
        </div>
    `;
    container.appendChild(el);
    scrollToBottom(container);

    // Save to DB
    db.run('INSERT INTO chat_history (sender, message) VALUES (?, ?)', ['user', text]);
    saveDatabase();
}

function addBotMessage(text) {
    const container = document.getElementById('chat-messages');
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const el = document.createElement('div');
    el.className = 'message bot';
    // Support markdown-like bold
    const formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
    el.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div>
            <div class="message-bubble">${formattedText}</div>
            <div class="message-time">${time}</div>
        </div>
    `;
    container.appendChild(el);
    scrollToBottom(container);

    // Save to DB
    db.run('INSERT INTO chat_history (sender, message) VALUES (?, ?)', ['bot', text]);
    saveDatabase();
}

function loadChatHistory() {
    const container = document.getElementById('chat-messages');
    const results = db.exec('SELECT sender, message, timestamp FROM chat_history ORDER BY id ASC');
    if (results.length === 0) return;

    results[0].values.forEach(([sender, message, timestamp]) => {
        const time = new Date(timestamp + 'Z').toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const el = document.createElement('div');
        el.className = `message ${sender}`;
        const formattedMessage = message.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
        el.innerHTML = `
            <div class="message-avatar">${sender === 'bot' ? '🤖' : '👤'}</div>
            <div>
                <div class="message-bubble">${sender === 'bot' ? formattedMessage : escapeHtml(message)}</div>
                <div class="message-time">${time}</div>
            </div>
        `;
        container.appendChild(el);
    });
    scrollToBottom(container);
}

function showTypingIndicator() {
    const container = document.getElementById('chat-messages');
    const el = document.createElement('div');
    el.className = 'message bot';
    el.id = 'typing-indicator';
    el.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="typing-indicator">
            <span></span><span></span><span></span>
        </div>
    `;
    container.appendChild(el);
    scrollToBottom(container);
}

function removeTypingIndicator() {
    const el = document.getElementById('typing-indicator');
    if (el) el.remove();
}

function scrollToBottom(container) {
    container.scrollTop = container.scrollHeight;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// MOOD TRACKER
// ============================================
function initMoodTracker() {
    const moodBtns = document.querySelectorAll('.mood-emoji-btn');
    const intensitySection = document.getElementById('intensity-section');
    const noteSection = document.getElementById('note-section');
    const logBtn = document.getElementById('log-mood-btn');
    const intensitySlider = document.getElementById('intensity-slider');
    const intensityValue = document.getElementById('intensity-value');

    // Mood selection
    moodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            moodBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedMood = {
                mood: btn.dataset.mood,
                emoji: btn.dataset.emoji
            };

            // Show intensity & note
            intensitySection.classList.remove('hidden');
            noteSection.classList.remove('hidden');
            logBtn.classList.remove('hidden');
        });
    });

    // Intensity slider
    intensitySlider.addEventListener('input', () => {
        intensityValue.textContent = intensitySlider.value;
    });

    // Log mood
    logBtn.addEventListener('click', () => {
        if (!selectedMood) return;

        const intensity = parseInt(intensitySlider.value);
        const note = document.getElementById('mood-note').value.trim();

        // Insert into DB
        db.run(
            'INSERT INTO mood_logs (mood, emoji, intensity, note) VALUES (?, ?, ?, ?)',
            [selectedMood.mood, selectedMood.emoji, intensity, note || null]
        );
        saveDatabase();

        // Show success modal
        showMoodSuccessModal(selectedMood.emoji);

        // Reset form
        document.querySelectorAll('.mood-emoji-btn').forEach(b => b.classList.remove('selected'));
        intensitySection.classList.add('hidden');
        noteSection.classList.add('hidden');
        logBtn.classList.add('hidden');
        intensitySlider.value = 5;
        intensityValue.textContent = '5';
        document.getElementById('mood-note').value = '';
        selectedMood = null;

        // Update chart & streak
        drawMoodChart();
        updateStreak();

        // Show toast
        showToast('✅', 'Mood logged successfully!');
    });

    // Period toggle
    document.querySelectorAll('.period-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            chartPeriod = parseInt(btn.dataset.period);
            drawMoodChart();
        });
    });

    // Draw initial chart
    drawMoodChart();
    updateStreak();
}

function showMoodSuccessModal(emoji) {
    const modal = document.getElementById('mood-success-modal');
    const modalEmoji = document.getElementById('modal-emoji');
    const modalMessage = document.getElementById('modal-message');

    modalEmoji.textContent = emoji;
    modalMessage.textContent = AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)];
    modal.classList.remove('hidden');

    document.getElementById('modal-close').addEventListener('click', () => {
        modal.classList.add('hidden');
    }, { once: true });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
    });
}

function updateStreak() {
    const results = db.exec("SELECT DISTINCT DATE(timestamp) as day FROM mood_logs ORDER BY day DESC");
    if (results.length === 0) {
        document.getElementById('streak-count').textContent = '0';
        return;
    }

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const days = results[0].values.map(v => v[0]);

    for (let i = 0; i < days.length; i++) {
        const expected = new Date(today);
        expected.setDate(expected.getDate() - i);
        const expectedStr = expected.toISOString().split('T')[0];
        if (days[i] === expectedStr) {
            streak++;
        } else {
            break;
        }
    }

    document.getElementById('streak-count').textContent = streak;
}

// ============================================
// MOOD CHART (Canvas)
// ============================================
function drawMoodChart() {
    const canvas = document.getElementById('mood-chart');
    const ctx = canvas.getContext('2d');
    const noDataEl = document.getElementById('no-chart-data');

    // Get mood data for the period
    const results = db.exec(`
        SELECT mood, intensity, DATE(timestamp) as day
        FROM mood_logs
        WHERE timestamp >= DATE('now', '-${chartPeriod} days')
        ORDER BY timestamp ASC
    `);

    if (results.length === 0 || results[0].values.length === 0) {
        noDataEl.style.display = 'block';
        canvas.style.display = 'none';
        return;
    }

    noDataEl.style.display = 'none';
    canvas.style.display = 'block';

    const data = results[0].values;
    const dpi = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * dpi;
    canvas.height = 300 * dpi;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = '300px';
    ctx.scale(dpi, dpi);

    const w = rect.width;
    const h = 300;
    const padding = { top: 30, right: 30, bottom: 50, left: 50 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;

    // Clear
    ctx.clearRect(0, 0, w, h);

    // Mood value mapping
    const moodValues = { happy: 10, neutral: 7, lonely: 4, sad: 3, stressed: 3, anxious: 2, angry: 1 };
    const moodColors = {
        happy: '#4ade80', neutral: '#60a5fa', lonely: '#a78bfa',
        sad: '#60a5fa', stressed: '#fbbf24', anxious: '#f472b6', angry: '#f87171'
    };

    const points = data.map(([mood, intensity, day]) => ({
        x: day,
        y: (moodValues[mood] || 5) * (intensity / 10) * 10,
        mood,
        intensity,
        day
    }));

    // X positions
    const xStep = chartW / Math.max(points.length - 1, 1);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i += 2) {
        const y = padding.top + chartH - (i / 10) * chartH;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(w - padding.right, y);
        ctx.stroke();
    }

    // Draw gradient area
    const gradient = ctx.createLinearGradient(0, padding.top, 0, h - padding.bottom);
    gradient.addColorStop(0, 'rgba(124, 92, 245, 0.3)');
    gradient.addColorStop(1, 'rgba(124, 92, 245, 0)');

    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top + chartH);
    points.forEach((p, i) => {
        const x = padding.left + i * xStep;
        const y = padding.top + chartH - (p.y / 100) * chartH;
        if (i === 0) ctx.lineTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.lineTo(padding.left + (points.length - 1) * xStep, padding.top + chartH);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw line
    ctx.beginPath();
    ctx.strokeStyle = '#7c5cf5';
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    points.forEach((p, i) => {
        const x = padding.left + i * xStep;
        const y = padding.top + chartH - (p.y / 100) * chartH;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Draw points
    points.forEach((p, i) => {
        const x = padding.left + i * xStep;
        const y = padding.top + chartH - (p.y / 100) * chartH;

        // Outer glow
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = moodColors[p.mood] || '#7c5cf5';
        ctx.globalAlpha = 0.3;
        ctx.fill();
        ctx.globalAlpha = 1;

        // Inner dot
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = moodColors[p.mood] || '#7c5cf5';
        ctx.fill();

        // White center
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
    });

    // X-axis labels
    ctx.fillStyle = '#6b6880';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'center';
    points.forEach((p, i) => {
        if (points.length <= 10 || i % Math.ceil(points.length / 10) === 0) {
            const x = padding.left + i * xStep;
            const dateStr = new Date(p.day + 'T00:00:00').toLocaleDateString([], { month: 'short', day: 'numeric' });
            ctx.fillText(dateStr, x, h - padding.bottom + 20);
        }
    });

    // Y-axis labels
    ctx.textAlign = 'right';
    const yLabels = ['😡', '', '😰', '😢', '', '', '😐', '', '', '😊', ''];
    for (let i = 0; i <= 10; i += 2) {
        const y = padding.top + chartH - (i / 10) * chartH;
        ctx.fillText(yLabels[i] || '', padding.left - 10, y + 5);
    }
}

// ============================================
// ACTIVITIES
// ============================================
function initActivities() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            loadActivities(btn.dataset.filter);
        });
    });

    loadActivities('all');
}

function loadActivities(filter = 'all') {
    const grid = document.getElementById('activities-grid');
    let results;

    if (filter === 'all') {
        results = db.exec('SELECT * FROM activities ORDER BY mood_category');
    } else {
        results = db.exec('SELECT * FROM activities WHERE mood_category = ? ORDER BY id', [filter]);
    }

    if (results.length === 0 || results[0].values.length === 0) {
        grid.innerHTML = '<div class="no-data-message"><span class="no-data-icon">🎯</span><p>No activities found.</p></div>';
        return;
    }

    grid.innerHTML = results[0].values.map(([id, mood, name, desc, icon]) => `
        <div class="activity-card" data-mood="${mood}">
            <div class="activity-card-header">
                <span class="activity-icon">${icon}</span>
                <div>
                    <h4>${escapeHtml(name)}</h4>
                    <span class="activity-mood-tag">${mood}</span>
                </div>
            </div>
            <p>${escapeHtml(desc)}</p>
            <button class="activity-start-btn" onclick="startActivity('${escapeHtml(name)}')">
                ▶ Start Activity
            </button>
        </div>
    `).join('');
}

function startActivity(name) {
    showToast('🎯', `Starting: ${name}`);

    // Switch to chat and send a message about the activity
    const navBtns = document.querySelectorAll('.nav-btn');
    const tabs = document.querySelectorAll('.tab-content');
    navBtns.forEach(b => b.classList.remove('active'));
    document.getElementById('nav-chat').classList.add('active');
    tabs.forEach(t => t.classList.remove('active'));
    document.getElementById('tab-chat').classList.add('active');

    // Bot message about starting the activity
    setTimeout(() => {
        addBotMessage(`Great choice! 🌟 You're starting **${name}**. Take your time with this — there's no rush. I'm here if you want to talk about how it goes! 💜`);
    }, 500);
}

// ============================================
// HISTORY
// ============================================
function loadHistory() {
    const list = document.getElementById('history-list');
    const noData = document.getElementById('no-history-data');

    const results = db.exec('SELECT id, mood, emoji, intensity, note, timestamp FROM mood_logs ORDER BY timestamp DESC LIMIT 50');

    if (results.length === 0 || results[0].values.length === 0) {
        list.innerHTML = '';
        noData.style.display = 'block';
        return;
    }

    noData.style.display = 'none';
    list.innerHTML = results[0].values.map(([id, mood, emoji, intensity, note, timestamp]) => {
        const date = new Date(timestamp + 'Z');
        const dateStr = date.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
        const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        return `
            <div class="history-item" data-id="${id}">
                <span class="history-emoji">${emoji}</span>
                <div class="history-details">
                    <div class="history-mood-name">${mood}</div>
                    ${note ? `<div class="history-note">${escapeHtml(note)}</div>` : ''}
                </div>
                <div class="history-meta">
                    <div class="history-intensity">Intensity: ${intensity}/10</div>
                    <div class="history-time">${dateStr} ${timeStr}</div>
                </div>
                <button class="history-delete-btn" onclick="deleteMoodEntry(${id})" title="Delete entry">✕</button>
            </div>
        `;
    }).join('');
}

function deleteMoodEntry(id) {
    if (!confirm('Delete this mood entry?')) return;
    db.run('DELETE FROM mood_logs WHERE id = ?', [id]);
    saveDatabase();
    loadHistory();
    drawMoodChart();
    updateStreak();
    showToast('🗑️', 'Mood entry deleted');
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(icon, message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-icon').textContent = icon;
    document.getElementById('toast-message').textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ============================================
// INITIALIZATION
// ============================================
async function init() {
    try {
        await initDatabase();
        initNavigation();
        initChat();
        initMoodTracker();
        initActivities();

        // Hide loading screen
        setTimeout(() => {
            document.getElementById('loading-screen').classList.add('fade-out');
            document.getElementById('app').classList.remove('hidden');

            // Remove loading screen after animation
            setTimeout(() => {
                document.getElementById('loading-screen').remove();
            }, 600);
        }, 2000);

    } catch (error) {
        console.error('Failed to initialize app:', error);
        document.querySelector('.loading-content p').textContent = 'Error loading app. Please refresh.';
    }
}

// Start
init();
