// ULTRA-DENSE ALIEN MATRIX – V12.5.3 CREATOR HUD EDITION

const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

// Global config object controlled by Creator HUD
const matrixConfig = {
  speed: 0.8,
  fade: 0.12,
  densityFactor: 2.2,
  fontSize: 12,
  pulseIntensity: 0.25,
  eyeAlphaBase: 0.8,
  eyesEnabled: true
};
window.matrixConfig = matrixConfig;

// Irken eye image
const eyeImg = new Image();
eyeImg.src = 'splash.png';

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', () => {
  resizeCanvas();
  resetDrops();
});

// Expanded alien glyph set
const glyphs =
  'ΛΨΣΩЖШФЖЮ¤◇◆◉◎✶✹✺⌐¬░▒▓▙▜▟▛∆∇◭◮◢◣◤◥⊕⊗⊙⊚' +
  '01ʘɅᐁᐃᐊᐁᐯ<>[]{}=+-/\\' +
  'ꙮꙨꚚ◈⬟⬢☼✵✦✧✩✪░▒▓█▀▄◬◩◪◫♦♥♣♠•◌◍◎';

let columns = Math.floor(window.innerWidth / matrixConfig.fontSize) * matrixConfig.densityFactor;
let drops = [];

function resetDrops() {
  columns = Math.floor(window.innerWidth / matrixConfig.fontSize) * matrixConfig.densityFactor;
  drops = new Array(Math.floor(columns)).fill(1);
}
resetDrops();

// Expose reset function for HUD
window.resetMatrixDrops = resetDrops;

function drawMatrix() {
  // Fade
  ctx.fillStyle = `rgba(0, 0, 0, ${matrixConfig.fade})`;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw Irken eyes behind the rain with pulsing glow
  if (matrixConfig.eyesEnabled && eyeImg.complete && eyeImg.naturalWidth > 0) {
    const t = Date.now() * 0.002;
    const pulse = 0.8 + matrixConfig.pulseIntensity * Math.sin(t);
    const baseWidth = canvas.width * 0.42;
    const eyeWidth = baseWidth * pulse;
    const aspect = eyeImg.height / eyeImg.width || 1.0;
    const eyeHeight = eyeWidth * aspect;
    const x = (canvas.width - eyeWidth) / 2;
    const y = (canvas.height - eyeHeight) / 2;

    ctx.save();
    const pulseAlpha = matrixConfig.eyeAlphaBase + 0.25 * Math.sin(t * 1.3);
    ctx.globalAlpha = Math.max(0, Math.min(1, pulseAlpha));
    ctx.drawImage(eyeImg, x, y, eyeWidth, eyeHeight);
    ctx.restore();
  }

  ctx.font = matrixConfig.fontSize + 'px monospace';

  for (let i = 0; i < drops.length; i++) {
    const text = glyphs.charAt(Math.floor(Math.random() * glyphs.length));
    const x = i * matrixConfig.fontSize;
    const y = drops[i] * matrixConfig.fontSize;

    const roll = Math.random();
    if (roll < 0.55) ctx.fillStyle = '#00ff7b';
    else if (roll < 0.85) ctx.fillStyle = '#ff4fe3';
    else ctx.fillStyle = '#a05bff';

    ctx.fillText(text, x, y);

    if (y > canvas.height * 0.95) drops[i] = 0;

    drops[i] += matrixConfig.speed;
  }

  requestAnimationFrame(drawMatrix);
}
drawMatrix();

// Modal helpers
function showStub(id) {
  const modal = document.getElementById('modal');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');

  if (id === 'core-exam') {
    title.textContent = 'Core Exam Framework Ready';
    body.textContent =
      'Hook this button to your existing Core math / rigging / prints exam logic.';
  } else if (id === 'core-flashcards') {
    title.textContent = 'Core Flashcards Framework Ready';
    body.textContent =
      'Connect this to your existing HVACR Core flashcards.';
  } else {
    title.textContent = 'Module Placeholder';
    body.textContent =
      'This module slot is ready.';
  }

  modal.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal').classList.add('hidden');
}

window.showStub = showStub;
window.closeModal = closeModal;
