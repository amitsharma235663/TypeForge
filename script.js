/**
 * TypeForge – script.js
 * Complete Typing Speed Test Application
 * Vanilla JavaScript – No dependencies
 */

'use strict';

/* ============================================================
   1. PARAGRAPH DATABASE
   ============================================================ */

const PARAGRAPHS = {
  easy: [
    "The sun rises in the east and sets in the west. Each day brings new chances to learn and grow. Simple words can tell big stories if we use them well.",
    "Cats like to sleep in warm spots by the window. Dogs wag their tails when they see their owners come home. Both make great pets for families.",
    "Reading books is a great way to learn new things. You can travel to far off places without leaving your home. A good book can change how you see the world.",
    "The park was full of people on a sunny day. Children ran and played on the green grass. Parents sat on benches and watched them with smiles on their faces.",
    "Cooking at home can save a lot of money. You can learn to make simple meals with just a few things. Good food does not have to be hard to make.",
    "The old clock on the wall ticked slowly. Every second felt like a small gift. Time is the one thing we all share but never own.",
    "She walked down the path to the lake. The water was calm and clear as glass. She sat by the shore and watched the clouds drift by.",
    "Learning to type fast takes a lot of practice. Start slow and try to be correct. Speed will come on its own once your hands know the keys.",
    "Rain fell soft on the roof all night. The sound was quiet and calm and good. By morning the world felt fresh and clean and new.",
    "He found a small bird on the ground near the tree. It looked lost and scared and cold. He picked it up gently and held it in his warm hands."
  ],
  medium: [
    "Programming is the art of telling a computer what to do using a language it understands. Developers write code that solves real problems and creates useful tools. The best programmers think clearly and break problems into small steps.",
    "The industrial revolution changed the world in ways that are still felt today. Machines replaced human labor in many areas, leading to faster production and economic growth. Cities grew rapidly as people moved from farms to factories.",
    "Climate change poses one of the greatest challenges of our time. Rising temperatures are causing ice caps to melt, sea levels to rise, and weather patterns to shift dramatically. Scientists urge immediate action to reduce carbon emissions worldwide.",
    "Photography captures moments frozen in time, allowing us to revisit memories that would otherwise fade. The art of composition, lighting, and timing separates a snapshot from a truly meaningful photograph that tells a story.",
    "The human brain is remarkably complex, containing approximately 86 billion neurons that communicate through trillions of connections. This biological computing machine is responsible for every thought, feeling, memory, and movement we experience throughout our lives.",
    "Space exploration has expanded our understanding of the universe beyond what previous generations could imagine. Satellites orbiting Earth provide weather forecasts, navigation, and communications. Mars missions bring us closer to answering whether life exists elsewhere.",
    "Modern cities are intricate systems where infrastructure, transportation, commerce, and culture intersect. Urban planners must balance growth with sustainability, ensuring that cities remain livable for future generations while meeting the needs of today.",
    "The rise of artificial intelligence is transforming nearly every industry, from healthcare diagnostics to financial trading. Machine learning algorithms can identify patterns in massive datasets that would take humans decades to analyze, reshaping how decisions are made.",
    "Music has the unique ability to evoke emotions and memories with extraordinary precision. A single melody can transport you back years in an instant. Rhythm and harmony work together in ways that affect heart rate, mood, and cognition.",
    "Entrepreneurship requires a blend of vision, resilience, and practical business skills. Successful founders identify genuine problems in the marketplace and build solutions that people are willing to pay for. Failure is often part of the journey toward success."
  ],
  hard: [
    "Quantum entanglement, one of the most counterintuitive phenomena in quantum mechanics, describes a situation where two particles become correlated such that the quantum state of each particle cannot be described independently of the other, regardless of the spatial distance between them.",
    "The epistemological foundations of scientific inquiry rest upon the precarious assumption that empirical observations, mediated through increasingly sophisticated instrumentation and statistical methodology, can yield provisional but reliable knowledge about the underlying structure of physical reality.",
    "Neuroplasticity—the brain's extraordinary capacity to reorganize synaptic connections in response to experience, injury, or deliberate cognitive training—challenges earlier models that conceived of the adult brain as an essentially static organ with fixed functional architecture.",
    "The philosophical concept of temporal passage, which underpins our intuitive experience of time as a flowing medium through which we navigate from past to future, presents profound difficulties when examined through the lens of both relativistic physics and phenomenological analysis.",
    "Byzantine fault tolerance in distributed computing systems addresses scenarios where network components may fail arbitrarily, sending conflicting information to different parts of the system, requiring consensus algorithms capable of achieving agreement despite such adversarial conditions.",
    "The proliferation of cryptographic protocols, particularly those leveraging asymmetric key infrastructure, elliptic curve cryptography, and zero-knowledge proofs, has fundamentally altered the landscape of digital privacy, authentication, and secure multi-party computation in contemporary networked environments.",
    "Metacognitive awareness—the capacity to monitor, evaluate, and regulate one's own cognitive processes—correlates strongly with academic achievement, adaptive problem-solving, and intellectual flexibility across diverse domains, suggesting its centrality to expertise acquisition and lifelong learning.",
    "The socioeconomic ramifications of automation and algorithmic displacement extend beyond straightforward labor substitution, encompassing complex second-order effects on wage distribution, skills polarization, institutional adaptation, and the political economy of technological transition in advanced industrial societies.",
    "Differential equations, which establish relationships between functions and their derivatives, constitute the mathematical backbone of classical mechanics, electrodynamics, thermodynamics, and fluid dynamics, enabling scientists to model continuous change across virtually all physical phenomena.",
    "Postcolonial literary theory interrogates the lingering cultural, psychological, and political consequences of colonialism, examining how formerly colonized peoples negotiate questions of identity, representation, and agency within literary traditions that emerged from or were shaped by imperial power structures."
  ]
};

/* ============================================================
   2. ACHIEVEMENTS DEFINITIONS
   ============================================================ */

const ACHIEVEMENT_DEFS = [
  { id: 'first_test',    icon: '🎯', name: 'First Test',      desc: 'Complete your first typing test',            check: (s) => s.totalTests >= 1 },
  { id: 'wpm_30',        icon: '⚡', name: 'Warming Up',      desc: 'Reach 30 WPM',                               check: (s) => s.bestWpm >= 30 },
  { id: 'wpm_50',        icon: '🔥', name: 'Speed Demon',     desc: 'Reach 50 WPM',                               check: (s) => s.bestWpm >= 50 },
  { id: 'wpm_80',        icon: '🚀', name: 'Rocket Fingers',  desc: 'Reach 80 WPM',                               check: (s) => s.bestWpm >= 80 },
  { id: 'wpm_100',       icon: '👑', name: 'Century Club',    desc: 'Reach 100 WPM',                              check: (s) => s.bestWpm >= 100 },
  { id: 'accuracy_95',   icon: '🎯', name: 'Sharpshooter',   desc: 'Achieve 95%+ accuracy',                      check: (s) => s.bestAccuracy >= 95 },
  { id: 'accuracy_100',  icon: '💎', name: 'Perfectionist',   desc: 'Achieve 100% accuracy',                      check: (s) => s.bestAccuracy >= 100 },
  { id: 'tests_10',      icon: '📚', name: 'Dedicated',       desc: 'Complete 10 tests',                          check: (s) => s.totalTests >= 10 },
  { id: 'tests_50',      icon: '🏋️', name: 'Grinder',         desc: 'Complete 50 tests',                          check: (s) => s.totalTests >= 50 },
  { id: 'hard_mode',     icon: '💪', name: 'Hard Knocks',     desc: 'Complete a Hard difficulty test',            check: (s) => s.completedHard },
  { id: 'speed_120s',    icon: '⏱️', name: 'Marathon',        desc: 'Complete a 120-second test',                 check: (s) => s.completed120s },
  { id: 'no_mistakes',   icon: '🌟', name: 'Flawless',        desc: 'Complete a test with zero mistakes',         check: (s) => s.lastMistakes === 0 && s.totalTests >= 1 },
];

/* ============================================================
   3. APP STATE
   ============================================================ */

const State = {
  // Test settings
  difficulty: 'easy',
  timerDuration: 30,

  // Test runtime
  timeLeft: 30,
  timerInterval: null,
  testStarted: false,
  testFinished: false,
  currentParagraph: '',
  charIndex: 0,
  correctChars: 0,
  wrongChars: 0,
  mistakes: 0,
  totalTyped: 0,

  // Settings
  soundEnabled: true,
  theme: 'dark',
  fontSize: 18,
  highContrast: false,
};

/* ============================================================
   4. DOM REFERENCES
   ============================================================ */

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const DOM = {
  body:              document.body,
  html:              document.documentElement,

  // Tabs
  navBtns:           $$('.nav-btn'),
  tabContents:       $$('.tab-content'),

  // Controls
  difficultyPills:   $$('[data-type="difficulty"]'),
  timerPills:        $$('[data-type="timer"]'),

  // Stats
  wpmDisplay:        $('#wpmDisplay'),
  cpmDisplay:        $('#cpmDisplay'),
  accuracyDisplay:   $('#accuracyDisplay'),
  mistakesDisplay:   $('#mistakesDisplay'),
  timerDisplay:      $('#timerDisplay'),
  statsBar:          $('.stats-bar'),

  // Typing area
  typingCard:        $('#typingCard'),
  paragraph:         $('#paragraph'),
  typingInput:       $('#typingInput'),
  startHint:         $('#startHint'),
  timerRing:         $('#timerRing'),
  timerRingText:     $('#timerRingText'),

  // Action buttons
  resetBtn:          $('#resetBtn'),
  newTestBtn:        $('#newTestBtn'),

  // Result modal
  resultModal:       $('#resultModal'),
  resultEmoji:       $('#resultEmoji'),
  resultRating:      $('#resultRating'),
  finalWpm:          $('#finalWpm'),
  finalAccuracy:     $('#finalAccuracy'),
  finalChars:        $('#finalChars'),
  finalCorrect:      $('#finalCorrect'),
  finalWrong:        $('#finalWrong'),
  finalMistakes:     $('#finalMistakes'),
  finalCpm:          $('#finalCpm'),
  finalTime:         $('#finalTime'),
  newAchievement:    $('#newAchievement'),
  newAchievementIcon: $('#newAchievementIcon'),
  newAchievementName: $('#newAchievementName'),
  modalRestartBtn:   $('#modalRestartBtn'),
  modalLeaderboardBtn: $('#modalLeaderboardBtn'),

  // Leaderboard
  leaderboardBody:   $('#leaderboardBody'),
  leaderboardEmpty:  $('#leaderboardEmpty'),
  bestWpmDisplay:    $('#bestWpmDisplay'),
  bestAccuracyDisplay: $('#bestAccuracyDisplay'),
  totalTestsDisplay: $('#totalTestsDisplay'),
  avgWpmDisplay:     $('#avgWpmDisplay'),
  clearLeaderboardBtn: $('#clearLeaderboardBtn'),

  // Progress charts
  wpmChart:          $('#wpmChart'),
  accuracyChart:     $('#accuracyChart'),
  distributionChart: $('#distributionChart'),
  wpmChartEmpty:     $('#wpmChartEmpty'),
  accuracyChartEmpty: $('#accuracyChartEmpty'),
  distChartEmpty:    $('#distChartEmpty'),

  // Achievements
  achievementsGrid:  $('#achievementsGrid'),

  // Settings
  settingsBtn:       $('#settingsBtn'),
  settingsPanel:     $('#settingsPanel'),
  settingsOverlay:   $('#settingsOverlay'),
  closeSettingsBtn:  $('#closeSettingsBtn'),
  themeButtons:      $$('[data-theme]'),
  fontSizeSlider:    $('#fontSizeSlider'),
  fontSizeValue:     $('#fontSizeValue'),
  settingsTimerPills:     $$('[data-type="settings-timer"]'),
  settingsDifficultyPills: $$('[data-type="settings-difficulty"]'),
  soundSettingToggle: $('#soundSettingToggle'),
  highContrastToggle: $('#highContrastToggle'),
  resetSettingsBtn:  $('#resetSettingsBtn'),

  // Sound toggle in header
  soundToggle:       $('#soundToggle'),
  soundOnIcon:       $('#soundOnIcon'),
  soundOffIcon:      $('#soundOffIcon'),

  // Toast
  toastContainer:    $('#toastContainer'),
};

/* ============================================================
   5. LOCAL STORAGE HELPERS
   ============================================================ */

const Storage = {
  /** Get scores array from localStorage */
  getScores() {
    try {
      return JSON.parse(localStorage.getItem('typeforge_scores') || '[]');
    } catch { return []; }
  },

  /** Save scores array to localStorage */
  saveScores(scores) {
    try {
      localStorage.setItem('typeforge_scores', JSON.stringify(scores));
    } catch (e) { console.warn('Storage full:', e); }
  },

  /** Add a new score entry */
  addScore(entry) {
    const scores = this.getScores();
    scores.unshift(entry);
    const trimmed = scores.slice(0, 100); // Keep last 100
    this.saveScores(trimmed);
    return trimmed;
  },

  /** Clear all scores */
  clearScores() {
    localStorage.removeItem('typeforge_scores');
  },

  /** Get achievements object */
  getAchievements() {
    try {
      return JSON.parse(localStorage.getItem('typeforge_achievements') || '{}');
    } catch { return {}; }
  },

  /** Save achievements */
  saveAchievements(obj) {
    localStorage.setItem('typeforge_achievements', JSON.stringify(obj));
  },

  /** Get settings */
  getSettings() {
    try {
      return JSON.parse(localStorage.getItem('typeforge_settings') || '{}');
    } catch { return {}; }
  },

  /** Save settings */
  saveSettings(obj) {
    localStorage.setItem('typeforge_settings', JSON.stringify(obj));
  },
};

/* ============================================================
   6. SOUND ENGINE  (Web Audio API — no files needed)
   ============================================================ */

const Sound = {
  ctx: null,

  /** Lazily initialise AudioContext on first user gesture */
  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch { /* no audio support */ }
  },

  /** Play a simple tone */
  _play(freq, duration = 0.06, type = 'square', gain = 0.08) {
    if (!State.soundEnabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gainNode.gain.setValueAtTime(gain, this.ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
      osc.start(this.ctx.currentTime);
      osc.stop(this.ctx.currentTime + duration);
    } catch { /* ignore */ }
  },

  /** Correct keystroke: soft high click */
  correct() { this._play(880, 0.05, 'sine', 0.07); },

  /** Wrong keystroke: low buzz */
  wrong() { this._play(180, 0.08, 'sawtooth', 0.06); },

  /** Test finish: triumphant arpeggio */
  finish() {
    if (!State.soundEnabled || !this.ctx) return;
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => {
      setTimeout(() => this._play(freq, 0.15, 'sine', 0.1), i * 100);
    });
  },

  /** Achievement unlock: short fanfare */
  achievement() {
    if (!State.soundEnabled || !this.ctx) return;
    [1047, 1175, 1319].forEach((freq, i) => {
      setTimeout(() => this._play(freq, 0.12, 'sine', 0.09), i * 80);
    });
  },
};

/* ============================================================
   7. UTILITY FUNCTIONS
   ============================================================ */

/**
 * Show a toast notification
 * @param {string} message
 * @param {'info'|'success'|'error'} type
 * @param {number} duration ms
 */
function showToast(message, type = 'info', duration = 2500) {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toast.setAttribute('role', 'status');
  DOM.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hiding');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, duration);
}

/**
 * Pick a random item from an array, avoiding repeats
 */
let lastParagraphIndex = -1;
function getRandomParagraph(difficulty) {
  const pool = PARAGRAPHS[difficulty];
  let idx;
  do { idx = Math.floor(Math.random() * pool.length); }
  while (idx === lastParagraphIndex && pool.length > 1);
  lastParagraphIndex = idx;
  return pool[idx];
}

/**
 * Format a date as a short readable string
 */
function formatDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

/**
 * Calculate WPM
 * Standard: 1 word = 5 characters
 */
function calcWpm(correctChars, elapsedSeconds) {
  if (elapsedSeconds <= 0) return 0;
  return Math.round((correctChars / 5) / (elapsedSeconds / 60));
}

/**
 * Get performance rating based on WPM
 */
function getRating(wpm) {
  if (wpm >= 80)  return { emoji: '👑', label: 'Expert' };
  if (wpm >= 60)  return { emoji: '🚀', label: 'Advanced' };
  if (wpm >= 35)  return { emoji: '⚡', label: 'Intermediate' };
  return           { emoji: '🔥', label: 'Beginner' };
}

/* ============================================================
   8. PARAGRAPH RENDERING
   ============================================================ */

/**
 * Render the paragraph as individual letter <span> elements
 */
function renderParagraph(text) {
  DOM.paragraph.innerHTML = text
    .split('')
    .map((char, i) => {
      const cls = i === 0 ? 'letter current' : 'letter';
      // Escape HTML characters
      const display = char === ' ' ? '&nbsp;' : char.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
      return `<span class="${cls}" data-index="${i}">${display}</span>`;
    })
    .join('');
}

/**
 * Update letter highlighting based on current position
 */
function updateLetterHighlight() {
  const letters = DOM.paragraph.querySelectorAll('.letter');
  letters.forEach((el, i) => {
    el.classList.remove('correct', 'wrong', 'current');
    if (i < State.charIndex) {
      // Already typed
      // We reconstruct from state; classes set in handleTyping
    } else if (i === State.charIndex) {
      el.classList.add('current');
    }
  });
}

/* ============================================================
   9. TIMER
   ============================================================ */

const CIRCUMFERENCE = 2 * Math.PI * 54; // r=54 → 339.29

/**
 * Update the SVG timer ring progress
 */
function updateTimerRing(secondsLeft, totalSeconds) {
  const progress = secondsLeft / totalSeconds;
  const offset = CIRCUMFERENCE * (1 - progress);
  DOM.timerRing.style.strokeDashoffset = offset;
  DOM.timerRingText.textContent = secondsLeft;

  // Turn red in the last 5 seconds
  const isLow = secondsLeft <= 5;
  DOM.timerRing.classList.toggle('timer-low', isLow);
  DOM.statsBar.classList.toggle('timer-low', isLow);
}

/**
 * Start the countdown timer
 */
function startTimer() {
  if (State.timerInterval) return;
  Sound.init(); // Ensure audio context is ready

  State.timerInterval = setInterval(() => {
    State.timeLeft--;
    updateTimerRing(State.timeLeft, State.timerDuration);
    DOM.timerDisplay.textContent = State.timeLeft;

    // Update live stats every tick
    const elapsed = State.timerDuration - State.timeLeft;
    const wpm = calcWpm(State.correctChars, elapsed);
    const accuracy = State.totalTyped > 0
      ? Math.round((State.correctChars / State.totalTyped) * 100)
      : 100;
    const cpm = elapsed > 0 ? Math.round((State.correctChars / elapsed) * 60) : 0;

    DOM.wpmDisplay.textContent = wpm;
    DOM.cpmDisplay.textContent = cpm;
    DOM.accuracyDisplay.textContent = accuracy + '%';
    DOM.mistakesDisplay.textContent = State.mistakes;

    if (State.timeLeft <= 0) {
      finishTest();
    }
  }, 1000);
}

/**
 * Stop and clear the countdown timer
 */
function stopTimer() {
  if (State.timerInterval) {
    clearInterval(State.timerInterval);
    State.timerInterval = null;
  }
}

/* ============================================================
   10. TYPING HANDLER
   ============================================================ */

/**
 * Handle each keystroke in the typing input
 */
function handleTyping(e) {
  // Initialize audio on first interaction
  Sound.init();

  if (State.testFinished) return;

  const typedValue = DOM.typingInput.value;
  const currentChar = State.currentParagraph[State.charIndex];

  // Auto-start timer on first keystroke
  if (!State.testStarted && typedValue.length > 0) {
    State.testStarted = true;
    startTimer();
    DOM.startHint.classList.add('hidden');
    DOM.typingCard.classList.add('test-active');
  }

  if (!State.testStarted) return;

  const letters = DOM.paragraph.querySelectorAll('.letter');

  // Handle backspace — remove last typed character effect
  if (typedValue.length < State.charIndex) {
    // User deleted — move cursor back
    if (State.charIndex > 0) {
      const prevLetter = letters[State.charIndex - 1];
      // Was it wrong? Decrement counters
      if (prevLetter.classList.contains('wrong')) {
        State.wrongChars = Math.max(0, State.wrongChars - 1);
        State.totalTyped = Math.max(0, State.totalTyped - 1);
      } else if (prevLetter.classList.contains('correct')) {
        State.correctChars = Math.max(0, State.correctChars - 1);
        State.totalTyped = Math.max(0, State.totalTyped - 1);
      }

      prevLetter.classList.remove('correct', 'wrong', 'current');
      letters[State.charIndex].classList.remove('current');
      State.charIndex--;
      letters[State.charIndex].classList.add('current');
    }
    return;
  }

  // Get the most recently typed character
  const typedChar = typedValue[State.charIndex];
  if (typedChar === undefined) return;

  const letter = letters[State.charIndex];
  letter.classList.remove('current');

  if (typedChar === currentChar) {
    // Correct character
    letter.classList.add('correct');
    State.correctChars++;
    State.totalTyped++;
    Sound.correct();
  } else {
    // Wrong character
    letter.classList.add('wrong');
    State.wrongChars++;
    State.totalTyped++;
    State.mistakes++;
    Sound.wrong();
  }

  State.charIndex++;

  // Move cursor to next letter
  if (State.charIndex < letters.length) {
    letters[State.charIndex].classList.add('current');
    // Auto-scroll if needed
    letters[State.charIndex].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  } else {
    // Paragraph complete — finish test
    finishTest();
  }

  // Update mistake count in real time
  DOM.mistakesDisplay.textContent = State.mistakes;
}

/* ============================================================
   11. TEST LIFECYCLE
   ============================================================ */

/**
 * Initialize / reset the test with current settings
 */
function initTest() {
  stopTimer();

  // Reset state
  State.timeLeft      = State.timerDuration;
  State.testStarted   = false;
  State.testFinished  = false;
  State.charIndex     = 0;
  State.correctChars  = 0;
  State.wrongChars    = 0;
  State.mistakes      = 0;
  State.totalTyped    = 0;

  // Pick paragraph
  State.currentParagraph = getRandomParagraph(State.difficulty);
  renderParagraph(State.currentParagraph);

  // Reset UI
  DOM.typingInput.value = '';
  DOM.typingInput.disabled = false;
  DOM.typingInput.focus();

  DOM.wpmDisplay.textContent      = '0';
  DOM.cpmDisplay.textContent      = '0';
  DOM.accuracyDisplay.textContent = '100%';
  DOM.mistakesDisplay.textContent = '0';
  DOM.timerDisplay.textContent    = State.timerDuration;
  DOM.startHint.classList.remove('hidden');
  DOM.typingCard.classList.remove('test-active');
  DOM.statsBar.classList.remove('timer-low');

  // Reset timer ring
  DOM.timerRing.style.strokeDashoffset = '0';
  DOM.timerRingText.textContent = State.timerDuration;
  DOM.timerRing.classList.remove('timer-low');

  // Close modal if open
  DOM.resultModal.hidden = true;
  DOM.resultModal.removeAttribute('aria-hidden');
}

/**
 * Finish the test, calculate final stats, save, show results
 */
function finishTest() {
  if (State.testFinished) return;
  State.testFinished = true;
  stopTimer();

  DOM.typingInput.disabled = true;
  DOM.typingCard.classList.remove('test-active');
  Sound.finish();

  // Calculate final stats
  const elapsed = State.timerDuration - State.timeLeft;
  const wpm = calcWpm(State.correctChars, elapsed > 0 ? elapsed : State.timerDuration);
  const accuracy = State.totalTyped > 0
    ? Math.round((State.correctChars / State.totalTyped) * 100)
    : 100;
  const cpm = elapsed > 0 ? Math.round((State.correctChars / elapsed) * 60) : 0;

  // Update final stat displays
  DOM.wpmDisplay.textContent      = wpm;
  DOM.cpmDisplay.textContent      = cpm;
  DOM.accuracyDisplay.textContent = accuracy + '%';
  DOM.mistakesDisplay.textContent = State.mistakes;

  // Build score entry
  const entry = {
    wpm,
    accuracy,
    mistakes:   State.mistakes,
    correct:    State.correctChars,
    wrong:      State.wrongChars,
    totalChars: State.totalTyped,
    cpm,
    difficulty: State.difficulty,
    duration:   State.timerDuration,
    elapsed,
    date:       new Date().toISOString(),
  };

  // Save to leaderboard
  Storage.addScore(entry);

  // Check achievements
  const newBadge = checkAchievements(entry);

  // Show result modal
  showResultModal(entry, newBadge);

  // Refresh leaderboard/progress data in background
  renderLeaderboard();
  renderCharts();
}

/* ============================================================
   12. RESULT MODAL
   ============================================================ */

/**
 * Populate and display the result modal
 */
function showResultModal(entry, newBadge) {
  const rating = getRating(entry.wpm);

  DOM.resultEmoji.textContent        = rating.emoji;
  DOM.resultRating.textContent       = rating.label;
  DOM.finalWpm.textContent           = entry.wpm;
  DOM.finalAccuracy.textContent      = entry.accuracy + '%';
  DOM.finalChars.textContent         = entry.totalChars;
  DOM.finalCorrect.textContent       = entry.correct;
  DOM.finalWrong.textContent         = entry.wrong;
  DOM.finalMistakes.textContent      = entry.mistakes;
  DOM.finalCpm.textContent           = entry.cpm;
  DOM.finalTime.textContent          = entry.elapsed + 's';

  // New achievement notification
  if (newBadge) {
    DOM.newAchievementIcon.textContent = newBadge.icon;
    DOM.newAchievementName.textContent = newBadge.name;
    DOM.newAchievement.hidden = false;
    Sound.achievement();
  } else {
    DOM.newAchievement.hidden = true;
  }

  DOM.resultModal.hidden = false;
  DOM.resultModal.setAttribute('aria-hidden', 'false');
  DOM.modalRestartBtn.focus();
}

/* ============================================================
   13. LEADERBOARD
   ============================================================ */

/**
 * Render the leaderboard table from localStorage scores
 */
function renderLeaderboard() {
  const scores = Storage.getScores();

  if (scores.length === 0) {
    DOM.leaderboardBody.innerHTML = '';
    DOM.leaderboardEmpty.classList.add('visible');
    DOM.bestWpmDisplay.textContent      = '—';
    DOM.bestAccuracyDisplay.textContent = '—';
    DOM.totalTestsDisplay.textContent   = '0';
    DOM.avgWpmDisplay.textContent       = '—';
    return;
  }

  DOM.leaderboardEmpty.classList.remove('visible');

  // Summary stats
  const bestWpm      = Math.max(...scores.map(s => s.wpm));
  const bestAccuracy = Math.max(...scores.map(s => s.accuracy));
  const avgWpm       = Math.round(scores.reduce((a, s) => a + s.wpm, 0) / scores.length);

  DOM.bestWpmDisplay.textContent      = bestWpm;
  DOM.bestAccuracyDisplay.textContent = bestAccuracy + '%';
  DOM.totalTestsDisplay.textContent   = scores.length;
  DOM.avgWpmDisplay.textContent       = avgWpm;

  // Sort by WPM for ranking
  const sorted = [...scores].sort((a, b) => b.wpm - a.wpm);

  DOM.leaderboardBody.innerHTML = sorted.slice(0, 50).map((score, i) => {
    const rankClass = i < 3 ? `rank-${i + 1}` : '';
    const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : (i + 1);
    return `
      <tr class="${rankClass}">
        <td>${medal}</td>
        <td class="wpm-col">${score.wpm}</td>
        <td>${score.accuracy}%</td>
        <td>${score.mistakes}</td>
        <td><span class="difficulty-badge ${score.difficulty}">${score.difficulty}</span></td>
        <td>${score.duration}s</td>
        <td>${formatDate(score.date)}</td>
      </tr>
    `;
  }).join('');
}

/* ============================================================
   14. PROGRESS CHARTS (Canvas — no libraries)
   ============================================================ */

/**
 * Draw a line chart on a canvas element
 * @param {HTMLCanvasElement} canvas
 * @param {number[]} data
 * @param {string} color accent color
 * @param {string} label  Y-axis label
 */
function drawLineChart(canvas, data, color, label) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  const W = rect.width;
  const H = rect.height;

  canvas.width  = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width  = W + 'px';
  canvas.style.height = H + 'px';
  ctx.scale(dpr, dpr);

  const PAD = { top: 20, right: 20, bottom: 30, left: 45 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top  - PAD.bottom;

  // Background
  ctx.clearRect(0, 0, W, H);

  const min   = Math.min(...data);
  const max   = Math.max(...data);
  const range = max - min || 1;

  // Compute CSS variable colors
  const style  = getComputedStyle(document.documentElement);
  const textMuted   = style.getPropertyValue('--text-muted').trim()   || '#5a5a7a';
  const glassLine   = style.getPropertyValue('--glass-border').trim() || 'rgba(255,255,255,0.10)';

  // Grid lines
  const gridCount = 4;
  ctx.strokeStyle = glassLine;
  ctx.lineWidth = 1;
  for (let i = 0; i <= gridCount; i++) {
    const y = PAD.top + (innerH / gridCount) * i;
    ctx.beginPath();
    ctx.moveTo(PAD.left, y);
    ctx.lineTo(PAD.left + innerW, y);
    ctx.stroke();

    // Y labels
    const val = Math.round(max - (range / gridCount) * i);
    ctx.fillStyle = textMuted;
    ctx.font = `${11 * dpr / dpr}px JetBrains Mono, monospace`;
    ctx.textAlign = 'right';
    ctx.fillText(val, PAD.left - 6, y + 4);
  }

  if (data.length < 2) return;

  const getX = (i) => PAD.left + (i / (data.length - 1)) * innerW;
  const getY = (v) => PAD.top  + innerH - ((v - min) / range) * innerH;

  // Area gradient fill
  const grad = ctx.createLinearGradient(0, PAD.top, 0, PAD.top + innerH);
  grad.addColorStop(0,   color + '55');
  grad.addColorStop(1,   color + '00');

  ctx.beginPath();
  ctx.moveTo(getX(0), getY(data[0]));
  data.forEach((v, i) => {
    if (i === 0) return;
    // Smooth curve using cardinal spline
    const x0 = getX(i - 1), y0 = getY(data[i - 1]);
    const x1 = getX(i),     y1 = getY(v);
    const cpx = (x0 + x1) / 2;
    ctx.bezierCurveTo(cpx, y0, cpx, y1, x1, y1);
  });
  ctx.lineTo(getX(data.length - 1), PAD.top + innerH);
  ctx.lineTo(getX(0), PAD.top + innerH);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Line
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.moveTo(getX(0), getY(data[0]));
  data.forEach((v, i) => {
    if (i === 0) return;
    const x0 = getX(i - 1), y0 = getY(data[i - 1]);
    const x1 = getX(i),     y1 = getY(v);
    const cpx = (x0 + x1) / 2;
    ctx.bezierCurveTo(cpx, y0, cpx, y1, x1, y1);
  });
  ctx.stroke();

  // Dots
  data.forEach((v, i) => {
    ctx.beginPath();
    ctx.arc(getX(i), getY(v), 3.5, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = getComputedStyle(document.body).getPropertyValue('--bg') || '#0d0d14';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // X axis labels (first, middle, last)
  ctx.fillStyle = textMuted;
  ctx.font = `10px JetBrains Mono, monospace`;
  ctx.textAlign = 'center';
  const labelIndices = [0, Math.floor(data.length / 2), data.length - 1];
  labelIndices.forEach(i => {
    if (i < data.length) {
      ctx.fillText(`#${i + 1}`, getX(i), H - 8);
    }
  });
}

/**
 * Draw a bar chart for WPM distribution
 * @param {HTMLCanvasElement} canvas
 * @param {number[]} allWpms
 */
function drawDistributionChart(canvas, allWpms) {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  const W = rect.width;
  const H = rect.height;

  canvas.width  = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width  = W + 'px';
  canvas.style.height = H + 'px';
  ctx.scale(dpr, dpr);

  const PAD = { top: 20, right: 20, bottom: 40, left: 50 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top  - PAD.bottom;

  ctx.clearRect(0, 0, W, H);

  const style     = getComputedStyle(document.documentElement);
  const accent    = style.getPropertyValue('--accent').trim()        || '#7c6aff';
  const textMuted = style.getPropertyValue('--text-muted').trim()    || '#5a5a7a';
  const glassLine = style.getPropertyValue('--glass-border').trim()  || 'rgba(255,255,255,0.10)';

  // Bucket: 0-19, 20-39, 40-59, 60-79, 80-99, 100+
  const buckets = [0, 0, 0, 0, 0, 0];
  const labels  = ['0–19', '20–39', '40–59', '60–79', '80–99', '100+'];
  allWpms.forEach(w => {
    const i = Math.min(Math.floor(w / 20), 5);
    buckets[i]++;
  });

  const maxCount = Math.max(...buckets, 1);
  const barW     = (innerW / buckets.length) * 0.65;
  const gap      = (innerW / buckets.length) * 0.35;

  // Grid
  ctx.strokeStyle = glassLine;
  ctx.lineWidth   = 1;
  for (let i = 0; i <= 4; i++) {
    const y = PAD.top + (innerH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(PAD.left, y);
    ctx.lineTo(PAD.left + innerW, y);
    ctx.stroke();
    ctx.fillStyle   = textMuted;
    ctx.font        = '10px JetBrains Mono, monospace';
    ctx.textAlign   = 'right';
    ctx.fillText(Math.round(maxCount - (maxCount / 4) * i), PAD.left - 6, y + 4);
  }

  // Bars
  buckets.forEach((count, i) => {
    const x    = PAD.left + (innerW / buckets.length) * i + gap / 2;
    const barH = (count / maxCount) * innerH;
    const y    = PAD.top + innerH - barH;

    // Gradient fill
    const grad = ctx.createLinearGradient(0, y, 0, PAD.top + innerH);
    grad.addColorStop(0, accent);
    grad.addColorStop(1, accent + '55');
    ctx.fillStyle = grad;

    // Rounded top
    const r = Math.min(4, barW / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + barW - r, y);
    ctx.quadraticCurveTo(x + barW, y, x + barW, y + r);
    ctx.lineTo(x + barW, PAD.top + innerH);
    ctx.lineTo(x, PAD.top + innerH);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.fill();

    // Count label above bar
    if (count > 0) {
      ctx.fillStyle   = accent;
      ctx.font        = '10px JetBrains Mono, monospace';
      ctx.textAlign   = 'center';
      ctx.fillText(count, x + barW / 2, y - 5);
    }

    // X labels
    ctx.fillStyle = textMuted;
    ctx.font      = '9px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(labels[i], x + barW / 2, PAD.top + innerH + 18);
  });

  // X axis title
  ctx.fillStyle = textMuted;
  ctx.font = '10px Space Grotesk, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('WPM Range', PAD.left + innerW / 2, H - 6);
}

/**
 * Render all progress charts
 */
function renderCharts() {
  const scores = Storage.getScores();

  if (scores.length < 2) {
    DOM.wpmChart.style.display      = 'none';
    DOM.accuracyChart.style.display = 'none';
    DOM.wpmChartEmpty.style.display      = 'flex';
    DOM.accuracyChartEmpty.style.display = 'flex';
  } else {
    DOM.wpmChart.style.display      = 'block';
    DOM.accuracyChart.style.display = 'block';
    DOM.wpmChartEmpty.style.display      = 'none';
    DOM.accuracyChartEmpty.style.display = 'none';

    // Most recent 20 scores (chronological order)
    const recent = scores.slice(0, 20).reverse();
    const wpmData      = recent.map(s => s.wpm);
    const accuracyData = recent.map(s => s.accuracy);

    const style = getComputedStyle(document.documentElement);
    const accent  = style.getPropertyValue('--accent').trim() || '#7c6aff';
    const correct = style.getPropertyValue('--correct').trim() || '#00e5a0';

    // Give canvas time to get correct size
    requestAnimationFrame(() => {
      drawLineChart(DOM.wpmChart, wpmData, accent, 'WPM');
      drawLineChart(DOM.accuracyChart, accuracyData, correct, 'Accuracy');
    });
  }

  if (scores.length === 0) {
    DOM.distributionChart.style.display = 'none';
    DOM.distChartEmpty.style.display    = 'flex';
  } else {
    DOM.distributionChart.style.display = 'block';
    DOM.distChartEmpty.style.display    = 'none';
    const allWpms = scores.map(s => s.wpm);
    requestAnimationFrame(() => drawDistributionChart(DOM.distributionChart, allWpms));
  }
}

/* ============================================================
   15. ACHIEVEMENTS
   ============================================================ */

/**
 * Check and unlock new achievements based on the latest score
 * @param {object} entry — the just-completed score entry
 * @returns {object|null} the first newly unlocked achievement definition, or null
 */
function checkAchievements(entry) {
  const unlocked  = Storage.getAchievements();
  const scores    = Storage.getScores();

  // Build aggregate stats for checks
  const stats = {
    totalTests:    scores.length,
    bestWpm:       Math.max(...scores.map(s => s.wpm), 0),
    bestAccuracy:  Math.max(...scores.map(s => s.accuracy), 0),
    lastMistakes:  entry.mistakes,
    completedHard: scores.some(s => s.difficulty === 'hard'),
    completed120s: scores.some(s => s.duration === 120),
  };

  let firstNew = null;

  ACHIEVEMENT_DEFS.forEach(def => {
    if (!unlocked[def.id] && def.check(stats)) {
      unlocked[def.id] = new Date().toISOString();
      if (!firstNew) firstNew = def;
    }
  });

  Storage.saveAchievements(unlocked);
  renderAchievements();

  return firstNew;
}

/**
 * Render the achievements grid
 */
function renderAchievements() {
  const unlocked = Storage.getAchievements();

  DOM.achievementsGrid.innerHTML = ACHIEVEMENT_DEFS.map(def => {
    const isUnlocked = !!unlocked[def.id];
    const date = isUnlocked ? formatDate(unlocked[def.id]) : '';
    return `
      <div class="achievement-card ${isUnlocked ? 'unlocked' : 'locked'}" role="listitem"
           aria-label="${def.name}: ${isUnlocked ? 'Unlocked on ' + date : 'Locked'}">
        <span class="achievement-icon">${def.icon}</span>
        <p class="achievement-name">${def.name}</p>
        <p class="achievement-desc">${isUnlocked ? '✓ ' + date : def.desc}</p>
        ${isUnlocked ? '<span class="achievement-unlocked-badge">Unlocked</span>' : ''}
      </div>
    `;
  }).join('');
}

/* ============================================================
   16. SETTINGS
   ============================================================ */

/**
 * Apply a theme to the document
 */
function applyTheme(theme) {
  DOM.html.setAttribute('data-theme', theme);
  State.theme = theme;

  // Update theme buttons in settings
  $$('[data-theme]').forEach(btn => {
    if (btn.dataset.theme === theme) {
      btn.classList.add('active');
      btn.setAttribute('aria-checked', 'true');
    } else {
      btn.classList.remove('active');
      btn.setAttribute('aria-checked', 'false');
    }
  });

  // Redraw charts with new colors
  renderCharts();
}

/**
 * Apply font size to paragraph
 */
function applyFontSize(size) {
  State.fontSize = size;
  DOM.paragraph.style.fontSize = size + 'px';
  if (DOM.fontSizeValue) DOM.fontSizeValue.textContent = size + 'px';
  if (DOM.fontSizeSlider) {
    DOM.fontSizeSlider.value = size;
    DOM.fontSizeSlider.setAttribute('aria-valuenow', size);
    DOM.fontSizeSlider.setAttribute('aria-valuetext', size + ' pixels');
  }
}

/**
 * Open settings panel
 */
function openSettings() {
  DOM.settingsPanel.classList.add('open');
  DOM.settingsOverlay.classList.add('visible');
  DOM.settingsPanel.setAttribute('aria-hidden', 'false');
  DOM.closeSettingsBtn.focus();
}

/**
 * Close settings panel
 */
function closeSettings() {
  DOM.settingsPanel.classList.remove('open');
  DOM.settingsOverlay.classList.remove('visible');
  DOM.settingsPanel.setAttribute('aria-hidden', 'true');
  DOM.settingsBtn.focus();
}

/**
 * Load persisted settings and apply them
 */
function loadSettings() {
  const saved = Storage.getSettings();

  applyTheme(saved.theme || 'dark');
  applyFontSize(saved.fontSize || 18);

  // Timer
  const timerVal = saved.timerDuration || 30;
  State.timerDuration = timerVal;
  State.timeLeft      = timerVal;
  setActivePill(DOM.timerPills, String(timerVal));
  setActivePill(DOM.settingsTimerPills, String(timerVal));

  // Difficulty
  const diff = saved.difficulty || 'easy';
  State.difficulty = diff;
  setActivePill(DOM.difficultyPills, diff);
  setActivePill(DOM.settingsDifficultyPills, diff);

  // Sound
  const sound = saved.soundEnabled !== undefined ? saved.soundEnabled : true;
  State.soundEnabled = sound;
  if (DOM.soundSettingToggle) DOM.soundSettingToggle.checked = sound;
  updateSoundIcon(sound);

  // High contrast
  const hc = saved.highContrast || false;
  State.highContrast = hc;
  if (DOM.highContrastToggle) DOM.highContrastToggle.checked = hc;
  DOM.html.setAttribute('data-high-contrast', hc);
}

/**
 * Save current settings to localStorage
 */
function persistSettings() {
  Storage.saveSettings({
    theme:         State.theme,
    fontSize:      State.fontSize,
    timerDuration: State.timerDuration,
    difficulty:    State.difficulty,
    soundEnabled:  State.soundEnabled,
    highContrast:  State.highContrast,
  });
}

/**
 * Set a group of pill buttons to have one active
 */
function setActivePill(pills, value) {
  pills.forEach(p => {
    const isActive = p.dataset.value === value;
    p.classList.toggle('active', isActive);
    p.setAttribute('aria-checked', isActive ? 'true' : 'false');
  });
}

/**
 * Update the sound icon in the header
 */
function updateSoundIcon(enabled) {
  if (DOM.soundOnIcon)  DOM.soundOnIcon.style.display  = enabled ? '' : 'none';
  if (DOM.soundOffIcon) DOM.soundOffIcon.style.display = enabled ? 'none' : '';
  DOM.soundToggle.setAttribute('aria-label', enabled ? 'Mute sound' : 'Unmute sound');
}

/* ============================================================
   17. TAB NAVIGATION
   ============================================================ */

/**
 * Switch the visible tab
 */
function switchTab(tabId) {
  DOM.navBtns.forEach(btn => {
    const isActive = btn.dataset.tab === tabId;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-current', isActive ? 'page' : 'false');
  });

  DOM.tabContents.forEach(content => {
    const isActive = content.id === `tab-${tabId}`;
    content.classList.toggle('active', isActive);
    content.hidden = !isActive;
  });

  // Lazy-load data for certain tabs
  if (tabId === 'leaderboard') renderLeaderboard();
  if (tabId === 'progress')    renderCharts();
  if (tabId === 'achievements') renderAchievements();
}

/* ============================================================
   18. KEYBOARD SHORTCUTS
   ============================================================ */

function handleKeyboardShortcuts(e) {
  // Ctrl+R — Restart
  if (e.ctrlKey && e.key === 'r') {
    e.preventDefault();
    initTest();
    showToast('Test restarted', 'info');
    return;
  }

  // Esc — Reset
  if (e.key === 'Escape') {
    if (DOM.settingsPanel.classList.contains('open')) {
      closeSettings();
      return;
    }
    if (!DOM.resultModal.hidden) {
      DOM.resultModal.hidden = true;
      return;
    }
    initTest();
    return;
  }

  // Enter — Start again (when modal is open)
  if (e.key === 'Enter' && !DOM.resultModal.hidden) {
    e.preventDefault();
    DOM.resultModal.hidden = true;
    initTest();
    return;
  }
}

/* ============================================================
   19. EVENT LISTENERS
   ============================================================ */

function bindEvents() {

  // ── Tab navigation
  DOM.navBtns.forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // ── Difficulty pills
  DOM.difficultyPills.forEach(pill => {
    pill.addEventListener('click', () => {
      State.difficulty = pill.dataset.value;
      setActivePill(DOM.difficultyPills, pill.dataset.value);
      setActivePill(DOM.settingsDifficultyPills, pill.dataset.value);
      persistSettings();
      initTest();
    });
  });

  // ── Timer pills
  DOM.timerPills.forEach(pill => {
    pill.addEventListener('click', () => {
      State.timerDuration = parseInt(pill.dataset.value, 10);
      State.timeLeft      = State.timerDuration;
      setActivePill(DOM.timerPills, pill.dataset.value);
      setActivePill(DOM.settingsTimerPills, pill.dataset.value);
      persistSettings();
      initTest();
    });
  });

  // ── Typing input
  DOM.typingInput.addEventListener('input', handleTyping);

  // ── Focus the input when clicking anywhere on the typing card
  DOM.typingCard.addEventListener('click', () => {
    if (!State.testFinished) {
      DOM.typingInput.focus();
      DOM.typingCard.classList.add('focused');
    }
  });

  DOM.typingInput.addEventListener('focus', () => {
    DOM.typingCard.classList.add('focused');
  });

  DOM.typingInput.addEventListener('blur', () => {
    DOM.typingCard.classList.remove('focused');
  });

  // ── Reset & New Test
  DOM.resetBtn.addEventListener('click', () => {
    initTest();
    showToast('Test reset', 'info');
  });

  DOM.newTestBtn.addEventListener('click', () => {
    initTest();
  });

  // ── Modal buttons
  DOM.modalRestartBtn.addEventListener('click', () => {
    DOM.resultModal.hidden = true;
    initTest();
  });

  DOM.modalLeaderboardBtn.addEventListener('click', () => {
    DOM.resultModal.hidden = true;
    switchTab('leaderboard');
  });

  // ── Leaderboard clear
  DOM.clearLeaderboardBtn.addEventListener('click', () => {
    if (confirm('Clear all saved scores? This cannot be undone.')) {
      Storage.clearScores();
      renderLeaderboard();
      showToast('Scores cleared', 'info');
    }
  });

  // ── Sound toggle (header button)
  DOM.soundToggle.addEventListener('click', () => {
    State.soundEnabled = !State.soundEnabled;
    Sound.init();
    updateSoundIcon(State.soundEnabled);
    if (DOM.soundSettingToggle) DOM.soundSettingToggle.checked = State.soundEnabled;
    persistSettings();
    showToast(State.soundEnabled ? 'Sound on' : 'Sound off', 'info');
  });

  // ── Settings open/close
  DOM.settingsBtn.addEventListener('click', openSettings);
  DOM.closeSettingsBtn.addEventListener('click', closeSettings);
  DOM.settingsOverlay.addEventListener('click', closeSettings);

  // ── Theme buttons (in settings)
  $$('[data-theme]').forEach(btn => {
    if (btn.closest('.settings-panel')) {
      btn.addEventListener('click', () => {
        applyTheme(btn.dataset.theme);
        persistSettings();
        showToast(`Theme: ${btn.dataset.theme}`, 'info');
      });
    }
  });

  // ── Font size slider
  if (DOM.fontSizeSlider) {
    DOM.fontSizeSlider.addEventListener('input', () => {
      applyFontSize(parseInt(DOM.fontSizeSlider.value, 10));
      persistSettings();
    });
  }

  // ── Settings timer pills
  DOM.settingsTimerPills.forEach(pill => {
    pill.addEventListener('click', () => {
      State.timerDuration = parseInt(pill.dataset.value, 10);
      State.timeLeft      = State.timerDuration;
      setActivePill(DOM.settingsTimerPills, pill.dataset.value);
      setActivePill(DOM.timerPills, pill.dataset.value);
      persistSettings();
      initTest();
    });
  });

  // ── Settings difficulty pills
  DOM.settingsDifficultyPills.forEach(pill => {
    pill.addEventListener('click', () => {
      State.difficulty = pill.dataset.value;
      setActivePill(DOM.settingsDifficultyPills, pill.dataset.value);
      setActivePill(DOM.difficultyPills, pill.dataset.value);
      persistSettings();
      initTest();
    });
  });

  // ── Sound setting toggle
  if (DOM.soundSettingToggle) {
    DOM.soundSettingToggle.addEventListener('change', () => {
      State.soundEnabled = DOM.soundSettingToggle.checked;
      const label = DOM.soundSettingToggle.parentElement.querySelector('.toggle-text');
      if (label) label.textContent = State.soundEnabled ? 'Enabled' : 'Disabled';
      updateSoundIcon(State.soundEnabled);
      persistSettings();
    });
  }

  // ── High contrast toggle
  if (DOM.highContrastToggle) {
    DOM.highContrastToggle.addEventListener('change', () => {
      State.highContrast = DOM.highContrastToggle.checked;
      const label = DOM.highContrastToggle.parentElement.querySelector('.toggle-text');
      if (label) label.textContent = State.highContrast ? 'Enabled' : 'Disabled';
      DOM.html.setAttribute('data-high-contrast', State.highContrast);
      persistSettings();
    });
  }

  // ── Reset settings
  if (DOM.resetSettingsBtn) {
    DOM.resetSettingsBtn.addEventListener('click', () => {
      Storage.saveSettings({});
      loadSettings();
      initTest();
      showToast('Settings reset to defaults', 'info');
    });
  }

  // ── Keyboard shortcuts
  document.addEventListener('keydown', handleKeyboardShortcuts);

  // ── Resize: redraw charts
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const activeTab = [...DOM.tabContents].find(t => t.classList.contains('active'));
      if (activeTab && activeTab.id === 'tab-progress') renderCharts();
    }, 200);
  });

  // ── Prevent context menu on typing area (improves UX on mobile)
  DOM.typingCard.addEventListener('contextmenu', e => e.preventDefault());

  // ── Prevent default paste (stops cheating)
  DOM.typingInput.addEventListener('paste', e => e.preventDefault());

  // ── Mobile: prevent zoom on double-tap
  let lastTap = 0;
  DOM.typingCard.addEventListener('touchend', e => {
    const now = Date.now();
    if (now - lastTap < 300) e.preventDefault();
    lastTap = now;
  });
}

/* ============================================================
   20. MOBILE NAV (inject a bottom nav for mobile)
   ============================================================ */

function buildMobileNav() {
  const mobileNav = document.createElement('nav');
  mobileNav.className = 'mobile-nav';
  mobileNav.setAttribute('aria-label', 'Mobile navigation');
  mobileNav.innerHTML = `
    <button class="mobile-nav-btn active" data-tab="test"         aria-label="Test">⌨️ <span>Test</span></button>
    <button class="mobile-nav-btn"        data-tab="leaderboard"  aria-label="Leaderboard">🏆 <span>Board</span></button>
    <button class="mobile-nav-btn"        data-tab="progress"     aria-label="Progress">📈 <span>Progress</span></button>
    <button class="mobile-nav-btn"        data-tab="achievements" aria-label="Achievements">🏅 <span>Badges</span></button>
  `;

  document.body.appendChild(mobileNav);

  // Style injection for mobile nav
  const style = document.createElement('style');
  style.textContent = `
    .mobile-nav {
      display: none;
      position: fixed;
      bottom: 0; left: 0; right: 0;
      height: 60px;
      background: var(--glass-bg);
      border-top: 1px solid var(--glass-border);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      z-index: 100;
      grid-template-columns: repeat(4, 1fr);
    }
    .mobile-nav-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      font-size: 0.6rem;
      color: var(--text-muted);
      font-family: var(--font-sans);
      font-weight: 500;
      transition: color 150ms ease;
    }
    .mobile-nav-btn span { font-size: 0.58rem; }
    .mobile-nav-btn.active { color: var(--accent); }
    @media (max-width: 640px) {
      .mobile-nav { display: grid; }
      .main { padding-bottom: 80px; }
    }
  `;
  document.head.appendChild(style);

  // Bind mobile nav
  mobileNav.querySelectorAll('.mobile-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      mobileNav.querySelectorAll('.mobile-nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      switchTab(btn.dataset.tab);
    });
  });

  // Keep mobile nav in sync with desktop nav
  DOM.navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      mobileNav.querySelectorAll('.mobile-nav-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.tab === btn.dataset.tab);
      });
    });
  });
}

/* ============================================================
   21. WELCOME ANIMATION (first load)
   ============================================================ */

function runWelcomeSequence() {
  const scores = Storage.getScores();
  const isFirstVisit = scores.length === 0 && !localStorage.getItem('typeforge_visited');

  if (isFirstVisit) {
    localStorage.setItem('typeforge_visited', '1');
    setTimeout(() => {
      showToast('👋 Welcome to TypeForge! Click the text to start.', 'info', 4000);
    }, 800);
  }
}

/* ============================================================
   22. INITIALISE APPLICATION
   ============================================================ */

function init() {
  // Load persisted settings (theme, sound, etc.)
  loadSettings();

  // Set initial timer ring dash array
  DOM.timerRing.style.strokeDasharray = CIRCUMFERENCE;
  DOM.timerRing.style.strokeDashoffset = '0';

  // Build the paragraph for the initial test
  initTest();

  // Bind all event listeners
  bindEvents();

  // Build mobile navigation
  buildMobileNav();

  // Render achievements
  renderAchievements();

  // First-visit toast
  runWelcomeSequence();

  // Focus the typing input on desktop
  if (window.innerWidth > 640) {
    DOM.typingInput.focus();
  }
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
