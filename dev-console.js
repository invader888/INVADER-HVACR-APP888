// Creator HUD / Dev Console logic – V12.5.3

const devConsole = document.getElementById('dev-console');
let devVisible = false;

// Triple-tap detection on eyes (canvas)
let tapTimes = [];
canvas.addEventListener('click', (e) => {
  const now = Date.now();
  tapTimes = tapTimes.filter(t => now - t < 600);
  tapTimes.push(now);
  if (tapTimes.length >= 3) {
    tapTimes = [];
    toggleDevConsole(true);
  }
});

// 5-second hold anywhere to close
let holdTimer = null;
function startHold() {
  if (holdTimer) return;
  holdTimer = setTimeout(() => {
    toggleDevConsole(false);
    holdTimer = null;
  }, 5000);
}
function cancelHold() {
  if (holdTimer) {
    clearTimeout(holdTimer);
    holdTimer = null;
  }
}

document.addEventListener('mousedown', startHold);
document.addEventListener('touchstart', startHold);
document.addEventListener('mouseup', cancelHold);
document.addEventListener('mouseleave', cancelHold);
document.addEventListener('touchend', cancelHold);
document.addEventListener('touchcancel', cancelHold);

function glitchOnce(className) {
  document.body.classList.add(className);
  setTimeout(() => {
    document.body.classList.remove(className);
  }, 160);
}

function toggleDevConsole(show) {
  if (show && !devVisible) {
    devVisible = true;
    devConsole.classList.remove('hidden');
    glitchOnce('glitch-open');
    // brief bright red flash via matrixConfig eyeAlphaBase
    if (window.matrixConfig) window.matrixConfig.eyeAlphaBase = 1.0;
    setTimeout(() => {
      if (window.matrixConfig) window.matrixConfig.eyeAlphaBase = 0.8;
    }, 140);
  } else if (!show && devVisible) {
    devVisible = false;
    devConsole.classList.add('hidden');
    glitchOnce('glitch-close');
  }
}

// Sliders and buttons
const speedSlider = document.getElementById('speed-slider');
const densitySlider = document.getElementById('density-slider');
const fadeSlider = document.getElementById('fade-slider');
const pulseSlider = document.getElementById('pulse-slider');
const eyeAlphaSlider = document.getElementById('eye-alpha-slider');
const toggleEyesBtn = document.getElementById('toggle-eyes-btn');
const resetBtn = document.getElementById('reset-btn');
const modeButtons = document.querySelectorAll('.dev-btn[data-mode]');

function syncFromConfig() {
  if (!window.matrixConfig) return;
  speedSlider.value = matrixConfig.speed;
  densitySlider.value = matrixConfig.densityFactor;
  fadeSlider.value = matrixConfig.fade;
  pulseSlider.value = matrixConfig.pulseIntensity;
  eyeAlphaSlider.value = matrixConfig.eyeAlphaBase;
}

speedSlider.addEventListener('input', () => {
  if (!window.matrixConfig) return;
  matrixConfig.speed = parseFloat(speedSlider.value);
});

densitySlider.addEventListener('input', () => {
  if (!window.matrixConfig) return;
  matrixConfig.densityFactor = parseFloat(densitySlider.value);
  if (window.resetMatrixDrops) resetMatrixDrops();
});

fadeSlider.addEventListener('input', () => {
  if (!window.matrixConfig) return;
  matrixConfig.fade = parseFloat(fadeSlider.value);
});

pulseSlider.addEventListener('input', () => {
  if (!window.matrixConfig) return;
  matrixConfig.pulseIntensity = parseFloat(pulseSlider.value);
});

eyeAlphaSlider.addEventListener('input', () => {
  if (!window.matrixConfig) return;
  matrixConfig.eyeAlphaBase = parseFloat(eyeAlphaSlider.value);
});

toggleEyesBtn.addEventListener('click', () => {
  if (!window.matrixConfig) return;
  matrixConfig.eyesEnabled = !matrixConfig.eyesEnabled;
  toggleEyesBtn.textContent = matrixConfig.eyesEnabled ? 'Toggle Eyes Off' : 'Toggle Eyes On';
});

resetBtn.addEventListener('click', () => {
  if (!window.matrixConfig) return;
  matrixConfig.speed = 0.8;
  matrixConfig.fade = 0.12;
  matrixConfig.densityFactor = 2.2;
  matrixConfig.fontSize = 12;
  matrixConfig.pulseIntensity = 0.25;
  matrixConfig.eyeAlphaBase = 0.8;
  matrixConfig.eyesEnabled = true;
  if (window.resetMatrixDrops) resetMatrixDrops();
  syncFromConfig();
});

modeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (!window.matrixConfig) return;
    const mode = btn.getAttribute('data-mode');
    if (mode === 'empire') {
      matrixConfig.speed = 0.75;
      matrixConfig.fade = 0.12;
      matrixConfig.densityFactor = 2.2;
      matrixConfig.pulseIntensity = 0.25;
      matrixConfig.eyeAlphaBase = 0.85;
    } else if (mode === 'stealth') {
      matrixConfig.speed = 0.4;
      matrixConfig.fade = 0.2;
      matrixConfig.densityFactor = 1.4;
      matrixConfig.pulseIntensity = 0.15;
      matrixConfig.eyeAlphaBase = 0.4;
    } else if (mode === 'overload') {
      matrixConfig.speed = 1.4;
      matrixConfig.fade = 0.08;
      matrixConfig.densityFactor = 2.8;
      matrixConfig.pulseIntensity = 0.4;
      matrixConfig.eyeAlphaBase = 1.0;
    }
    if (window.resetMatrixDrops) resetMatrixDrops();
    syncFromConfig();
  });
});

// Initialize slider positions from config
syncFromConfig();
