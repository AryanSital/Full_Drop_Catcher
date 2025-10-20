/* ==========================================================
   DROP CATCHER – charity: water  (Restored Full Version)
   All features restored + Sound for drops & coins only
   ========================================================== */

// ------------------------------
// Sound System (Background Music Only)
// ------------------------------
class SoundEffect {
  constructor() {
    this.audioContext = null;
    this.enabled = true;
    this.musicGain = null;
    this.musicInterval = null;
    this.isPlaying = false;
  }

  init() {
    if (this.audioContext) return;
    
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      console.log("🔊 Audio initialized");
    } catch (e) {
      console.log("❌ Audio not supported");
      this.enabled = false;
    }
  }

  resume() {
    if (!this.audioContext) this.init();
    
    if (this.audioContext && this.audioContext.state === 'suspended') {
      this.audioContext.resume().then(() => {
        console.log("🔊 Audio context resumed");
      });
    }
  }

  startBackgroundMusic() {
    if (!this.enabled || this.isPlaying) return;
    
    this.init();
    this.resume();
    
    if (!this.audioContext) return;
    
    this.isPlaying = true;
    console.log("🎵 Starting background music - Morning Light inspired");
    
    // Create master gain
    this.musicGain = this.audioContext.createGain();
    this.musicGain.gain.value = 0.5; // 50% volume
    this.musicGain.connect(this.audioContext.destination);
    
    // Warm, morning-light inspired chord progression
    // Key: A minor (peaceful, contemplative)
    const chordProgression = [
      // Am chord
      { melody: 440.00, harmony1: 523.25, harmony2: 329.63, bass: 220.00, duration: 3.0 }, // A4, C5, E4, A3
      // F chord  
      { melody: 523.25, harmony1: 440.00, harmony2: 349.23, bass: 174.61, duration: 3.0 }, // C5, A4, F4, F3
      // C chord
      { melody: 523.25, harmony1: 659.25, harmony2: 392.00, bass: 130.81, duration: 3.0 }, // C5, E5, G4, C3
      // G chord
      { melody: 493.88, harmony1: 587.33, harmony2: 392.00, bass: 196.00, duration: 3.0 }, // B4, D5, G4, G3
    ];
    
    let chordIndex = 0;
    
    // Continuous pad layer
    const playPad = () => {
      if (!this.isPlaying || !this.audioContext) return;
      
      const chord = chordProgression[chordIndex];
      const now = this.audioContext.currentTime;
      
      // Bass note - deep foundation
      const bass = this.audioContext.createOscillator();
      const bassGain = this.audioContext.createGain();
      bass.type = 'sine';
      bass.frequency.value = chord.bass;
      bassGain.gain.setValueAtTime(0, now);
      bassGain.gain.linearRampToValueAtTime(0.12, now + 0.5);
      bassGain.gain.setValueAtTime(0.12, now + chord.duration - 0.5);
      bassGain.gain.linearRampToValueAtTime(0, now + chord.duration);
      bass.connect(bassGain);
      bassGain.connect(this.musicGain);
      bass.start(now);
      bass.stop(now + chord.duration);
      
      // Harmony 1 - warm pad
      const harm1 = this.audioContext.createOscillator();
      const harm1Gain = this.audioContext.createGain();
      harm1.type = 'triangle';
      harm1.frequency.value = chord.harmony1;
      harm1Gain.gain.setValueAtTime(0, now);
      harm1Gain.gain.linearRampToValueAtTime(0.10, now + 0.8);
      harm1Gain.gain.setValueAtTime(0.10, now + chord.duration - 0.8);
      harm1Gain.gain.linearRampToValueAtTime(0, now + chord.duration);
      harm1.connect(harm1Gain);
      harm1Gain.connect(this.musicGain);
      harm1.start(now);
      harm1.stop(now + chord.duration);
      
      // Harmony 2 - middle layer
      const harm2 = this.audioContext.createOscillator();
      const harm2Gain = this.audioContext.createGain();
      harm2.type = 'sine';
      harm2.frequency.value = chord.harmony2;
      harm2Gain.gain.setValueAtTime(0, now);
      harm2Gain.gain.linearRampToValueAtTime(0.08, now + 1.0);
      harm2Gain.gain.setValueAtTime(0.08, now + chord.duration - 1.0);
      harm2Gain.gain.linearRampToValueAtTime(0, now + chord.duration);
      harm2.connect(harm2Gain);
      harm2Gain.connect(this.musicGain);
      harm2.start(now);
      harm2.stop(now + chord.duration);
      
      // Melody - gentle, flowing
      const melody = this.audioContext.createOscillator();
      const melGain = this.audioContext.createGain();
      melody.type = 'triangle';
      melody.frequency.value = chord.melody;
      melGain.gain.setValueAtTime(0, now + 0.3);
      melGain.gain.linearRampToValueAtTime(0.15, now + 1.0);
      melGain.gain.exponentialRampToValueAtTime(0.01, now + chord.duration);
      melody.connect(melGain);
      melGain.connect(this.musicGain);
      melody.start(now + 0.3);
      melody.stop(now + chord.duration);
      
      chordIndex = (chordIndex + 1) % chordProgression.length;
    };
    
    // Play chords with smooth transitions
    this.musicInterval = setInterval(playPad, 3000); // 3 second per chord
    playPad(); // Start immediately
  }

  stopBackgroundMusic() {
    console.log("🎵 Stopping background music");
    this.isPlaying = false;
    
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
    
    if (this.musicGain && this.audioContext) {
      this.musicGain.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 0.5);
    }
  }

  catchBlue() {
    // Sound removed - only background music
  }

  catchStar() {
    // Sound removed - only background music
  }

  catchBlack() {
    // Sound removed - only background music
  }
}

const soundFX = new SoundEffect();

// Initialize audio on first user interaction
let audioInitialized = false;
const initAudio = () => {
  if (!audioInitialized) {
    soundFX.init();
    soundFX.resume();
    audioInitialized = true;
    console.log("🔊 Audio ready");
  }
};

document.addEventListener('click', initAudio);
document.addEventListener('touchstart', initAudio);

// ------------------------------
// Canvas & Context
// ------------------------------
let canvas = document.getElementById("game-canvas");
let ctx = canvas.getContext("2d");

function sizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
sizeCanvas();
window.addEventListener("resize", () => {
  sizeCanvas();
  bucket.y = canvas.height - Math.max(90, Math.min(160, canvas.height * 0.12));
});

// ------------------------------
// DOM Elements (HUD + UI)
// ------------------------------
const titleScreen = document.getElementById("title-screen");
const gameScreen  = document.getElementById("game-screen");

const adventureBtn      = document.getElementById("adventure-btn");
const levelsBtn         = document.getElementById("levels-btn");
const levelSelectModal  = document.getElementById("level-select-modal");
const levelGrid         = document.getElementById("level-grid");
const levelSelectClose  = document.getElementById("level-select-close");
const levelBackBtn      = document.getElementById("level-back-btn");

const livesRow   = document.getElementById("lives-row");
const levelEl    = document.getElementById("level-val");
const comboPanel = document.getElementById("combo-panel");
const comboEl    = document.getElementById("combo");
const scoreEl    = document.getElementById("score");
const bestEl     = document.getElementById("best");

const powerupsBar = document.getElementById("powerups-bar");

const POWER_META = {
  slow:   { label: "SLOW",          emoji: "🐢", cls: "purple", duration: 7000 },
  shield: { label: "SHIELD",        emoji: "🛡️", cls: "green",  duration: 8000 },
  double: { label: "DOUBLE POINTS", emoji: "2️⃣", cls: "orange", duration: 6000 },
  wide:   { label: "DOUBLE BASKET", emoji: "🧺", cls: "blue",   duration: 7000 },
  life:   { label: "EXTRA LIFE",    emoji: "❤️", cls: "red" }
};

const celebration = document.getElementById("celebration");

const pausedOverlay   = document.getElementById("paused-overlay");
const resumeBtn       = document.getElementById("resume-btn");
const gameOverOverlay = document.getElementById("gameover-overlay");
const playAgainBtn    = document.getElementById("play-again");
const backToMenuBtn   = document.getElementById("back-to-menu");

const pauseBtn  = document.getElementById("pause-btn");
const pauseIco  = document.getElementById("pause-ico");
const pauseText = document.getElementById("pause-text");
const menuBtn   = document.getElementById("menu-btn");

const touchInd  = document.getElementById("touch-indicator");

const finalScore      = document.getElementById("final-score");
const finalLevel      = document.getElementById("final-level");
const finalBestCombo  = document.getElementById("final-bestcombo");
const finalAccuracy   = document.getElementById("final-accuracy");
const finalClean      = document.getElementById("final-clean");
const finalPolluted   = document.getElementById("final-polluted");
const newHighEl       = document.getElementById("new-high");
const highScorePill   = document.getElementById("high-score-pill");
const highScoreEl     = document.getElementById("high-score");

const DIFFS = {
  default: { 
    speedMin: 1.4, 
    speedMax: 3.2, 
    blackRate: 0.20, 
    starRate: 0.15,
    baseInterval: 1200,
    lives: 4
  }
};
let difficulty = "default";

const EXTRA_LIFE_CAP = 3;

// ------------------------------
// Persistent High Scores (per difficulty + adventure)
// ------------------------------
const LS_KEY_PREFIX = "dc_high_score_";
const LS_UNLOCKED = "unlockedLevels";

function getHighScoreKey() {
  if (gameMode === "adventure") {
    return LS_KEY_PREFIX + "adventure";
  } else if (gameMode === "difficulty") {
    return LS_KEY_PREFIX + "diff_" + selectedLevel;
  }
  return LS_KEY_PREFIX + "default";
}

function loadHighScore() {
  const key = getHighScoreKey();
  const v = Number(localStorage.getItem(key));
  return Number.isFinite(v) ? v : 0;
}

function saveHighScore(v) {
  const key = getHighScoreKey();
  localStorage.setItem(key, String(v));
}

function loadAllHighScores() {
  const scores = {
    adventure: Number(localStorage.getItem(LS_KEY_PREFIX + "adventure")) || 0
  };
  for (let i = 1; i <= 10; i++) {
    scores[`diff_${i}`] = Number(localStorage.getItem(LS_KEY_PREFIX + "diff_" + i)) || 0;
  }
  return scores;
}

function getOverallHighScore() {
  const allScores = loadAllHighScores();
  return Math.max(...Object.values(allScores));
}

let best = 0;

// ------------------------------
// Game State
// ------------------------------
let rng = Math.random;
let running = false;
let paused  = false;
let over    = false;
let rafId   = null;

let level = 1;
let score = 0;
let lives = 4;
let maxLives = 4;

let combo = 0;
let bestCombo = 0;

let totalCleanCaught = 0;
let totalPollutedCaught = 0;
let totalCleanMissed  = 0;

let gameMode = null;
let unlockedLevels = Number(localStorage.getItem("unlockedLevels")) || 1;
let selectedLevel = 1;
let dropSpeed = 1.6;

let extraLivesGiven = 0;
let queuedExtraLives = 0;

let spawnTimer = 0;
let spawnInterval = 1200;
let lastTs = performance.now();

const drops = [];

const powerups = [];
const activeEffects = {
  slow: false,
  shield: false,
  double: false,
  wide: false,
};

const SCORE_THRESHOLDS = {
  default: [40, 80, 120],
};

const LEVEL_SPEED = [1.0, 1.15, 1.3, 1.5];

const DIFFICULTY_NAMES = {
  1: "Level 1",
  2: "Level 2", 
  3: "Level 3",
  4: "Level 4",
  5: "Level 5",
  6: "Level 6",
  7: "Level 7",
  8: "Level 8",
  9: "Level 9",
  10: "Level 10"
};

// ------------------------------
// Bucket
// ------------------------------
const bucket = {
  x: 0,
  y: 0,
  w: 120,
  h: 70,
  leftHeld:  false,
  rightHeld: false,
  _touchTargetX: null,

  keySpeed() {
    return Math.max(6, Math.min(14, canvas.width * 0.012));
  },

  update(dt) {
    if (this.leftHeld)  this.x -= this.keySpeed();
    if (this.rightHeld) this.x += this.keySpeed();
    this.x = Math.max(0, Math.min(this.x, canvas.width - this.w));
  }
};

// ------------------------------
// Input
// ------------------------------
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft")  bucket.leftHeld = true;
  if (e.key === "ArrowRight") bucket.rightHeld = true;
  if (e.key === " " || e.key === "Spacebar" || e.key === "Escape") togglePause();
});
window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft")  bucket.leftHeld = false;
  if (e.key === "ArrowRight") bucket.rightHeld = false;
});

canvas.addEventListener("touchstart", (e) => {
  e.preventDefault();
  const t = e.touches[0];
  bucket._touchTargetX = t.clientX - bucket.w / 2;
}, { passive: false });

canvas.addEventListener("touchmove", (e) => {
  e.preventDefault();
  const t = e.touches[0];
  bucket._touchTargetX = t.clientX - bucket.w / 2;
}, { passive: false });

canvas.addEventListener("touchend", (e) => {
  e.preventDefault();
  bucket._touchTargetX = null;
}, { passive: false });

// ------------------------------
// Drops
// ------------------------------
class Drop {
  constructor(x, y, speed, kind = "blue") {
    this.x = x;
    this.y = y;
    this.r = 14;
    this.kind = kind;
    this.baseSpeed = speed;
  }

  get speed() {
    let s = this.baseSpeed;
    if (typeof activeEffects !== "undefined" && activeEffects.slow) s *= 0.6;
    return s;
  }

  update(dt) {
    this.y += this.speed * (dt / 16.667);
  }

  draw() {
    ctx.beginPath();
    
    if (this.kind === "blue") {
      ctx.fillStyle = "#1d4ed8";
    } else if (this.kind === "black") {
      ctx.fillStyle = "rgba(0,0,0,0.85)";
    } else if (this.kind === "star") {
      ctx.fillStyle = "#f59e0b";
    }

    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fill();
    
    if (this.kind === "star") {
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.beginPath();
      ctx.arc(this.x, this.y, Math.max(2, this.r * 0.25), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

// ------------------------------
// Power-ups UI + logic
// ------------------------------
function addPowerup(type, durationMs){
  const now = performance.now();
  const endsAt = now + durationMs;
  
  const existingIndex = powerups.findIndex(p => p.type === type);
  
  if (existingIndex >= 0) {
    powerups[existingIndex].endsAt = Math.max(powerups[existingIndex].endsAt, endsAt);
  } else {
    powerups.push({type, endsAt});
  }
  
  activeEffects[type] = true;
  renderPowerups();
}

function prunePowerups(now){
  let changed = false;
  for (let i=powerups.length-1;i>=0;i--){
    if (powerups[i].endsAt <= now){
      const type = powerups[i].type;
      powerups.splice(i,1);
      activeEffects[type] = powerups.some(p=>p.type===type);
      changed = true;
    }
  }
  if (changed) renderPowerups();
}

function renderPowerups(){
  if (!powerupsBar) return;
  if (powerups.length === 0){
    powerupsBar.classList.add("hidden");
    powerupsBar.innerHTML = "";
    return;
  }
  powerupsBar.classList.remove("hidden");
  powerupsBar.innerHTML = "";

  const now = performance.now();
  powerups.forEach(p=>{
    const meta = POWER_META[p.type] || { label: p.type.toUpperCase(), emoji: "✨", cls: "gray" };
    const msLeft = Math.max(0, Math.floor(p.endsAt - now));
    const sec = Math.ceil(msLeft/1000);

    const el = document.createElement("div");
    el.className = `pu bubble ${meta.cls}`;
    el.innerHTML = `
      <span class="icon-bubble"><span class="emoji">${meta.emoji}</span></span>
      <span class="label">${meta.label}</span>
      <span class="time">${sec}s</span>
    `;
    powerupsBar.appendChild(el);
  });
}

// ------------------------------
// Lives (hearts) display
// ------------------------------
function updateLivesDisplay(){
  livesRow.innerHTML = "";
  const displayMax = maxLives;
  for (let i = 0; i < displayMax; i++){
    const s = document.createElement("span");
    s.className = "life";
    s.textContent = "❤️";
    if (i >= Math.min(lives, maxLives)) s.classList.add("off");
    livesRow.appendChild(s);
  }
}

// ------------------------------
// Scoring + Combo
// ------------------------------
function bumpScore(base){
  const bonusFactor = Math.min(1 + Math.max(0, (combo-1))*0.20, 2.0);
  let pts = Math.round(base * (activeEffects.double ? 2 : 1) * bonusFactor);
  score += pts;

  scoreEl.classList.remove("flash-good","flash-bad");
  void scoreEl.offsetWidth;
  scoreEl.classList.add("flash-good");
}

function penalizeScore(base){
  score -= base;
  scoreEl.classList.remove("flash-good","flash-bad");
  void scoreEl.offsetWidth;
  scoreEl.classList.add("flash-bad");
}

function showComboPanel(){
  if (combo >= 2) comboPanel.classList.remove("hidden");
  else comboPanel.classList.add("hidden");
  comboEl.textContent = `${combo}×`;
  if (combo > bestCombo) bestCombo = combo;
}

// ------------------------------
// Levels + Celebration
// ------------------------------
function maybeLevelUp(){
  if (level >= 4) return;
  if (gameMode !== "adventure") return;

  const thresholds = SCORE_THRESHOLDS[difficulty] || [40, 80, 120];
  const nextIdx = level - 1;
  const target = thresholds[nextIdx];

  if (score >= target) {
    level++;
    showCelebration(`LEVEL ${level}!`);
    spawnInterval = Math.max(360, spawnInterval - 40);
  }
}

function showCelebration(text){
  if (!celebration) return;
  celebration.innerHTML = `<div class="badge">${text}</div>`;
  celebration.classList.remove("hidden");
  setTimeout(()=> celebration.classList.add("hidden"), 1400);
}

// ------------------------------
// Spawn Logic
// ------------------------------
function currentSpawnInterval(){
  const d = DIFFS[difficulty];
  let iv = d.baseInterval - (level-1)*35;
  iv = Math.max(380, iv);
  if (activeEffects.slow) iv *= 1.1;
  return iv;
}

function randRange(a, b) {
  return a + Math.random() * (b - a);
}

function clamp(v, lo, hi){ 
  return Math.max(lo, Math.min(hi, v)); 
}

function spawnOne(){
  const d = DIFFS[difficulty];
  const y = -20;

  const roll = rng();
  let kind = "blue";
  
  if (roll < 0.15) {
    kind = "star";
  } else if (roll < 0.35) {
    kind = "black";
  }

  let s = d.speedMin + rng() * (d.speedMax - d.speedMin);
  const lvlIdx = Math.min(level, 4) - 1;
  s *= LEVEL_SPEED[lvlIdx];

  if (gameMode === "difficulty") {
    s = dropSpeed;
  }

  const r = 14;
  const margin = 18;
  const minPlay = r + margin;
  const maxPlay = canvas.width - r - margin;

  let x = randRange(minPlay, maxPlay);

  drops.push(new Drop(x, y, s, kind));
}

// ------------------------------
// Rendering Helpers
// ------------------------------
function drawBucket(){
  ctx.beginPath();
  const r = 14;
  roundRect(ctx, bucket.x, bucket.y, bucket.w, bucket.h, r);
  ctx.fillStyle = "#FACC15";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#fff";
  ctx.stroke();
  ctx.closePath();

  if (activeEffects.wide) {
    const wideMult = 1.8;
    const effW = bucket.w * wideMult;
    const effLeft = bucket.x - (effW - bucket.w)/2;

    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.beginPath();
    roundRect(ctx, effLeft, bucket.y, effW, bucket.h, 14);
    ctx.fillStyle = "#FACC15";
    ctx.fill();
    ctx.restore();
  }

  ctx.beginPath();
  roundRect(ctx, bucket.x+6, bucket.y+6, bucket.w-12, 10, 8);
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.fill();
  ctx.closePath();
}

function roundRect(ctx, x,y,w,h,r){
  const rr = Math.min(r, w/2, h/2);
  ctx.moveTo(x+rr, y);
  ctx.arcTo(x+w, y,   x+w, y+h, rr);
  ctx.arcTo(x+w, y+h, x,   y+h, rr);
  ctx.arcTo(x,   y+h, x,   y,   rr);
  ctx.arcTo(x,   y,   x+w, y,   rr);
  ctx.closePath();
}

// ------------------------------
// Collision
// ------------------------------
function collides(drop, b){
  const top = b.y;
  const bottom = b.y + b.h;

  const wideMult = activeEffects.wide ? 1.8 : 1.0;
  const effW = b.w * wideMult;
  const effLeft  = b.x - (effW - b.w)/2;
  const effRight = effLeft + effW;

  const yHit = drop.y + drop.r >= top && drop.y - drop.r <= bottom;
  const xHit = drop.x >= effLeft && drop.x <= effRight;
  return xHit && yHit;
}

function grantExtraLife(){
  const remainingCap = 3 - extraLivesGiven;
  if (remainingCap <= 0) {
    bumpScore(5);
    showCelebration("BONUS +5");
    return;
  }

  if (lives <= 2) {
    lives += 1;
    extraLivesGiven += 1;
    updateLivesDisplay();
    showCelebration("EXTRA LIFE! ❤️");
  } else {
    queuedExtraLives = Math.min(queuedExtraLives + 1, remainingCap);
    showCelebration("EXTRA LIFE READY");
  }
}

// ------------------------------
// Game Loop
// ------------------------------
function loop(ts){
  if (!running) return;
  
  try {
    const dtMs = Math.max(0, Math.min(100, ts - lastTs));
    lastTs = ts;
    
    if (paused) {
      rafId = requestAnimationFrame(loop);
      return;
    }

    const dt = dtMs;

    ctx.fillStyle = "#87CEEB";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let step = bucket.keySpeed();
    if (bucket.leftHeld && !bucket.rightHeld) bucket.x -= step;
    else if (bucket.rightHeld && !bucket.leftHeld) bucket.x += step;
    if (bucket._touchTargetX !== null) {
      const alpha = 0.35;
      const target = clamp(bucket._touchTargetX, 0, canvas.width - bucket.w);
      bucket.x += (target - bucket.x) * alpha;
    }
    bucket.x = Math.max(0, Math.min(canvas.width - bucket.w, bucket.x));

    spawnInterval = currentSpawnInterval();
    spawnTimer += dtMs;
    while (spawnTimer >= spawnInterval) {
      spawnTimer -= spawnInterval;
      spawnOne();
    }

    ctx.save();
    drawBucket();
    ctx.restore();

    for (let i = drops.length - 1; i >= 0; i--) {
      const drop = drops[i];
      if (!drop) continue;
      
      drop.update(dt);

      if (collides(drop, bucket)) {
        if (drop.kind === "blue") {
          combo++;
          totalCleanCaught++;
          bumpScore(3);
          showComboPanel();
        } else if (drop.kind === "black") {
          combo = 0;
          totalPollutedCaught++;
          penalizeScore(2);
          showComboPanel();
        } else if (drop.kind === "star") {
          giveRandomPowerup();
        }
        drops.splice(i, 1);
        continue;
      }

      if (drop.y - drop.r > canvas.height) {
        if (drop.kind === "blue") {
          combo = 0;
          totalCleanMissed++;
          showComboPanel();
          lives--;
          updateLivesDisplay();
          if (lives <= 0) {
            endGame();
            return;
          }
        }
        drops.splice(i, 1);
        continue;
      }

      ctx.save();
      drop.draw();
      ctx.restore();
    }

    prunePowerups(performance.now());

    maybeLevelUp();

    updateHud();
    
  } catch(error) {
    console.error("❌ Game loop error:", error);
  }
  
  rafId = requestAnimationFrame(loop);
}

function updateHud(){
  best = Math.max(best, score);
  scoreEl.textContent = score;
  bestEl.textContent  = best;
  levelEl.textContent = gameMode === "difficulty" ? DIFFICULTY_NAMES[level] || level : level;
}

// ------------------------------
// Power-up Reward
// ------------------------------
function giveRandomPowerup(){
  const r = rng();

  if (r < 0.20) {
    addPowerup("slow", POWER_META.slow.duration);
    showCelebration(`${POWER_META.slow.emoji} ${POWER_META.slow.label}!`);
  } else if (r < 0.40) {
    addPowerup("shield", POWER_META.shield.duration);
    showCelebration(`${POWER_META.shield.emoji} ${POWER_META.shield.label}!`);
  } else if (r < 0.60) {
    addPowerup("double", POWER_META.double.duration);
    showCelebration(`${POWER_META.double.emoji} ${POWER_META.double.label}!`);
  } else if (r < 0.80) {
    addPowerup("wide", POWER_META.wide.duration);
    showCelebration(`${POWER_META.wide.emoji} ${POWER_META.wide.label}!`);
  } else {
    grantExtraLife();
  }
}

// ------------------------------
// Start / Reset
// ------------------------------
function resetGame() {
  drops.length = 0;
  score = 0;
  combo = 0;
  bestCombo = 0;
  totalCleanCaught = 0;
  totalCleanMissed = 0;
  totalPollutedCaught = 0;
  extraLivesGiven = 0;
  queuedExtraLives = 0;

  running = false;
  paused = false;
  over = false;

  powerups.length = 0;
  activeEffects.slow = false;
  activeEffects.shield = false;
  activeEffects.double = false;
  activeEffects.wide = false;
  
  if (powerupsBar) {
    powerupsBar.classList.add("hidden");
    powerupsBar.innerHTML = "";
  }

  spawnTimer = 0;
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function startGame() {
  resetGame();

  if (gameMode !== "difficulty") {
    level = 1;
    lives = DIFFS[difficulty].lives;
    maxLives = DIFFS[difficulty].lives;
  } else {
    lives = 4;
    maxLives = 4;
  }

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  bucket.w = Math.max(90, Math.min(160, canvas.width * 0.1));
  bucket.h = Math.max(56, Math.min(88, canvas.height * 0.075));
  bucket.x = (canvas.width / 2) - (bucket.w / 2);
  bucket.y = canvas.height - bucket.h - 40;

  if (gameMode === "difficulty") {
    spawnInterval = Math.max(1100 - (level - 1) * 100, 400);
  } else {
    spawnInterval = 1200;
  }
  spawnTimer = 0;

  updateLivesDisplay();
  updateHud();

  // Start background music
  soundFX.startBackgroundMusic();

  running = true;
  paused = false;
  over = false;
  lastTs = performance.now();

  cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(loop);
}

// ------------------------------
// Pause / Resume
// ------------------------------
function setPaused(on){
  if (!running || over) return;
  paused = on;
  if (paused){
    pausedOverlay.classList.remove("hidden");
    pauseIco.textContent  = "▶";
    pauseText.textContent = "Resume";
  } else {
    pausedOverlay.classList.add("hidden");
    pauseIco.textContent  = "⏸";
    pauseText.textContent = "Pause";
  }
}
function togglePause(){
  setPaused(!paused);
  if (!paused){
    lastTs = performance.now();
  }
}

// ==============================
// Difficulty Select System
// ==============================
function openLevelSelect() {
  levelGrid.innerHTML = "";
  for (let i = 1; i <= 10; i++) {
    const btn = document.createElement("button");
    const diffName = DIFFICULTY_NAMES[i] || `Level ${i}`;
    const highScore = Number(localStorage.getItem(LS_KEY_PREFIX + "diff_" + i)) || 0;
    
    if (i <= unlockedLevels) {
      btn.innerHTML = `
        <div style="font-size:16px;font-weight:800;margin-bottom:2px;">${diffName}</div>
        ${highScore > 0 ? `<div style="font-size:11px;opacity:0.8;">Best: ${highScore}</div>` : ''}
      `;
      btn.classList.add("unlocked");
      btn.addEventListener("click", () => startLevel(i));
    } else {
      btn.textContent = diffName + " 🔒";
      btn.classList.add("locked");
      btn.disabled = true;
    }
    levelGrid.appendChild(btn);
  }
  levelSelectModal.classList.remove("hidden");
}

function closeLevelSelect() {
  levelSelectModal.classList.add("hidden");
}

function startLevel(levelNum) {
  selectedLevel = levelNum;
  gameMode = "difficulty";
  level = levelNum;

  best = loadHighScore();
  bestEl.textContent = best;

  const diffName = DIFFICULTY_NAMES[levelNum] || `Level ${levelNum}`;
  levelEl.textContent = diffName;

  const levelSpeeds = {
    1: 1.6, 2: 2.0, 3: 2.4, 4: 2.8, 5: 3.2,
    6: 3.6, 7: 4.0, 8: 4.4, 9: 4.8, 10: 5.2
  };
  dropSpeed = levelSpeeds[levelNum] || 1.6;

  spawnInterval = Math.max(1100 - (levelNum - 1) * 100, 400);
  spawnTimer = 0;

  showCelebration(diffName.toUpperCase() + "!");

  titleScreen.classList.remove("show");
  levelSelectModal.classList.add("hidden");
  gameScreen.classList.add("show");

  startGame();
}

// ------------------------------
// Game Over
// ------------------------------
function endGame(){
  over = true;
  running = false;
  paused = false;

  cancelAnimationFrame(rafId);
  
  // Stop background music
  soundFX.stopBackgroundMusic();

  const denom = totalCleanCaught + totalCleanMissed;
  const acc = denom > 0 ? Math.round((totalCleanCaught/denom)*100) : 0;

  finalScore.textContent     = score;
  
  if (gameMode === "difficulty") {
    finalLevel.textContent = DIFFICULTY_NAMES[selectedLevel] || selectedLevel;
  } else {
    finalLevel.textContent = level;
  }
  
  finalBestCombo.textContent = `${bestCombo}×`;
  finalAccuracy.textContent  = `${acc}%`;
  finalClean.textContent     = totalCleanCaught;
  finalPolluted.textContent  = totalPollutedCaught;

  const prevBest = loadHighScore();
  if (score > prevBest){
    saveHighScore(score);
    newHighEl.classList.remove("hidden");
    best = score;
    bestEl.textContent = best;
  } else {
    newHighEl.classList.add("hidden");
  }

  if (gameMode === "difficulty" && score >= 30 && selectedLevel === unlockedLevels && unlockedLevels < 10) {
    unlockedLevels++;
    localStorage.setItem("unlockedLevels", unlockedLevels);
  }

  gameOverOverlay.classList.remove("hidden");
}

// ------------------------------
// Event Listeners
// ------------------------------
window.addEventListener("DOMContentLoaded", () => {

  const overallBest = getOverallHighScore();
  if (overallBest > 0) {
    highScoreEl.textContent = overallBest;
    highScorePill.classList.remove("hidden");
  }

  adventureBtn.addEventListener("click", () => {
    gameMode = "adventure";
    selectedLevel = 1;
    
    best = loadHighScore();
    bestEl.textContent = best;

    titleScreen.classList.remove("show");
    gameScreen.classList.add("show");
    startGame();
  });

  levelsBtn.addEventListener("click", () => {
    openLevelSelect();
  });

  levelSelectClose.addEventListener("click", closeLevelSelect);
  levelBackBtn.addEventListener("click", closeLevelSelect);

  const tutorialBtn = document.getElementById("tutorial-btn");
  const tutorialModal = document.getElementById("tutorial-modal");
  const tutorialClose = document.getElementById("tutorial-close");
  const tutorialOk = document.getElementById("tutorial-ok");

  tutorialBtn?.addEventListener("click", ()=>{
    tutorialModal.classList.remove("hidden");
  });
  tutorialClose?.addEventListener("click", ()=>{
    tutorialModal.classList.add("hidden");
  });
  tutorialOk?.addEventListener("click", ()=>{
    tutorialModal.classList.add("hidden");
  });

  pauseBtn?.addEventListener("click", ()=> togglePause());
  
  resumeBtn?.addEventListener("click", ()=>{
    setPaused(false);
    lastTs = performance.now();
  });
  
  menuBtn?.addEventListener("click", ()=>{
    if (!over){
      cancelAnimationFrame(rafId);
    }
    running = false; 
    paused = false; 
    over = false;
    pausedOverlay.classList.add("hidden");
    gameOverOverlay.classList.add("hidden");
    
    // Stop background music
    soundFX.stopBackgroundMusic();

    const overallBest = getOverallHighScore();
    highScoreEl.textContent = overallBest;
    if (overallBest > 0) {
      highScorePill.classList.remove("hidden");
    }

    gameScreen.classList.remove("show");
    titleScreen.classList.add("show");
  });

  playAgainBtn?.addEventListener("click", ()=>{
    gameOverOverlay.classList.add("hidden");
    startGame();
  });
  
  backToMenuBtn?.addEventListener("click", ()=>{
    gameOverOverlay.classList.add("hidden");
    
    const overallBest = getOverallHighScore();
    highScoreEl.textContent = overallBest;
    if (overallBest > 0) {
      highScorePill.classList.remove("hidden");
    }

    gameScreen.classList.remove("show");
    titleScreen.classList.add("show");
  });

});