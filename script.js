/* ===================================================
   TypeFlow — script.js
   Touch-typing trainer: engine, keyboard, stats,
   sounds, progress, charts, adaptive difficulty
   =================================================== */

// ===================== CONTENT LIBRARY =====================

const LESSONS = [
    { title: 'Home Row Basics', text: 'asdf jkl; asdf jkl; fjdk sla; asdf jkl; fjfj dkdk slsl a;a;' },
    { title: 'Home Row Words', text: 'add fall sad lad flask ask dad lass shall salad gladalf' },
    { title: 'Top Row Intro', text: 'we write your tire quote tower power require wire type' },
    { title: 'Bottom Row Intro', text: 'vim box can zen mix van cab zone czar vex ban calm' },
    { title: 'All Letters Mixed', text: 'the quick brown fox jumps over the lazy dog pack my box' },
    { title: 'Common Words', text: 'the be to of and a in that have I it for not on with he as you' },
    { title: 'Capital Letters', text: 'The Quick Brown Fox Jumps Over The Lazy Dog And Runs Away' },
    { title: 'Numbers', text: 'type 123 then 456 and 789 now 1024 plus 2048 equals 3072' },
    { title: 'Punctuation', text: "Hello, world! How are you? I'm fine; thanks. It's great." },
    { title: 'Advanced Mixed', text: 'The 3 quick, brown foxes jumped over 14 lazy dogs—amazing!' }
];

const WORD_BANK = [
    'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'I', 'it', 'for', 'not', 'on', 'with',
    'he', 'as', 'you', 'do', 'at', 'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she',
    'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what', 'so', 'up', 'out', 'if',
    'about', 'who', 'get', 'which', 'go', 'me', 'when', 'make', 'can', 'like', 'time', 'no', 'just',
    'him', 'know', 'take', 'people', 'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see',
    'other', 'than', 'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also', 'back',
    'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way', 'even', 'new', 'want',
    'because', 'any', 'these', 'give', 'day', 'most', 'us', 'great', 'keep', 'world', 'never',
    'right', 'small', 'large', 'move', 'place', 'under', 'where', 'still', 'after', 'light', 'story',
    'point', 'every', 'start', 'hand', 'high', 'home', 'again', 'next', 'long', 'help', 'much'
];

const SENTENCE_BANK = [
    'The quick brown fox jumps over the lazy dog.',
    'She sells seashells by the seashore every morning.',
    'A journey of a thousand miles begins with a single step.',
    'Programming is the art of turning coffee into code.',
    'The early bird catches the worm but the night owl sees the stars.',
    'Practice makes perfect when it comes to touch typing.',
    'Every expert was once a beginner who never gave up.',
    'The best way to predict the future is to create it.',
    'Code is like humor; when you have to explain it, it is bad.',
    'In the middle of difficulty lies opportunity to grow.',
    'Success is not final, failure is not fatal: it is the courage to continue that counts.',
    'Do not watch the clock; do what it does and keep going forward.'
];

const PARAGRAPH_BANK = [
    "Touch typing is the ability to type without looking at the keyboard. It involves placing your fingers on the home row keys and using muscle memory to reach every other key. With practice, you can achieve speeds of over 60 words per minute while maintaining high accuracy.",
    "Learning to touch type is one of the most valuable skills you can develop in today's digital world. Whether you're writing emails, coding software, or chatting with friends, being able to type quickly and accurately saves you countless hours over a lifetime.",
    "The key to improving your typing speed is consistent practice. Start with short sessions of ten to fifteen minutes each day. Focus on accuracy first, and speed will naturally follow. Pay attention to which keys give you trouble and spend extra time practicing those combinations."
];

// ===================== GAMING CONTENT =====================

const GAMING_CONTENT = {
    fps: [
        { title: 'WASD Movement', text: 'wasd wasd wsws adad wdwa sasd dwas swad wasd wads' },
        { title: 'Weapon Switching', text: '1 2 3 4 5 1 3 5 2 4 1 5 3 2 4 5 1 3 2 4 1 2 3' },
        { title: 'Action Keys', text: 'r e f g c v q x r e f g c v q r e q f c g v x r e' },
        { title: 'Combat Flow', text: 'wasd r wasd e wasd q wasd f wasd c wasd v wasd g r' },
        { title: 'Strafing Patterns', text: 'adadad wsws wdwdwd wawawa dsdsds adwsad wsdawd ad' },
    ],
    moba: [
        { title: 'Ability Combos (QWER)', text: 'qwer qwer qewr ewrq qwre rqwe qeqe wrwr qwer qw' },
        { title: 'Summoner Spells (DF)', text: 'df df fd df fd df df fd df fd fd df df fd df df fd' },
        { title: 'Item Slots (1-6)', text: '123456 132465 654321 142536 362514 123456 135246' },
        { title: 'Full Combos', text: 'eq wr df qr we fd qw er df eq wr qw er df eq wr fd' },
    ],
    general: [
        { title: 'Quick Reflexes', text: 'fjfj dkdk slsl fjdk sldk fjsl dkfj sldk fjsl dkfj' },
        { title: 'Number Row Speed', text: '1234567890 0987654321 1357924680 2468013579 12345' },
        { title: 'All Gaming Keys', text: 'wasd qerf 1234 cvbg wasd qerf 5678 zxnt 90 wasd' },
        { title: 'Mixed Practice', text: 'the quick fox wasd jump over 1234 reload heal run' },
    ]
};

// Gaming key descriptions — what each key does
const GAMING_KEY_INFO = {
    fps: {
        'w': 'Move Forward', 'a': 'Strafe Left', 's': 'Move Backward', 'd': 'Strafe Right',
        'r': 'Reload', 'e': 'Interact / Use', 'f': 'Melee Attack', 'g': 'Grenade',
        'c': 'Crouch', 'v': 'Melee Alt', 'q': 'Lean / Ability', 'x': 'Prone',
        'z': 'Prone Alt', 'b': 'Buy Menu', 't': 'Spray / Chat',
        '1': 'Primary Weapon', '2': 'Secondary Weapon', '3': 'Knife / Melee',
        '4': 'Grenade Slot', '5': 'Equipment', ' ': 'Jump'
    },
    moba: {
        'q': 'Ability 1 (Q)', 'w': 'Ability 2 (W)', 'e': 'Ability 3 (E)', 'r': 'Ultimate (R)',
        'd': 'Summoner Spell 1', 'f': 'Summoner Spell 2',
        '1': 'Item Slot 1', '2': 'Item Slot 2', '3': 'Item Slot 3',
        '4': 'Item Slot 4', '5': 'Item Slot 5', '6': 'Item Slot 6',
        'a': 'Attack Move', 's': 'Stop', ' ': 'Champion Focus'
    },
    general: {}
};

// ===================== KEYBOARD LAYOUT =====================

const KEYBOARD_ROWS = [
    [
        { l: '`', k: '`', f: 'l-pinky' }, { l: '1', k: '1', f: 'l-pinky' }, { l: '2', k: '2', f: 'l-ring' },
        { l: '3', k: '3', f: 'l-middle' }, { l: '4', k: '4', f: 'l-index' }, { l: '5', k: '5', f: 'l-index' },
        { l: '6', k: '6', f: 'r-index' }, { l: '7', k: '7', f: 'r-index' }, { l: '8', k: '8', f: 'r-middle' },
        { l: '9', k: '9', f: 'r-ring' }, { l: '0', k: '0', f: 'r-pinky' }, { l: '-', k: '-', f: 'r-pinky' },
        { l: '=', k: '=', f: 'r-pinky' }, { l: '⌫', k: 'Backspace', f: 'r-pinky', w: 2 }
    ],
    [
        { l: 'Tab', k: 'Tab', f: 'l-pinky', w: 1.5 },
        { l: 'Q', k: 'q', f: 'l-pinky' }, { l: 'W', k: 'w', f: 'l-ring' }, { l: 'E', k: 'e', f: 'l-middle' },
        { l: 'R', k: 'r', f: 'l-index' }, { l: 'T', k: 't', f: 'l-index' }, { l: 'Y', k: 'y', f: 'r-index' },
        { l: 'U', k: 'u', f: 'r-index' }, { l: 'I', k: 'i', f: 'r-middle' }, { l: 'O', k: 'o', f: 'r-ring' },
        { l: 'P', k: 'p', f: 'r-pinky' }, { l: '[', k: '[', f: 'r-pinky' }, { l: ']', k: ']', f: 'r-pinky' },
        { l: '\\', k: '\\', f: 'r-pinky', w: 1.5 }
    ],
    [
        { l: 'Caps', k: 'CapsLock', f: 'l-pinky', w: 1.75 },
        { l: 'A', k: 'a', f: 'l-pinky' }, { l: 'S', k: 's', f: 'l-ring' }, { l: 'D', k: 'd', f: 'l-middle' },
        { l: 'F', k: 'f', f: 'l-index', home: true }, { l: 'G', k: 'g', f: 'l-index' },
        { l: 'H', k: 'h', f: 'r-index' }, { l: 'J', k: 'j', f: 'r-index', home: true },
        { l: 'K', k: 'k', f: 'r-middle' }, { l: 'L', k: 'l', f: 'r-ring' }, { l: ';', k: ';', f: 'r-pinky' },
        { l: "'", k: "'", f: 'r-pinky' }, { l: 'Enter', k: 'Enter', f: 'r-pinky', w: 2.25 }
    ],
    [
        { l: 'Shift', k: 'ShiftL', f: 'l-pinky', w: 2.25 },
        { l: 'Z', k: 'z', f: 'l-pinky' }, { l: 'X', k: 'x', f: 'l-ring' }, { l: 'C', k: 'c', f: 'l-middle' },
        { l: 'V', k: 'v', f: 'l-index' }, { l: 'B', k: 'b', f: 'l-index' }, { l: 'N', k: 'n', f: 'r-index' },
        { l: 'M', k: 'm', f: 'r-index' }, { l: ',', k: ',', f: 'r-middle' }, { l: '.', k: '.', f: 'r-ring' },
        { l: '/', k: '/', f: 'r-pinky' }, { l: 'Shift', k: 'ShiftR', f: 'r-pinky', w: 2.75 }
    ],
    [{ l: '', k: ' ', f: 'thumb', w: 8 }]
];

// map shifted symbols → base keys
const SHIFT_MAP = {
    '~': '`', '!': '1', '@': '2', '#': '3', '$': '4', '%': '5', '^': '6', '&': '7', '*': '8', '(': '9', ')': '0',
    '_': '-', '+': '=', '{': '[', '}': ']', '|': '\\', ':': ';', '"': "'", '<': ',', '>': '.', '?': '/'
};

// finger map for every standard key (lowercase)
const FINGER_MAP = {};
KEYBOARD_ROWS.forEach(row => row.forEach(k => { if (k.k.length === 1) FINGER_MAP[k.k] = k.f; }));

// ===================== APP STATE =====================

const state = {
    screen: 'start',
    mode: null,
    lessonIndex: 0,
    text: '',
    chars: [],          // [{ch, status:'pending'|'correct'|'incorrect'}]
    currentIndex: 0,
    startTime: null,
    timerInterval: null,
    elapsed: 0,
    totalKeystrokes: 0,
    correctKeystrokes: 0,
    errors: 0,
    streak: 0,
    maxStreak: 0,
    keyErrors: {},      // { 'a': {total:0, errors:0}, ... }
    finished: false,
    gamingCategory: null // 'fps', 'moba', 'general', or null
};

const settings = {
    theme: localStorage.getItem('tf_theme') || 'dark',
    sound: localStorage.getItem('tf_sound') !== 'false',
    fingerHints: localStorage.getItem('tf_finger') !== 'false',
    backspace: localStorage.getItem('tf_backspace') || 'relaxed',
    difficulty: localStorage.getItem('tf_difficulty') || 'auto'
};

// ===================== DOM HELPERS =====================

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

// ===================== SOUND MANAGER =====================

const Sound = (() => {
    let ctx = null;
    const getCtx = () => {
        if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
        return ctx;
    };
    return {
        play(type) {
            if (!settings.sound) return;
            try {
                const c = getCtx();
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.connect(gain); gain.connect(c.destination);
                if (type === 'error') { osc.frequency.value = 220; gain.gain.value = .12; }
                else if (type === 'correct') { osc.frequency.value = 660; gain.gain.value = .04; }
                else if (type === 'complete') { osc.frequency.value = 880; gain.gain.value = .08; }
                osc.start();
                gain.gain.exponentialRampToValueAtTime(.001, c.currentTime + .12);
                osc.stop(c.currentTime + .13);
            } catch (e) { /* ignore audio errors */ }
        }
    };
})();

// ===================== PROGRESS / STORAGE =====================

function loadProgress() {
    try { return JSON.parse(localStorage.getItem('tf_progress')) || defaultProgress(); }
    catch { return defaultProgress(); }
}
function defaultProgress() {
    return { dailyStreak: 0, lastDate: null, bestWpm: 0, bestAccuracy: 0, sessions: [], completedLessons: [], totalTime: 0 };
}
function saveProgress(p) { localStorage.setItem('tf_progress', JSON.stringify(p)); }

function recordSession(wpm, accuracy, errors, elapsed, mode) {
    const p = loadProgress();
    const today = new Date().toISOString().slice(0, 10);
    // daily streak
    if (p.lastDate !== today) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        p.dailyStreak = (p.lastDate === yesterday) ? p.dailyStreak + 1 : 1;
        p.lastDate = today;
    }
    if (wpm > p.bestWpm) p.bestWpm = wpm;
    if (accuracy > p.bestAccuracy) p.bestAccuracy = accuracy;
    p.totalTime += elapsed;
    p.sessions.push({ date: today, wpm, accuracy, errors, time: elapsed, mode });
    if (p.sessions.length > 100) p.sessions = p.sessions.slice(-100);
    saveProgress(p);
    return p;
}

function markLessonComplete(idx) {
    const p = loadProgress();
    if (!p.completedLessons.includes(idx)) p.completedLessons.push(idx);
    saveProgress(p);
}

// ===================== CHART DRAWING =====================

function drawChart(canvasEl, data, color = '#6c5ce7') {
    const canvas = canvasEl;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    const w = rect.width, h = rect.height, pad = 40;

    ctx.clearRect(0, 0, w, h);
    if (!data.length) {
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim();
        ctx.font = '13px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('No data yet — complete a session!', w / 2, h / 2);
        return;
    }
    const max = Math.max(...data, 10);
    // grid
    ctx.strokeStyle = 'rgba(128,128,128,.15)'; ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
        const y = pad + (h - 2 * pad) * (i / 4);
        ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(w - pad, y); ctx.stroke();
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-muted').trim();
        ctx.font = '10px Inter, sans-serif'; ctx.textAlign = 'right';
        ctx.fillText(Math.round(max * (1 - i / 4)), pad - 6, y + 4);
    }
    // points
    const pts = data.map((v, i) => ({
        x: pad + (w - 2 * pad) * (i / Math.max(data.length - 1, 1)),
        y: pad + (h - 2 * pad) * (1 - v / max)
    }));
    // fill
    const grad = ctx.createLinearGradient(0, pad, 0, h - pad);
    grad.addColorStop(0, color + '55'); grad.addColorStop(1, color + '00');
    ctx.beginPath(); ctx.moveTo(pts[0].x, h - pad);
    pts.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(pts[pts.length - 1].x, h - pad); ctx.closePath();
    ctx.fillStyle = grad; ctx.fill();
    // line
    ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
    pts.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.stroke();
    // dots
    pts.forEach(p => {
        ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = color; ctx.fill();
        ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg-primary').trim();
        ctx.lineWidth = 2; ctx.stroke();
    });
}

// ===================== VIRTUAL KEYBOARD =====================

function renderKeyboard() {
    const kb = $('#virtual-keyboard');
    kb.innerHTML = '';
    if (settings.fingerHints) kb.classList.add('finger-hints');
    else kb.classList.remove('finger-hints');

    KEYBOARD_ROWS.forEach(row => {
        const rowEl = document.createElement('div');
        rowEl.className = 'keyboard-row';
        row.forEach(k => {
            const btn = document.createElement('div');
            btn.className = 'key';
            if (k.home) btn.classList.add('key--home');
            btn.textContent = k.l;
            btn.dataset.key = k.k;
            btn.dataset.finger = k.f;
            if (k.w) btn.style.width = (k.w * 44 + (k.w - 1) * 4) + 'px';
            rowEl.appendChild(btn);
        });
        kb.appendChild(rowEl);
    });
}

function highlightNextKey(ch) {
    $$('.key--next').forEach(k => k.classList.remove('key--next'));
    if (!ch) {
        updateFingerIndicator(null);
        return;
    }
    const lower = ch.toLowerCase();
    const isUpper = ch !== lower && ch.toUpperCase() === ch;
    const baseKey = SHIFT_MAP[ch] || lower;

    // highlight the character key
    const keyEl = $(`.key[data-key="${CSS.escape(baseKey)}"]`);
    if (keyEl) keyEl.classList.add('key--next');

    // if shift is needed highlight the opposite shift
    const needsShift = isUpper || SHIFT_MAP[ch];
    if (needsShift) {
        const finger = FINGER_MAP[baseKey];
        const shiftKey = (finger && finger.startsWith('r-')) ? 'ShiftL' : 'ShiftR';
        const shiftEl = $(`.key[data-key="${shiftKey}"]`);
        if (shiftEl) shiftEl.classList.add('key--next');
    }
    // space
    if (ch === ' ') {
        const spaceEl = $(`.key[data-key=" "]`);
        if (spaceEl) spaceEl.classList.add('key--next');
    }

    // Update finger indicator
    const fingerCode = ch === ' ' ? 'thumb' : FINGER_MAP[baseKey];
    updateFingerIndicator(fingerCode);
}

function flashKey(ch) {
    const lower = ch.toLowerCase();
    const baseKey = SHIFT_MAP[ch] || lower;
    const keyEl = $(`.key[data-key="${CSS.escape(baseKey)}"]`);
    if (keyEl) {
        keyEl.classList.add('key--pressed');
        setTimeout(() => keyEl.classList.remove('key--pressed'), 120);
    }
}

// ===================== FINGER INDICATOR =====================

function getFingerLabel(code) {
    if (!code) return { hand: '—', finger: '—' };
    if (code === 'thumb') return { hand: 'Either', finger: 'Thumb' };
    const parts = code.split('-');
    const hand = parts[0] === 'l' ? 'Left Hand' : 'Right Hand';
    const finger = parts[1].charAt(0).toUpperCase() + parts[1].slice(1);
    return { hand, finger };
}

function updateFingerIndicator(fingerCode) {
    const handEl = $('#fi-hand');
    const fingerEl = $('#fi-finger');
    if (!handEl || !fingerEl) return;
    const label = getFingerLabel(fingerCode);
    handEl.textContent = label.hand;
    fingerEl.textContent = label.finger;

    // Show game key info when in gaming mode
    const gameInfoEl = $('#fi-game-info');
    const actionEl = $('#fi-action');
    if (!gameInfoEl || !actionEl) return;
    const cat = state.gamingCategory;
    if (cat && GAMING_KEY_INFO[cat]) {
        // get the current character
        const ch = state.chars[state.currentIndex]?.ch;
        const info = GAMING_KEY_INFO[cat][ch?.toLowerCase()];
        if (info) {
            gameInfoEl.style.display = '';
            actionEl.textContent = info;
        } else {
            gameInfoEl.style.display = 'none';
        }
    } else {
        gameInfoEl.style.display = 'none';
    }
}

// ===================== SCREEN MANAGEMENT =====================

function showScreen(name) {
    $$('.screen').forEach(s => s.classList.remove('active'));
    const el = $(`#${name}-screen`);
    if (el) { el.classList.add('active'); state.screen = name; }
}

// ===================== TEXT GENERATION =====================

function shuffle(arr) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }

function generateText(mode) {
    const diff = settings.difficulty;
    switch (mode) {
        case 'words': {
            let pool = [...WORD_BANK];
            if (diff === 'auto') { pool = addWeakKeyWords(pool); }
            else if (diff === 'easy') pool = pool.filter(w => /^[asdfghjkl; ]+$/i.test(w));
            return shuffle(pool).slice(0, diff === 'hard' ? 30 : 20).join(' ');
        }
        case 'sentences':
            return shuffle(SENTENCE_BANK).slice(0, diff === 'hard' ? 4 : 2).join(' ');
        case 'paragraphs':
            return PARAGRAPH_BANK[Math.floor(Math.random() * PARAGRAPH_BANK.length)];
        default:
            return '';
    }
}

function addWeakKeyWords(pool) {
    // boost words containing weak keys
    const p = loadProgress();
    const weakKeys = getWeakKeys();
    if (!weakKeys.length) return pool;
    const boosted = pool.filter(w => weakKeys.some(wk => w.toLowerCase().includes(wk.key)));
    return [...pool, ...boosted, ...boosted]; // triple weight
}

function getWeakKeys() {
    const keys = [];
    for (const [key, data] of Object.entries(state.keyErrors)) {
        if (data.total >= 3 && data.errors / data.total > 0.2) {
            keys.push({ key, rate: Math.round(data.errors / data.total * 100) });
        }
    }
    // also check stored session key errors
    return keys.sort((a, b) => b.rate - a.rate).slice(0, 8);
}

// ===================== TYPING ENGINE =====================

function startTyping(text) {
    state.text = text;
    state.chars = text.split('').map(ch => ({ ch, status: 'pending' }));
    state.currentIndex = 0;
    state.startTime = null;
    state.elapsed = 0;
    state.totalKeystrokes = 0;
    state.correctKeystrokes = 0;
    state.errors = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.keyErrors = {};
    state.finished = false;

    if (state.timerInterval) clearInterval(state.timerInterval);
    state.timerInterval = null;

    renderTextDisplay();
    updateStatsDisplay();
    highlightNextKey(state.chars[0]?.ch);
    showScreen('typing');
    focusInput();
}

function focusInput() {
    const inp = $('#hidden-input');
    inp.value = '';
    inp.focus();
    $('#text-display').addEventListener('click', () => inp.focus());
}

function renderTextDisplay() {
    const el = $('#text-display');
    el.innerHTML = '';
    state.chars.forEach((c, i) => {
        const span = document.createElement('span');
        span.className = 'char';
        if (c.ch === ' ') span.classList.add('char--space');
        span.textContent = c.ch;
        if (c.status === 'correct') span.classList.add('char--correct');
        else if (c.status === 'incorrect') span.classList.add('char--incorrect');
        if (i === state.currentIndex && !state.finished) span.classList.add('char--current');
        el.appendChild(span);
    });
    // scroll current into view
    const cur = el.querySelector('.char--current');
    if (cur) cur.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function handleKeyDown(e) {
    if (state.screen !== 'typing' || state.finished) return;
    // Key Blitz intercept
    if (blitzState.active) {
        const key = e.key;
        if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Tab', 'Escape'].includes(key)) return;
        e.preventDefault();
        if (key.length === 1) handleBlitzKey(key);
        return;
    }

    const key = e.key;
    // ignore modifiers
    if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Tab', 'Escape', 'F1', 'F2', 'F3', 'F4', 'F5',
        'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', 'Insert', 'Delete', 'Home', 'End',
        'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) return;

    e.preventDefault();

    if (key === 'Backspace') {
        handleBackspace();
        return;
    }

    if (key.length !== 1) return; // non-printable

    // start timer on first keystroke
    if (!state.startTime) {
        state.startTime = Date.now();
        state.timerInterval = setInterval(updateTimer, 100);
    }

    const expected = state.chars[state.currentIndex];
    if (!expected) return;

    state.totalKeystrokes++;
    const lk = expected.ch.toLowerCase();
    if (!state.keyErrors[lk]) state.keyErrors[lk] = { total: 0, errors: 0 };
    state.keyErrors[lk].total++;

    flashKey(key);

    if (key === expected.ch) {
        // correct
        expected.status = 'correct';
        state.correctKeystrokes++;
        state.streak++;
        if (state.streak > state.maxStreak) state.maxStreak = state.streak;
        state.currentIndex++;
        Sound.play('correct');
    } else {
        // incorrect
        expected.status = 'incorrect';
        state.errors++;
        state.streak = 0;
        state.keyErrors[lk].errors++;
        Sound.play('error');
        if (settings.backspace === 'relaxed') {
            // still advance so user can backspace and fix
            state.currentIndex++;
        }
        // strict: do NOT advance, user must type correct key
    }

    renderTextDisplay();
    updateStatsDisplay();

    // check completion
    if (state.currentIndex >= state.chars.length) {
        completeTyping();
        return;
    }

    highlightNextKey(state.chars[state.currentIndex]?.ch);
}

function handleBackspace() {
    if (state.currentIndex <= 0) return;
    if (settings.backspace === 'strict') {
        // can only go back if the previous char was incorrect
        if (state.chars[state.currentIndex - 1]?.status !== 'incorrect') return;
    }
    state.currentIndex--;
    state.chars[state.currentIndex].status = 'pending';
    renderTextDisplay();
    updateStatsDisplay();
    highlightNextKey(state.chars[state.currentIndex]?.ch);
}

function completeTyping() {
    state.finished = true;
    if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; }
    Sound.play('complete');
    highlightNextKey(null);

    const wpm = calcWPM();
    const accuracy = calcAccuracy();
    const elapsed = state.elapsed;

    // record
    const progress = recordSession(wpm, accuracy, state.errors, elapsed, state.mode);
    if (state.mode === 'lessons') markLessonComplete(state.lessonIndex);

    showResults(wpm, accuracy, elapsed, progress);
}

// ===================== STATS =====================

function calcWPM() {
    if (!state.startTime) return 0;
    const mins = state.elapsed / 60000;
    if (mins < 0.01) return 0;
    return Math.round((state.correctKeystrokes / 5) / mins);
}
function calcCPM() {
    if (!state.startTime) return 0;
    const mins = state.elapsed / 60000;
    if (mins < 0.01) return 0;
    return Math.round(state.correctKeystrokes / mins);
}
function calcAccuracy() {
    if (state.totalKeystrokes === 0) return 100;
    return Math.round((state.correctKeystrokes / state.totalKeystrokes) * 100);
}

function updateTimer() {
    if (!state.startTime) return;
    state.elapsed = Date.now() - state.startTime;
    updateStatsDisplay();
}

function formatTime(ms) {
    const s = Math.floor(ms / 1000);
    const m = Math.floor(s / 60);
    return `${m}:${String(s % 60).padStart(2, '0')}`;
}

function updateStatsDisplay() {
    $('#wpm-display').textContent = calcWPM();
    $('#accuracy-display').textContent = calcAccuracy();
    $('#errors-display').textContent = state.errors;
    $('#cpm-display').textContent = calcCPM();
    $('#time-display').textContent = formatTime(state.elapsed);
    $('#streak-display').textContent = state.streak;
}

// ===================== RESULTS SCREEN =====================

function showResults(wpm, accuracy, elapsed, progress) {
    $('#result-wpm').textContent = wpm;
    $('#result-accuracy').textContent = accuracy + '%';
    $('#result-time').textContent = formatTime(elapsed);
    $('#result-errors').textContent = state.errors;
    $('#result-cpm').textContent = calcCPM();
    $('#result-streak').textContent = state.maxStreak;

    // weak keys
    const wkList = $('#weak-keys-list');
    wkList.innerHTML = '';
    const weakKeys = getWeakKeys();
    if (weakKeys.length === 0) {
        wkList.innerHTML = '<span style="color:var(--correct)">No weak keys — great job!</span>';
    } else {
        weakKeys.forEach(wk => {
            const el = document.createElement('span');
            el.className = 'weak-key';
            el.innerHTML = `<b>${wk.key.toUpperCase()}</b> <span class="error-rate">${wk.rate}% err</span>`;
            wkList.appendChild(el);
        });
    }

    // personal best
    const pbNotice = $('#personal-best-notice');
    if (wpm >= progress.bestWpm && wpm > 0) {
        pbNotice.style.display = 'block';
    } else {
        pbNotice.style.display = 'none';
    }

    // chart
    const sessions = progress.sessions.slice(-20);
    const wpmData = sessions.map(s => s.wpm);
    setTimeout(() => drawChart($('#history-chart'), wpmData), 100);

    // next button visibility
    if (state.mode === 'lessons' && state.lessonIndex < LESSONS.length - 1) {
        $('#next-btn').style.display = 'inline-flex';
    } else {
        $('#next-btn').style.display = 'none';
    }

    showScreen('results');
}

// ===================== MODALS =====================

function openModal(id) {
    const modal = $(`#${id}`);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}
function closeModal(id) {
    const modal = $(`#${id}`);
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}

// ===================== MODE SELECTION =====================

function selectMode(mode) {
    state.mode = mode;
    switch (mode) {
        case 'lessons':
            openLessonModal();
            break;
        case 'custom':
            $('#custom-text-input').value = '';
            openModal('custom-modal');
            break;
        case 'gaming':
            openGamingModal();
            break;
        default: {
            state.gamingCategory = null;
            const text = generateText(mode);
            const modeNames = { words: 'Words Practice', sentences: 'Sentence Practice', paragraphs: 'Paragraph Practice' };
            $('#mode-label').textContent = modeNames[mode] || mode;
            startTyping(text);
        }
    }
}

function openLessonModal() {
    const list = $('#lesson-list');
    list.innerHTML = '';
    const progress = loadProgress();
    LESSONS.forEach((lesson, i) => {
        const btn = document.createElement('button');
        btn.className = 'lesson-item';
        btn.setAttribute('role', 'listitem');
        const completed = progress.completedLessons.includes(i);
        btn.innerHTML = `
      <span class="lesson-num">${i + 1}</span>
      <span>${lesson.title}</span>
      ${completed ? '<span class="lesson-check"><svg class="icon icon-sm"><use href="#i-check"/></svg></span>' : ''}
    `;
        btn.addEventListener('click', () => {
            state.lessonIndex = i;
            closeModal('lesson-modal');
            $('#mode-label').textContent = `Lesson ${i + 1}: ${lesson.title}`;
            startTyping(lesson.text);
        });
        list.appendChild(btn);
    });
    openModal('lesson-modal');
}

// ===================== GAMING MODAL =====================

function openGamingModal() {
    // reset to category view
    $('.gaming-categories').style.display = 'flex';
    $('#gaming-drills').style.display = 'none';
    $('#gaming-back').style.display = 'none';
    openModal('gaming-modal');
}

function showGamingDrills(category) {
    const drills = GAMING_CONTENT[category];
    if (!drills) return;
    const catNames = { fps: 'FPS / Shooter', moba: 'MOBA / Strategy', general: 'General / Mixed' };

    // hide categories, show drills
    $('.gaming-categories').style.display = 'none';
    $('#gaming-back').style.display = 'inline-flex';
    const list = $('#gaming-drills');
    list.style.display = 'flex';
    list.innerHTML = '';

    drills.forEach((drill, i) => {
        const btn = document.createElement('button');
        btn.className = 'lesson-item';
        btn.setAttribute('role', 'listitem');
        btn.innerHTML = `<span class="lesson-num">${i + 1}</span><span>${drill.title}</span>`;
        btn.addEventListener('click', () => {
            closeModal('gaming-modal');
            state.gamingCategory = category;
            $('#mode-label').textContent = `Gaming — ${drill.title}`;
            startTyping(drill.text);
        });
        list.appendChild(btn);
    });
}

// ===================== KEY BLITZ GAME =====================

const blitzState = {
    active: false,
    score: 0,
    total: 0,
    streak: 0,
    maxStreak: 0,
    startTime: null,
    keyTime: null,
    reactionTimes: [],
    timer: null,
    duration: 30000,
    pool: [],
    category: 'fps',
    currentKey: null
};

function startKeyBlitz(category) {
    blitzState.active = true;
    blitzState.score = 0;
    blitzState.total = 0;
    blitzState.streak = 0;
    blitzState.maxStreak = 0;
    blitzState.reactionTimes = [];
    blitzState.category = category || 'fps';

    // Build key pool from gaming key info for the chosen category
    const info = GAMING_KEY_INFO[blitzState.category] || GAMING_KEY_INFO.fps;
    blitzState.pool = Object.keys(info).filter(k => k !== ' ');
    if (blitzState.pool.length === 0) blitzState.pool = 'wasdqerf12345'.split('');

    // Show blitz display, hide text display
    $('#text-display').style.display = 'none';
    $('#blitz-display').style.display = 'flex';
    $('#blitz-score').textContent = '0';
    $('#blitz-streak').textContent = '0';
    $('#blitz-timer').textContent = '30';
    $('#mode-label').textContent = 'Key Blitz ⚡';

    showScreen('typing');
    focusInput();

    blitzState.startTime = Date.now();
    blitzState.timer = setInterval(updateBlitzTimer, 100);
    showNextBlitzKey();
}

function showNextBlitzKey() {
    const key = blitzState.pool[Math.floor(Math.random() * blitzState.pool.length)];
    blitzState.currentKey = key;
    blitzState.keyTime = Date.now();

    const el = $('#blitz-key');
    el.textContent = key.toUpperCase();
    el.className = 'blitz-key';

    const info = GAMING_KEY_INFO[blitzState.category];
    $('#blitz-action').textContent = info?.[key] || '';
    highlightNextKey(key);
}

function handleBlitzKey(pressed) {
    blitzState.total++;
    const el = $('#blitz-key');

    if (pressed.toLowerCase() === blitzState.currentKey) {
        blitzState.score++;
        blitzState.streak++;
        if (blitzState.streak > blitzState.maxStreak) blitzState.maxStreak = blitzState.streak;
        const rt = Date.now() - blitzState.keyTime;
        blitzState.reactionTimes.push(rt);
        el.className = 'blitz-key blitz-correct';
        Sound.play('correct');
        flashKey(pressed);
    } else {
        blitzState.streak = 0;
        el.className = 'blitz-key blitz-wrong';
        Sound.play('error');
    }

    $('#blitz-score').textContent = blitzState.score;
    $('#blitz-streak').textContent = blitzState.streak;

    setTimeout(showNextBlitzKey, 180);
}

function updateBlitzTimer() {
    const elapsed = Date.now() - blitzState.startTime;
    const remaining = Math.max(0, blitzState.duration - elapsed);
    $('#blitz-timer').textContent = Math.ceil(remaining / 1000);
    if (remaining <= 0) endKeyBlitz();
}

function endKeyBlitz() {
    clearInterval(blitzState.timer);
    blitzState.active = false;
    Sound.play('complete');
    highlightNextKey(null);

    // Restore displays
    $('#text-display').style.display = '';
    $('#blitz-display').style.display = 'none';

    // Calculate stats
    const accuracy = blitzState.total > 0 ? Math.round(blitzState.score / blitzState.total * 100) : 0;
    const keysPerMin = Math.round(blitzState.score * 2); // 30s, so x2 for per-minute
    const avgRT = blitzState.reactionTimes.length > 0
        ? Math.round(blitzState.reactionTimes.reduce((a, b) => a + b, 0) / blitzState.reactionTimes.length)
        : 0;

    // Record session
    const progress = recordSession(keysPerMin, accuracy, blitzState.total - blitzState.score, blitzState.duration, 'gaming-blitz');

    // Show results with blitz-specific info
    showResults(keysPerMin, accuracy, blitzState.duration, progress);

    // Add average reaction time info to weak keys area
    const wkList = $('#weak-keys-list');
    if (avgRT > 0) {
        wkList.innerHTML = `<span style="color:var(--accent-light)">Avg reaction: <b>${avgRT}ms</b>  ·  Best streak: <b>${blitzState.maxStreak}</b></span>`;
    }
}

// ===================== PROGRESS MODAL =====================

function showProgressModal() {
    const p = loadProgress();
    $('#pb-wpm').textContent = p.bestWpm;
    $('#pb-accuracy').textContent = p.bestAccuracy + '%';
    $('#total-sessions').textContent = p.sessions.length;
    const totalMins = Math.round(p.totalTime / 60000);
    $('#total-time-spent').textContent = totalMins < 60 ? totalMins + 'm' : Math.round(totalMins / 60 * 10) / 10 + 'h';
    const wpmData = p.sessions.slice(-20).map(s => s.wpm);
    openModal('progress-modal');
    setTimeout(() => drawChart($('#progress-chart'), wpmData), 100);
}

// ===================== THEME =====================

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    settings.theme = theme;
    localStorage.setItem('tf_theme', theme);
    const iconUse = $('#theme-icon-el use');
    if (iconUse) iconUse.setAttribute('href', theme === 'dark' ? '#i-moon' : '#i-sun');
}

// ===================== SETTINGS SYNC =====================

function syncSettingsUI() {
    $('#sound-toggle').checked = settings.sound;
    $('#finger-toggle').checked = settings.fingerHints;
    $('#backspace-policy').value = settings.backspace;
    $('#difficulty-select').value = settings.difficulty;
    applyTheme(settings.theme);
}

function syncStreakBadge() {
    const p = loadProgress();
    $('#streak-count').textContent = p.dailyStreak;
}

// ===================== INITIALIZATION =====================

function init() {
    syncSettingsUI();
    renderKeyboard();
    syncStreakBadge();
    showScreen('start');
    bindEvents();
}

function bindEvents() {
    // mode cards
    $$('.mode-card').forEach(card => {
        card.addEventListener('click', () => selectMode(card.dataset.mode));
    });

    // theme toggle
    $('#theme-toggle').addEventListener('click', () => {
        applyTheme(settings.theme === 'dark' ? 'light' : 'dark');
    });

    // stats button
    $('#stats-btn').addEventListener('click', showProgressModal);

    // settings
    $('#sound-toggle').addEventListener('change', e => {
        settings.sound = e.target.checked;
        localStorage.setItem('tf_sound', settings.sound);
    });
    $('#finger-toggle').addEventListener('change', e => {
        settings.fingerHints = e.target.checked;
        localStorage.setItem('tf_finger', settings.fingerHints);
        if (settings.fingerHints) $('#virtual-keyboard').classList.add('finger-hints');
        else $('#virtual-keyboard').classList.remove('finger-hints');
    });
    $('#backspace-policy').addEventListener('change', e => {
        settings.backspace = e.target.value;
        localStorage.setItem('tf_backspace', settings.backspace);
    });
    $('#difficulty-select').addEventListener('change', e => {
        settings.difficulty = e.target.value;
        localStorage.setItem('tf_difficulty', settings.difficulty);
    });

    // typing input
    document.addEventListener('keydown', handleKeyDown);

    // mobile: also capture from hidden input
    $('#hidden-input').addEventListener('input', e => {
        // fallback for mobile keyboards that don't fire keydown
        const val = e.target.value;
        if (val.length > 0) {
            const ch = val[val.length - 1];
            if (state.screen === 'typing' && !state.finished) {
                // simulate
                if (!state.startTime) {
                    state.startTime = Date.now();
                    state.timerInterval = setInterval(updateTimer, 100);
                }
                processCharDirect(ch);
            }
            e.target.value = '';
        }
    });

    // back
    $('#back-btn').addEventListener('click', () => {
        if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; }
        if (blitzState.active) {
            clearInterval(blitzState.timer);
            blitzState.active = false;
            $('#text-display').style.display = '';
            $('#blitz-display').style.display = 'none';
        }
        showScreen('start');
    });

    // restart
    $('#restart-btn').addEventListener('click', () => {
        if (blitzState.active) {
            clearInterval(blitzState.timer);
            blitzState.active = false;
            $('#text-display').style.display = '';
            $('#blitz-display').style.display = 'none';
            startKeyBlitz(blitzState.category);
        } else {
            startTyping(state.text);
        }
    });

    // results actions
    $('#retry-btn').addEventListener('click', () => startTyping(state.text));
    $('#next-btn').addEventListener('click', () => {
        if (state.mode === 'lessons' && state.lessonIndex < LESSONS.length - 1) {
            state.lessonIndex++;
            const lesson = LESSONS[state.lessonIndex];
            $('#mode-label').textContent = `Lesson ${state.lessonIndex + 1}: ${lesson.title}`;
            startTyping(lesson.text);
        }
    });
    $('#home-btn').addEventListener('click', () => {
        syncStreakBadge();
        showScreen('start');
    });

    // modals
    $('#custom-cancel').addEventListener('click', () => closeModal('custom-modal'));
    $('#custom-start').addEventListener('click', () => {
        const text = $('#custom-text-input').value.trim();
        if (!text) return;
        closeModal('custom-modal');
        $('#mode-label').textContent = 'Custom Text';
        startTyping(text);
    });
    $('#lesson-cancel').addEventListener('click', () => closeModal('lesson-modal'));
    $('#progress-close').addEventListener('click', () => closeModal('progress-modal'));

    // gaming modal
    $$('.gaming-cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.dataset.cat === 'blitz') {
                closeModal('gaming-modal');
                startKeyBlitz('fps');
            } else {
                showGamingDrills(btn.dataset.cat);
            }
        });
    });
    $('#gaming-cancel').addEventListener('click', () => closeModal('gaming-modal'));
    $('#gaming-back').addEventListener('click', () => {
        $('.gaming-categories').style.display = 'flex';
        $('#gaming-drills').style.display = 'none';
        $('#gaming-back').style.display = 'none';
    });

    $('#clear-data-btn').addEventListener('click', () => {
        if (confirm('Clear all progress data? This cannot be undone.')) {
            localStorage.removeItem('tf_progress');
            closeModal('progress-modal');
            syncStreakBadge();
        }
    });

    // click overlay to close
    $$('.modal-overlay').forEach(ov => {
        ov.addEventListener('click', () => {
            const modal = ov.closest('.modal');
            if (modal) modal.classList.remove('open');
        });
    });

    // refocus hidden input when text display clicked
    $('#text-display').addEventListener('click', () => $('#hidden-input').focus());
}

// mobile fallback character processing
function processCharDirect(ch) {
    const expected = state.chars[state.currentIndex];
    if (!expected || state.finished) return;

    state.totalKeystrokes++;
    const lk = expected.ch.toLowerCase();
    if (!state.keyErrors[lk]) state.keyErrors[lk] = { total: 0, errors: 0 };
    state.keyErrors[lk].total++;

    if (ch === expected.ch) {
        expected.status = 'correct';
        state.correctKeystrokes++;
        state.streak++;
        if (state.streak > state.maxStreak) state.maxStreak = state.streak;
        state.currentIndex++;
    } else {
        expected.status = 'incorrect';
        state.errors++;
        state.streak = 0;
        state.keyErrors[lk].errors++;
        Sound.play('error');
        if (settings.backspace === 'relaxed') state.currentIndex++;
    }

    renderTextDisplay();
    updateStatsDisplay();
    if (state.currentIndex >= state.chars.length) { completeTyping(); return; }
    highlightNextKey(state.chars[state.currentIndex]?.ch);
}

// ===================== START =====================
document.addEventListener('DOMContentLoaded', init);
