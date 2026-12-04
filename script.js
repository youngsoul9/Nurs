const question = "Бүгін кешке менімен киноға барасын ба?";
const typedText = document.getElementById("typedText");
const hintMessage = document.getElementById("hintMessage");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const answerScreen = document.getElementById("answerScreen");
const questionScreen = document.getElementById("questionScreen");
const floatingHearts = document.getElementById("floatingHearts");
const photoRain = document.getElementById("photoRain");
const particlesCanvas = document.getElementById("particlesCanvas");
const musicToggle = document.getElementById("musicToggle");
const romanticAudio = document.getElementById("romanticAudio");
const countdown = document.getElementById("countdown");
const ticketBtn = document.getElementById("ticketBtn");
const movieTicket = document.getElementById("movieTicket");
const noteBtn = document.getElementById("noteBtn");
const loveNote = document.getElementById("loveNote");
const noteClose = document.getElementById("noteClose");
const ctx = particlesCanvas.getContext("2d");

const photoSources = [
  "Photo/photo-1.svg",
  "Photo/photo-2.svg",
  "Photo/photo-3.svg",
  "Photo/photo-4.svg",
  "Photo/photo-5.svg",
  "Photo/photo-6.svg"
];

const funnyMessages = [
  "Мүмкін көреміз?",
  "Жоқ деген бәрінше, иә деп айтасың ғой?",
  "Бәрібір сенің иә деп айтқаныңды қалаймын",
];

let typeIndex = 0;
let runawayCount = 0;
let musicOn = false;
let particles = [];
let countdownTimer;
let lastNoAttemptTime = 0;

function typeQuestion() {
  typedText.textContent = question.slice(0, typeIndex);
  typeIndex += 1;

  if (typeIndex <= question.length) {
    window.setTimeout(typeQuestion, typeIndex < 12 ? 42 : 34);
  }
}

function setCanvasSize() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  particlesCanvas.width = Math.floor(window.innerWidth * ratio);
  particlesCanvas.height = Math.floor(window.innerHeight * ratio);
  particlesCanvas.style.width = `${window.innerWidth}px`;
  particlesCanvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function createParticles() {
  const count = Math.min(90, Math.max(42, Math.floor(window.innerWidth / 18)));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 2.4 + 0.8,
    speed: Math.random() * 0.28 + 0.08,
    pulse: Math.random() * Math.PI * 2,
    alpha: Math.random() * 0.5 + 0.22
  }));
}

function animateParticles() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles.forEach((particle) => {
    particle.y -= particle.speed;
    particle.x += Math.sin(particle.pulse) * 0.08;
    particle.pulse += 0.018;

    if (particle.y < -10) {
      particle.y = window.innerHeight + 10;
      particle.x = Math.random() * window.innerWidth;
    }

    const glow = ctx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.r * 8);
    glow.addColorStop(0, `rgba(255,255,255,${particle.alpha})`);
    glow.addColorStop(0.5, `rgba(255,126,181,${particle.alpha * 0.55})`);
    glow.addColorStop(1, "rgba(255,126,181,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.r * 8, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(animateParticles);
}

function rectsOverlap(a, b, gap = 16) {
  return !(
    a.right + gap < b.left ||
    a.left - gap > b.right ||
    a.bottom + gap < b.top ||
    a.top - gap > b.bottom
  );
}

function randomPositionForNoButton() {
  const btnRect = noBtn.getBoundingClientRect();
  const yesRect = yesBtn.getBoundingClientRect();
  const heroRect = questionScreen.getBoundingClientRect();
  const isMobile = window.innerWidth < 640;
  const padding = isMobile ? 22 : 34;
  const safeGap = isMobile ? 92 : 36;
  const minX = Math.max(padding, heroRect.left + padding);
  const minY = Math.max(padding, heroRect.top + padding);
  const maxX = Math.min(window.innerWidth - btnRect.width - padding, heroRect.right - btnRect.width - padding);
  const maxY = Math.min(window.innerHeight - btnRect.height - padding, heroRect.bottom - btnRect.height - padding);
  const safeMaxX = Math.max(minX, maxX);
  const safeMaxY = Math.max(minY, maxY);

  for (let i = 0; i < 80; i += 1) {
    const left = minX + Math.random() * (safeMaxX - minX);
    const top = minY + Math.random() * (safeMaxY - minY);
    const nextRect = {
      left,
      top,
      right: left + btnRect.width,
      bottom: top + btnRect.height
    };

    if (!rectsOverlap(nextRect, yesRect, safeGap)) {
      return { left, top };
    }
  }

  return {
    left: Math.min(safeMaxX, Math.max(minX, yesRect.left)),
    top: Math.min(safeMaxY, Math.max(minY, yesRect.top - btnRect.height - 22))
  };
}

function showFunnyMessage() {
  if (runawayCount < 2 || Math.random() < 0.46) {
    return;
  }

  hintMessage.textContent = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
  hintMessage.classList.add("show");
  window.clearTimeout(showFunnyMessage.timeoutId);
  showFunnyMessage.timeoutId = window.setTimeout(() => {
    hintMessage.classList.remove("show");
  }, 1800);
}

function runAway(instant = false) {
  runawayCount += 1;
  lastNoAttemptTime = Date.now();

  if (!noBtn.classList.contains("is-free")) {
    const current = noBtn.getBoundingClientRect();
    noBtn.classList.add("is-free");
    noBtn.style.left = `${current.left}px`;
    noBtn.style.top = `${current.top}px`;
  }

  const position = randomPositionForNoButton();
  if (instant) {
    noBtn.style.transition = "none";
  }
  noBtn.style.left = `${position.left}px`;
  noBtn.style.top = `${position.top}px`;
  noBtn.style.transform = `rotate(${Math.random() * 10 - 5}deg)`;
  if (instant) {
    requestAnimationFrame(() => {
      noBtn.style.transition = "";
    });
  }
  showFunnyMessage();
}

function createConfetti() {
  const colors = ["#ffffff", "#ff7ab5", "#ff4e9a", "#ffd166", "#bde0fe", "#caffbf"];

  for (let i = 0; i < 130; i += 1) {
    const piece = document.createElement("span");
    const startX = Math.random() * window.innerWidth;
    piece.className = "confetti-piece";
    piece.style.left = `${startX}px`;
    piece.style.setProperty("--confetti-color", colors[Math.floor(Math.random() * colors.length)]);
    piece.style.setProperty("--x", `${Math.random() * 260 - 130}px`);
    piece.style.setProperty("--rotation", `${Math.random() * 900 - 450}deg`);
    piece.style.setProperty("--fall-duration", `${Math.random() * 1.5 + 2.8}s`);
    piece.style.animationDelay = `${Math.random() * 0.38}s`;
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
  }
}

function createFloatingHearts() {
  floatingHearts.innerHTML = "";

  for (let i = 0; i < 26; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = Math.random() > 0.35 ? "❤️" : "♡";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.setProperty("--size", `${Math.random() * 18 + 14}px`);
    heart.style.setProperty("--duration", `${Math.random() * 7 + 8}s`);
    heart.style.setProperty("--delay", `${Math.random() * -12}s`);
    heart.style.setProperty("--x-drift", `${Math.random() * 160 - 80}px`);
    floatingHearts.appendChild(heart);
  }
}

function createFallingPhotos() {
  photoRain.innerHTML = "";

  const amount = window.innerWidth < 640 ? 8 : 14;

  for (let i = 0; i < amount; i += 1) {
    const frame = document.createElement("figure");
    const img = document.createElement("img");
    const side = i % 2 === 0 ? "left" : "right";
    const sidePosition = side === "left"
      ? Math.random() * 24 + 2
      : Math.random() * 24 + 74;
    const width = window.innerWidth < 640
      ? Math.random() * 22 + 74
      : Math.random() * 34 + 96;
    const rotate = Math.random() * 18 - 9;

    frame.className = "photo-frame";
    frame.style.setProperty("--photo-left", `${sidePosition}%`);
    frame.style.setProperty("--photo-width", `${width}px`);
    frame.style.setProperty("--photo-rotate", `${rotate}deg`);
    frame.style.setProperty("--photo-end-rotate", `${rotate + Math.random() * 34 - 17}deg`);
    frame.style.setProperty("--photo-drift", `${Math.random() * 110 - 55}px`);
    frame.style.setProperty("--photo-duration", `${Math.random() * 5 + 11}s`);
    frame.style.setProperty("--photo-delay", `${Math.random() * -14}s`);

    img.src = photoSources[i % photoSources.length];
    img.alt = "";
    frame.appendChild(img);
    photoRain.appendChild(frame);
  }
}

function updateCountdown() {
  const now = new Date();
  const target = new Date();
  target.setHours(20, 0, 0, 0);

  if (target <= now) {
    target.setDate(target.getDate() + 1);
  }

  const diff = target - now;
  const hours = Math.floor(diff / 1000 / 60 / 60);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  const pad = (value) => String(value).padStart(2, "0");

  countdown.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function startCountdown() {
  updateCountdown();
  window.clearInterval(countdownTimer);
  countdownTimer = window.setInterval(updateCountdown, 1000);
}

function openTicket() {
  movieTicket.classList.add("open");
  movieTicket.setAttribute("aria-hidden", "false");
  ticketBtn.textContent = "Билет открыт ❤️";
  ticketBtn.disabled = true;
  createConfetti();
}

function openNote() {
  loveNote.classList.add("open");
  loveNote.setAttribute("aria-hidden", "false");
  createConfetti();
}

function closeNote() {
  loveNote.classList.remove("open");
  loveNote.setAttribute("aria-hidden", "true");
}

function sayYes() {
  if (Date.now() - lastNoAttemptTime < 520) {
    return;
  }

  questionScreen.style.opacity = "0";
  questionScreen.style.transform = "scale(0.96)";
  answerScreen.classList.add("active");
  answerScreen.setAttribute("aria-hidden", "false");
  createConfetti();
  createFloatingHearts();
  createFallingPhotos();
  startCountdown();
}

function setMusicButtonState(isPlaying) {
  musicOn = isPlaying;
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.setAttribute("aria-label", isPlaying ? "Выключить музыку" : "Включить музыку");
}

async function startMusic() {
  romanticAudio.volume = 0.42;

  try {
    await romanticAudio.play();
    setMusicButtonState(true);
  } catch (error) {
    setMusicButtonState(false);
    console.error("Не удалось включить Music/m-anil-emre-daldal.mp3", error);
  }
}

function stopMusic() {
  setMusicButtonState(false);
  romanticAudio.pause();
}

function toggleMusic() {
  if (musicOn) {
    stopMusic();
  } else {
    startMusic();
  }
}

window.addEventListener("resize", () => {
  setCanvasSize();
  createParticles();
  if (noBtn.classList.contains("is-free")) {
    const position = randomPositionForNoButton();
    noBtn.style.left = `${position.left}px`;
    noBtn.style.top = `${position.top}px`;
  }
  if (answerScreen.classList.contains("active")) {
    createFallingPhotos();
  }
});

noBtn.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  runAway(event.pointerType === "touch");
});
noBtn.addEventListener("click", (event) => {
  event.preventDefault();
});
yesBtn.addEventListener("click", sayYes);
musicToggle.addEventListener("click", toggleMusic);
ticketBtn.addEventListener("click", openTicket);
noteBtn.addEventListener("click", openNote);
noteClose.addEventListener("click", closeNote);
loveNote.addEventListener("click", (event) => {
  if (event.target === loveNote) {
    closeNote();
  }
});

setCanvasSize();
createParticles();
animateParticles();
typeQuestion();
